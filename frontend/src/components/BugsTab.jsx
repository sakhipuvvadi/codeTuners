import "./Bugs.css";

function BugsTab({ analysis }) {
  if (!analysis || !analysis.line_issues)
    return <p>No analysis yet.</p>;

  const bugs = analysis.line_issues.filter(
    (issue) => issue.category === "bug"
  );

  if (bugs.length === 0)
    return <p>No bugs found 🎉</p>;

  return (
    <div>
      <h2 style={{ color: "red", textAlign: "center" }}>
        Bugs
      </h2>

      <div className="card-container">
        {bugs.map((bug, index) => (
          <div key={index} className="flip-card">
            <div className="flip-card-inner">

              <div className="flip-card-front">
                <h3>{bug.title || "Bug"}</h3>
              </div>

              <div className="flip-card-back">
                <p>{bug.description}</p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BugsTab;
