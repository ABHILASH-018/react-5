// Layout.jsx
// This component wraps every page - it holds the Navbar and a footer
// so I don't have to copy-paste them into every single page component.
// The "children" prop is how React passes whatever is nested inside <Layout>...</Layout>
// I learned about this from the React docs - it's basically a slot for page content.

import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0f0e2a", color: "white", display: "flex", flexDirection: "column" }}>
      
      {/* Navbar stays at top on every page */}
      <Navbar />

      {/* this is where the page content goes - Home, Dashboard, etc */}
      <main style={{ flex: 1, maxWidth: "900px", margin: "0 auto", width: "100%", padding: "30px 20px" }}>
        {children}
      </main>

      {/* simple footer */}
      <footer style={{ textAlign: "center", padding: "16px", color: "#64748b", fontSize: "13px", borderTop: "1px solid #1e293b" }}>
        React Router DOM practice project — Task 27
      </footer>
    </div>
  );
}
