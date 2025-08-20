import nodemailer from "nodemailer";
import { env } from "./env.js";

export const mailer = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
});

export const sendMail = async (opts: { to: string; subject: string; html: string; }) => {
  return mailer.sendMail({ from: env.MAIL_FROM, ...opts });
};

export const sendBookingConfirmationEmail = async (booking: any) => {
  const { customer, bookingNumber, type, totalAmount, contactInfo } = booking;
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2c3e50;">Booking Confirmation</h2>
      <p>Dear ${contactInfo.name},</p>
      <p>Your booking has been confirmed successfully!</p>
      
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3>Booking Details:</h3>
        <p><strong>Booking Number:</strong> ${bookingNumber}</p>
        <p><strong>Type:</strong> ${type}</p>
        <p><strong>Total Amount:</strong> $${totalAmount}</p>
        <p><strong>Status:</strong> Confirmed</p>
      </div>
      
      <p>Thank you for choosing our travel platform!</p>
      <p>Best regards,<br>Travel Booking Team</p>
    </div>
  `;

  return sendMail({
    to: contactInfo.email,
    subject: `Booking Confirmation - ${bookingNumber}`,
    html
  });
};

export const sendPasswordResetEmail = async (email: string, resetToken: string) => {
  const resetUrl = `${env.CLIENT_ORIGIN}/reset-password?token=${resetToken}`;
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2c3e50;">Password Reset Request</h2>
      <p>You requested a password reset for your account.</p>
      <p>Click the link below to reset your password:</p>
      <a href="${resetUrl}" style="background-color: #3498db; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; margin: 20px 0;">
        Reset Password
      </a>
      <p>If you didn't request this, please ignore this email.</p>
      <p>This link will expire in 1 hour.</p>
    </div>
  `;

  return sendMail({
    to: email,
    subject: 'Password Reset Request',
    html
  });
};

export const sendEmailVerificationEmail = async (email: string, verificationToken: string) => {
  const verifyUrl = `${env.CLIENT_ORIGIN}/verify-email?token=${verificationToken}`;
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2c3e50;">Email Verification</h2>
      <p>Please verify your email address by clicking the link below:</p>
      <a href="${verifyUrl}" style="background-color: #27ae60; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; margin: 20px 0;">
        Verify Email
      </a>
      <p>If you didn't create an account, please ignore this email.</p>
    </div>
  `;

  return sendMail({
    to: email,
    subject: 'Email Verification',
    html
  });
};