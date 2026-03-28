import React from "react";
import "./Navbar.css";

interface NavbarProps {
  activeTab: "text" | "image";
  onTabChange: (tab: "text" | "image") => void;
  isLoading: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, isLoading }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">
          <span className="logo-icon">🎨</span> Pear Media AI
        </h1>
        <div className="nav-tabs">
          <button
            className={`nav-tab ${activeTab === "text" ? "active" : ""}`}
            onClick={() => onTabChange("text")}
            disabled={isLoading}
          >
            ✨ Text Workflow
          </button>
          <button
            className={`nav-tab ${activeTab === "image" ? "active" : ""}`}
            onClick={() => onTabChange("image")}
            disabled={isLoading}
          >
            🖼️ Image Workflow
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
