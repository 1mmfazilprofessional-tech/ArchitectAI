import { useState } from "react";
import { analyzeProject } from "../services/analysisService";

function RequirementAnalyzer() {
  const [projectIdea, setProjectIdea] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!projectIdea.trim()) {
      alert("Please enter a project idea");
      return;
    }

    setLoading(true);

    const result = await analyzeProject(projectIdea);

    setReport(result);

    setLoading(false);
  };

  return (
    <div className="report-card">
      <h2>Requirement Analyzer</h2>

      <textarea
        rows="8"
        placeholder="Describe your software idea..."
        value={projectIdea}
        onChange={(e) => setProjectIdea(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleAnalyze}>Analyze Project</button>

      {loading && <h3>Analyzing...</h3>}

      {report && (
        <div>
          <h3>Analysis Result</h3>

          <pre>{JSON.stringify(report, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default RequirementAnalyzer;
