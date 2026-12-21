import { Router } from "express";
import { z } from "zod";
import { contentKinds, contentDetailsSchema, contentSchema } from "@pv/shared";
import { db } from "../db";
import type { Prisma } from "@prisma/client";

export const content = Router();
// This router is mounted only after the administrator session middleware.
export const adminContent = Router();
const querySchema = z
  .object({
    kind: z.enum(contentKinds).optional(),
    page: z.coerce.number().int().min(1).max(10000).default(1),
    search: z.string().trim().max(100).default(""),
    country: z.string().trim().max(80).default(""),
    state: z.string().trim().max(100).default(""),
    tag: z.string().trim().max(60).default(""),
  })
  .strict();
export function presentContent(row: {
  id: string;
  kind: string;
  title: string;
  body: string;
  published: boolean;
  createdAt: Date;
}) {
  let details;
  try {
    details = contentDetailsSchema.parse(JSON.parse(row.body));
  } catch {
    details = contentDetailsSchema.parse({
      body: row.body || "Details will be published here.",
    });
  }
  return {
    id: row.id,
    kind: row.kind,
    title: row.title,
    published: row.published,
    createdAt: row.createdAt,
    details,
  };
}
async function listing(rawQuery: unknown, onlyPublished: boolean) {
  const q = querySchema.parse(rawQuery);
  const where: Prisma.ContentWhereInput = {
    ...(onlyPublished ? { published: true } : {}),
    kind: q.kind || { in: [...contentKinds] },
  };
  const filters: Prisma.ContentWhereInput[] = [];
  if (q.search)
    filters.push({
      OR: [
        { title: { contains: q.search, mode: "insensitive" } },
        { body: { contains: q.search, mode: "insensitive" } },
      ],
    });
  for (const field of ["country", "state", "tag"] as const)
    if (q[field])
      filters.push({
        body: {
          contains: JSON.stringify({ [field]: q[field] }).slice(1, -1),
          mode: "insensitive",
        },
      });
  if (filters.length) where.AND = filters;
  const pageSize = 24;
  const [rows, total] = await Promise.all([
    db.content.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (q.page - 1) * pageSize,
      take: pageSize,
    }),
    db.content.count({ where }),
  ]);
  return { items: rows.map(presentContent), total, page: q.page, pageSize };
}
content.get("/", async (req, res) => {
  const q = querySchema.safeParse(req.query);
  if (!q.success) {
    res.status(400).json({ error: "Invalid content filters." });
    return;
  }
  res.set("Cache-Control", "no-store").json(await listing(q.data, true));
});
adminContent.get("/", async (req, res) => {
  const q = querySchema.safeParse(req.query);
  if (!q.success) {
    res.status(400).json({ error: "Invalid content filters." });
    return;
  }
  res.json(await listing(q.data, false));
});
adminContent.post("/", async (req, res) => {
  const p = contentSchema.safeParse(req.body);
  if (!p.success) {
    res.status(400).json({ error: p.error.issues[0].message });
    return;
  }
  const { details, ...entry } = p.data;
  const row = await db.content.create({
    data: { ...entry, body: JSON.stringify(details) },
  });
  res.status(201).json(presentContent(row));
});
adminContent.patch("/:id", async (req, res) => {
  const p = contentSchema.safeParse(req.body);
  if (!p.success) {
    res.status(400).json({ error: p.error.issues[0].message });
    return;
  }
  const id = String(req.params.id);
  if (!(await db.content.findUnique({ where: { id } }))) {
    res.sendStatus(404);
    return;
  }
  const { details, ...entry } = p.data;
  res.json(
    presentContent(
      await db.content.update({
        where: { id },
        data: { ...entry, body: JSON.stringify(details) },
      }),
    ),
  );
});
