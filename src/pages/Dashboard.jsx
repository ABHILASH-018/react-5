// Dashboard.jsx
// Protected pages normally require login - I haven't added auth yet
// but for now this just shows some placeholder stats

export default function Dashboard() {

  // normally this data would come from an API but for now I'm just hardcoding it
  // to focus on the routing part
  const stats = [
    { name: "Users", number: "1,204" },
    { name: "Revenue", number: "$8,940" },
    { name: "Sessions", number: "3,021" },
    { name: "Bounce Rate", number: "28%" },
  ];

  const recentActivity = [
    "New user signed up — 2 min ago",
    "Payment received — 18 min ago",
    "Deployment done — 1 hr ago",
    "New comment — 3 hr ago",
  ];

  return (
    <div>
      <h1 style={{ fontSize: "28px", marginBottom: "6px", color: "white" }}>Dashboard</h1>
      <p style={{ color: "#94a3b8", marginBottom: "28px" }}>Here's a quick overview.</p>

      {/* stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px", marginBottom: "30px" }}>
        {stats.map((item) => (
          <div
            key={item.name}
            style={{ backgroundColor: "#1e1b4b", padding: "18px", borderRadius: "10px", border: "1px solid #312e81" }}
          >
            <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "6px" }}>{item.name}</p>
            <p style={{ color: "white", fontSize: "24px", fontWeight: "bold" }}>{item.number}</p>
          </div>
        ))}
      </div>

      {/* recent activity list */}
      <div style={{ backgroundColor: "#1e1b4b", padding: "20px", borderRadius: "10px", border: "1px solid #312e81" }}>
        <h2 style={{ color: "white", fontSize: "16px", marginBottom: "14px" }}>Recent Activity</h2>
        
        {/* mapping over array to display each item - same pattern as the stats above */}
        {recentActivity.map((activity) => (
          <p
            key={activity}
            style={{ color: "#cbd5e1", fontSize: "14px", padding: "10px 0", borderBottom: "1px solid #312e81" }}
          >
            {activity}
          </p>
        ))}
      </div>
    </div>
  );
}
