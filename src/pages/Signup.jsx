// Signup.jsx
// Similar to Login but with an extra "name" field
// I noticed I'm repeating the same input style a lot - maybe I should
// make a reusable InputField component later? For now keeping it simple

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Account created for: " + name);
  }

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    backgroundColor: "#0f0e2a",
    border: "1px solid #334155",
    borderRadius: "8px",
    color: "white",
    fontSize: "14px",
    boxSizing: "border-box",
    marginTop: "6px",
    outline: "none",
  };

  const labelStyle = {
    color: "#cbd5e1",
    fontSize: "14px",
    display: "block",
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", paddingTop: "40px" }}>
      <div
        style={{
          backgroundColor: "#1e1b4b",
          padding: "32px",
          borderRadius: "14px",
          width: "100%",
          maxWidth: "380px",
          border: "1px solid #312e81",
        }}
      >
        <h1 style={{ textAlign: "center", color: "white", marginBottom: "6px" }}>Create Account</h1>
        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "14px", marginBottom: "24px" }}>
          Join MyRouterApp today
        </p>

        <form onSubmit={handleSubmit}>

          {/* name input */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              style={inputStyle}
            />
          </div>

          {/* email input */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={inputStyle}
            />
          </div>

          {/* password input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Make it strong!"
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "11px",
              backgroundColor: "#7c3aed",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            Sign Up
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "14px", marginTop: "20px" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#818cf8", textDecoration: "underline" }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
