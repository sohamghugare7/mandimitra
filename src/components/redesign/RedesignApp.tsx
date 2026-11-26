"use client";

import { useState } from "react";

import Dashboard from "./Dashboard";
import Landing from "./Landing";

export default function RedesignApp() {
  const [currentView, setCurrentView] = useState<"landing" | "app">("landing");

  const navigateToApp = () => {
    window.scrollTo(0, 0);
    setCurrentView("app");
  };

  const navigateToLanding = () => {
    window.scrollTo(0, 0);
    setCurrentView("landing");
  };

  if (currentView === "app") {
    return (
      <div className="redesign-root">
        <Dashboard onBack={navigateToLanding} />
      </div>
    );
  }

  return (
    <div className="redesign-root">
      <Landing onGetStarted={navigateToApp} />
    </div>
  );
}
