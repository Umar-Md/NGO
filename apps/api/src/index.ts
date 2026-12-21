import "./config";
import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import pinoHttp from "pino-http";
import { config } from "./config";
import { requests } from "./routes/requests";
import { admin } from "./routes/admin";
import { members } from "./routes/members";
import { contributions } from "./routes/contributions";
import { content } from "./routes/content";
import { settlePayment, validSignature } from "./support";
const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(
  pinoHttp({
    redact: [
      "req.headers.cookie",
      "req.headers.authorization",
      "res.headers.set-cookie",
    ],
  }),
);
app.use(rateLimit({ windowMs: 60000, limit: 60 }));
app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json", limit: "64kb" }),
  async (req, res) => {
    if (
      !config.RAZORPAY_WEBHOOK_SECRET ||
      !Buffer.isBuffer(req.body) ||
      !validSignature(
        req.body,
        req.get("x-razorpay-signature"),
        config.RAZORPAY_WEBHOOK_SECRET,
      )
    ) {
      res.sendStatus(403);
      return;
    }
    const event = JSON.parse(req.body.toString());
    const payment = event.payload?.payment?.entity;
    if (
      event.event === "payment.captured" &&
      typeof payment?.order_id === "string" &&
      typeof payment?.id === "string"
    ) {
      await settlePayment(payment.order_id, payment.id);
    }
    res.sendStatus(200);
  },
);
app.use(express.json({ limit: "64kb" }));
app.use(cookieParser());
app.use((req, res, next) => {
  if (
    !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
    (req.get("origin") !== config.PUBLIC_ORIGIN || !req.is("application/json"))
  ) {
    res.sendStatus(403);
    return;
  }
  next();
});
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/requests", requests);
app.use("/api/admin", admin);
app.use("/api/members", members);
app.use("/api/contributions", contributions);
app.use("/api/content", content);
app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    res.status(500).json({ error: "Request failed" });
  },
);
app.listen(4000, "127.0.0.1");
