import { useRef, useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import "../index.css";

function HomeTab({
  code,
  setCode,
  language,
  setLanguage,
  handleAnalyze,
  analysis
}) {
  const fileInputRef = useRef(null);
  const editorRef = useRef(null);
  const [isFileUploaded, setIsFileUploaded] = useState(false);
  const [fileName, setFileName] = useState("");

  /* -------------------- Detect Language -------------------- */
  const detectLanguage = (filename) => {
    const ext = filename.split(".").pop().toLowerCase();

    if (ext === "py") return "python";
    if (ext === "js") return "javascript";
    if (ext === "cpp") return "cpp";
    if (ext === "java") return "java";
    return "python";
  };

  /* -------------------- File Upload -------------------- */
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setIsFileUploaded(true);

    const detectedLang = detectLanguage(file.name);
    setLanguage(detectedLang);

    const reader = new FileReader();
    reader.onload = (e) => {
      setCode(e.target.result);
    };
    reader.readAsText(file);
  };

  /* -------------------- Store Editor Ref -------------------- */
  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };
  const handleClear = () => {
  setCode("");
  setIsFileUploaded(false);
  setFileName("");
};

  /* -------------------- Highlight Lines After Analysis -------------------- */
  useEffect(() => {
    if (!analysis?.line_issues || !editorRef.current) return;

    const monaco = window.monaco;
    if (!monaco) return;

    const decorations = analysis.line_issues?.map((issue) => ({
      range: new monaco.Range(issue.line, 1, issue.line, 1),
      options: {
        isWholeLine: true,
        className:
          issue.category === "bug"
            ? "line-bug"
            : issue.category === "security"
            ? "line-security"
            : issue.category === "performance"
            ? "line-performance"
            : "line-best",
        hoverMessage: { value: issue.message }
      }
    }));

    editorRef.current.deltaDecorations([], decorations);
  }, [analysis]);

  return (
    <div>
      {/* -------------------- TOP BAR -------------------- */}
      <div style={styles.topBar}>
        {!isFileUploaded && (
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={styles.select}
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
        )}

        {isFileUploaded && (
          <span style={{ color: "#6b7280" }}>
            📂 {fileName} ({language})
          </span>
        )}

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={handleClear}
            style={styles.clearBtn}
          >
            Clear
          </button>

          <button
            onClick={() => fileInputRef.current.click()}
            style={styles.secondaryBtn}
          >
            Upload File
          </button>

          <button
            onClick={handleAnalyze}
            style={styles.primaryBtn}
          >
            Analyze Code
          </button>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileUpload}
        />
      </div>

      {/* -------------------- MONACO EDITOR -------------------- */}
      <Editor
        height="480px"
        language={language}
        theme="vs-light"
        value={code}
        onChange={(value) => {
          setCode(value);
          setIsFileUploaded(false);
        }}
        onMount={handleEditorDidMount}
      />

      {/* -------------------- COMPLEXITY SECTION -------------------- */}
      {analysis && (
        <div style={styles.complexityWrapper}>
          <div style={styles.complexityCard}>
            <h3>User Code</h3>
            <p>
              <strong>Time Complexity:</strong>{" "}
              {analysis.time_complexity_user}
            </p>
            <p>
              <strong>Space Complexity:</strong>{" "}
              {analysis.space_complexity_user}
            </p>
          </div>

          <div style={styles.complexityCard}>
            <h3>Optimized Code</h3>
            <p>
              <strong>Time Complexity:</strong>{" "}
              {analysis.time_complexity_optimized}
            </p>
            <p>
              <strong>Space Complexity:</strong>{" "}
              {analysis.space_complexity_optimized}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------- STYLES -------------------- */

const styles = {
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px"
  },

  select: {
    padding: "8px",
    backgroundColor: "#ffffff",
    color: "black",
    border: "1px solid #d1d5db",
    borderRadius: "6px"
  },

  primaryBtn: {
    padding: "8px 16px",
    backgroundColor: "#2563eb",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },

  secondaryBtn: {
    padding: "8px 16px",
    backgroundColor: "#ffffff",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    color: "black",
    cursor: "pointer"
  },

  complexityWrapper: {
    marginTop: "30px",
    display: "flex",
    gap: "20px"
  },

  complexityCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
  },
  clearBtn: {
  padding: "8px 16px",
  backgroundColor: "#ef4444",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer"
}

};

export default HomeTab;
