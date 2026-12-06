const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "ArchitectAI",
    version: "1.0.0",
    status: "Running Successfully",
    message: "Welcome to ArchitectAI Backend",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`ArchitectAI Server Running on Port ${PORT}`);
});
