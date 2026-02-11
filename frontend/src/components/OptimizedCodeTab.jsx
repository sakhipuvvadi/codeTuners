import { useState } from "react";

function OptimizedCodeTab({ analysis }) {

  const [activeSubTab, setActiveSubTab] = useState("with");

  if (!analysis) return <p>No analysis yet.</p>;
const [copied, setCopied] = useState(false);

const handleCopy = () => {
  const codeToCopy =
    activeSubTab === "with"
      ? analysis.optimized_code_with_comments
      : analysis.optimized_code_without_comments;

  navigator.clipboard.writeText(codeToCopy);
  setCopied(true);

  setTimeout(() => {
    setCopied(false);
  }, 2000);
};

  return (
    <div style={{ padding: "20px" }}>

      <h2 style={{ textAlign: "center", marginBottom: "20px",color:"black" }}>
        Optimized Code
      </h2>

      {/* SUB TABS */}
      <div style={styles.tabWrapper}>
        <button
          style={{
            ...styles.tabBtn,
            backgroundColor: activeSubTab === "with" ? "#2563eb" : "#e5e7eb",
            color: activeSubTab === "with" ? "white" : "black"
          }}
          onClick={() => setActiveSubTab("with")}
        >
          With Comments
        </button>

        <button
          style={{
            ...styles.tabBtn,
            backgroundColor: activeSubTab === "without" ? "#2563eb" : "#e5e7eb",
            color: activeSubTab === "without" ? "white" : "black"
          }}
          onClick={() => setActiveSubTab("without")}
        >
          Without Comments
        </button>
      </div>

      {/* CODE BOX */}
      
      <div style={styles.codeWrapper}>

  <button
    onClick={() => {
      const codeToCopy =
        activeSubTab === "with"
          ? analysis.optimized_code_with_comments
          : analysis.optimized_code_without_comments;

      navigator.clipboard.writeText(codeToCopy);
    }}
    style={styles.copyBtn}
  >
    {copied ? "✅ Copied" : "📋 Copy"}
  </button>

  <div style={styles.codeBox}>
    <pre>
      {activeSubTab === "with"
        ? analysis.optimized_code_with_comments
        : analysis.optimized_code_without_comments}
    </pre>
  </div>

</div>

      {/* COMPLEXITY SECTION */}
      <div style={styles.complexityBox}>
        <h3>Optimized Complexity</h3>
        <p><strong>Time Complexity:</strong> {analysis.time_complexity_optimized}</p>
        <p><strong>Space Complexity:</strong> {analysis.space_complexity_optimized}</p>
      </div>

    </div>
  );
}

const styles = {

  tabWrapper: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "20px"
  },

  tabBtn: {
    padding: "8px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold"
  },

  codeBox: {
    backgroundColor: "#111827",
    color: "#f9fafb",
    padding: "20px",
    borderRadius: "12px",
    maxHeight: "400px",
    overflowY: "auto",
    fontFamily: "monospace",
    fontSize: "14px"
  },

  complexityBox: {
    marginTop: "25px",
    padding: "15px",
    backgroundColor: "#f3f4f6",
    borderRadius: "10px",
    color: "#111827"
  },
  codeWrapper: {
  position: "relative"
},

copyBtn: {
  position: "absolute",
  top: "10px",
  right: "25px",
  backgroundColor: "#1f2937",
  border: "1px solid #374151",
  color: "#f9fafb",
  borderRadius: "6px",
  padding: "4px 10px",
  cursor: "pointer",
  fontSize: "13px"
}


};

export default OptimizedCodeTab;
