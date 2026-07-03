const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const sendEmail = require('../utils/sendEmail');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generateRawAndHashedToken,
  hashToken,
} = require('../utils/tokens');
const { welcomeEmail, resetPasswordEmail } = require('../utils/emailTemplates');
const env = require('../config/env');

const buildTokenPair = async (user) => {
  const payload = { sub: user._id.toString(), role: user.role };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  user.refreshTokenHash = hashToken(refreshToken);
  await user.save({ validateBeforeSave: false });

  return { accessToken, refreshToken };
};

const register = async ({ name, email, password, role, phone }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw ApiError.conflict('An account with this email already exists');
  }

  const user = await User.create({ name, email, password, role, phone });

  const { rawToken, hashedToken } = generateRawAndHashedToken();
  user.emailVerificationTokenHash = hashedToken;
  user.emailVerificationExpires = new Date(
    Date.now() + env.emailTokenExpiresInMinutes * 60 * 1000
  );
  await user.save({ validateBeforeSave: false });

  const verifyUrl = `${env.clientUrl}/verify-email?token=${rawToken}`;
  await sendEmail({
    to: user.email,
    subject: 'Welcome to Rent & Flatmate Finder — verify your email',
    html: welcomeEmail(user.name, verifyUrl),
  });

  const tokens = await buildTokenPair(user);
  return { user: user.toSafeJSON(), ...tokens };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw ApiError.unauthorized('Invalid email or password');
  }
  if (!user.isActive) {
    throw ApiError.forbidden('This account has been deactivated');
  }

  user.lastLoginAt = new Date();
  const tokens = await buildTokenPair(user);

  return { user: user.toSafeJSON(), ...tokens };
};

const refresh = async (refreshTokenRaw) => {
  let decoded;
  try {
    decoded = verifyRefreshToken(refreshTokenRaw);
  } catch (err) {
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }

  const user = await User.findById(decoded.sub).select('+refreshTokenHash');
  if (!user || !user.refreshTokenHash) {
    throw ApiError.unauthorized('Refresh token is no longer valid');
  }

  if (hashToken(refreshTokenRaw) !== user.refreshTokenHash) {
    // Possible token reuse/theft — invalidate stored token defensively
    user.refreshTokenHash = undefined;
    await user.save({ validateBeforeSave: false });
    throw ApiError.unauthorized('Refresh token mismatch — please log in again');
  }

  const tokens = await buildTokenPair(user);
  return { user: user.toSafeJSON(), ...tokens };
};

const logout = async (userId) => {
  await User.findByIdAndUpdate(userId, { $unset: { refreshTokenHash: 1 } });
};

const verifyEmail = async (rawToken) => {
  const hashed = hashToken(rawToken);
  const user = await User.findOne({
    emailVerificationTokenHash: hashed,
    emailVerificationExpires: { $gt: new Date() },
  }).select('+emailVerificationTokenHash +emailVerificationExpires');

  if (!user) {
    throw ApiError.badRequest('Verification link is invalid or has expired');
  }

  user.isEmailVerified = true;
  user.emailVerificationTokenHash = undefined;
  user.emailVerificationExpires = undefined;
  await user.save({ validateBeforeSave: false });

  return user.toSafeJSON();
};

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  // Always respond success-shaped to avoid leaking which emails are registered
  if (!user) return;

  const { rawToken, hashedToken } = generateRawAndHashedToken();
  user.passwordResetTokenHash = hashedToken;
  user.passwordResetExpires = new Date(Date.now() + env.resetTokenExpiresInMinutes * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${env.clientUrl}/reset-password?token=${rawToken}`;
  await sendEmail({
    to: user.email,
    subject: 'Reset your Rent & Flatmate Finder password',
    html: resetPasswordEmail(user.name, resetUrl),
  });
};

const resetPassword = async (rawToken, newPassword) => {
  const hashed = hashToken(rawToken);
  const user = await User.findOne({
    passwordResetTokenHash: hashed,
    passwordResetExpires: { $gt: new Date() },
  }).select('+passwordResetTokenHash +passwordResetExpires');

  if (!user) {
    throw ApiError.badRequest('Reset link is invalid or has expired');
  }

  user.password = newPassword;
  user.passwordResetTokenHash = undefined;
  user.passwordResetExpires = undefined;
  user.refreshTokenHash = undefined; // force re-login everywhere
  await user.save();
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  verifyEmail,
  forgotPassword,
  resetPassword,
};
