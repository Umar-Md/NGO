import "../src/config";
import { config } from "../src/config";
import { db } from "../src/db";
import argon2 from "argon2";
import { authenticator } from "otplib";
const email = process.env.ADMIN_EMAIL,
  password = process.env.ADMIN_PASSWORD;
if (!email || !password || password.length < 16)
  throw Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (16+ characters)");
const secret = authenticator.generateSecret();
await db.admin.create({
  data: {
    email,
    passwordHash: await argon2.hash(password + config.PASSWORD_PEPPER, {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    }),
    totpSecret: secret,
  },
});
console.log("Enroll TOTP secret securely:", secret);
await db.$disconnect();
