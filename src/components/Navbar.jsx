import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
    isActive
      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
      : "text-slate-300 hover:text-white hover:bg-slate-800"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center font-bold text-white">
            R
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">
            RouteApp
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/login" className={linkClass}>
            Login
          </NavLink>
          <NavLink to="/signup" className={linkClass}>
            Signup
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
