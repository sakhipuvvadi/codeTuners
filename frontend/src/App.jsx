import { useState } from "react";
import Sidebar from "./components/Sidebar";
import HomeTab from "./components/HomeTab";
import SummaryTab from "./components/SummaryTab";
import BugsTab from "./components/BugsTab";
import SecurityTab from "./components/SecurityTab";
import PerformanceTab from "./components/PerformanceTab";
import BestPracticesTab from "./components/BestPracticesTab";
import VisualizationTab from "./components/VisualizationTab";
import OptimizedCodeTab from "./components/OptimizedCodeTab";


function App() {

  const [activeTab, setActiveTab] = useState("Home");

  // ADD THESE 👇
  const [analysis, setAnalysis] = useState(null);
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  

const handleAnalyze = async () => {
  console.log("Analyze clicked");

  try {
    const response = await fetch("http://localhost:8000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        code,
        language
      })
    });

    console.log("Status:", response.status);

    const data = await response.json();
    console.log("Response Data:", data);

    setAnalysis(data);

  } catch (error) {
    console.error("Fetch Error:", error);
  }
};




  return (
  <div style={{
    display: "flex",
    height: "100vh",
    width: "100vw",
    backgroundColor: "#ffffff"
  }}>

    {/* Sidebar (conditional) */}
    {isSidebarOpen && (
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    )}

    {/* Main Content */}
    <div style={{
      flex: 1,
      padding: "40px",
      position: "relative",
      overflowY: "auto"
    }}>

      {/* Toggle Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        style={{
          top: "30px",
          right:"0",
          fontWeight:"bold",
          fontSize:"25px",
          padding: "6px 14px",
          backgroundColor: "#ffffff",
          color: "black",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          zIndex: 1000,
          marginLeft:"-55px"
        }}
      >
        {isSidebarOpen ? "☰" : "☰"}
      </button>

      {/* Tabs Rendering */}
      {activeTab === "Home" && (
        <HomeTab
          code={code}
          setCode={setCode}
          language={language}
          setLanguage={setLanguage}
          handleAnalyze={handleAnalyze}
        />
      )}

      {activeTab === "Summary" && <SummaryTab analysis={analysis} />}
      {activeTab === "Bugs" && <BugsTab analysis={analysis} />}
      {activeTab === "Security" && <SecurityTab analysis={analysis} />}
      {activeTab === "Performance" && <PerformanceTab analysis={analysis} />}
      {activeTab === "Best Practices" && <BestPracticesTab analysis={analysis} />}
      {activeTab === "Visualization" && <VisualizationTab analysis={analysis} />}
      {activeTab === "Optimized Code" && <OptimizedCodeTab analysis={analysis} />}

    </div>

  </div>
);

}

export default App;
