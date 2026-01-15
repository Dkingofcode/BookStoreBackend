const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }

  async sendEmail(options) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html
      };

      await this.transporter.sendMail(mailOptions);
      logger.info(`Email sent to ${options.to}`);
    } catch (error) {
      logger.error('Email sending failed:', error);
      throw error;
    }
  }

  async sendVerificationEmail(email, token) {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${token}`;
    
    await this.sendEmail({
      to: email,
      subject: 'Email Verification - BookStore',
      html: `
        Email Verification
        Please click the link below to verify your email:
        Verify Email
        This link will expire in 24 hours.
      `
    });
  }

  async sendPasswordResetEmail(email, token) {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;
    
    await this.sendEmail({
      to: email,
      subject: 'Password Reset - BookStore',
      html: `
        Password Reset
        You requested a password reset. Click the link below:
        Reset Password
        This link will expire in 10 minutes.
        If you didn't request this, please ignore this email.
      `
    });
  }
}

module.exports = new EmailService();