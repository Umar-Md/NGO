import "./config";
import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import pinoHttp from "pino-http";
import { config } from "./config";
import { requests } from "./routes/requests";
import { admin } from "./routes/admin";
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
app.use(express.json({ limit: "16kb" }));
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
