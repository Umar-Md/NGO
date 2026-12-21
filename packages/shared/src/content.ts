import { z } from "zod";

export const contentKinds = [
  "announcement",
  "event",
  "press-release",
  "publication",
  "archive",
  "gallery",
  "leadership",
  "representative",
  "office",
  "partner",
  "policy",
  "book",
  "directory-link",
] as const;
export const contentLabels: Record<(typeof contentKinds)[number], string> = {
  announcement: "Announcements",
  event: "Events & campaigns",
  "press-release": "Press releases",
  publication: "Publications",
  archive: "Archives",
  gallery: "Gallery",
  leadership: "Leadership & advisors",
  representative: "Public representatives",
  office: "Offices",
  partner: "Partners",
  policy: "Approved policies",
  book: "Books & reading",
  "directory-link": "NGO directory links",
};
// Local public files or HTTPS resources only. Reject executable and protocol-relative URLs.
export const resourceUrl = z
  .string()
  .max(1500)
  .refine(
    (value) =>
      !value ||
      (/^\/(?:images|downloads)\/[a-zA-Z0-9_./-]+$/.test(value) &&
        !value.includes("..")) ||
      (() => {
        try {
          const url = new URL(value);
          return url.protocol === "https:" && !url.username && !url.password;
        } catch {
          return false;
        }
      })(),
    "Use an HTTPS URL or a local /images/ or /downloads/ file.",
  );
export const contentDetailsSchema = z
  .object({
    body: z.string().trim().min(1).max(6000),
    summary: z.string().trim().max(300).default(""),
    imageUrl: resourceUrl.default(""),
    linkUrl: resourceUrl.default(""),
    date: z
      .string()
      .refine(
        (v) =>
          !v ||
          (/^\d{4}-\d{2}-\d{2}$/.test(v) &&
            Number.isFinite(Date.parse(`${v}T00:00:00Z`)) &&
            new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) === v),
        "Use a valid calendar date.",
      )
      .default(""),
    country: z.string().trim().max(80).default(""),
    state: z.string().trim().max(100).default(""),
    district: z.string().trim().max(100).default(""),
    role: z.string().trim().max(100).default(""),
    memberReference: z.string().trim().max(100).default(""),
    tag: z.string().trim().max(60).default(""),
    publicationConsent: z.boolean().default(false),
  })
  .strict();
export const contentSchema = z
  .object({
    kind: z.enum(contentKinds),
    title: z.string().trim().min(2).max(180),
    published: z.boolean(),
    details: contentDetailsSchema,
  })
  .strict()
  .superRefine((value, ctx) => {
    if (
      value.published &&
      ["gallery", "leadership", "representative"].includes(value.kind) &&
      !value.details.publicationConsent
    )
      ctx.addIssue({
        code: "custom",
        path: ["details", "publicationConsent"],
        message:
          "Confirm permission to publish identifiable people or personal details.",
      });
  });
export type ContentEntry = z.infer<typeof contentSchema> & {
  id: string;
  createdAt: string;
};
export type ContentPage = {
  items: ContentEntry[];
  total: number;
  page: number;
  pageSize: number;
};
export const memberAlertSchema = z
  .object({
    subject: z.string().trim().min(5).max(150),
    description: z.string().trim().min(10).max(1500),
    urgency: z.enum(["STANDARD", "URGENT"]),
    safeToCall: z.boolean(),
    consent: z.literal(true),
  })
  .strict();
