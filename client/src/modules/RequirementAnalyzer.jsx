import { useState } from "react";
import { analyzeProject } from "../services/analysisService";

function RequirementAnalyzer() {
  const [projectIdea, setProjectIdea] = useState("");
  const [report, setReport] = useState(null);

  const handleAnalyze = async () => {
    const result = await analyzeProject(projectIdea);

    console.log("API RESULT:", result);

    setReport(result);
  };

  return (
    <div className="report-card">
      <h2>Requirement Analyzer</h2>

      <textarea
        rows="6"
        placeholder="Describe your software idea..."
        value={projectIdea}
        onChange={(e) => setProjectIdea(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleAnalyze}>Analyze Project</button>

      {report && (
        <div style={{ marginTop: "20px" }}>
          <h2>Project Analysis Report</h2>

          <p>
            <strong>Project:</strong> {report.projectName}
          </p>

          <p>
            <strong>Executive Summary:</strong>
          </p>

          <p>{report.executiveSummary}</p>

          <p>
            <strong>Timeline:</strong> {report.estimatedTimeline}
          </p>

          <p>
            <strong>Team Size:</strong> {report.teamSize}
          </p>

          <p>
            <strong>Budget:</strong> {report.budget}
          </p>

          <p>
            <strong>Business Domain:</strong> {report.businessDomain}
          </p>

          <h3>Project Scores</h3>

          <div className="score-grid">
            <div className="score-card">
              <h4>Innovation</h4>
              <h2>{report.scores.innovationScore}</h2>
            </div>

            <div className="score-card">
              <h4>Complexity</h4>
              <h2>{report.scores.complexityScore}</h2>
            </div>

            <div className="score-card">
              <h4>Security</h4>
              <h2>{report.scores.securityScore}</h2>
            </div>

            <div className="score-card">
              <h4>Scalability</h4>
              <h2>{report.scores.scalabilityScore}</h2>
            </div>

            <div className="score-card">
              <h4>Maintainability</h4>
              <h2>{report.scores.maintainabilityScore}</h2>
            </div>
          </div>
          <h3>Recommended Tech Stack</h3>

          <ul>
            {report.recommendedStack.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Modules</h3>

          <ul>
            {report.modules.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Risks</h3>

          <ul>
            {report.risks.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Deliverables</h3>

          <ul>
            {report.deliverables.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Architecture Plan</h3>

          <ul>
            {report.architecture.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RequirementAnalyzer;
