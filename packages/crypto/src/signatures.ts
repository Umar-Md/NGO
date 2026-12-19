import { ml_dsa65 } from "@noble/post-quantum/ml-dsa.js";
import { slh_dsa_sha2_128s } from "@noble/post-quantum/slh-dsa.js";
import { ed25519 } from "@noble/curves/ed25519.js";
import { randomBytes } from "node:crypto";
export const registry = {
  session: "Ed25519+ML-DSA-65/v1",
  archive: "SLH-DSA-SHA2-128s/v1",
} as const;
export function signingKey() {
  const pq = ml_dsa65.keygen();
  const classical = randomBytes(32);
  return { pq, classical, publicKey: ed25519.getPublicKey(classical) };
}
export function sign(message: Uint8Array, k: ReturnType<typeof signingKey>) {
  return {
    pq: ml_dsa65.sign(message, k.pq.secretKey),
    classical: ed25519.sign(message, k.classical),
  };
}
export function verify(
  message: Uint8Array,
  s: ReturnType<typeof sign>,
  k: ReturnType<typeof signingKey>,
) {
  try {
    return (
      ml_dsa65.verify(s.pq, message, k.pq.publicKey) &&
      ed25519.verify(s.classical, message, k.publicKey)
    );
  } catch {
    return false;
  }
}
export const archive = slh_dsa_sha2_128s;
