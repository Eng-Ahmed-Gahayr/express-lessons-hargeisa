const express = require("express");
const app = express();
const PORT = 3004;

// Custom Logger Middleware
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // Muhiim: u gudbi request-ka route-ka ku xiga
};

// U adeegso middleware-ka dhammaan routes-ka
app.use(requestLogger);

app.get("/", (req, res) => {
  res.json({ message: "Middleware-ku wuu shaqeeyay!", lesson: 5 });
});

app.get("/students", (req, res) => {
  res.json({ students: ["Ahmed", "Amina", "Hassan"] });
});

app.listen(PORT, () => {
  console.log(`Lesson 5 running on http://localhost:${PORT}`);
});