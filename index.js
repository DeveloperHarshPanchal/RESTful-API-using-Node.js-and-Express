import express from "express";
import users from "./users.js";

// middleware to validate for creating and updating user
function validateBody(req, res, next) {
  if (!req.body || typeof req.body !== "object") {
    return res
      .status(400)
      .json({ error: "firstName, lastName and hobby are required" });
  }

  const required = ["firstName", "lastName", "hobby"];
  for (const field of required) {
    if (!req.body[field] || req.body[field] === "") {
      return res.status(400).json({ error: `${field} is required` });
    }
  }
  next();
}

const app = express();
app.use(express.json());

// middleware
app.use((req, res, next) => {
  next();
  console.log(`${req.method} ${req.path} ${res.statusCode}`);
});

// root endpoint
app.get("/", (req, res) => {
  res.send("Running...");
});

//fetch all users
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

// fetch single user by id
app.get("/users/:id", (req, res) => {
  const userId = req.params.id;
  const user = users.find((u) => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
});

// endpoint to create new user
app.post("/user", validateBody, (req, res) => {
  const { firstName, lastName, hobby } = req.body;
  const id = String(Number(users[users.length - 1].id) + 1);
  const newUser = {
    id,
    firstName,
    lastName,
    hobby,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// endpoint to update user
app.put("/user/:id", validateBody, (req, res) => {
  const { firstName, lastName, hobby } = req.body;
  const userId = req.params.id;
  const userIndex = users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  const updatedUser = {
    id: userId,
    firstName,
    lastName,
    hobby,
  };
  users.splice(userIndex, 1, updatedUser);
  res.status(200).json(updatedUser);
});

// endpoint to delete user
app.delete("/user/:id", (req, res) => {
  const userId = req.params.id;
  const userIndex = users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  const deletedUser = users.splice(userIndex, 1);
  res.status(200).json(deletedUser);
});

// start server on port 3000
app.listen(3000, () => {
  console.log("server is running on port 3000");
});
