function AnalyticsCards() {
  const cards = [
    {
      title: "Projects",
      value: "145",
    },
    {
      title: "Architectures",
      value: "92",
    },
    {
      title: "Code Reviews",
      value: "510",
    },
    {
      title: "Security Audits",
      value: "81",
    },
  ];

  return (
    <div className="card-grid">
      {cards.map((card, index) => (
        <div key={index} className="dashboard-card">
          <h3>{card.title}</h3>
          <h1>{card.value}</h1>
        </div>
      ))}
    </div>
  );
}

export default AnalyticsCards;
