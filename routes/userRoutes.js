const express = require('express')

// controller functions
const { registerUser, loginUser } = require('../controllers/userController')

const router = express.Router()

// ---------------- AUTH ROUTES ----------------

// Register
router.post("/register",registerUser);

// Login
router.post("/login",loginUser);

module.exports = router
