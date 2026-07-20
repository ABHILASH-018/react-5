import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="flex flex-col items-center text-center gap-6 py-16">
      <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
        Task 27 · React Router DOM
      </span>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl">
        Navigate your app with{" "}
        <span className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
          zero page reloads
        </span>
      </h1>
      <p className="text-slate-400 max-w-xl">
        This is the Home route. Use the navbar above, or the buttons below, to
        move between Dashboard, Login, and Signup — all rendered client-side
        with react-router-dom.
      </p>

      <div className="flex flex-wrap gap-4 justify-center pt-2">
        <Link
          to="/dashboard"
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-medium transition-colors shadow-lg shadow-indigo-500/20"
        >
          Go to Dashboard
        </Link>
        <Link
          to="/signup"
          className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-medium transition-colors border border-slate-700"
        >
          Create an account
        </Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 pt-12 w-full">
        {[
          { title: "Fast", desc: "Client-side routing, no full reloads." },
          { title: "Simple", desc: "Declarative <Routes> and <Route>." },
          { title: "Styled", desc: "Tailwind CSS utility-first design." },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left hover:border-indigo-500/40 transition-colors"
          >
            <h3 className="font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
