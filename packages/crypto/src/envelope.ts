import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { x25519 } from "@noble/curves/ed25519.js";
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  hkdfSync,
  randomBytes,
} from "node:crypto";
export const algorithm = "X25519+ML-KEM-768/HKDF-SHA3-256/AES-256-GCM/v1";
export type Key = {
  id: string;
  pqPublic: Uint8Array;
  pqSecret: Uint8Array;
  xPublic: Uint8Array;
  xSecret: Uint8Array;
};
export function generateKey(id: string): Key {
  const pq = ml_kem768.keygen();
  const xSecret = randomBytes(32);
  return {
    id,
    pqPublic: pq.publicKey,
    pqSecret: pq.secretKey,
    xPublic: x25519.getPublicKey(xSecret),
    xSecret,
  };
}
const b = (x: Uint8Array) => Buffer.from(x).toString("base64");
const d = (x: string) => Buffer.from(x, "base64");
function derive(pq: Uint8Array, x: Uint8Array, salt: Buffer, aad: string) {
  const material = Buffer.concat([pq, x]);
  const info = createHash("sha3-256").update(aad).digest();
  try {
    return Buffer.from(hkdfSync("sha3-256", material, salt, info, 32));
  } finally {
    material.fill(0);
    info.fill(0);
    pq.fill(0);
    x.fill(0);
  }
}
export function seal(value: string, key: Key, context: string) {
  const kem = ml_kem768.encapsulate(key.pqPublic);
  const ephemeral = randomBytes(32);
  const ep = x25519.getPublicKey(ephemeral);
  const salt = randomBytes(32),
    iv = randomBytes(12);
  const aad = JSON.stringify([
    algorithm,
    key.id,
    context,
    b(kem.cipherText),
    b(ep),
  ]);
  const secret = derive(
    kem.sharedSecret,
    x25519.getSharedSecret(ephemeral, key.xPublic),
    salt,
    aad,
  );
  ephemeral.fill(0);
  try {
    const c = createCipheriv("aes-256-gcm", secret, iv);
    c.setAAD(Buffer.from(aad));
    const data = Buffer.concat([c.update(value, "utf8"), c.final()]);
    return {
      algorithm,
      kid: key.id,
      kem: b(kem.cipherText),
      ep: b(ep),
      salt: b(salt),
      iv: b(iv),
      tag: b(c.getAuthTag()),
      data: b(data),
    };
  } finally {
    secret.fill(0);
  }
}
export type Envelope = ReturnType<typeof seal>;
export function open(e: Envelope, keys: Key[], context: string) {
  if (e.algorithm !== algorithm) throw Error("Unsupported algorithm");
  const k = keys.find((k) => k.id === e.kid);
  if (!k) throw Error("Unknown key");
  const aad = JSON.stringify([algorithm, k.id, context, e.kem, e.ep]);
  const secret = derive(
    ml_kem768.decapsulate(d(e.kem), k.pqSecret),
    x25519.getSharedSecret(k.xSecret, d(e.ep)),
    d(e.salt),
    aad,
  );
  try {
    const c = createDecipheriv("aes-256-gcm", secret, d(e.iv));
    c.setAAD(Buffer.from(aad));
    c.setAuthTag(d(e.tag));
    return Buffer.concat([c.update(d(e.data)), c.final()]).toString("utf8");
  } finally {
    secret.fill(0);
  }
}
export function encodeKey(k: Key) {
  return JSON.stringify({
    ...k,
    pqPublic: b(k.pqPublic),
    pqSecret: b(k.pqSecret),
    xPublic: b(k.xPublic),
    xSecret: b(k.xSecret),
  });
}
export function decodeKey(raw: string): Key {
  const k = JSON.parse(raw);
  return {
    id: k.id,
    pqPublic: d(k.pqPublic),
    pqSecret: d(k.pqSecret),
    xPublic: d(k.xPublic),
    xSecret: d(k.xSecret),
  };
}
