const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 5000;

/* ------------------ CONNECT TO MONGODB ------------------ */
mongoose.connect("mongodb+srv://hirwap96:ZoYQ0sRvi4vYeHXu@getagasobanuye.a91z3bz.mongodb.net/hirwapatrick")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

/* ------------------ USER SCHEMA ------------------ */
const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const User = mongoose.model("User", userSchema);

/* ------------------ ROUTES ------------------ */

// Register route
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const newUser = new User({ email, password });
    await newUser.save();

    res.json({ message: "User stored in MongoDB ✅" });
  } catch (error) {
    res.status(500).json({ message: "Error saving user" });
  }
});

// Login route (basic comparison)
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful 🎉" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ------------------ START SERVER ------------------ */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});