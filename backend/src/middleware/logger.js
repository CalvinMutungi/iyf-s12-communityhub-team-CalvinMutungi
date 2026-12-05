const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../../logs");
const logFile = path.join(logDir, "requests.log");

function logger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();
  req.requestTime = timestamp;

  res.on("finish", () => {
    const durationMs = Date.now() - start;
    const line = `${timestamp} ${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs}ms\n`;
    console.log(line.trim());

    try {
      fs.mkdirSync(logDir, { recursive: true });
      fs.appendFileSync(logFile, line, "utf-8");
    } catch {
      // Ignore file-write errors in restricted environments
    }
  });

  next();
}

module.exports = logger;
