const express = require("express");

const router = express.Router();

const { analyzeProject } = require("../controllers/analysis.controller");

router.post("/analyze", analyzeProject);

module.exports = router;
