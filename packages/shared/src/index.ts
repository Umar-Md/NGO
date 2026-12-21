import { z } from "zod";
export const membershipPlans = {
  DISTRICT: { name: "District Community Membership", amount: 200000 },
  STATE: { name: "State Impact Membership", amount: 500000 },
} as const;
export const donorSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),
    phone: z.string().regex(/^[6-9]\d{9}$/),
    email: z
      .string()
      .trim()
      .email()
      .max(254)
      .transform((v) => v.toLowerCase()),
    occupation: z.string().trim().min(2).max(120),
    message: z.string().trim().max(600).default(""),
    consent: z.literal(true),
  })
  .strict();
export const donationSchema = donorSchema.extend({
  amount: z.number().int().min(100).max(10000000),
});
export const memberSchema = donorSchema.omit({ message: true }).extend({
  password: z.string().min(12).max(128),
  plan: z.enum(["DISTRICT", "STATE"]),
  state: z.string().trim().min(2).max(100),
  district: z.string().trim().min(2).max(100),
});
export const requestSchema = z
  .object({
    kind: z.enum(["help", "contact", "volunteer", "partner", "membership"]),
    name: z.string().max(100).optional(),
    phone: z.string().regex(/^\d{10}$/),
    language: z.enum(["English", "Hindi", "Telugu", "Urdu"]),
    state: z.string().min(1).max(100),
    district: z.string().min(1).max(100),
    topic: z.enum([
      "Human rights violations",
      "Police-related issues",
      "FIR-related issues",
      "Women's rights",
      "Child protection",
      "Senior citizen issues",
      "Labour and employment issues",
      "RTI-related assistance",
      "Free legal aid",
      "Government schemes",
      "Other issues",
    ]),
    description: z.string().min(1).max(600),
    safeToCall: z.boolean(),
    safeTime: z.string().max(100).optional(),
    contactMethod: z.enum(["Phone call", "SMS", "WhatsApp"]),
    consent: z.literal(true),
  })
  .strict();
