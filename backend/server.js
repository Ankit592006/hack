const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let patientHistory = [];

app.post("/api/reports", (req, res) => {
  patientHistory = req.body; // now expecting array
  res.json({ message: "History received" });
});

app.get("/api/reports", (req, res) => {
  res.json(patientHistory);
});

app.listen(5000, () => {
  console.log("Rendering backend running on port 5000");
});