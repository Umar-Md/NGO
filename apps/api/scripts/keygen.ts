import { generateKey, encodeKey } from "@pv/crypto";
console.log(JSON.stringify([encodeKey(generateKey("pii-v1"))]));
