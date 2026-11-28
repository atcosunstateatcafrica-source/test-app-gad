// TypeScript auth settings for the naira-pay-demo fixture (GAD-006: session, lockout, password length).
import { IsString, MinLength } from "class-validator";
import * as Joi from "joi";
import session from "express-session";
import { JwtModule } from "@nestjs/jwt";

// --- violations ---

export const PASSWORD_MIN_LENGTH = 8;  // gad-expect: GAD-006 T3
export const MAX_LOGIN_ATTEMPTS = 20;  // gad-expect: GAD-006 T3
export const SESSION_IDLE_TIMEOUT = 3600;  // gad-expect: GAD-006 T3

export class SetPasswordDto {
  @IsString()
  @MinLength(8)  // gad-expect: GAD-006 T3
  password!: string;
}

export const configuration = () => ({
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "24h",  // gad-expect: GAD-006 T3
    persistentLoginExpiresIn: process.env.JWT_PERSISTENT_LOGIN_EXPIRES_IN ?? "30d",  // gad-expect: GAD-006 T3
  },
});

export const envSchema = Joi.object({
  JWT_EXPIRES_IN: Joi.string().default("8h"),  // gad-expect: GAD-006 T3
  password: Joi.string().min(8).required(),  // gad-expect: GAD-006 T3
});

export const jwtModule = JwtModule.register({
  secret: process.env.JWT_SECRET,
  signOptions: { expiresIn: 86400 },  // gad-expect: GAD-006 T3
});

export const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET as string,
  cookie: { maxAge: 86400000 },  // gad-expect: GAD-006 T3
});

// --- compliant lookalikes: within limits, or not a login/session setting ---

export const MIN_PASSWORD_LENGTH = 12;
export const MAX_FAILED_LOGINS = 5;
export const OTP_MAX_ATTEMPTS = 20;  // one-time codes, not password lockout
export const MAX_UPLOAD_ATTEMPTS = 50;

export class ResetPasswordDto {
  @MinLength(12)
  newPassword!: string;

  @MinLength(2)
  firstName!: string;
}

export const safeConfiguration = () => ({
  jwt: {
    expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    refreshExpiresIn: "7d",  // refresh token: long-lived by design, the access token stays short
    inviteTokenExpiresIn: "10m",
  },
  cache: { cacheTtl: "1h", requestTimeout: "2h" },  // not a session
});

export const safeSchema = Joi.object({
  password: Joi.string().min(12).required(),
  username: Joi.string().min(3).required(),
  JWT_EXPIRES_IN: Joi.string().default("15m"),
});

export const safeJwtModule = JwtModule.register({ signOptions: { expiresIn: 900 } });
export const safeSession = session({ secret: process.env.SESSION_SECRET as string, cookie: { maxAge: 900000 } });
