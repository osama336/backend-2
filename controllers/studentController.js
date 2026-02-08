const Student = require('../models/studentModel')

const getStudents = async (req, res) => {
    const students = await Student.find({ userId: req.user.id });
    res.json(students);
}

const createStudent = async (req, res) => {
    if (!req.body.name || !req.body.email)
        return res.status(400).json({ error: "Name and email required" });

    const student = new Student({
        ...req.body,
        userId: req.user.id,
    });

    await student.save();
    res.json(student);
}

const deleteStudent = async (req, res) => {
    await Student.findOneAndDelete({
        _id: req.params.id,
        userId: req.user.id
    });

    res.json({ message: "Student deleted" });
}

const updateStudent = async (req, res) => {
    const student = await Student.findOneAndUpdate(
        { _id: req.params.id, userId: req.user.id },
        req.body,
        { new: true }
    );

    res.json(student);
}

module.exports = {
    getStudents,createStudent,updateStudent,deleteStudent
}