import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";


import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  Title,
  CategoryScale,
  LinearScale,
  BarElement
);


function VisualizationTab({ analysis }) {

  if (!analysis) return <p>No analysis yet.</p>;

  const scores = analysis.component_scores;

  /* -------------------- Donut Chart (Scores) -------------------- */

  const scoreData = {
    labels: ["Bugs", "Security", "Performance", "Best Practices"],
    datasets: [
      {
        data: [
          scores.bugs,
          scores.security,
          scores.performance,
          scores.best_practices
        ],
        backgroundColor: [
          "#ef4444",
          "#3b82f6",
          "#f59e0b",
          "#10b981"
        ],
        borderWidth: 0
      }
    ]
  };

  const scoreOptions = {
    cutout: "65%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "black",
          font: { size: 13 }
        }
      }
    }
  };

  /* -------------------- Issue Count Chart -------------------- */

  const issueCounts = {
    bug: 0,
    security: 0,
    performance: 0,
    best_practice: 0
  };

  analysis.line_issues?.forEach((issue) => {
  const category = issue.category?.toLowerCase().trim();

  if (category === "bug") issueCounts.bug++;
  else if (category === "security") issueCounts.security++;
  else if (category === "performance") issueCounts.performance++;
  else if (category === "best_practice" || category === "best practices")
    issueCounts.best_practice++;
});


  const issueData = {
    labels: ["Bugs", "Security", "Performance", "Best Practices"],
    datasets: [
      {
        label: "Issue Count",
        data: [
          issueCounts.bug,
          issueCounts.security,
          issueCounts.performance,
          issueCounts.best_practice
        ],
        backgroundColor: [
          "#ef4444",
          "#3b82f6",
          "#f59e0b",
          "#10b981"
        ]
      }
    ]
  };

  return (
    <div style={styles.wrapper}>

      <h2 style={styles.heading}>
        Code Quality Overview
      </h2>

      <div style={styles.chartRow}>

        {/* Donut Chart */}
        <div style={styles.chartCard}>
          <h3>Score Distribution</h3>
          <div style={{ width: "280px", margin: "auto" }}>
            <Doughnut data={scoreData} options={scoreOptions} />
          </div>
          <h2 style={styles.centerScore}>
            {analysis.overall_score}%
          </h2>
        </div>

        {/* Issue Count Chart */}
        <div style={styles.chartCard}>
          <h3>Issue Breakdown</h3>
          <Bar data={issueData} />
        </div>

      </div>

    </div>
  );
}

const styles = {
  wrapper: {
    padding: "20px",
    textAlign: "center"
  },

  heading: {
    marginBottom: "30px",
    color: "black"
  },

  chartRow: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap"
  },

  chartCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    width: "350px",
    position: "relative"
  },

  centerScore: {
    marginTop: "15px",
    color: "#111827"
  }
};

export default VisualizationTab;
