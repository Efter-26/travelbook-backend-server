import twilio from "twilio";
import { env } from "./env.js";

const client = twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);

export const sendSMS = async (to: string, body: string) => {
  if (!env.TWILIO_ACCOUNT_SID || !env.TWILIO_AUTH_TOKEN || !env.TWILIO_FROM) {
    console.warn("Twilio not configured; skipping SMS send");
    return;
  }
  await client.messages.create({ from: env.TWILIO_FROM, to, body });
};

export const sendBookingSMS = async (booking: any) => {
  const { bookingNumber, type, contactInfo } = booking;
  
  const message = `Your ${type} booking (${bookingNumber}) has been confirmed! Check your email for details. - Travel Booking Team`;
  
  return sendSMS(contactInfo.phone, message);
};

export const sendCheckInReminderSMS = async (booking: any) => {
  const { bookingNumber, type, contactInfo } = booking;
  
  const message = `Reminder: Your ${type} booking (${bookingNumber}) is tomorrow! Safe travels! - Travel Booking Team`;
  
  return sendSMS(contactInfo.phone, message);
};
