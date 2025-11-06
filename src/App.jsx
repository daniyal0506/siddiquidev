import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode } from "@fortawesome/free-solid-svg-icons";

import "./index.css";

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    // Trigger navbar slide-down animation on initial load
    setTimeout(() => setNavVisible(true), 100);
  }, []);

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const tabs = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Hero />;
      case "about":
        return <About />;
      case "projects":
        return <Projects />;
      case "experience":
        return <Experience />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation - Fixed wrapper */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 pt-6 px-6 bg-white transition-all duration-700 ${
          navVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl border border-gray-200 shadow-lg">
          <div className="px-6">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <button
                onClick={() => setActiveTab("home")}
                className="flex items-center space-x-2 group"
              >
                <FontAwesomeIcon
                  icon={faCode}
                  className="text-2xl text-purple-600 group-hover:text-purple-700 transition-colors"
                />
                <span className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition-colors hidden sm:inline">
                  SiddiquiDev
                </span>
              </button>

              {/* Desktop tabs */}
              <div className="hidden md:flex space-x-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform ${
                      activeTab === tab.id
                        ? "bg-purple-600 text-white scale-105 shadow-md"
                        : "text-gray-600 hover:text-purple-600 hover:bg-purple-50 hover:scale-105"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Spacer for alignment */}
              <div className="w-9"></div>
            </div>

            {/* Mobile tabs */}
            <div className="md:hidden pb-3 flex gap-2 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 transform ${
                    activeTab === tab.id
                      ? "bg-purple-600 text-white scale-105 shadow-md"
                      : "text-gray-600 hover:text-purple-600 hover:bg-purple-50 hover:scale-105"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content - Add padding to account for fixed nav */}
      <div className="pt-28">
        {renderContent()}
        <Footer />
      </div>
    </div>
  );
}

export default App;
