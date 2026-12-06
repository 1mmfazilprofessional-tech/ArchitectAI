import { useState } from "react";

function CodeReviewEngine() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState(null);

  const analyzeCode = () => {
    setReview({
      securityScore: 88,
      performanceScore: 91,
      maintainabilityScore: 90,
      readabilityScore: 89,
      overallScore: 90,
      issues: [
        "Use environment variables for secrets",
        "Add input validation",
        "Improve error handling",
        "Optimize loops",
      ],
    });
  };

  return (
    <div className="report-card">
      <h2>Code Review Engine</h2>

      <textarea
        rows="10"
        placeholder="Paste your source code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <br />
      <br />

      <button onClick={analyzeCode}>Review Code</button>

      {review && (
        <div>
          <h3>Review Results</h3>

          <p>
            Security Score:
            {review.securityScore}
          </p>

          <p>
            Performance Score:
            {review.performanceScore}
          </p>

          <p>
            Maintainability Score:
            {review.maintainabilityScore}
          </p>

          <p>
            Readability Score:
            {review.readabilityScore}
          </p>

          <p>
            Overall Score:
            {review.overallScore}
          </p>

          <h3>Recommendations</h3>

          <ul>
            {review.issues.map((issue, index) => (
              <li key={index}>{issue}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CodeReviewEngine;
