require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const scholarshipsRouter = require("./routes/scholarships");
const { seedIfEmpty } = require("./seed/runSeed");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/career_guidance_portal";

app.use(express.json({ limit: "1mb" }));

// Serve static frontend files from /public
app.use(express.static(path.join(__dirname, "public")));

// Health endpoint
app.get("/api/health", (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? "ok" : "degraded",
    database: dbReady ? "connected" : "disconnected"
  });
});

// Scholarship REST API
app.use("/api/scholarships", scholarshipsRouter);

// Error handler
app.use((err, req, res, next) => {
  if (err && err.name === "ValidationError") {
    const details = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({ error: "Validation failed", details });
  }
  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error." });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log(`Connected to MongoDB at ${MONGODB_URI}`);
    await seedIfEmpty();

    app.listen(PORT, () => {
      console.log(`Career Guidance & Scholarship Portal running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

startServer();
