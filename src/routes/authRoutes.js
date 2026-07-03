const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
const { authRateLimiter } = require('../middlewares/securityMiddleware');
const {
  validate,
  registerRules,
  loginRules,
  forgotPasswordRules,
  resetPasswordRules,
  verifyEmailRules,
  refreshTokenRules,
} = require('../validators/authValidators');

const router = express.Router();

router.post('/register', authRateLimiter, registerRules, validate, authController.register);
router.post('/login', authRateLimiter, loginRules, validate, authController.login);
router.post('/refresh', refreshTokenRules, validate, authController.refresh);
router.post('/logout', protect, authController.logout);
router.post('/verify-email', verifyEmailRules, validate, authController.verifyEmail);
router.post(
  '/forgot-password',
  authRateLimiter,
  forgotPasswordRules,
  validate,
  authController.forgotPassword
);
router.post('/reset-password', resetPasswordRules, validate, authController.resetPassword);
router.get('/me', protect, authController.getMe);

module.exports = router;
