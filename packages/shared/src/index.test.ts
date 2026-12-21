import { expect, test } from "vitest";
import {
  requestSchema,
  memberSchema,
  donationSchema,
  membershipPlans,
} from "./index";

const request = {
  kind: "help",
  phone: "9876543210",
  language: "English",
  state: "Delhi",
  district: "East Delhi",
  topic: "Human rights violations",
  description: "I need guidance.",
  safeToCall: false,
  contactMethod: "SMS",
  consent: true,
};
const donor = {
  fullName: "Test Donor",
  phone: "9876543210",
  email: "DONOR@example.invalid",
  occupation: "Teacher",
  message: "For our community",
  consent: true,
};
test("validates and normalizes guest donations without an account", () => {
  const result = donationSchema.parse({ ...donor, amount: 125050 });
  expect(result.email).toBe("donor@example.invalid");
  expect(result.amount).toBe(125050);
});
test("rejects invalid amounts, missing donor information, false consent and forged member IDs", () => {
  for (const changes of [
    { amount: 0 },
    { amount: 100.5 },
    { amount: 10000001 },
    { occupation: "" },
    { email: "bad" },
    { phone: "123" },
    { consent: false },
    { memberId: "someone-else" },
  ]) {
    expect(
      donationSchema.safeParse({ ...donor, amount: 10000, ...changes }).success,
    ).toBe(false);
  }
});
test("enforces membership plans, contribution amounts and password requirements", () => {
  const { message, ...details } = donor;
  const member = {
    ...details,
    password: "a-long-test-password",
    plan: "DISTRICT",
    state: "Telangana",
    district: "Hyderabad",
  };
  expect(memberSchema.safeParse(member).success).toBe(true);
  expect(memberSchema.safeParse({ ...member, password: "short" }).success).toBe(
    false,
  );
  expect(memberSchema.safeParse({ ...member, plan: "FREE" }).success).toBe(
    false,
  );
  expect(membershipPlans.DISTRICT.amount).toBe(200000);
  expect(membershipPlans.STATE.amount).toBe(500000);
});

test("accepts a complete assistance request", () => {
  expect(requestSchema.safeParse(request).success).toBe(true);
});

test("rejects requests without consent or with an unsupported category", () => {
  expect(requestSchema.safeParse({ ...request, consent: false }).success).toBe(
    false,
  );
  expect(
    requestSchema.safeParse({ ...request, topic: "Unlisted category" }).success,
  ).toBe(false);
});
