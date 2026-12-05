const store = require("../data/store");

function getAllUsers(req, res) {
  res.json(store.users);
}

function getUserById(req, res) {
  const id = parseInt(req.params.id, 10);
  const user = store.users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
}

function createUser(req, res) {
  const { name, email } = req.body;
  const newUser = {
    id: store.nextUserId++,
    name: String(name).trim(),
    email: String(email).trim().toLowerCase()
  };
  store.users.push(newUser);
  res.status(201).json(newUser);
}

module.exports = { getAllUsers, getUserById, createUser };
