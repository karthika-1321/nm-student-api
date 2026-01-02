const express = require("express");
const app = express();

// IMPORTANT LINE (THIS FIXES YOUR ERROR)
app.use(express.json());

let student = {
  id: 1,
  name: "Karthika",
  dept: "ECE",
};

// PUT API to update student
app.put("/student", (req, res) => {
  const { id, name, dept } = req.body;

  student.id = id;
  student.name = name;
  student.dept = dept;

  res.json({
    message: "Student updated successfully",
    student: student,
  });
});

module.exports = app;