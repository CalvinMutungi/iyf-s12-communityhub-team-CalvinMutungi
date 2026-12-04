const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3004;
const logFilePath = path.join(__dirname, 'requests.log');

function requestLogger(req, res, next) {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const durationMs = Date.now() - startTime;
    const line = `[${timestamp}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)\n`;
    console.log(line.trim());
    fs.appendFile(logFilePath, line, (err) => {
      if (err) {
        console.error('Failed to write log:', err.message);
      }
    });
  });

  next();
}

app.use(requestLogger);

app.get('/', (req, res) => {
  res.json({ message: 'Day 4 logger active' });
});

app.get('/api/slow', (req, res) => {
  setTimeout(() => {
    res.json({ message: 'Delayed response completed' });
  }, 150);
});

app.listen(PORT, () => {
  console.log(`Day 4 Logger server running at http://localhost:${PORT}`);
});
