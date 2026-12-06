function ApiDesigner() {
  return (
    <div className="report-card">
      <h2>API Designer</h2>

      <h3>User APIs</h3>

      <pre>
        {`
POST   /api/users
GET    /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
`}
      </pre>

      <h3>Project APIs</h3>

      <pre>
        {`
POST   /api/projects
GET    /api/projects
GET    /api/projects/:id
PUT    /api/projects/:id
DELETE /api/projects/:id
`}
      </pre>

      <h3>Analysis APIs</h3>

      <pre>
        {`
POST   /api/analyze
GET    /api/reports
GET    /api/reports/:id
`}
      </pre>
    </div>
  );
}

export default ApiDesigner;
