const fs = require("fs");
const path = require("path");

fs.writeFileSync(path.join(__dirname, "output.txt"), "Hello, World!\n", "utf-8");

fs.readFile(path.join(__dirname, "hello.js"), "utf-8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err.message);
    return;
  }
  console.log("Async read bytes:", Buffer.byteLength(data, "utf-8"));
});

console.log("Joined path:", path.join(__dirname, "files", "data.json"));
console.log("Extension:", path.extname("photo.jpg"));
