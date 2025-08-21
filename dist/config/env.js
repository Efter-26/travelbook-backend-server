import dotenv from "dotenv";
dotenv.config();
export const env = {
    PORT: Number(process.env.PORT || 4000),
    NODE_ENV: process.env.NODE_ENV || "development",
    CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:3000",
    MONGO_URI: process.env.MONGO_URI || "",
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || "dev_access",
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "dev_refresh",
    JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES || "15m",
    JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES || "30d",
    SMTP_HOST: process.env.SMTP_HOST || "",
    SMTP_PORT: Number(process.env.SMTP_PORT || 2525),
    SMTP_USER: process.env.SMTP_USER || "",
    SMTP_PASS: process.env.SMTP_PASS || "",
    MAIL_FROM: process.env.MAIL_FROM || "Travel <no-reply@travel.com>",
    TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID || "",
    TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN || "",
    TWILIO_FROM: process.env.TWILIO_FROM || ""
};
//# sourceMappingURL=env.js.map