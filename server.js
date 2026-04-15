const express = require('express');
const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Chandini" },
  { id: 2, name: "User2" }
];

// GET
app.get('/', (req, res) => {
  res.send("Backend is working!");
});

app.get('/api/users', (req, res) => {
  res.json(users);
});

// POST
app.post('/api/users', (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.json({
    message: "User added successfully",
    user: newUser
  });
});

// DELETE (NEW ADD)
app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);

  const index = users.findIndex(user => user.id === userId);

  if (index !== -1) {
    const deletedUser = users.splice(index, 1);
    res.json({
      message: "User deleted successfully",
      user: deletedUser
    });
  } else {
    res.json({
      message: "User not found"
    });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});