function ProjectScoreDashboard() {
  const scores = {
    innovation: 92,
    complexity: 85,
    security: 88,
    scalability: 95,
    maintainability: 91,
    overall: 90,
  };

  return (
    <div className="report-card">
      <h2>Project Intelligence Dashboard</h2>

      <p className="score">Innovation Score: {scores.innovation}</p>

      <p className="score">Complexity Score: {scores.complexity}</p>

      <p className="score">Security Score: {scores.security}</p>

      <p className="score">Scalability Score: {scores.scalability}</p>

      <p className="score">Maintainability Score: {scores.maintainability}</p>

      <hr />

      <h2>
        Overall Project Rating:
        {scores.overall}/100
      </h2>
    </div>
  );
}

export default ProjectScoreDashboard;
