import cors from "cors";
import express from "express";
import { env } from "./config/env.js";

export const app = express();

app.disable("x-powered-by");
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  }),
);
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});
