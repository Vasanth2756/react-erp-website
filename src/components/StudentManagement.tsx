"use client";

import React, { useState, useEffect } from "react";
import { Search, Filter, ChevronDown, ChevronUp, Users, BookOpen, UserCheck, UserX, GraduationCap, Calendar, MapPin, UserPlus, Trash2, Edit3, Eye, EyeOff, Plus } from "lucide-react";

const statusColors: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-800",
  graduated: "bg-blue-100 text-blue-800",
  suspended: "bg-amber-100 text-amber-800",
};

const departmentOptions: Record<string, string> = {
  "Computer Science": "CS",
  "Electrical Engineering": "EE",
  "Marketing": "MKT",
  "Graphic Design": "GD",
};

const SortableTH = ({ label, sortKey, currentSort, onSort, hasArrow = true }: {
  label: string;
  sortKey: string;
  currentSort: string;
  onSort: (key: string) => void;
  hasArrow?: boolean;
}) => (
  <th
    className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors"
    onClick={() => onSort(sortKey)}
  >
    <div className="flex items-center gap-1">
      {label}
      {hasArrow && currentSort===sortKey && (
        <span className="w-3 h-3">
          <ChevronUp className="w-3 h-3" />
        </span>
      )}
    </div>
  </th>
);

const CardRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
    <span className="text-sm font-medium text-foreground">{value}</span>
  </div>
);

