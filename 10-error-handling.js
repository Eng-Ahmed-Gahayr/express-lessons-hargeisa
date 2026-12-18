const express = require("express");
const app = express();
const PORT = 3009;

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Lesson 10 — Error Handling" });
});

// Route si tijaabo ah error u tuuraya
app.get("/error-test", (req, res, next) => {
  const err = new Error("Tani waa tijaabo error ah oo ka timid server-ka");
  err.status = 500;
  next(err);
});

// 404 Not Found middleware (wuxuu qabtaa dhammaan routes-ka aan jirin)
app.use((req, res, next) => {
  res.status(404).json({
    error: "Not Found",
    message: `Route-ka ${req.originalUrl} ma jiro`,
  });
});

// Global Error Handler (4 parameters: err, req, res, next)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  console.error(`[ERROR] ${status}: ${err.message}`);
  res.status(status).json({
    error: "Server Error",
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Lesson 10 running on http://localhost:${PORT}`);
});