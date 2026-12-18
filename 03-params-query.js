const express = require("express");
const app = express();
const PORT = 3002;

// Route Params: GET /students/101
app.get("/students/:id", (req, res) => {
  const studentId = req.params.id;
  res.json({
    message: "Student fetched successfully",
    studentId,
  });
});

// Query Strings: GET /search?course=react&city=hargeisa
app.get("/search", (req, res) => {
  const { course, city } = req.query;
  res.json({
    message: "Search query received",
    filters: {
      course: course || "all",
      city: city || "Hargeisa",
    },
  });
});

app.listen(PORT, () => {
  console.log(`Lesson 3 running on http://localhost:${PORT}`);
});