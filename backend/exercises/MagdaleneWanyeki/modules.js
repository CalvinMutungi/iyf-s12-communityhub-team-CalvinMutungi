const fs = require('fs');
const path = require('path');

const content = fs.readFileSync(path.join(__dirname, 'hello.js'), 'utf-8');
console.log(content);

fs.readFile(path.join(__dirname, 'hello.js'), 'utf-8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});

fs.writeFileSync(path.join(__dirname, 'output.txt'), 'Hello, World!');

console.log(path.join(__dirname, 'files', 'data.json'));
console.log(path.extname('photo.jpg'));
