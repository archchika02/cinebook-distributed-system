import express from "express";
import { env } from "./config/env.js";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "auth-service", status: "UP" });
});

app.listen(env.port, () => {
  console.log(`Auth Service running on port ${env.port}`);
});
