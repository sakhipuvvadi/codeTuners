function SummaryTab({ analysis }) {
  if (!analysis) return <p>No analysis yet.</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        Overall Score: {analysis.overall_score}
      </h1>

      <div style={styles.scoreCard}>
        <h3 style={styles.sectionTitle}>Component Scores</h3>

        <div style={styles.scoreGrid}>
          <div style={styles.scoreBox}>
            <span>Bugs</span>
            <strong>{analysis.component_scores.bugs}</strong>
          </div>

          <div style={styles.scoreBox}>
            <span>Security</span>
            <strong>{analysis.component_scores.security}</strong>
          </div>

          <div style={styles.scoreBox}>
            <span>Performance</span>
            <strong>{analysis.component_scores.performance}</strong>
          </div>

          <div style={styles.scoreBox}>
            <span>Best Practices</span>
            <strong>{analysis.component_scores.best_practices}</strong>
          </div>
        </div>
      </div>

      <div style={styles.summaryCard}>
        <h3 style={styles.sectionTitle}>Detailed Summary</h3>
        <p style={styles.summaryText}>{analysis.summary}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#f9fafb",
    padding: "30px",
    borderRadius: "12px"
  },

  title: {
    color: "#042876",
    fontSize: "28px",
    fontWeight: "600"
  },

  sectionTitle: {
    color: "#3c3ec9",
    marginBottom: "15px"
  },

  scoreCard: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    border: "1px solid #e5e7eb"
  },

  scoreGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px"
  },

  scoreBox: {
    backgroundColor: "#cedbf6",
    padding: "15px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "16px",
    color: "#111827"
  },

  summaryCard: {
    backgroundColor: "#d0def9",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "25px",
    border: "1px solid #e5e7eb"
  },

  summaryText: {
    color: "#374151",
    lineHeight: "1.7",
    fontSize: "15px"
  }
};

export default SummaryTab;
