import { Router } from "express";
import { randomUUID } from "node:crypto";
import { requestSchema } from "@pv/shared";
import { decodeKey, seal } from "@pv/crypto";
import { db } from "../db";
import { config } from "../config";
const keys = (JSON.parse(config.PII_KEYRING) as string[]).map(decodeKey);
if (!keys.length) throw Error("No encryption key");
export const requests = Router();
requests.post("/", async (req, res) => {
  const parsed = requestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const id = randomUUID();
  await db.request.create({
    data: {
      id,
      kind: parsed.data.kind,
      encrypted: seal(JSON.stringify(parsed.data), keys[0], id),
    },
  });
  res.status(201).json({ id });
});
