import express from "express";
import "dotenv/config";
import cors from "cors";
import { testEmailConfig } from "./utils/mailer";
const authRoutes = require("./routes/auth.route");
const emailRoutes = require("./routes/mail.route");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", emailRoutes);
app.use("/api/auth", authRoutes);

// Health check
app.get("/api/health-check", (req, res) => {
  res.json({ message: "Server working!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log("\n🚀 === SERVER STARTED ===");
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("📧 Real email service configured with Gmail");

  await testEmailConfig();

  console.log("🚀 === SERVER READY ===\n");
});
