const { generateScores } = require("../services/scoring.service");

exports.analyzeProject = (req, res) => {
  const { projectIdea } = req.body;

  const scores = generateScores();

  res.json({
    success: true,

    projectName: projectIdea,

    businessDomain: "Enterprise Software",

    estimatedTimeline: "3 Months",

    teamSize: "4 Developers",

    budget: "$15,000 - $25,000",

    scores,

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

    deliverables: [
      "Frontend Application",
      "Backend API",
      "Database",
      "Deployment Infrastructure",
    ],

    architecture: [
      "Frontend Layer",
      "API Layer",
      "Business Layer",
      "Database Layer",
    ],
  });
};
