const express = require("express");
const User = require("../models/User");
const router = express.Router();

// Secret admin URL to list pending users
router.get("/secret-admin-portal-2026", async (req, res) => {
  try {
    const pendingUsers = await User.find({ status: "pending" });
    res.json(pendingUsers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Approve user
router.put("/approve/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { status: "approved" }, { new: true });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Reject user
router.put("/reject/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { status: "rejected" }, { new: true });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
