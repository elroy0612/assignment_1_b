const Student = require('../models/student');
const StudentData = require('../data/studentData');

const studentController = {
    addStudent: (req, res) => {
        const {name, age, studentId} = req.body;
        const newStudent = new Student(name, age, studentId);
        StudentData.push(newStudent);
        res.status(201).json({
            message: "Student added successfully",
            student: newStudent
        });
    },

    getAllStudent: (req, res) => {
        res.json(StudentData);
    },

    getOne: (req, res) => {
        const {id} = req.params;
        const student = StudentData.find(s => s.studentId === id);

        if (student) {
            res.json(student);
        } else {
            res.status(404).json({message:"Student not found."});
        }
    },

    deleteStudent: (req, res) => {
        const {id} = req.params;
        const index = StudentData.findIndex(s => s.studentId === id);

        if (index !== -1) {
            StudentData.splice(index, 1);
            res.json({message: "Student deleted"});
        } else {
            res.status(404).json({message:"Student not found."})
        }
    }
};

module.exports = studentController;