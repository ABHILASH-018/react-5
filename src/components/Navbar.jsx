// Navbar.jsx
// I'm using NavLink here instead of regular Link because NavLink gives me
// the "isActive" prop automatically - that way I can style the active link differently
// without tracking state manually. Took me a while to figure this out!

import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    // sticky so the navbar stays at the top when you scroll down
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 24px", backgroundColor: "#1e1b4b", position: "sticky", top: 0, zIndex: 100 }}>
      
      {/* app name / logo area */}
      <div style={{ color: "white", fontWeight: "bold", fontSize: "18px" }}>
        MyRouterApp
      </div>

      {/* nav links */}
      <div style={{ display: "flex", gap: "12px" }}>
        
        {/* "end" prop on Home link is important! without it, "/" matches every route */}
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            color: isActive ? "#a5b4fc" : "#cbd5e1",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: "6px",
            backgroundColor: isActive ? "#312e81" : "transparent",
            fontWeight: isActive ? "600" : "400",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/dashboard"
          style={({ isActive }) => ({
            color: isActive ? "#a5b4fc" : "#cbd5e1",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: "6px",
            backgroundColor: isActive ? "#312e81" : "transparent",
            fontWeight: isActive ? "600" : "400",
          })}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/login"
          style={({ isActive }) => ({
            color: isActive ? "#a5b4fc" : "#cbd5e1",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: "6px",
            backgroundColor: isActive ? "#312e81" : "transparent",
            fontWeight: isActive ? "600" : "400",
          })}
        >
          Login
        </NavLink>

        <NavLink
          to="/signup"
          style={({ isActive }) => ({
            color: isActive ? "#a5b4fc" : "#cbd5e1",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: "6px",
            backgroundColor: isActive ? "#312e81" : "transparent",
            fontWeight: isActive ? "600" : "400",
          })}
        >
          Signup
        </NavLink>

      </div>
    </nav>
  );
}
