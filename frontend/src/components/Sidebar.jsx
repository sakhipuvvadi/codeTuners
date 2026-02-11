import logo from "../assets/logo.png";

function Sidebar({ activeTab, setActiveTab }) {

  const tabs = [
    "Home",
    "Summary",
    "Visualization",
    "Bugs",
    "Security",
    "Performance",
    "Best Practices",
    "Optimized Code"
  ];

  return (
    <div style={styles.sidebar}>
      <div style={styles.logoWrapper}>
        <img src={logo} alt="CodeTuners Logo" style={styles.logoImg} />
        
      </div>


      <div style={styles.menu}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...styles.menuItem,
              backgroundColor: activeTab === tab ? "#2563eb" : "transparent"
            }}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "250px",
    height: "100vh",
    backgroundColor: "#ffffff",
    padding: "20px",
    color: "black",
    display: "flex",
    flexDirection: "column"
  },
  logo: {
    marginBottom: "30px"
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  menuItem: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    color: "black",
    cursor: "pointer",
    textAlign: "left"
  },
  logoWrapper: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "30px"
},

logoImg: {
  width: "160px",
  height: "60px",
  objectFit: "contain"
},

logoText: {
  margin: 0,
  fontWeight: "bold"
}
};

export default Sidebar;
