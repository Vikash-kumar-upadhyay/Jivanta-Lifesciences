const nodemailer = require("nodemailer");

// ======================================================
// JIVANTA LIFESCIENCES EMAIL TRANSPORTER
// ======================================================

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// ======================================================
// VERIFY EMAIL CONNECTION
// ======================================================

const verifyEmailConnection = async () => {
  try {
    await transporter.verify();

    console.log("Email service connected successfully");
    console.log(`Email account: ${process.env.MAIL_USER}`);
  } catch (error) {
    console.error("Email service connection failed:");
    console.error(error.message);
  }
};

module.exports = {
  transporter,
  verifyEmailConnection,
};