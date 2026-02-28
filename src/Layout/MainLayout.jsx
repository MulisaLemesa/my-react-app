import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./MainLayout.css";

const MainLayout = () => {
  const [completed, setCompleted] = useState({});
  // Track which chapter is currently open/expanded
  const [expandedChapter, setExpandedChapter] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") {
      setCompleted((prev) => ({ ...prev, [location.pathname]: true }));
    }

    // Automatically expand the chapter if the current URL is a subsection of it
    if (
      location.pathname.includes("Gilgaala") ||
      location.pathname === "/boqonnaa1"
    ) {
      setExpandedChapter("Boqonnaa 1");
    }
  }, [location.pathname]);

  const toggleExpand = (chapterId) => {
    setExpandedChapter(expandedChapter === chapterId ? null : chapterId);
  };

  const renderCheck = (path) =>
    completed[path] ? (
      <span
        className="check-symbol"
        style={{ color: "#48bb78", marginLeft: "5px" }}
      >
        ✓
      </span>
    ) : null;

  const chapters = [
    {
      id: "Boqonnaa 1",
      title: "Argama Afrikaa Bahaa",
      path: "/boqonnaa1",
      subsections: [
        { id: "1.1", title: "Gilgaala 1.1", path: "/Gilgaala_1_1" },
        { id: "1.2", title: "Gilgaala 1.2", path: "/Gilgaala_1_2" },
        { id: "1.3", title: "Gilgaala 1.3", path: "/Gilgaala_1_3" },
        { id: "1.4", title: "Gilgaala 1.4", path: "/Gilgaala_1_4" },
        { id: "1.5", title: "Gilgaala Xumuraa", path: "/Gilgaala_1_5" },
      ],
    },
    {
      id: "Boqonnaa 2",
      title: "Maalummaa Saayinsii",
      path: "/boqonnaa2",
      subsections: [
        { id: "2.1", title: "Gilgaala 2.1", path: "/Gilgaala_2_1" },
        { id: "2.2", title: "Gilgaala 2.2", path: "/Gilgaala_2_2" },
        { id: "2.3", title: "Gilgaala 2.3", path: "/Gilgaala_2_3" },
        { id: "2.4", title: "Gilgaala 2.4", path: "/Gilgaala_2_4" },
        { id: "2.5", title: "Gilgaala 2.5", path: "/Gilgaala_2_5" },
        { id: "2.6", title: "Gilgaala 2.6", path: "/Gilgaala_2_6" },
        { id: "2.7", title: "Gilgaala 2.7", path: "/Gilgaala_2_7" },
        { id: "G2", title: "Gilgaala xumura", path: "/Gilgaala_xumura" },
      ],
    },
    {
      id: "Boqonnaa 3",
      title: "Qabeenya Uumamaa Afrikaa Bahaa",
      path: "/boqonnaa3",
      subsections: [
        { id: "3.1", title: "Gilgaala 3.1", path: "/Gilgaala_3_1" },
        { id: "3.2", title: "Gilgaala 3.2", path: "/Gilgaala_3_2" },
        { id: "3.3", title: "Gilgaala 3.3", path: "/Gilgaala_3_3" },
        { id: "3.4", title: "Gilgaala 3.4", path: "/Gilgaala_3_4" },
        { id: "3.5", title: "Gilgaala 3.5", path: "/Gilgaala_3_5" },
        { id: "3.6", title: "Gilgaala 3.6", path: "/Gilgaala_3_6" },
        { id: "3.7", title: "Gilgaala 3.7", path: "/Gilgaala_3_7" },
        { id: "G3", title: "Gilgaala xumura", path: "/Gilgaala_xumura_3" },
      ],
    },
    {
      id: "Boqonnaa 4",
      title: "Hawaasa Naannoo Afrikaa Bahaa",
      path: "/boqonnaa4",
      subsections: [
        { id: "4.1", title: "Gilgaala 4.1", path: "/Gilgaala_4_1" },
        { id: "4.2", title: "Gilgaala 4.2", path: "/Gilgaala_4_2" },
        { id: "4.3", title: "Gilgaala 4.3", path: "/Gilgaala_4_3" },
        { id: "4.4", title: "Gilgaala 4.4", path: "/Gilgaala_4_4" },
        { id: "4.5", title: "Gilgaala 4.5", path: "/Gilgaala_4_5" },
        { id: "G4", title: "Gilgaala xumura", path: "/Gilgaala_xumura_4" },
      ],
    },
    {
      id: "Boqonnaa 5",
      title: "Dhimmoota Hawaasaa Xiyyeeffannoo",
      path: "/boqonnaa5",
      subsections: [
        { id: "5.1", title: "Gilgaala 5.1", path: "/Gilgaala_5_1" },
        { id: "5.2", title: "Gilgaala 5.2", path: "/Gilgaala_5_2" },
        { id: "5.3", title: "Gilgaala 5.3", path: "/Gilgaala_5_3" },
        { id: "5.4", title: "Gilgaala 5.4", path: "/Gilgaala_5_4" },
        {
          id: "G5",
          title: "Gilgaala_Boqonnaa_5",
          path: "/Gilgaala_Boqonnaa_5",
        },
      ],
    },
    {
      id: "Exam",
      title: "Qorumsa Bara 2017",
      path: "exam",
      subsections: [{ id: "Exam", title: "Qormaaata 2017", path: "Exam" }],
    },
  ];

  return (
    <div className="app-shell">
      <nav className="navbar-top">
        <div className="logo-group">
          <div className="menu-icon">☰</div>
          <div className="logo">
            WALABU <span>EDUCATION</span>
          </div>
        </div>
        <div className="nav-links">
          <Link to="/"></Link>
          <Link to="/about"></Link>
          <Link to="/login" className="login-btn"></Link>
        </div>
      </nav>

      <div className="main-container">
        <aside className="sidebar">
          <div className="sidebar-header">Qabiyyee Barnootaa</div>
          <div className="sidebar-menu">
            {chapters.map((ch) => (
              <div key={ch.id} className="menu-group">
                <div
                  className="menu-item-wrapper"
                  style={{ display: "flex", alignItems: "center" }}
                >
                  <Link
                    to={ch.path}
                    className={`menu-item ${location.pathname.startsWith(ch.path) ? "active" : ""}`}
                    style={{ flex: 1 }}
                  >
                    <span className="ch-label">{ch.id}:</span>
                    <span className="ch-title">{ch.title}</span>
                  </Link>

                  {/* Toggle Button for Subsections */}
                  {ch.subsections && (
                    <button
                      onClick={() => toggleExpand(ch.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "10px",
                        color: "#666",
                      }}
                    >
                      {expandedChapter === ch.id ? "▲" : "▼"}
                    </button>
                  )}
                </div>

                {/* Hidden/Collapsible Subsections */}
                {ch.subsections && expandedChapter === ch.id && (
                  <div
                    className="subsection-list"
                    style={{
                      paddingLeft: "25px",
                      borderLeft: "2px solid #edf2f7",
                      marginLeft: "15px",
                    }}
                  >
                    {ch.subsections.map((sub) => (
                      <Link
                        key={sub.id}
                        to={sub.path}
                        className={`menu-item sub-item ${location.pathname === sub.path ? "active-sub" : ""}`}
                        style={{
                          fontSize: "0.85rem",
                          padding: "8px 0",
                          display: "block",
                          color: "#4a5568",
                        }}
                      >
                        Gilgaala {sub.id} {renderCheck(sub.path)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        <div className="content-wrapper">
          <main className="content-panel">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
