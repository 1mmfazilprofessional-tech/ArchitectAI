const { generateScores } = require("../services/scoring.service");

exports.analyzeProject = (req, res) => {
  const { projectIdea } = req.body;

  const idea = projectIdea.toLowerCase();

  let scores;

  if (idea.includes("hospital")) {
    scores = {
      innovationScore: 90,
      complexityScore: 92,
      securityScore: 95,
      scalabilityScore: 88,
      maintainabilityScore: 87,
    };
  } else if (idea.includes("ecommerce") || idea.includes("e-commerce")) {
    scores = {
      innovationScore: 88,
      complexityScore: 85,
      securityScore: 90,
      scalabilityScore: 95,
      maintainabilityScore: 89,
    };
  } else if (idea.includes("food")) {
    scores = {
      innovationScore: 86,
      complexityScore: 82,
      securityScore: 84,
      scalabilityScore: 91,
      maintainabilityScore: 90,
    };
  } else {
    scores = generateScores();
  }

  let modules = [];
  let domain = "Enterprise Software";

  if (idea.includes("hospital")) {
    domain = "Healthcare";

    modules = [
      "Patient Management",
      "Doctor Management",
      "Appointments",
      "Billing",
      "Medical Records",
    ];
  } else if (idea.includes("ecommerce") || idea.includes("e-commerce")) {
    domain = "Retail";

    modules = [
      "Product Catalog",
      "Shopping Cart",
      "Orders",
      "Payments",
      "Inventory",
    ];
  } else if (idea.includes("food")) {
    domain = "Food Delivery";

    modules = [
      "Restaurants",
      "Orders",
      "Delivery Tracking",
      "Drivers",
      "Payments",
    ];
  } else {
    modules = [
      "Authentication",
      "User Management",
      "Dashboard",
      "Reports",
      "Analytics",
    ];
  }

  let estimatedTimeline = "3 Months";
  let teamSize = "4 Developers";

  if (idea.includes("hospital")) {
    estimatedTimeline = "6 Months";
    teamSize = "6 Developers";
  }

  if (idea.includes("ecommerce") || idea.includes("e-commerce")) {
    estimatedTimeline = "4 Months";
    teamSize = "5 Developers";
  }

  if (idea.includes("food")) {
    estimatedTimeline = "3 Months";
    teamSize = "4 Developers";
  }

  res.json({
    success: true,

    projectName: projectIdea,

    executiveSummary: `${projectIdea} is a modern software application requiring scalable architecture, strong security, and enterprise-grade development practices.`,

    businessDomain: domain,

    estimatedTimeline,

    teamSize,

    budget: "$15,000 - $25,000",

    scores,

    recommendedStack: ["React", "Node.js", "Express", "PostgreSQL"],

    modules,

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
