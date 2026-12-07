function ArchitectureGenerator() {
  return (
    <div className="report-card">
      <h2>🏗 Architecture Generator</h2>

      <div className="architecture-box">
        <div className="architecture-step">Frontend Layer (React)</div>

        <div className="arrow">↓</div>

        <div className="architecture-step">API Gateway</div>

        <div className="arrow">↓</div>

        <div className="architecture-step">Business Logic Layer</div>

        <div className="arrow">↓</div>

        <div className="architecture-step">PostgreSQL Database</div>
      </div>

      <h3>Recommended Technologies</h3>

      <div className="tech-stack">
        <span>React</span>
        <span>Node.js</span>
        <span>Express</span>
        <span>PostgreSQL</span>
        <span>JWT</span>
      </div>
    </div>
  );
}

export default ArchitectureGenerator;
