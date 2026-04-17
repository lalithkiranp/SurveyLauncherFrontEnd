import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-sm font-semibold transition ${
    isActive
      ? "bg-slate-900 text-white shadow-sm"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

export default function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <header className="bg-white/90 backdrop-blur-xl shadow-md shadow-slate-200/50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-3xl bg-linear-to-br from-sky-500 via-indigo-500 to-violet-500 shadow-lg shadow-slate-900/10" />
          <div>
            <p className="text-sm font-semibold text-slate-900">SurveyLauncher</p>
            <p className="text-xs text-slate-500">Admin console</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          <NavLink to="/dashboard" className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/employees" className={navLinkClass}>
            Employees
          </NavLink>
          <NavLink to="/surveys" className={navLinkClass}>
            Surveys
          </NavLink>
          <NavLink to="/create-survey" className={navLinkClass}>
            Create Survey
          </NavLink>
        </nav>

        <button
          className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
