function ProjectHealthChart() {
  return (
    <div className="report-card">
      <h2>Project Health Metrics</h2>

      <div className="health-item">
        <span>Security</span>
        <div className="bar">
          <div className="fill security"></div>
        </div>
      </div>

      <div className="health-item">
        <span>Scalability</span>
        <div className="bar">
          <div className="fill scalability"></div>
        </div>
      </div>

      <div className="health-item">
        <span>Performance</span>
        <div className="bar">
          <div className="fill performance"></div>
        </div>
      </div>

      <div className="health-item">
        <span>Maintainability</span>
        <div className="bar">
          <div className="fill maintainability"></div>
        </div>
      </div>
    </div>
  );
}

export default ProjectHealthChart;
