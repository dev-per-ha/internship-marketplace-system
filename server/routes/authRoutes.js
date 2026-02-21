const express = require("express");
const multer = require("multer");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();


// ===============================
// MULTER FILE STORAGE
// ===============================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });


// =====================================================
// ✅ REGISTER FOR STUDENT / ORGANIZATION / UNIVERSITY
// =====================================================
router.post("/register", upload.single("document"), async (req, res) => {
  try {
    const { name, email, password, role, region } = req.body;

    // ---------- VALIDATION ----------
    if (!name || !email || !password || !role)
      return res.status(400).json({ error: "All fields required" });

    if (!/^[A-Za-z ]+$/.test(name))
      return res.status(400).json({ error: "Name must be letters only" });

    const exist = await User.findOne({ email });
    if (exist)
      return res.status(400).json({ error: "Email already registered" });

    // ---------- FILE ----------
    const filePath = req.file ? req.file.path : "";

    let idImage = "";
    let licencePdf = "";

    if (role === "student") idImage = filePath;
    else licencePdf = filePath;

    // ---------- PASSWORD HASH ----------
    const hash = await bcrypt.hash(password, 10);

    // ---------- SAVE USER ----------
    await User.create({
      name,
      email,
      password: hash,
      role,
      region: region || "",
      idImage,
      licencePdf,
      status: "pending"
    });

    res.json({
      message: "Registration successful. Waiting for admin approval"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});


// =====================================
// ✅ LOGIN
// =====================================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ error: "User not found" });

    if (user.status === "pending")
      return res.status(403).json({ error: "Pending admin approval" });

    if (user.status === "rejected")
      return res.status(403).json({ error: "Registration rejected" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok)
      return res.status(400).json({ error: "Wrong password" });

    res.json({
      message: "Login success",
      role: user.role,
      id: user._id
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});


// =====================================
// ✅ CHECK STATUS
// =====================================
router.get("/status/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.json({ status: "notfound" });

    res.json({ status: user.status });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;
