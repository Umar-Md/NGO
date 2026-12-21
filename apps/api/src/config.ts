import dotenv from "dotenv";
import { resolve } from "node:path";
import { z } from "zod";
dotenv.config({ path: resolve(process.cwd(), "../../.env") });
dotenv.config();
export const config = z
  .object({
    DATABASE_URL: z.string().min(1),
    PII_KEYRING: z.string().min(1),
    PUBLIC_ORIGIN: z.string().url(),
    PASSWORD_PEPPER: z.string().min(32),
    NODE_ENV: z.string().default("development"),
    RAZORPAY_KEY_ID: z.string().optional(),
    RAZORPAY_KEY_SECRET: z.string().optional(),
    RAZORPAY_WEBHOOK_SECRET: z.string().optional(),
  })
  .parse(process.env);
