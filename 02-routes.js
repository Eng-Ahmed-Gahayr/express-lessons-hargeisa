const express = require("express");
const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.json({ message: "Ku soo dhawoow Express Lessons", city: "Hargeisa" });
});

app.get("/about", (req, res) => {
  res.json({
    developer: "Eng Ahmed Mohamed Gahayr",
    program: "Full-Stack Web Development - Telesom Academy",
    focus: ["React", "Node.js", "Express", "SQL", "GIS"]
  });
});

app.get("/contact", (req, res) => {
  res.json({
    email: "maxamedgahayraxmed123@gmail.com",
    linkedin: "https://www.linkedin.com/in/eng-ahmed-maxamed-gahayr-3125453a4",
    tiktok: "https://www.tiktok.com/@ibnu.gahayr"
  });
});

app.listen(PORT, () => {
  console.log(`Lesson 2 running on http://localhost:${PORT}`);
});