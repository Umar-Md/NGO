import { z } from "zod";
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
