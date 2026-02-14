const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail
    pass: process.env.EMAIL_PASS  // App Password (NOT your Gmail password)
  }
});

/**
 * Sends a beautiful verification email to the user.
 */
module.exports = async function sendVerificationEmail(to, name, verificationUrl) {
  const html = `
    <div style="font-family:Arial, sans-serif; padding:20px; background:#f9f9f9; color:#333;">
      <h2 style="color:#4a90e2;">Welcome to <span style="color:#111;">MADE</span>, ${name} 👋</h2>
      <p>Thank you for signing up! Please verify your email to continue.</p>
      <a href="${verificationUrl}" 
         style="display:inline-block; margin-top:15px; padding:12px 20px; background:#4a90e2; color:#fff; text-decoration:none; border-radius:6px;">
        ✅ Verify Email
      </a>
      <p style="margin-top:20px; font-size:13px; color:#666;">
        This link will expire in 1 hour. If you did not request this, you can safely ignore this email.
      </p>
      <p style="font-size:12px; color:#aaa;">— MADE Team</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"MADE Support" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Verify your email address",
    html
  });
};
