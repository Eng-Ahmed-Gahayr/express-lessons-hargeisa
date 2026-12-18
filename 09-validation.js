const express = require("express");
const app = express();
const PORT = 3008;

app.use(express.json());

app.post("/register", (req, res) => {
  const { name, email } = req.body;

  if (!name || name.trim().length < 3) {
    return res.status(400).json({ error: "Magacu waa inuu ugu yaraan 3 xaraf ahaadaa" });
  }

  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Fadlan geli email sax ah" });
  }

  res.status(201).json({
    message: "Diiwaangelintu way guulaysatay",
    user: { name: name.trim(), email: email.trim() },
  });
});

app.listen(PORT, () => {
  console.log(`Lesson 9 running on http://localhost:${PORT}`);
});