import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-sky-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-sky-200/30 backdrop-blur-sm">
          <h2 className="text-3xl font-semibold text-slate-900">Admin Dashboard</h2>
          <p className="mt-3 text-slate-600">Welcome! Manage surveys, teams, and results from one place.</p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-sky-200/60 bg-sky-50/80 p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-500">Surveys</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">Fast access</p>
              <p className="mt-2 text-sm text-slate-600">Create, launch, and export survey data.</p>
            </div>
            <div className="rounded-3xl border border-sky-200/60 bg-sky-50/80 p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-500">Employees</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">Team details</p>
              <p className="mt-2 text-sm text-slate-600">Add or remove employees with ease.</p>
            </div>
            <div className="rounded-3xl border border-sky-200/60 bg-sky-50/80 p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-500">Stats</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">Live reports</p>
              <p className="mt-2 text-sm text-slate-600">Review survey performance at a glance.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
