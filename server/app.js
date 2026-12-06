const express = require("express");
const cors = require("cors");

const analysisRoutes = require("./routes/analysis.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", analysisRoutes);

app.get("/", (req, res) => {
  res.json({
    application: "ArchitectAI",
    version: "1.0.0",
    status: "Running",
  });
});

module.exports = app;
