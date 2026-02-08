const express = require('express')
const requireAuth=require('../middleware/requireAuth')
// controller functions
const { getStudents,createStudent,deleteStudent,updateStudent } = require('../controllers/studentController')

const router = express.Router()
router.use(requireAuth)
// ---------------- STUDENT ROUTES ----------------

// Get only user's students
router.get("/",getStudents);

// Create student with userId
router.post("/",createStudent);

// Delete only your own student
router.delete("/:id",deleteStudent);

// Update only your own student
router.put("/:id",updateStudent);

module.exports = router
