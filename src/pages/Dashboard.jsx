const stats = [
  { label: "Active Users", value: "1,204", change: "+12%" },
  { label: "Revenue", value: "$8,940", change: "+4.3%" },
  { label: "Sessions", value: "3,021", change: "-1.2%" },
  { label: "Bounce Rate", value: "28%", change: "-2.4%" },
];

export default function Dashboard() {
  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-slate-400 mt-1">
          Overview of your app's activity this week.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <p className="text-sm text-slate-400">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
            <p
              className={`text-xs mt-2 font-medium ${
                s.change.startsWith("-") ? "text-rose-400" : "text-emerald-400"
              }`}
            >
              {s.change} vs last week
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="font-semibold mb-4">Recent Activity</h2>
        <ul className="divide-y divide-slate-800">
          {[
            "New user signed up — 2 min ago",
            "Payment received — 18 min ago",
            "Server deployment completed — 1 hr ago",
            "New comment on Task 27 — 3 hr ago",
          ].map((item) => (
            <li key={item} className="py-3 text-sm text-slate-300">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
