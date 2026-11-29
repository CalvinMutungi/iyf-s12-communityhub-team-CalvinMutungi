const express = require("express");
const authRoutes = require("./routes/auth");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "communityhub-backend" });
});

app.use("/api/auth", authRoutes);

module.exports = app;
