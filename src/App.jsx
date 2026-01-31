import { useState } from "react";
import "./App.css";

/* PAGES */
import MobileLight from "./components/MobileLight";
import MobileDark from "./components/MobileDark";
import MobileDropdown from "./components/MobileDropdown";
import DesktopPage from "./components/DesktopPage";
import WelcomePage from "./components/WelcomePage";
import MobileCheckupPopup from "./components/MobileCheckupPopup";


export default function App() {
  const [activeView, setActiveView] = useState("welcome");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
   const [showAddMenu, setShowAddMenu] = useState(false);
  return (
    <div className="app-root">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="title">Design title</div>
          <div className="drafts">
            Drafts <span>Free</span>
          </div>
        </div>

        <div className="pages-section">
          <div className="pages-header">
            <button
              className={`page-btn ${activeView === "welcome" ? "active" : ""}`}
              onClick={() => setActiveView("welcome")}
            >
              Pages
            </button>
             <button
            className="add-page"
            onClick={() => setShowAddMenu(!showAddMenu)}
          >
            +
          </button>
          </div>

          <button
            className={`page-btn ${activeView === "desktop" ? "active" : ""}`}
            onClick={() => setActiveView("desktop")}
          >
            🖥 Desktop
          </button>

          <button
            className={`page-btn ${activeView === "mobile" ? "active" : ""}`}
            onClick={() => setActiveView("mobile")}
          >
            📱 Mobile
          </button>

          <button className="page-btn muted">🧩 Assets</button>
          <button className="page-btn muted">✨ Extra</button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        {activeView === "welcome" && <WelcomePage />}
        {activeView === "desktop" && <DesktopPage />}

        {activeView === "mobile" && (
          <>
            {/* dropdown only when menu clicked */}
            {showMobileMenu && (
              <MobileDropdown onClose={() => setShowMobileMenu(false)} 
               onOpenPopup={() => {
          setShowPopup(true);
          setShowMobileMenu(false);
               }}
              />
            )}

            <MobileLight onMenu={() => setShowMobileMenu(true)} />
            <MobileDark onMenu={() => setShowMobileMenu(true)} />
          </>
        )}
          {showPopup && (
          <MobileCheckupPopup onClose={() => setShowPopup(false)} />
        )}
      </main>
    </div>
  );
}
