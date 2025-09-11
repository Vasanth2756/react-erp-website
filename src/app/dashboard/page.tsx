import React from "react";
import Link from "next/link";
import { BarChart3, Calendar, FileText, Users, BookOpen, Award, TrendingUp, Clock } from "lucide-react";

export default function DashboardPage() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  // minutes spent per day (last 7 days)
  const data = [72, 95, 88, 130, 110, 145, 100];
  const max = Math.max(...data, 1);
  const w = 640, h = 180, pad = 28;
  const coords = data.map((v, i) => {
    const x = pad + (i * (w - 2 * pad)) / (data.length - 1);
    const y = h - pad - (v / max) * (h - 2 * pad);
    return { x, y };
  });
  const d = coords.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");
  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      {/* Layout with left icon-only sidebar */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          <aside className="w-14 shrink-0">
            <nav aria-label="Quick links" className="sticky top-8 flex flex-col items-center gap-2 rounded-lg border bg-card p-2">
              <Link href="/attendance" className="group p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-primary transition-colors" title="Attendance">
                <Calendar className="h-5 w-5" />
                <span className="sr-only">Attendance</span>
              </Link>
              <Link href="/profile" className="group p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-primary transition-colors" title="Profile">
                <Users className="h-5 w-5" />
                <span className="sr-only">Profile</span>
              </Link>
              <Link href="/analysis" className="group p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-primary transition-colors" title="Customized Analysis">
                <BarChart3 className="h-5 w-5" />
                <span className="sr-only">Customized Analysis</span>
              </Link>
            </nav>
          </aside>

          <main className="w-full space-y-8">
            {/* Welcome Section */}
            <section className="rounded-lg bg-card border p-6">
              <h1 className="text-2xl font-semibold">Welcome back, Student!</h1>
              <p className="text-sm text-muted-foreground mt-1">Here is a quick snapshot of your academics.</p>
            </section>

            {/* Quick Stats Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-lg border bg-primary/5 p-5 hover:bg-primary/10 transition-colors group">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Overall Grade</p>
                    <p className="text-2xl font-bold text-primary group-hover:text-primary/90 transition-colors">A-</p>
                  </div>
                  <Award className="h-8 w-8 text-primary/60 group-hover:text-primary/80 transition-colors" />
                </div>
              </div>
              
              <div className="rounded-lg border bg-card p-5 hover:bg-accent transition-colors group">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Attendance Rate</p>
                    <p className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">94%</p>
                  </div>
                  <Users className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
              
              <div className="rounded-lg border bg-card p-5 hover:bg-accent transition-colors group">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed Courses</p>
                    <p className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">18</p>
                  </div>
                  <BookOpen className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
              
              <div className="rounded-lg border bg-card p-5 hover:bg-accent transition-colors group">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Current Credits</p>
                    <p className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">142</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </section>

            {/* Social media analysis (short time) */}
            <section className="rounded-lg bg-card border p-6 hover:border-primary/20 transition-all duration-200">
              <h2 className="text-xl font-semibold">Social Media Time Spent (Past 7 days)</h2>
              <p className="text-sm text-muted-foreground mb-4">Minutes per day across the last week.</p>
              <div className="h-44 w-full rounded-md bg-background flex items-center justify-center text-muted-foreground border">
                <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full">
                  {/* X axis */}
                  <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="var(--color-border)" />
                  {/* Y axis */}
                  <line x1={pad} y1={pad} x2={pad} y2={h - pad} stroke="var(--color-border)" />
                  {/* Grid lines */}
                  {[0.25, 0.5, 0.75].map((t) => (
                    <line key={t} x1={pad} y1={pad + t * (h - 2 * pad)} x2={w - pad} y2={pad + t * (h - 2 * pad)} stroke="var(--color-accent)" strokeDasharray="4 4" />
                  ))}
                  {/* Line */}
                  <path d={d} fill="none" stroke="var(--color-primary)" strokeWidth={2} />
                  {/* Points */}
                  {coords.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r={3} fill="var(--color-primary)" />
                  ))}
                  {/* Day labels */}
                  {days.map((dLabel, i) => {
                    const x = pad + (i * (w - 2 * pad)) / (days.length - 1);
                    return (
                      <text key={dLabel} x={x} y={h - pad + 16} textAnchor="middle" fontSize="10" fill="var(--color-muted-foreground)">{dLabel}</text>
                    );
                  })}
                  {/* Max label */}
                  <text x={pad - 6} y={pad - 6} textAnchor="end" fontSize="10" fill="var(--color-muted-foreground)">{max}m</text>
                </svg>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="rounded-md border p-3 bg-background hover:bg-accent transition-colors group">
                  <div className="text-xs text-muted-foreground">Total Minutes</div>
                  <div className="text-lg font-semibold text-primary group-hover:text-primary/80">{data.reduce((a, b) => a + b, 0)}m</div>
                </div>
                <div className="rounded-md border p-3 bg-background hover:bg-accent transition-colors group">
                  <div className="text-xs text-muted-foreground">Daily Avg</div>
                  <div className="text-lg font-semibold text-foreground group-hover:text-primary">{Math.round(data.reduce((a,b)=>a+b,0)/data.length)}m</div>
                </div>
                <div className="rounded-md border p-3 bg-background hover:bg-accent transition-colors group">
                  <div className="text-xs text-muted-foreground">Peak Day</div>
                  <div className="text-lg font-semibold text-foreground group-hover:text-primary">{days[data.indexOf(max)]}</div>
                </div>
                <div className="rounded-md border p-3 bg-background hover:bg-accent transition-colors group">
                  <div className="text-xs text-muted-foreground">Max Minutes</div>
                  <div className="text-lg font-semibold text-foreground group-hover:text-primary">{max}m</div>
                </div>
              </div>
            </section>

            {/* Marks per subject */}
            <section className="rounded-lg bg-card border p-6 hover:border-primary/20 transition-all duration-200">
              <h2 className="text-xl font-semibold">Marks by Subject</h2>
              <div className="overflow-x-auto mt-4 rounded-md border">
                <table className="min-w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr className="text-left text-muted-foreground">
                      <th className="py-3 px-4 font-medium">Subject</th>
                      <th className="py-3 px-4 font-medium">Internal</th>
                      <th className="py-3 px-4 font-medium">Mid</th>
                      <th className="py-3 px-4 font-medium">Final</th>
                      <th className="py-3 px-4 font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { s: "Mathematics", i: 18, m: 26, f: 45 },
                      { s: "Physics", i: 17, m: 24, f: 42 },
                      { s: "Chemistry", i: 19, m: 25, f: 44 },
                      { s: "English", i: 20, m: 27, f: 46 },
                    ].map((row, index) => {
                      const total = row.i + row.m + row.f;
                      return (
                        <tr key={row.s} className="border-t hover:bg-accent/50 transition-colors">
                          <td className="py-3 px-4 font-medium">{row.s}</td>
                          <td className="py-3 px-4">{row.i}</td>
                          <td className="py-3 px-4">{row.m}</td>
                          <td className="py-3 px-4">{row.f}</td>
                          <td className="py-3 px-4 font-semibold text-primary">{total}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Ongoing assignments */}
            <section className="rounded-lg bg-card border p-6 hover:border-primary/20 transition-all duration-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Ongoing Assignments</h2>
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
              <ul className="mt-4 space-y-3">
                {[
                  { t: "Lab Report 3", due: "Sep 20" },
                  { t: "Essay: Modern Poetry", due: "Sep 22" },
                  { t: "Project: IoT Prototype", due: "Sep 29" },
                ].map((a) => (
                  <li key={a.t} className="flex items-center justify-between rounded-md border p-4 bg-background hover:bg-accent transition-colors group">
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium group-hover:text-primary transition-colors">{a.t}</span>
                    </div>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">Due {a.due}</span>
                  </li>
                ))}
              </ul>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}