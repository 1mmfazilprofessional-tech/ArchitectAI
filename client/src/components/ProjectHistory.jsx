function ProjectHistory() {
  const projects = [
    {
      name: "Hospital Management System",
      domain: "Healthcare",
      timeline: "6 Months",
    },
    {
      name: "E-Commerce Platform",
      domain: "Retail",
      timeline: "4 Months",
    },
    {
      name: "Food Delivery App",
      domain: "Food Delivery",
      timeline: "3 Months",
    },
  ];

  return (
    <div className="report-card">
      <h2>Recent Project Analyses</h2>

      {projects.map((project, index) => (
        <div key={index} className="history-item">
          <h4>{project.name}</h4>

          <p>Domain: {project.domain}</p>

          <p>Timeline: {project.timeline}</p>
        </div>
      ))}
    </div>
  );
}

export default ProjectHistory;
