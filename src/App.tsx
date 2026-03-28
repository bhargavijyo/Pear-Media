import React, { useState } from "react";
import Navbar from "./components/Navbar";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState<"text" | "image">("text");
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleTabChange = (tab: "text" | "image") => {
    setActiveTab(tab);
    setStatusMessage("");
  };

  return (
    <div className="App">
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} isLoading={isLoading} />

      <main className="main-container">
        {statusMessage && (
          <div className={`status-message ${isLoading ? "loading" : "ready"}`}>
            <span className={isLoading ? "spinner" : ""}></span>
            {statusMessage}
          </div>
        )}

        {isLoading && <div className="global-loader" />}

        {activeTab === "text" && (
          <WorkflowText
            isLoading={isLoading}
            onLoadingChange={setIsLoading}
            statusMessage={statusMessage}
            onStatusChange={setStatusMessage}
          />
        )}

        {activeTab === "image" && (
          <WorkflowImage
            isLoading={isLoading}
            onLoadingChange={setIsLoading}
            statusMessage={statusMessage}
            onStatusChange={setStatusMessage}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>
          © 2024 Pear Media AI | Integrating multiple APIs for creative workflows |{" "}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
