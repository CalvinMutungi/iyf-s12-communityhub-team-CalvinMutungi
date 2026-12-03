const express = require('express');
const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

let users = [
  { id: 1, name: 'Magdalene Wanyeki', email: 'magdalene@example.com' },
  { id: 2, name: 'John Doe', email: 'john@example.com' }
];
let nextUserId = 3;

function validateUser(req, res, next) {
  const { name, email } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name is required and must be at least 2 characters');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
    errors.push('Valid email is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  next();
}

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

app.post('/api/users', validateUser, (req, res) => {
  const newUser = {
    id: nextUserId++,
    name: req.body.name,
    email: req.body.email
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`Day 2 User API running at http://localhost:${PORT}`);
});
