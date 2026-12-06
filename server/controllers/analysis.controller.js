const { generateScores } = require("../services/scoring.service");

exports.analyzeProject = (req, res) => {
  const { projectIdea } = req.body;

  const scores = generateScores();

  res.json({
    success: true,

    projectIdea,

    scores,

    recommendations: [
      "React Frontend",
      "Node Backend",
      "PostgreSQL Database",
      "JWT Authentication",
      "Role Based Access",
    ],

    architecture: [
      "Client Layer",
      "API Layer",
      "Business Layer",
      "Database Layer",
    ],
  });
};
