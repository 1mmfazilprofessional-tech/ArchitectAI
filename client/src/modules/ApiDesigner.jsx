function ApiDesigner() {
  return (
    <div className="report-card">
      <h2>🔌 API Designer</h2>

      <div className="api-box">
        <h3>User APIs</h3>

        <p>POST /api/users</p>
        <p>GET /api/users</p>
        <p>GET /api/users/:id</p>

        <h3>Project APIs</h3>

        <p>POST /api/projects</p>
        <p>GET /api/projects</p>
        <p>GET /api/projects/:id</p>

        <h3>Analysis APIs</h3>

        <p>POST /api/analyze</p>
        <p>GET /api/reports</p>
      </div>
    </div>
  );
}

export default ApiDesigner;
