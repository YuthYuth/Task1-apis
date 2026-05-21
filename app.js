// Task 1 - Multiple APIs using Node.js and Express
// Cloud Native Development

const express = require("express");
const app = express();
app.use(express.json());

const port = 3000;

// simple list of users to work with (no database)
let users = [
  { id: 1, name: "Alice", email: "alice@example.com", password: "alice123" },
  { id: 2, name: "Bob", email: "bob@example.com", password: "bob123" },
];
let nextId = 3;

// 1. Registration service - POST (we are creating a new user)
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email and password are required" });
  }

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      return res.status(409).json({ message: "User already exists" });
    }
  }

  const user = { id: nextId, name: name, email: email, password: password };
  nextId++;
  users.push(user);

  res.status(201).json({ message: "Registration successful", id: user.id, name: user.name });
});

// 2. Login service - POST (we are sending email and password)
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  let found = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      found = users[i];
    }
  }

  if (found == null) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({ message: "Login successful", name: found.name });
});

// 3. Search service - GET (we are only reading data)
app.get("/search", (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.json(users);
  }

  let results = [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].name.toLowerCase().includes(name.toLowerCase())) {
      results.push(users[i]);
    }
  }

  res.json(results);
});

// 4. Profile update service - PUT (we are updating an existing user)
app.put("/profile/:id", (req, res) => {
  const id = parseInt(req.params.id);

  let user = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      user = users[i];
    }
  }

  if (user == null) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;
  if (req.body.password) user.password = req.body.password;

  res.json({ message: "Profile updated successfully", user: user });
});

// 5. Delete user service - DELETE (we are removing a user)
app.delete("/user/:id", (req, res) => {
  const id = parseInt(req.params.id);

  let index = -1;
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      index = i;
    }
  }

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);
  res.json({ message: "User deleted successfully" });
});

app.listen(port, () => {
  console.log("Server running on port " + port);
});
