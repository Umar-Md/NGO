import { afterAll, beforeAll, beforeEach, expect, test, vi } from "vitest";
import express from "express";
import cookieParser from "cookie-parser";
import type { Server } from "node:http";
const mock = vi.hoisted(() => ({
  findMany: vi.fn(),
  count: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  content: vi.fn(),
  session: vi.fn(),
  admin: vi.fn(),
}));
vi.mock("../config", () => ({
  config: { PII_KEYRING: '["test"]', NODE_ENV: "test" },
}));
vi.mock("@pv/crypto", () => ({
  decodeKey: () => new Uint8Array(),
  open: vi.fn(),
  seal: vi.fn(),
}));
vi.mock("../support", () => ({ decrypt: vi.fn() }));
vi.mock("../db", () => ({
  db: {
    content: {
      findMany: mock.findMany,
      count: mock.count,
      create: mock.create,
      update: mock.update,
      findUnique: mock.content,
    },
    session: { findUnique: mock.session },
    admin: { findUnique: mock.admin },
  },
}));
import { content } from "./content";
import { admin } from "./admin";
let server: Server, base: string;
const payload = {
  kind: "announcement",
  title: "Test announcement",
  published: false,
  details: { body: "Draft announcement" },
};
const row = {
  id: "entry",
  kind: "announcement",
  title: "Test announcement",
  published: false,
  body: JSON.stringify({ body: "Draft announcement" }),
  createdAt: new Date(),
};
beforeAll(async () => {
  const app = express();
  app.use(express.json(), cookieParser());
  app.use("/content", content);
  app.use("/admin", admin);
  server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
});
afterAll(() => {
  server?.closeAllConnections();
  server?.close();
});
beforeEach(() => {
  vi.resetAllMocks();
  mock.findMany.mockResolvedValue([]);
  mock.count.mockResolvedValue(0);
  mock.session.mockResolvedValue({
    adminId: "admin",
    expiresAt: new Date(Date.now() + 60000),
  });
  mock.admin.mockResolvedValue({ id: "admin", role: "ADMIN" });
  mock.content.mockResolvedValue(row);
  mock.create.mockImplementation(async ({ data }) => ({ ...row, ...data }));
  mock.update.mockImplementation(async ({ data }) => ({ ...row, ...data }));
});
async function request(
  path: string,
  body?: unknown,
  authorised = true,
  method = "POST",
) {
  return fetch(base + path, {
    method: body === undefined ? "GET" : method,
    headers: {
      "Content-Type": "application/json",
      ...(authorised ? { Cookie: `pv_session=${"a".repeat(64)}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
}
test("public listings query published records only and paginate", async () => {
  const response = await request("/content?kind=event&page=2");
  expect(response.status).toBe(200);
  expect(mock.findMany).toHaveBeenCalledWith(
    expect.objectContaining({
      where: { published: true, kind: "event" },
      skip: 24,
      take: 24,
    }),
  );
});
test("the public API cannot request drafts or arbitrary content kinds", async () => {
  expect((await request("/content?published=false")).status).toBe(400);
  expect((await request("/content?kind=private-member")).status).toBe(400);
  expect(mock.findMany).not.toHaveBeenCalled();
});
test("directory filters use approved public content rather than private member records", async () => {
  expect(
    (
      await request(
        "/content?kind=representative&country=India&state=Delhi&search=Alex",
      )
    ).status,
  ).toBe(200);
  expect(mock.findMany.mock.calls[0][0].where).toMatchObject({
    published: true,
    kind: "representative",
    AND: expect.any(Array),
  });
});
test("unauthenticated visitors cannot read drafts or publish content", async () => {
  expect((await request("/admin/content", undefined, false)).status).toBe(401);
  expect((await request("/admin/content", payload, false)).status).toBe(401);
  expect(mock.create).not.toHaveBeenCalled();
});
test("expired sessions and non-admin roles cannot publish", async () => {
  mock.session.mockResolvedValueOnce({
    adminId: "admin",
    expiresAt: new Date(0),
  });
  expect((await request("/admin/content", payload)).status).toBe(401);
  mock.admin.mockResolvedValueOnce({ id: "reader", role: "READER" });
  expect((await request("/admin/content", payload)).status).toBe(403);
});
test("an administrator can save a draft and later unpublish an entry", async () => {
  const created = await request("/admin/content", payload);
  expect(created.status).toBe(201);
  expect((await created.json()).published).toBe(false);
  const changed = await request(
    "/admin/content/entry",
    { ...payload, published: false },
    true,
    "PATCH",
  );
  expect(changed.status).toBe(200);
  expect(mock.update.mock.calls[0][0].data.published).toBe(false);
});
test("an administrator cannot publish a personal profile without publication permission", async () => {
  expect(
    (
      await request("/admin/content", {
        ...payload,
        kind: "representative",
        published: true,
      })
    ).status,
  ).toBe(400);
  expect(mock.create).not.toHaveBeenCalled();
});
test("approved publications preserve the resource URL", async () => {
  const response = await request("/admin/content", {
    ...payload,
    kind: "publication",
    published: true,
    details: { body: "Approved guide", linkUrl: "/downloads/guide.txt" },
  });
  expect(response.status).toBe(201);
  expect((await response.json()).details.linkUrl).toBe("/downloads/guide.txt");
});
