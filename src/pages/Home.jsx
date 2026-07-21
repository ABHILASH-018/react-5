// Home.jsx
// This is the landing page - first route, path="/"
// I'm using Link from react-router-dom to navigate without a full page reload
// that's the whole point of client-side routing!

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: "center", paddingTop: "40px" }}>
      
      <h1 style={{ fontSize: "36px", color: "white", marginBottom: "12px" }}>
        Welcome to MyRouterApp 👋
      </h1>

      <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto 30px auto" }}>
        This app uses React Router DOM to switch between pages without reloading.
        Click the links in the navbar or the buttons below to try it out.
      </p>

      {/* buttons to navigate - Link works like an anchor tag but doesn't reload */}
      <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
        <Link
          to="/dashboard"
          style={{
            padding: "10px 22px",
            backgroundColor: "#4f46e5",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
          }}
        >
          Go to Dashboard
        </Link>

        <Link
          to="/signup"
          style={{
            padding: "10px 22px",
            backgroundColor: "#1e293b",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            border: "1px solid #334155",
          }}
        >
          Sign Up
        </Link>
      </div>

      {/* little info section - what I learned doing this task */}
      <div style={{ marginTop: "60px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", textAlign: "left" }}>
        
        <div style={{ backgroundColor: "#1e1b4b", padding: "20px", borderRadius: "12px", border: "1px solid #312e81" }}>
          <h3 style={{ color: "white", marginBottom: "8px" }}>🔗 Link vs NavLink</h3>
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            Use Link for navigation, NavLink when you need to know if the route is active (like for a navbar).
          </p>
        </div>

        <div style={{ backgroundColor: "#1e1b4b", padding: "20px", borderRadius: "12px", border: "1px solid #312e81" }}>
          <h3 style={{ color: "white", marginBottom: "8px" }}>🗺️ Routes & Route</h3>
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            Routes wraps all Route elements. Each Route maps a path to a component — super simple.
          </p>
        </div>

        <div style={{ backgroundColor: "#1e1b4b", padding: "20px", borderRadius: "12px", border: "1px solid #312e81" }}>
          <h3 style={{ color: "white", marginBottom: "8px" }}>🧩 BrowserRouter</h3>
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            BrowserRouter wraps the whole app in main.jsx — it's what makes routing work everywhere.
          </p>
        </div>

      </div>
    </div>
  );
}
