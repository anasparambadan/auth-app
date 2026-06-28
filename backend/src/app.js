import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.route.js";

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API running" });
});

export default app;