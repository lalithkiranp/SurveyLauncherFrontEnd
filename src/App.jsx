import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Surveys from "./pages/Surveys";
import CreateSurvey from "./pages/CreateSurvey";
import SurveyForm from "./pages/SurveyForm";
import Stats from "./pages/Stats";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/survey/:id" element={<SurveyForm />} />

          {/* Admin */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/surveys" element={<Surveys />} />
          <Route path="/create-survey" element={<CreateSurvey />} />
          <Route path="/stats/:id" element={<Stats />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
