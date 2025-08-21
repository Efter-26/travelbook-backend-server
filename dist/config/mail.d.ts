import nodemailer from "nodemailer";
export declare const mailer: nodemailer.Transporter<import("nodemailer/lib/smtp-transport/index.js").SentMessageInfo, import("nodemailer/lib/smtp-transport/index.js").Options>;
export declare const sendMail: (opts: {
    to: string;
    subject: string;
    html: string;
}) => Promise<import("nodemailer/lib/smtp-transport/index.js").SentMessageInfo>;
export declare const sendBookingConfirmationEmail: (booking: any) => Promise<import("nodemailer/lib/smtp-transport/index.js").SentMessageInfo>;
export declare const sendPasswordResetEmail: (email: string, resetToken: string) => Promise<import("nodemailer/lib/smtp-transport/index.js").SentMessageInfo>;
export declare const sendEmailVerificationEmail: (email: string, verificationToken: string) => Promise<import("nodemailer/lib/smtp-transport/index.js").SentMessageInfo>;
//# sourceMappingURL=mail.d.ts.map