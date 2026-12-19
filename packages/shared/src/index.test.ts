import { expect, test } from "vitest";
import { requestSchema } from "./index";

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
