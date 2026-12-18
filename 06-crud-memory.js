const express = require("express");
const app = express();
const PORT = 3005;

app.use(express.json());

let courses = [
  { id: 1, title: "React & Vite", instructor: "Eng Ahmed" },
  { id: 2, title: "Node.js & Express", instructor: "Telesom Academy" },
];

// READ ALL: GET /courses
app.get("/courses", (req, res) => {
  res.json({ count: courses.length, courses });
});

// READ ONE: GET /courses/:id
app.get("/courses/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({ error: "Maaddada lama helin" });
  }
  res.json(course);
});

// CREATE: POST /courses
app.post("/courses", (req, res) => {
  const { title, instructor } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Cinwaanka maaddada (title) waa khasab" });
  }

  const newCourse = {
    id: courses.length ? courses[courses.length - 1].id + 1 : 1,
    title,
    instructor: instructor || "TBD",
  };

  courses.push(newCourse);
  res.status(201).json({ message: "Maaddo cusub waa lagu daray", course: newCourse });
});

// UPDATE: PUT /courses/:id
app.put("/courses/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({ error: "Maaddada lama helin" });
  }

  const { title, instructor } = req.body;
  if (title) course.title = title;
  if (instructor) course.instructor = instructor;

  res.json({ message: "Maaddada waa la cusboonaysiiyay", course });
});

// DELETE: DELETE /courses/:id
app.delete("/courses/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = courses.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Maaddada lama helin" });
  }

  const deleted = courses.splice(index, 1)[0];
  res.json({ message: "Maaddada waa la tirtiray", deleted });
});

app.listen(PORT, () => {
  console.log(`Lesson 6 running on http://localhost:${PORT}`);
});