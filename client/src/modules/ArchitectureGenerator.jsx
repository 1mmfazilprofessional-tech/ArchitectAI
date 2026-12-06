function ArchitectureGenerator() {
  return (
    <div className="report-card">
      <h2>Architecture Generator</h2>

      <h3>System Architecture</h3>

      <pre>
        {`
Frontend (React)
     |
     V
API Gateway
     |
     V
Node.js Backend
     |
     V
PostgreSQL Database
`}
      </pre>

      <h3>Recommended Stack</h3>

      <ul>
        <li>React</li>
        <li>Node.js</li>
        <li>Express</li>
        <li>PostgreSQL</li>
        <li>JWT Authentication</li>
      </ul>
    </div>
  );
}

export default ArchitectureGenerator;
