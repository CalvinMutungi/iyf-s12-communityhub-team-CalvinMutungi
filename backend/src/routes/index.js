const express = require("express");
const router = express.Router();
const postsRoutes = require("./posts");
const usersRoutes = require("./users");

router.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

router.get("/time", (req, res) => {
  res.json({ time: new Date().toISOString(), requestTime: req.requestTime });
});

router.use("/posts", postsRoutes);
router.use("/users", usersRoutes);

module.exports = router;
