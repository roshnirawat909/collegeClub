import React, { useState } from "react";
import LoginForm from "./components/LoginForm.jsx";
import Dashboard from "./components/Dashboard.jsx";
import ClubsSection from "./components/ClubsSection.jsx";
import FeedbackForm from "./components/FeedbackForm.jsx";
import AttendanceSection from "./components/AttendanceSection.jsx";
import ApplicationForm from "./components/ApplicationForm.jsx";
import CertificatesSection from "./components/certificatesSection.jsx";
import SacCouncilSection from "./components/SacCouncilSection.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
import UpdatesSection from "./components/UpdatesSection.jsx";
import Profile from "./components/Profile.jsx";


function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [activeSection, setActiveSection] = useState("dashboard");

  const login = (email, password) => {
    const mockUser = { id: 1, name: "Student Name", email, role: "student" };
    localStorage.setItem("user", JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) return <LoginForm onLogin={login} />;

  return (
    <div className="container">
      <header className="flex justify-between items-center mb-10 bg-white p-4 rounded shadow">
        <h1 className="text-3xl font-bold text-blue-600">
          College Club Management System
        </h1>
        <div>
          <span>
            Welcome, {user.name} ({user.role})
          </span>
          <button
            onClick={logout}
            className="ml-4 bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="flex flex-wrap gap-2 mb-10">
        {[
          "dashboard",
          "clubs",
          "feedback",
          "attendance",
          "application",
          "certificates",
          "sac",
          "updates",
          "profile",
        ].map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </button>
        ))}
        {user.role === "admin" && (
          <button
            onClick={() => setActiveSection("admin")}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Admin
          </button>
        )}
      </nav>

      {/* Render Sections */}
      <main>
        {activeSection === "dashboard" && <Dashboard user={user} />}
        {activeSection === "clubs" && <ClubsSection />}
        {activeSection === "feedback" && <FeedbackForm />}
        {activeSection === "attendance" && <AttendanceSection />}
        {activeSection === "application" && <ApplicationForm />}
        {activeSection === "certificates" && <CertificatesSection />}
        {activeSection === "sac" && <SacCouncilSection />}
        {activeSection === "admin" && user.role === "admin" && <AdminPanel />}
        {activeSection === "updates" && <UpdatesSection />}
        {activeSection === "profile" && <Profile user={user} />}
      </main>
    </div>
  );
}

export default App;