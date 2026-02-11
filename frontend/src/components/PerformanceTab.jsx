import "./Performance.css";

function PerformanceTab({ analysis }) {
  if (!analysis || !analysis.performance_issues)
    return <p>No analysis yet.</p>;

  const performance = analysis.performance_issues;

  if (performance.length === 0)
    return <p>No performance issues 🎉</p>;

  return (
    <div>
      <h2 style={{ color: "#b45309", textAlign: "center" }}>
        Performance Issues
      </h2>

      <div className="card-container">
        {performance.map((item, index) => (
          <div key={index} className="flip-card">
            <div className="flip-card-inner">

              {/* FRONT */}
              <div className="flip-card-front2">
                <h3>{item.title || "Performance Issue"}</h3>
              </div>

              {/* BACK */}
              <div className="flip-card-back2">
                <p>{item.description}</p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PerformanceTab;
