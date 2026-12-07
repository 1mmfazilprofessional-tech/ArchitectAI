function DatabaseDesigner() {
  return (
    <div className="report-card">
      <h2>🗄 Database Designer</h2>

      <div className="db-table">
        <h3>Users</h3>
        <p>id</p>
        <p>name</p>
        <p>email</p>
        <p>password</p>
      </div>

      <div className="db-table">
        <h3>Projects</h3>
        <p>id</p>
        <p>title</p>
        <p>description</p>
        <p>user_id</p>
      </div>

      <div className="db-table">
        <h3>Reports</h3>
        <p>id</p>
        <p>project_id</p>
        <p>score</p>
        <p>result</p>
      </div>
    </div>
  );
}

export default DatabaseDesigner;
