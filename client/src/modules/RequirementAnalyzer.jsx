import { useState } from "react";
import { analyzeProject } from "../services/analysisService";

function RequirementAnalyzer() {
  const [projectIdea, setProjectIdea] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);

    const result = await analyzeProject(projectIdea);

    setReport(result);

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>ArchitectAI Requirement Analyzer</h1>

      <textarea
        rows="8"
        placeholder="Describe your software idea..."
        value={projectIdea}
        onChange={(e) => setProjectIdea(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleAnalyze}>Analyze Project</button>

      {loading && <h2>Analyzing Project...</h2>}

      {report && (
        <div className="report-card">
          <h2>Analysis Report</h2>

          <pre>{JSON.stringify(report, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default RequirementAnalyzer;
