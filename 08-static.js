
const path = require("path");
const express = require("express");
const app = express();
const PORT = 3007;

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/info", (req, res) => {
  res.json({ lesson: 8, feature: "express.static" });
});

app.listen(PORT, () => {
  console.log(`Lesson 8 running on http://localhost:${PORT}`);
});