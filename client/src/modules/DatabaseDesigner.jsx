function DatabaseDesigner() {
  return (
    <div className="report-card">
      <h2>Database Designer</h2>

      <h3>Generated Tables</h3>

      <pre>
        {`
Users
-----
id
name
email
password

Projects
--------
id
title
description
user_id

AnalysisReports
---------------
id
project_id
score
result
`}
      </pre>

      <h3>Relationships</h3>

      <ul>
        <li>One User → Many Projects</li>
        <li>One Project → Many Reports</li>
      </ul>
    </div>
  );
}

export default DatabaseDesigner;
