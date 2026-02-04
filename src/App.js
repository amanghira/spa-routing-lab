import React from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";

// --- Components for all 4 Experiments ---

const Home = () => (
  <div style={cardStyle}>
    <h2>🏠 Home Page</h2>
    <p style={citeStyle}>Rendering dynamically based on URL without reloading.</p>
  </div>
);

const Contact = () => (
  <div style={cardStyle}>
    <h2>📞 Contact Page</h2>
    <p style={citeStyle}>Rendering dynamically based on URL without reloading.</p>
  </div>
);

const Dashboard = () => (
  <div style={cardStyle}>
    <h2>📊 Dashboard</h2>
    <p style={citeStyle}>Rendering dynamically based on URL without reloading.</p>
  </div>
);

const Profile = () => (
  <div style={cardStyle}>
    <h2>👤 User Profile</h2>
    <p style={citeStyle}>Rendering dynamically based on URL without reloading.</p>
  </div>
);

const NotFound = () => (
  <div style={{ ...cardStyle, borderColor: "#ff4d4d" }}>
    <h2 style={{ color: "#ff4d4d" }}>404 - Page Not Found</h2>
    <p style={citeStyle}>Rendering dynamically based on URL without reloading.</p>
    <Link to="/" style={buttonStyle}>Return Home</Link>
  </div>
);

// --- Main Application Layout ---

export default function App() {
  return (
    <BrowserRouter>
      <div style={appContainer}>
        {/* Navigation Bar (Experiment 2) */}
        <nav style={navStyle}>
          <div style={logoStyle}>SPA-ROUTING-LAB</div>
          <div style={linkGroupStyle}>
            <NavLink to="/" style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}>Home</NavLink>
            <NavLink to="/contact" style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}>Contact</NavLink>
            <NavLink to="/dashboard" style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}>Dashboard</NavLink>
            <NavLink to="/profile" style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}>Profile</NavLink>
          </div>
        </nav>

        {/* Main Routing Area (Experiments 1, 3, & 4) */}
        <main style={mainContentStyle}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        
        <footer style={footerStyle}>
          Experiment Result: Basic routing successfully implemented in a React SPA[cite: 43].
        </footer>
      </div>
    </BrowserRouter>
  );
}

// --- Styles ---

const appContainer = { fontFamily: "system-ui, sans-serif", minHeight: "100vh", backgroundColor: "#f0f2f5" };
const navStyle = { display: "flex", justifyContent: "space-between", padding: "1rem 5%", backgroundColor: "#1a1a1a", color: "white" };
const logoStyle = { fontWeight: "bold", fontSize: "1.2rem" };
const linkGroupStyle = { display: "flex", gap: "25px" };
const linkStyle = { color: "#aaa", textDecoration: "none" };
const activeLinkStyle = { color: "#fff", textDecoration: "none", borderBottom: "2px solid #fff" };
const mainContentStyle = { display: "flex", justifyContent: "center", paddingTop: "60px" };
const cardStyle = { backgroundColor: "white", padding: "40px", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", textAlign: "center", width: "400px" };
const citeStyle = { marginTop: "20px", fontSize: "0.9rem", color: "#555", fontStyle: "italic", borderTop: "1px solid #eee", paddingTop: "15px" };
const buttonStyle = { display: "inline-block", marginTop: "20px", padding: "8px 16px", backgroundColor: "#007bff", color: "white", textDecoration: "none", borderRadius: "4px" };
const footerStyle = { textAlign: "center", padding: "20px", position: "fixed", bottom: 0, width: "100%", fontSize: "0.8rem", color: "#888" };