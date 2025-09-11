"use client";

import React, { useMemo, useState, useCallback } from "react";
import Header from "@/components/Header";
import DashboardOverview from "@/components/DashboardOverview";
import StudentManagement from "@/components/StudentManagement";
import CourseManagement from "@/components/CourseManagement";
import FacultySection from "@/components/FacultySection";
import AdminPanel from "@/components/AdminPanel";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LayoutDashboard, GraduationCap, SquareUser, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Role = "Student" | "Faculty" | "Admin";

const SECTION_OPTIONS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "students", label: "Students", icon: GraduationCap },
  { key: "courses", label: "Courses", icon: LayoutDashboard },
  { key: "faculty", label: "Faculty", icon: SquareUser },
  { key: "admin", label: "Administration", icon: Settings },
] as const;

type SectionKey = typeof SECTION_OPTIONS[number]["key"];

export default function Page() {
  const [role, setRole] = useState<Role>("Admin");
  const [active, setActive] = useState<SectionKey>("overview");

  const user = useMemo(
    () => ({
      name: role === "Admin" ? "Alex Johnson" : role === "Faculty" ? "Dr. Priya Shah" : "Jamie Lee",
      role,
      avatarUrl:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=256&h=256&fit=crop&auto=format&q=60",
      notifications: 3,
    }),
    [role]
  );

  const currentPath = useMemo(() => {
    switch (active) {
      case "overview":
        return "/dashboard";
      case "students":
        return "/students";
      case "courses":
        return "/courses";
      case "faculty":
        return "/faculty";
      case "admin":
        return "/administration";
      default:
        return "/dashboard";
    }
  }, [active]);

  const handleQuickAddStudent = useCallback(() => {
    setActive("students");
  }, []);

  const handleQuickCreateCourse = useCallback(() => {
    setActive("courses");
  }, []);

  const handleQuickReport = useCallback(() => {
    setActive("admin");
  }, []);

  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <Header brandName="Greenfield College" currentPath={currentPath} user={user} />
      <main className="w-full">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          {/* Invite Hero */}
          <section className="mb-6 rounded-xl border bg-card p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold">Invite your classmates</h1>
                <p className="text-sm text-muted-foreground">Share access and jump to key pages below.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/dashboard" className="inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Dashboard</Link>
                <Link href="/chat" className="inline-flex items-center rounded-md border px-3 py-2 text-sm font-medium hover:bg-accent">Chat</Link>
                <Link href="/suggestion" className="inline-flex items-center rounded-md border px-3 py-2 text-sm font-medium hover:bg-accent">Suggestion</Link>
              </div>
            </div>
          </section>

          {/* Role Switcher */}
          <section className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  College ERP Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage academics, enrollment, and administration with role-specific tools.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-md border bg-card p-1">
                {(["Student", "Faculty", "Admin"] as Role[]).map((r) => (
                  <Button
                    key={r}
                    type="button"
                    size="sm"
                    variant={role === r ? "default" : "ghost"}
                    className="px-3"
                    aria-pressed={role === r}
                    onClick={() => setRole(r)}
                  >
                    {r}
                  </Button>
                ))}
              </div>
            </div>

            {/* Section Navigation */}
            <nav aria-label="Primary" className="flex items-center gap-2 overflow-x-auto">
              {SECTION_OPTIONS.map(({ key, label, icon: Icon }) => {
                const disabled =
                  (key === "admin" && role !== "Admin") ? true : false;
                return (
                  <Button
                    key={key}
                    type="button"
                    variant={active === key ? "default" : "outline"}
                    className={cn(
                      "gap-2 rounded-md",
                      disabled && "opacity-60 cursor-not-allowed"
                    )}
                    aria-pressed={active === key}
                    onClick={() => !disabled && setActive(key)}
                    disabled={disabled}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </Button>
                );
              })}
            </nav>
          </section>

          <Separator className="my-6" />

          {/* Sections */}
          <div className="flex flex-col gap-8">
            {active === "overview" && (
              <div className="flex flex-col gap-8">
                <DashboardOverview
                  userName={user.name}
                  role={user.role}
                  onAddStudent={handleQuickAddStudent}
                  onCreateCourse={handleQuickCreateCourse}
                  onGenerateReport={handleQuickReport}
                />
                <div className="grid gap-6 lg:grid-cols-2">
                  <CourseManagement className="order-2 lg:order-1" />
                  <FacultySection className="order-1 lg:order-2" />
                </div>
              </div>
            )}

            {active === "students" && (
              <div className="flex flex-col gap-6">
                <StudentManagement />
              </div>
            )}

            {active === "courses" && (
              <div className="flex flex-col gap-6">
                <CourseManagement />
              </div>
            )}

            {active === "faculty" && (
              <div className="flex flex-col gap-6">
                <FacultySection />
              </div>
            )}

            {active === "admin" && role === "Admin" && (
              <div className="flex flex-col gap-6">
                <AdminPanel />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}