const nodemailer = require('nodemailer');
const env = require('../config/env');

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: env.smtp.user
      ? {
          user: env.smtp.user,
          pass: env.smtp.pass,
        }
      : undefined,
  });

  return transporter;
};

/**
 * Sends an email. Failures are logged but never thrown up to the caller's
 * main request flow — email delivery must not block core business logic
 * like accepting an interest request or creating a listing.
 */
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    if (!env.smtp.host || !env.smtp.user) {
      // eslint-disable-next-line no-console
      console.warn(`[email] SMTP not configured — skipping email to ${to} ("${subject}")`);
      return { skipped: true };
    }

    const info = await getTransporter().sendMail({
      from: env.smtp.from,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]+>/g, ''),
    });

    return { messageId: info.messageId };
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(`[email] Failed to send "${subject}" to ${to}:`, err.message);
    return { error: err.message };
  }
};

module.exports = sendEmail;
