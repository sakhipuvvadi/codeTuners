import "./BestPractices.css";

function BestPracticesTab({ analysis }) {
  if (!analysis || !analysis.best_practice_violations)
    return <p>No analysis yet.</p>;

  const best = analysis.best_practice_violations;

  if (best.length === 0)
    return <p>No best practice violations 🎉</p>;

  return (
    <div>
      <h2 style={{ color: "#043c64", textAlign: "center" }}>
        Best Practice Violations
      </h2>

      <div className="card-container">
        {best.map((item, index) => (
          <div key={index} className="flip-card">
            <div className="flip-card-inner">

              {/* FRONT */}
              <div className="flip-card-front3">
                <h3>{item.title || "Best Practice Issue"}</h3>
              </div>

              {/* BACK */}
              <div className="flip-card-back3">
                <p>{item.description}</p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BestPracticesTab;
