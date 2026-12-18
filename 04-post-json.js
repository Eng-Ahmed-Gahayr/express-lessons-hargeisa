const express = require("express");
const app = express();
const PORT = 3003;

// Middleware u oggolaanaya Express inuu akhriyo JSON body
app.use(express.json());

const students = [];

app.get("/students", (req, res) => {
  res.json({ count: students.length, students });
});

app.post("/students", (req, res) => {
  const { name, course } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Magaca ardayga (name) waa khasab" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    course: course || "Full-Stack Web Development",
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Arday cusub waa la diiwaangeliyay",
    student: newStudent,
  });
});

app.listen(PORT, () => {
  console.log(`Lesson 4 running on http://localhost:${PORT}`);
});