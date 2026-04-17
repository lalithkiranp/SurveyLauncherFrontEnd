import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "" });

  const fetchEmployees = () => {
    axios.get("/admin/employees").then(res => setEmployees(res.data));
  };

  const startEdit = (employee) => {
    setEditingEmployeeId(employee.id);
    setEditForm({ name: employee.name, email: employee.email });
  };

  const cancelEdit = () => {
    setEditingEmployeeId(null);
    setEditForm({ name: "", email: "" });
  };

  const saveEmployee = async (id) => {
    await axios.put(`/admin/employees/${id}`, editForm);
    cancelEdit();
    fetchEmployees();
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async () => {
    await axios.post("/admin/employees", form);
    setForm({ name: "", email: "" });
    fetchEmployees();
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`/admin/employees/${id}`);
    fetchEmployees();
  };

  return (
    <div className="min-h-screen bg-sky-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-sky-200/30 backdrop-blur-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-slate-900">Employees</h2>
              <p className="mt-2 text-slate-600">Manage employee records and invitations.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <button
                onClick={addEmployee}
                className="rounded-full bg-linear-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/20 transition duration-300 hover:scale-[1.01] hover:shadow-sky-500/30 sm:col-span-2"
              >
                Add Employee
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {employees.map(emp => (
              <div
                key={emp.id}
                className="flex flex-col gap-4 rounded-3xl border border-sky-200/60 bg-sky-50/80 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                {editingEmployeeId === emp.id ? (
                  <div className="grid w-full gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                    <div className="grid gap-3">
                      <input
                        className="rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        placeholder="Name"
                      />
                      <input
                        className="rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                        placeholder="Email"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => saveEmployee(emp.id)}
                        className="rounded-3xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{emp.name}</p>
                      <p className="text-sm text-slate-600">{emp.email}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => startEdit(emp)}
                        className="rounded-3xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteEmployee(emp.id)}
                        className="rounded-3xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