const MiniStat = ({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) => (
  <div className="flex items-center justify-between bg-white rounded-lg p-4 border border-gray-200">
    <div>
      <div className="text-2xl font-bold text-foreground">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
    <div className="p-3 bg-primary/10 rounded-full">
      {icon}
    </div>
  </div>
);

const getInitials = (name: string) => {
  const parts = name.trim().split(" ");
  if (parts.length > 1) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return parts[0].substring(0, 2).toUpperCase();
};

export default function StudentManagement({ className }: { className?: string }) {
  const [students, setStudents] = useState([
    { id: "STU001", name: "Alice Johnson", email: "alice@mail.com", phone: "+1234567890", avatar: "", department: "CS", year: "3", status: "active", dob: "2002-04-15", address: "New York" },
    { id: "STU002", name: "Bob Smith", email: "bob@mail.com", phone: "+1234567891", avatar: "", department: "EE", year: "2", status: "suspended", dob: "2003-08-22", address: "Los Angeles" },
    { id: "STU003", name: "Clara Wu", email: "clara@mail.com", phone: "+1234567892", avatar: "", department: "MKT", year: "4", status: "graduated", dob: "2001-11-30", address: "Chicago" },
    { id: "STU004", name: "David Brown", email: "david@mail.com", phone: "+1234567893", avatar: "", department: "GD", year: "2", status: "active", dob: "2004-01-05", address: "Seattle" },
  ]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("name");
  const [showForm, setShowForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});

  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "",
    dob: "", department: "CS", year: "1", status: "active", password: "", confirmPassword: ""
  });

  const filtered = students.filter((s) => {
    const match = `${s.name} ${s.email} ${s.id}`.toLowerCase().includes(search.toLowerCase());
    const stat = statusFilter === "all" || s.status === statusFilter;
    return match && stat;
  });

  const stats = {
    total: students.length,
    active: students.filter((s) => s.status === "active").length,
    graduates: students.filter((s) => s.status === "graduated").length,
    suspended: students.filter((s) => s.status === "suspended").length,
  };

  const handleSave = () => {
    if (editId) {
      setStudents((prev) => prev.map((st) => (st.id === editId ? { ...st, ...form } : st)));
    } else {
      setStudents((prev) => [...prev, { id:"STU"+String(prev.length+1).padStart(3,'0'), ...form }]);
    }
    setShowForm(false);
    setEditId(null);
    setForm({ name:"", email:"", phone:"", address:"", dob:"", department:"CS", year:"1", status:"active", password:"", confirmPassword:""});
  };

  const handleEdit = (st: any) => {
    setEditId(st.id);
    setForm({ ...st, password:"", confirmPassword:"" });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setShowDeleteConfirm(null);
  };

  const togglePassword = (field: string) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className={`min-h-screen bg-background text-foreground p-4 md:p-6 ${className || ""}`}>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold">Student Management</h1>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-3">
              <MiniStat value={stats.total.toString()} label="Total" icon={<Users className="w-6 h-6 text-primary" />} />
              <MiniStat value={stats.active.toString()} label="Active" icon={<UserCheck className="w-6 h-6 text-emerald-600" />} />
              <MiniStat value={stats.graduates.toString()} label="Graduated" icon={<GraduationCap className="w-6 h-6 text-blue-600" />} />
              <MiniStat value={stats.suspended.toString()} label="Suspended" icon={<UserX className="w-6 h-6 text-amber-600" />} />
            </div>
            <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
              <Plus className="w-4 h-4"/> Add Student
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4"/>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, ID..." className="w-full pl-10 pr-3 py-2 rounded-lg bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"/>
          </div>
          <div className="flex items-center gap-2">
            {["all","active","graduated","suspended"].map((s) => (
              <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1 rounded-full text-sm capitalize ${statusFilter===s?"bg-primary text-primary-foreground shadow":"bg-white border border-gray-200 text-foreground hover:bg-gray-50"}`}>{s}</button>
            ))}
          </div>
        </div>

        <div className="md:hidden grid grid-cols-2 gap-3">
          <MiniStat value={stats.total.toString()} label="Total" icon={<Users className="w-6 h-6 text-primary" />} />
          <MiniStat value={stats.active.toString()} label="Active" icon={<UserCheck className="w-6 h-6 text-emerald-600" />} />
          <MiniStat value={stats.graduates.toString()} label="Graduated" icon={<GraduationCap className="w-6 h-6 text-blue-600" />} />
          <MiniStat value={stats.suspended.toString()} label="Suspended" icon={<UserX className="w-6 h-6 text-amber-600" />} />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <SortableTH label="Student" sortKey="name" currentSort={sort} onSort={setSort}/>
                <SortableTH label="Department" sortKey="department" currentSort={sort} onSort={setSort}/>
                <SortableTH label="Status" sortKey="status" currentSort={sort} onSort={setSort}/>
                <SortableTH label="Year" sortKey="year" currentSort={sort} onSort={setSort}/>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filtered.map((st) => (
                <tr key={st.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold">{getInitials(st.name)}</div>
                      <div>
                        <div className="font-medium text-foreground">{st.name}</div>
                        <div className="text-sm text-muted-foreground">{st.id}, {st.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">{st.department}</td>
                  <td className="px-6 py-4 whitespace-nowrap"><span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusColors[st.status]}`}>{st.status}</span></td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">{st.year}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(st)} className="p-1 rounded hover:bg-gray-200 transition"><Edit3 className="w-4 h-4 text-muted-foreground"/></button>
                      <button onClick={() => setShowDeleteConfirm(st.id)} className="p-1 rounded hover:bg-gray-200 transition"><Trash2 className="w-4 h-4 text-destructive"/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-10 text-muted-foreground">No students match your criteria.</div>
          )}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-full max-w-2xl p-6 space-y-4 overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-heading font-semibold">{editId ? "Edit Student" : "Add Student"}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input value={form.name} onChange={(e) => setForm({...form, name:e.target.value})} placeholder="Full Name" className="px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"/>
              <input value={form.email} onChange={(e) => setForm({...form, email:e.target.value})} type="email" placeholder="Email" className="px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"/>
              <input value={form.phone} onChange={(e) => setForm({...form, phone:e.target.value})} placeholder="Phone" className="px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"/>
              <input value={form.dob} onChange={(e) => setForm({...form, dob:e.target.value})} type="date" className="px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"/>
              <select value={form.department} onChange={(e) => setForm({...form, department:e.target.value})} className="px-3 py-2 rounded border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary">
                {Object.keys(departmentOptions).map((d) => (<option key={d} value={departmentOptions[d]}>{d}</option>))}
              </select>
              <select value={form.year} onChange={(e) => setForm({...form, year:e.target.value})} className="px-3 py-2 rounded border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary">
                {Array.from({length: 4}, (_, i) => i + 1).map((y) => (<option key={y} value={String(y)}>{y}</option>))}
              </select>
              <select value={form.status} onChange={(e) => setForm({...form, status:e.target.value})} className="px-3 py-2 rounded border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary">
                {Object.keys(statusColors).map((s) => (<option key={s} value={s} className="capitalize">{s}</option>))}
              </select>
              <input value={form.address} onChange={(e) => setForm({...form, address:e.target.value})} placeholder="Address" className="px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"/>
              <input value={form.password} onChange={(e) => setForm({...form, password:e.target.value})} type={showPasswords.password ? "text":"password"} placeholder="Password" className="px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"/>
              <input value={form.confirmPassword} onChange={(e) => setForm({...form, confirmPassword:e.target.value})} type={showPasswords.confirmPassword ? "text":"password"} placeholder="Confirm Password" className="px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"/>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <button type="button" onClick={() => togglePassword("password")} className="flex items-center gap-2 text-sm text-muted-foreground">{showPasswords.password ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>} Show Password</button>
              <button type="button" onClick={() => togglePassword("confirmPassword")} className="flex items-center gap-2 text-sm text-muted-foreground">{showPasswords.confirmPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>} Show Confirm</button>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-200">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 rounded bg-gray-200 text-foreground hover:bg-gray-300 transition">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 rounded bg-primary text-primary-foreground hover:opacity-90 transition">{editId?"Save Changes":"Add Student"}</button>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-full max-w-md p-6 space-y-4">
            <p className="text-foreground font-medium">Delete this student? This action cannot be undone.</p>
            <div className="flex items-center justify-end gap-3">
              <button onClick={() => setShowDeleteConfirm(null)} className="px-4 py-2 rounded bg-gray-200 text-foreground hover:bg-gray-300 transition">Cancel</button>
              <button onClick={() => handleDelete(showDeleteConfirm)} className="px-4 py-2 rounded bg-destructive text-destructive-foreground hover:opacity-90 transition">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}