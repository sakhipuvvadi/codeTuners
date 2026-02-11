import "./Security.css";

function SecurityTab({ analysis }) {
  if (!analysis || !analysis.security_vulnerabilities)
    return <p>No analysis yet.</p>;

  const items = analysis.security_vulnerabilities;

  if (items.length === 0)
    return <p>No security issues found 🎉</p>;

  return (
    <div>
      <h2 style={{ color: "#166534", textAlign: "center" }}>
        Security Issues
      </h2>

      <div className="card-container">
        {items.map((item, index) => (
          <div key={index} className="flip-card">
            <div className="flip-card-inner">

              {/* FRONT */}
              <div className="flip-card-front1">
                <h3>{item.title}</h3>
              </div>

              {/* BACK */}
              <div className="flip-card-back1">
                <p>{item.description}</p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SecurityTab;
