import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState(false);

  const goToLogin = () => {
    setRevealed(true);
    setTimeout(() => navigate("/login"), 650);
  };

  return (
    <main className="landing-background min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center justify-center">
        <div className="relative w-full overflow-hidden rounded-4xl border border-white/10 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="absolute inset-x-0 top-0 h-64 bg-linear-to-b from-sky-500/20 to-transparent opacity-70" />

          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6 text-white">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-slate-200">
                Survey launcher</span>
              <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
                Build better surveys, launch faster, and collect smarter responses.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                A polished admin experience for managing employees, surveys, and results — now with a modern landing page and clear login flow.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={goToLogin}
                  className="button-primary rounded-full bg-linear-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/20 transition duration-300 hover:scale-[1.02] hover:shadow-sky-500/30"
                >
                  Start managing surveys
                </button>
                <button
                  onClick={goToLogin}
                  className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:border-white/40 hover:bg-white/15"
                >
                  Go to admin login
                </button>
              </div>
            </div>

            <div className="relative rounded-4xl bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10 backdrop-blur-xl">
              <div className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Admin preview</div>
              <div className="mt-5 space-y-4 rounded-4xl border border-white/10 bg-slate-950/90 p-6 text-slate-200 shadow-lg shadow-slate-950/20 transition duration-700 ease-out"
                aria-hidden="true"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="h-3.5 w-28 rounded-full bg-slate-700" />
                  <div className="h-3.5 w-14 rounded-full bg-slate-700" />
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-4">
                  <div className="text-sm text-slate-400">Login panel</div>
                  <div className="mt-4 space-y-3">
                    <div className="h-12 rounded-3xl bg-slate-800" />
                    <div className="h-12 rounded-3xl bg-slate-800" />
                    <div className="h-12 rounded-3xl bg-indigo-600/90" />
                  </div>
                </div>
              </div>
              <div className={`landing-login-panel absolute inset-0 rounded-4xl bg-slate-950/95 p-8 transition duration-700 ${revealed ? "landing-login-panel-open" : ""}`}> 
                <div className="space-y-5">
                  <div className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Login reveal</div>
                  <div className="rounded-4xl bg-slate-900 p-5 shadow-lg shadow-slate-950/20">
                    <div className="mb-4 h-12 rounded-3xl bg-slate-800" />
                    <div className="mb-4 h-12 rounded-3xl bg-slate-800" />
                    <div className="h-12 rounded-3xl bg-indigo-600/90" />
                  </div>
                  <p className="text-sm leading-6 text-slate-400">
                    Enjoy a smooth transition into the login page, then sign in to access surveys, employees, and analytics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
