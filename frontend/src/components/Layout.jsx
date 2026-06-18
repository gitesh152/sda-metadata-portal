import { Link, NavLink } from "react-router-dom";

export default function Layout({ children }) {
  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? "bg-teal-700 text-white shadow-sm" : "text-slate-700 hover:bg-white hover:text-slate-900"}`;

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/60 bg-white/75 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <Link to="/" className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              State Data Authority, Uttar Pradesh
            </p>
            <h1 className="text-xl font-semibold text-slate-950">
              Metadata Registry Platform
            </h1>
          </Link>
          <nav className="flex items-center gap-2">
            <NavLink to="/" end className={navClass}>
              Discover datasets
            </NavLink>
            <NavLink to="/register" className={navClass}>
              Register dataset
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
