const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const authMiddleware = require("../middleware/authMiddleware");


const router = express.Router();


router.post("/login", async (req, res) => {
const { email, password } = req.body;


const admin = await Admin.findOne({ email });
if (!admin) return res.status(401).json({ msg: "Invalid credentials" });


const isMatch = await bcrypt.compare(password, admin.password);
if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });


const token = jwt.sign(
{ id: admin._id },
process.env.JWT_SECRET,
{ expiresIn: "1h" }
);


res.json({ token, email: admin.email });
});


router.get("/dashboard", authMiddleware, (req, res) => {
res.json({ msg: "Welcome Admin" });
});


module.exports = router;