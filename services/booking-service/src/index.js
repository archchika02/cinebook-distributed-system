console.log("BOOT: index.js started");

import express from "express";
import { env } from "./config/env.js";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "booking-service", status: "UP" });
});

app.listen(env.port, () => {
  console.log(`Booking Service running on port ${env.port}`);
});
