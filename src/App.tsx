import { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Home from "./components/Home";
import Profile from "./components/Profile";

import './App.css'

export default function App() {
  const [userId, setUserId] = useState<string | null>(null);
  const [isSignup, setIsSignup] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "profile">("home");

  if (!userId) {
    return (
      <div>
        {isSignup ? (
          <Signup onSignup={setUserId} />
        ) : (
          <Login onLogin={setUserId} />
        )}
        <button onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "Back to Login" : "Create Account"}
        </button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="nav-buttons">
        <button onClick={() => setUserId(null)}>Logout</button>
        <button onClick={() => setActiveTab("home")}>Home</button>
        <button onClick={() => setActiveTab("profile")}>Profile</button>
      </div>

      <div className="content-container">
        {activeTab === "home" && <Home userId={userId} />}
        {activeTab === "profile" && <Profile userId={userId} />}
      </div>
    </div>
  );
}
