import { z } from "zod";
export * from "./content";
export const requestKinds = [
  "help",
  "contact",
  "volunteer",
  "partner",
  "membership",
  "case-study",
] as const;
export const requestTopics = [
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
  "Environmental harm",
  "Consumer grievances",
  "Sexual violence and harassment",
  "Communal violence and discrimination",
  "Bonded labour",
  "Dowry-related issues",
  "Custodial violence and detention",
  "Suspicious or unnatural death",
  "Human trafficking",
  "Family disputes",
  "Land and housing disputes",
  "Education and scholarships",
  "Agriculture and livelihoods",
  "Industry and skill development",
  "SC/ST discrimination and atrocities",
  "Disability access and welfare",
  "Health and medical grievances",
  "Tax compliance grievances",
  "Public-sector and banking grievances",
  "Corruption and public accountability",
  "Disaster relief and compensation",
  "Minority and marginalised community welfare",
  "Prisoner welfare",
  "NRI-related assistance",
  "Food security and hunger relief",
  "Road safety and accident support",
  "Public-interest and service grievances",
  "Unauthorised collections and donation grievances",
  "Licensing and regulatory grievances",
  "Delayed cases and grievance follow-up",
  "Other issues",
] as const;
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
    kind: z.enum(requestKinds),
    name: z.string().max(100).optional(),
    phone: z.string().regex(/^\d{10}$/),
    language: z.enum(["English", "Hindi", "Telugu", "Urdu"]),
    state: z.string().min(1).max(100),
    district: z.string().min(1).max(100),
    topic: z.enum(requestTopics),
    studyTitle: z.string().trim().max(150).optional(),
    observations: z.string().trim().max(1000).optional(),
    actionTaken: z.string().trim().max(1000).optional(),
    recommendations: z.string().trim().max(1000).optional(),
    description: z.string().min(1).max(600),
    safeToCall: z.boolean(),
    safeTime: z.string().max(100).optional(),
    contactMethod: z.enum(["Phone call", "SMS", "WhatsApp"]),
    consent: z.literal(true),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (
      value.kind === "case-study" &&
      (!value.studyTitle || !value.observations || !value.recommendations)
    )
      ctx.addIssue({
        code: "custom",
        message: "Case studies need a title, observations and recommendations.",
      });
  });
