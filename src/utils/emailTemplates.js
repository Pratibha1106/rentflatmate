const wrapper = (title, bodyHtml, ctaText, ctaUrl) => `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background-color:#f4f5f7;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7;padding:32px 0;">
      <tr>
        <td align="center">
          <table width="480" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.06);">
            <tr>
              <td style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:24px 32px;">
                <h1 style="margin:0;color:#ffffff;font-size:20px;">Rent &amp; Flatmate Finder</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;color:#1f2937;">
                <h2 style="margin-top:0;font-size:18px;">${title}</h2>
                <div style="font-size:14px;line-height:1.6;color:#4b5563;">${bodyHtml}</div>
                ${
                  ctaUrl
                    ? `<div style="margin-top:24px;">
                        <a href="${ctaUrl}" style="background:#6366f1;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-size:14px;display:inline-block;">${ctaText}</a>
                       </div>`
                    : ''
                }
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;background:#f9fafb;color:#9ca3af;font-size:12px;">
                You received this email because you have an account on Rent &amp; Flatmate Finder.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;

module.exports = {
  welcomeEmail: (name, verifyUrl) =>
    wrapper(
      `Welcome, ${name}!`,
      `<p>Thanks for joining Rent &amp; Flatmate Finder. Please verify your email address to activate your account.</p>`,
      'Verify Email',
      verifyUrl
    ),

  verifyEmail: (name, verifyUrl) =>
    wrapper(
      `Verify your email`,
      `<p>Hi ${name}, please confirm your email address to finish setting up your account.</p>`,
      'Verify Email',
      verifyUrl
    ),

  resetPasswordEmail: (name, resetUrl) =>
    wrapper(
      `Reset your password`,
      `<p>Hi ${name}, we received a request to reset your password. This link expires shortly — if you didn't request this, you can ignore this email.</p>`,
      'Reset Password',
      resetUrl
    ),

  highCompatibilityInterestEmail: (ownerName, tenantName, listingTitle, score, listingUrl) =>
    wrapper(
      `Strong match on "${listingTitle}"`,
      `<p>Hi ${ownerName}, <strong>${tenantName}</strong> just expressed interest in your listing "${listingTitle}" with an AI compatibility score of <strong>${score}/100</strong>. This is a strong potential match — take a look and respond soon.</p>`,
      'View Interest',
      listingUrl
    ),

  interestAcceptedEmail: (tenantName, listingTitle, chatUrl) =>
    wrapper(
      `Your interest was accepted!`,
      `<p>Hi ${tenantName}, great news — your interest in "${listingTitle}" was accepted by the owner. You can now chat directly to sort out the details.</p>`,
      'Open Chat',
      chatUrl
    ),

  interestRejectedEmail: (tenantName, listingTitle) =>
    wrapper(
      `Update on your interest`,
      `<p>Hi ${tenantName}, unfortunately the owner of "${listingTitle}" has declined your interest request. Don't worry — browse similar listings that match your preferences.</p>`
    ),
};
