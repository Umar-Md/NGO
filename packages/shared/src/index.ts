import { z } from "zod";
export const requestSchema = z
  .object({
    kind: z.enum(["help", "contact", "volunteer", "partner", "membership"]),
    name: z.string().max(100).optional(),
    phone: z.string().regex(/^\d{10}$/),
    language: z.enum(["English", "Hindi", "Telugu", "Urdu"]),
    area: z.string().min(1).max(100),
    topic: z.string().min(1).max(100),
    description: z.string().min(1).max(600),
    safeToCall: z.boolean(),
    safeTime: z.string().max(100).optional(),
    consent: z.literal(true),
  })
  .strict();
