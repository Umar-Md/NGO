import { expect, test } from "vitest";
import {
  contentSchema,
  contentDetailsSchema,
  resourceUrl,
  memberAlertSchema,
} from "./content";
import { requestSchema, requestTopics } from "./index";
const entry = {
  kind: "representative",
  title: "Test representative",
  published: false,
  details: {
    body: "Approved public profile",
    country: "India",
    state: "Telangana",
  },
};
test("personal profiles can be drafted privately and require permission before publication", () => {
  expect(contentSchema.safeParse(entry).success).toBe(true);
  expect(contentSchema.safeParse({ ...entry, published: true }).success).toBe(
    false,
  );
  expect(
    contentSchema.safeParse({
      ...entry,
      published: true,
      details: { ...entry.details, publicationConsent: true },
    }).success,
  ).toBe(true);
});
test("gallery images also require publication permission", () => {
  expect(
    contentSchema.safeParse({ ...entry, kind: "gallery", published: true })
      .success,
  ).toBe(false);
});
test("resource URLs allow public HTTPS/local assets and reject executable or traversing URLs", () => {
  for (const url of [
    "https://example.invalid/guide.pdf",
    "/downloads/guide.txt",
    "/images/photo.jpg",
    "",
  ])
    expect(resourceUrl.safeParse(url).success).toBe(true);
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,test",
    "//example.invalid",
    "http://example.invalid",
    "/downloads/../.env",
    "https://name:password@example.invalid/",
  ])
    expect(resourceUrl.safeParse(url).success).toBe(false);
});
test("invalid event dates are validation failures rather than server errors", () => {
  for (const date of ["2026-99-99", "2026-02-30", "not-a-date"])
    expect(
      contentDetailsSchema.safeParse({ body: "Event", date }).success,
    ).toBe(false);
  expect(
    contentDetailsSchema.safeParse({ body: "Event", date: "2026-12-21" })
      .success,
  ).toBe(true);
});
test("member alerts require consent and cannot inject a member ID", () => {
  const alert = {
    subject: "Welfare concern",
    description: "Please review this concern",
    urgency: "URGENT",
    safeToCall: false,
    consent: true,
  };
  expect(memberAlertSchema.safeParse(alert).success).toBe(true);
  expect(
    memberAlertSchema.safeParse({ ...alert, memberId: "victim" }).success,
  ).toBe(false);
  expect(
    memberAlertSchema.safeParse({ ...alert, consent: false }).success,
  ).toBe(false);
});
test("document issue categories and anonymised case-study fields are validated", () => {
  const report = {
    kind: "case-study",
    phone: "9876543210",
    language: "English",
    state: "Delhi",
    district: "East Delhi",
    topic: "Disability access and welfare",
    description: "An anonymised access issue.",
    safeToCall: false,
    contactMethod: "SMS",
    consent: true,
    studyTitle: "Public access barriers",
    observations: "Access could be improved",
    recommendations: "Review local access arrangements",
  };
  expect(requestSchema.safeParse(report).success).toBe(true);
  expect(requestSchema.safeParse({ ...report, observations: "" }).success).toBe(
    false,
  );
  expect(
    requestSchema.safeParse({ ...report, kind: "member-alert" }).success,
  ).toBe(false);
  expect(requestTopics).toContain("Bonded labour");
  expect(requestTopics).toContain("Tax compliance grievances");
});
