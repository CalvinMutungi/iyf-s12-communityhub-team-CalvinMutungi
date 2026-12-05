require("dotenv").config();
const app = require("./src/week10App");

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

app.listen(PORT, () => {
  console.log(`Week 10 API running on http://localhost:${PORT} (${NODE_ENV})`);
});
