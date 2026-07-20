import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10">
        {children}
      </main>
      <footer className="text-center text-slate-500 text-xs py-6 border-t border-slate-800">
        Built with React Router DOM · Tailwind CSS · Vite
      </footer>
    </div>
  );
}
