const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/scan", (req, res) => {

  const code = req.body.code || "";

  let issues = [];

  if (code.includes("SELECT") && code.includes("+")) {
    issues.push({ type: "SQL Injection", level: "High" });
  }

  if (code.includes("innerHTML")) {
    issues.push({ type: "XSS Attack", level: "Medium" });
  }

  if (code.includes("apiKey")) {
    issues.push({ type: "Hardcoded API Key", level: "High" });
  }

  if (issues.length === 0) {
    issues.push({ type: "No issues found", level: "Safe" });
  }

  res.json(issues);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});