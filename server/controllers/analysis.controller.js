const { generateScores } = require("../services/scoring.service");

exports.analyzeProject = (req, res) => {
  const { projectIdea } = req.body;

  const scores = generateScores();

  res.json({
    success: true,

    projectName: projectIdea,

    scores,

    estimatedTimeline: "3 Months",

    teamSize: "4 Developers",

    recommendedStack: ["React", "Node.js", "Express", "PostgreSQL"],

    modules: [
      "Authentication",
      "User Management",
      "Dashboard",
      "Reports",
      "Analytics",
    ],

    risks: [
      "High User Traffic",
      "Security Requirements",
      "Scalability Planning",
    ],

    architecture: [
      "Frontend Layer",
      "API Layer",
      "Business Layer",
      "Database Layer",
    ],
  });
};
