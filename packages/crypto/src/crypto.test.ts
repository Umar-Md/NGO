import { test, expect } from "vitest";
import { generateKey, seal, open, signingKey, sign, verify } from "./index";
test("hybrid envelope and rotation", () => {
  const a = generateKey("v1"),
    b = generateKey("v2");
  const e = seal("private", a, "record");
  expect(open(e, [b, a], "record")).toBe("private");
  expect(() => open(e, [b], "record")).toThrow();
  expect(() => open(e, [a], "wrong")).toThrow();
});
test("hybrid signature rejects tampering", () => {
  const k = signingKey(),
    m = new TextEncoder().encode("receipt");
  const s = sign(m, k);
  expect(verify(m, s, k)).toBe(true);
  expect(verify(new Uint8Array([1]), s, k)).toBe(false);
});
