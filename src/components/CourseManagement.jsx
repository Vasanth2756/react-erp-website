"use client";

import React, { useEffect, useMemo, useState } from "react";
import { GraduationCap, SearchX, BookOpenCheck, UserPen, Bookmark, Workflow, BookMinus, BookMarked, Grab, Kanban } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const defaultDepartments = ["Computer Science", "Mathematics", "Physics", "Economics", "English", "Biology"];
const defaultFaculty = [
  { id: "f1", name: "Dr. Alice Nguyen" },
  { id: "f2", name: "Prof. Jason Patel" },
  { id: "f3", name: "Dr. Maria Gomez" },
  { id: "f4", name: "Dr. Li Wei" },
];
const defaultStudents = [
  { id: "s1", name: "Ethan Clark" },
  { id: "s2", name: "Sofia Martinez" },
  { id: "s3", name: "Noah Johnson" },
  { id: "s4", name: "Ava Thompson" },
  { id: "s5", name: "Liam Brown" },
  { id: "s6", name: "Mia Davis" },
];

const seedCourses = [
  {
    id: "c1",
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    credits: 4,
    facultyId: "f1",
    prerequisites: [],
    schedule: "Mon/Wed 10:00–11:30",
    description: "Fundamentals of algorithms, programming, and computer systems.",
    enrolled: ["s1", "s2", "s3"],
  },
  {
    id: "c2",
    code: "MATH201",
    name: "Linear Algebra",
    department: "Mathematics",
    credits: 3,
    facultyId: "f2",
    prerequisites: [],
    schedule: "Tue/Thu 13:00–14:15",
    description: "Vector spaces, linear transformations, eigenvalues and eigenvectors.",
    enrolled: ["s2", "s4"],
  },
  {
    id: "c3",
    code: "PHYS150",
    name: "General Physics",
    department: "Physics",
    credits: 4,
    facultyId: "f3",
    prerequisites: [],
    schedule: "Mon/Wed/Fri 09:00–09:50",
    description: "Mechanics, waves, and thermodynamics.",
    enrolled: [],
  },
];

export default function CourseManagement({
  className,
  style,
  initialCourses,
  departments = defaultDepartments,
  faculty = defaultFaculty,
  students = defaultStudents,
}) {
  // Data state
  const [courses, setCourses] = useState(() => initialCourses && initialCourses.length ? initialCourses : seedCourses);

  // Catalog filters
  const [query, setQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState(undefined);

  // Create/Edit form state
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    code: "",
    name: "",
    department: "",
    credits: 3,
    facultyId: "",
    prerequisites: [],
    schedule: "",
    description: "",
  });
  const [includeInCatalog, setIncludeInCatalog] = useState(true);

  // Enrollment management
  const [enrollCourseId, setEnrollCourseId] = useState("");
  const [draggingId, setDraggingId] = useState(null);

  // Grades
  const [gradeCourseId, setGradeCourseId] = useState("");
  const [grades, setGrades] = useState({}); // { [courseId]: { [studentId]: string } }

  // Attendance
  const [attendanceCourseId, setAttendanceCourseId] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [attendance, setAttendance] = useState({}); // { [courseId]: { [date]: { [studentId]: boolean } } }

  // Derived
  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      const matchesDept = !deptFilter || c.department === deptFilter;
      return matchesQuery && matchesDept && includeInCatalog;
    });
  }, [courses, query, deptFilter, includeInCatalog]);

  const courseById = useMemo(() => {
    const map = new Map();
    for (const c of courses) map.set(c.id, c);
    return map;
  }, [courses]);

  const facultyById = useMemo(() => {
    const map = new Map(faculty.map((f) => [f.id, f]));
    return map;
  }, [faculty]);

  const studentById = useMemo(() => {
    const map = new Map(students.map((s) => [s.id, s]));
    return map;
  }, [students]);

  // Helpers
  function resetForm() {
    setEditingId(null);
    setForm({
      code: "",
      name: "",
      department: "",
      credits: 3,
      facultyId: "",
      prerequisites: [],
      schedule: "",
      description: "",
    });
  }

  function startEdit(course) {
    setEditingId(course.id);
    setForm({
      code: course.code,
      name: course.name,
      department: course.department,
      credits: course.credits,
      facultyId: course.facultyId || "",
      prerequisites: course.prerequisites || [],
      schedule: course.schedule || "",
      description: course.description || "",
    });
    toast("Editing course", { description: `${course.code} • ${course.name}` });
  }

  function upsertCourse(e) {
    e.preventDefault();
    if (!form.code || !form.name || !form.department || !form.credits) {
      toast("Missing required fields", { description: "Please complete code, name, department, and credits." });
      return;
    }
    const payload = {
      code: form.code.trim(),
      name: form.name.trim(),
      department: form.department,
      credits: Number(form.credits),
      facultyId: form.facultyId || "",
      prerequisites: form.prerequisites,
      schedule: form.schedule,
      description: form.description,
    };

    if (editingId) {
      setCourses((prev) => prev.map((c) => (c.id === editingId ? { ...c, ...payload } : c)));
      toast("Course updated", { description: `${payload.code} • ${payload.name}` });
    } else {
      const id = `c_${Date.now()}`;
      setCourses((prev) => [...prev, { id, enrolled: [], ...payload }]);
      toast("Course created", { description: `${payload.code} • ${payload.name}` });
    }
    resetForm();
  }

  function deleteCourse(id) {
    const target = courseById.get(id);
    setCourses((prev) => prev.filter((c) => c.id !== id));
    toast("Course removed", { description: `${target?.code ?? ""} ${target?.name ?? ""}` });
    if (editingId === id) resetForm();
  }

  // Enrollment logic
  const enrollCourse = enrollCourseId ? courseById.get(enrollCourseId) : null;
  const enrolledSet = new Set(enrollCourse?.enrolled || []);
  const availableStudents = students.filter((s) => !enrolledSet.has(s.id));
  const enrolledStudents = students.filter((s) => enrolledSet.has(s.id));

  function enrollStudent(courseId, studentId) {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId && !c.enrolled.includes(studentId) ? { ...c, enrolled: [...c.enrolled, studentId] } : c
      )
    );
  }

  function unenrollStudent(courseId, studentId) {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, enrolled: c.enrolled.filter((id) => id !== studentId) } : c))
    );
  }

  // Grades logic
  const gradeCourse = gradeCourseId ? courseById.get(gradeCourseId) : null;
  const gradeValues = grades[gradeCourseId] || {};
  function setGrade(studentId, value) {
    setGrades((prev) => ({
      ...prev,
      [gradeCourseId]: { ...(prev[gradeCourseId] || {}), [studentId]: value },
    }));
  }
  function saveGrades() {
    if (!gradeCourse) return;
    toast("Grades saved", {
      description: `${gradeCourse.code} • ${gradeCourse.name}`,
    });
  }

  // Attendance logic
  const attCourse = attendanceCourseId ? courseById.get(attendanceCourseId) : null;
  const attForDate = attendance[attendanceCourseId]?.[attendanceDate] || {};
  function toggleAttendance(studentId, present) {
    setAttendance((prev) => ({
      ...prev,
      [attendanceCourseId]: {
        ...(prev[attendanceCourseId] || {}),
        [attendanceDate]: {
          ...(prev[attendanceCourseId]?.[attendanceDate] || {}),
          [studentId]: present,
        },
      },
    }));
  }
  function saveAttendance() {
    if (!attCourse) return;
    toast("Attendance saved", {
      description: `${attCourse.code} • ${attCourse.name} for ${attendanceDate}`,
    });
  }

  // Drag & drop
  function onDragStart(e, sid) {
    setDraggingId(sid);
    e.dataTransfer.setData("text/plain", sid);
    e.dataTransfer.effectAllowed = "move";
  }
  function onDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }
  function onDropEnroll(e) {
    e.preventDefault();
    const sid = e.dataTransfer.getData("text/plain") || draggingId;
    if (!sid || !enrollCourse) return;
    enrollStudent(enrollCourse.id, sid);
    setDraggingId(null);
  }
  function onDropUnenroll(e) {
    e.preventDefault();
    const sid = e.dataTransfer.getData("text/plain") || draggingId;
    if (!sid || !enrollCourse) return;
    unenrollStudent(enrollCourse.id, sid);
    setDraggingId(null);
  }

  // Responsive safety: ensure no overflow
  const gridCols = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4";

  return (
    <section className={classNames("w-full max-w-full", className)} style={style} aria-label="Course management">
      <Card className="bg-card border rounded-lg">
        <CardHeader className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-xl sm:text-2xl">Course Management</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
              ERP • Admin Suite
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">Search, create, enroll, grade, and track attendance with a streamlined workflow.</p>
        </CardHeader>
        <CardContent className="pt-0">
          <Tabs defaultValue="catalog" className="w-full">
            <TabsList className="w-full justify-start overflow-x-auto">
              <TabsTrigger value="catalog" className="min-w-fit">
                <BookMarked className="mr-2 h-4 w-4" aria-hidden="true" />
                Catalog
              </TabsTrigger>
              <TabsTrigger value="editor" className="min-w-fit">
                <BookOpenCheck className="mr-2 h-4 w-4" aria-hidden="true" />
                Create / Edit
              </TabsTrigger>
              <TabsTrigger value="enroll" className="min-w-fit">
                <Workflow className="mr-2 h-4 w-4" aria-hidden="true" />
                Enrollment
              </TabsTrigger>
              <TabsTrigger value="grades" className="min-w-fit">
                <UserPen className="mr-2 h-4 w-4" aria-hidden="true" />
                Grades
              </TabsTrigger>
              <TabsTrigger value="attendance" className="min-w-fit">
                <Bookmark className="mr-2 h-4 w-4" aria-hidden="true" />
                Attendance
              </TabsTrigger>
            </TabsList>

            {/* Catalog */}
            <TabsContent value="catalog" className="mt-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <div className="flex-1 min-w-0">
                  <div className="relative">
                    <Input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search courses by code, name, or description"
                      aria-label="Search courses"
                      className="pr-9 bg-background"
                    />
                    {query ? (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setQuery("")}
                        className="absolute inset-y-0 right-0 px-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <SearchX className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                </div>
                <div className="min-w-[220px]">
                  <Select onValueChange={(v) => setDeptFilter(v)} value={deptFilter}>
                    <SelectTrigger aria-label="Filter by department" className="bg-background">
                      <SelectValue placeholder="All departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Departments</SelectLabel>
                        {departments.map((d) => (
                          <SelectItem key={d} value={d}>
                            {d}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={includeInCatalog}
                    onCheckedChange={setIncludeInCatalog}
                    aria-label="Show in catalog"
                    id="catalog-switch"
                  />
                  <Label htmlFor="catalog-switch" className="text-sm">
                    Show only catalog-listed
                  </Label>
                </div>
              </div>

              <div className={gridCols}>
                {filteredCourses.length === 0 ? (
                  <div className="col-span-full">
                    <Card className="bg-muted border-dashed">
                      <CardContent className="py-10 text-center text-muted-foreground flex flex-col items-center gap-2">
                        <Kanban className="h-6 w-6" aria-hidden="true" />
                        <div className="text-sm">No matching courses found.</div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  filteredCourses.map((c) => {
                    const fac = facultyById.get(c.facultyId);
                    return (
                      <Card key={c.id} className="bg-card hover:shadow-sm transition-shadow">
                        <CardHeader className="pb-2">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <Badge className="bg-primary text-primary-foreground">{c.code}</Badge>
                                <Badge variant="secondary" className="bg-secondary">
                                  {c.department}
                                </Badge>
                              </div>
                              <CardTitle className="mt-2 text-base sm:text-lg truncate">{c.name}</CardTitle>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-muted-foreground">Credits</div>
                              <div className="font-semibold">{c.credits}</div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <div className="grid grid-cols-1 gap-2">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-muted-foreground">Faculty</span>
                              <span className="font-medium truncate min-w-0">{fac ? fac.name : "—"}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-muted-foreground">Enrolled</span>
                              <span className="font-medium">{c.enrolled.length}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-muted-foreground">Schedule</span>
                              <span className="font-medium truncate min-w-0">{c.schedule || "TBA"}</span>
                            </div>
                          </div>
                          {c.description ? (
                            <p className="mt-3 text-muted-foreground line-clamp-3">{c.description}</p>
                          ) : null}
                        </CardContent>
                        <CardFooter className="flex items-center justify-between gap-2">
                          <Button size="sm" variant="secondary" onClick={() => startEdit(c)}>
                            Edit
                          </Button>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" onClick={() => setEnrollCourseId(c.id)}>
                              Manage Enrollment
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => deleteCourse(c.id)}>
                              Remove
                            </Button>
                          </div>
                        </CardFooter>
                      </Card>
                    );
                  })
                )}
              </div>
            </TabsContent>

            {/* Create/Edit */}
            <TabsContent value="editor" className="mt-4">
              <form onSubmit={upsertCourse} className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <BookMinus className="h-5 w-5 text-primary" aria-hidden="true" />
                      <CardTitle className="text-lg">{editingId ? "Edit Course" : "Create Course"}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="code">Course code</Label>
                      <Input
                        id="code"
                        value={form.code}
                        onChange={(e) => setForm((s) => ({ ...s, code: e.target.value }))}
                        placeholder="e.g., CS301"
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="name">Course name</Label>
                      <Input
                        id="name"
                        value={form.name}
                        onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                        placeholder="Advanced Algorithms"
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <Select value={form.department} onValueChange={(v) => setForm((s) => ({ ...s, department: v }))}>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Departments</SelectLabel>
                            {departments.map((d) => (
                              <SelectItem key={d} value={d}>
                                {d}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="credits">Credits</Label>
                      <Input
                        id="credits"
                        type="number"
                        min={1}
                        max={6}
                        value={form.credits}
                        onChange={(e) => setForm((s) => ({ ...s, credits: Number(e.target.value || 0) }))}
                        className="bg-background"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Faculty</Label>
                      <Select
                        value={form.facultyId}
                        onValueChange={(v) => setForm((s) => ({ ...s, facultyId: v }))}
                      >
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Assign faculty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Faculty</SelectLabel>
                            {faculty.map((f) => (
                              <SelectItem key={f.id} value={f.id}>
                                {f.name}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="schedule">Schedule</Label>
                      <Input
                        id="schedule"
                        value={form.schedule}
                        onChange={(e) => setForm((s) => ({ ...s, schedule: e.target.value }))}
                        placeholder="e.g., Tue/Thu 10:00–11:15"
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={form.description}
                        onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
                        placeholder="Add a brief description…"
                        className="min-h-28 bg-background"
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="catalog-list"
                        checked={includeInCatalog}
                        onCheckedChange={setIncludeInCatalog}
                        aria-label="List in catalog"
                      />
                      <Label htmlFor="catalog-list" className="text-sm">
                        List in catalog
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      {editingId ? (
                        <Button type="button" variant="outline" onClick={resetForm}>
                          Cancel
                        </Button>
                      ) : null}
                      <Button type="submit">{editingId ? "Save changes" : "Create course"}</Button>
                    </div>
                  </CardFooter>
                </Card>

                <Card className="lg:col-span-1">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <BookMarked className="h-5 w-5 text-primary" aria-hidden="true" />
                      <CardTitle className="text-lg">Prerequisites</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Add any prerequisite courses. Select from existing courses.
                    </p>
                    <div className="space-y-2">
                      <Label>Select prerequisite</Label>
                      <Select
                        onValueChange={(v) => {
                          const exists = form.prerequisites.includes(v);
                          if (!exists) {
                            setForm((s) => ({ ...s, prerequisites: [...s.prerequisites, v] }));
                          }
                        }}
                      >
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Choose a course" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Courses</SelectLabel>
                            {courses
                              .filter((c) => c.id !== editingId)
                              .map((c) => (
                                <SelectItem key={c.id} value={c.id}>
                                  {c.code} • {c.name}
                                </SelectItem>
                              ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {form.prerequisites.length === 0 ? (
                        <span className="text-sm text-muted-foreground">No prerequisites added.</span>
                      ) : (
                        form.prerequisites.map((pid) => {
                          const pc = courseById.get(pid);
                          return (
                            <Badge
                              key={pid}
                              variant="secondary"
                              className="bg-secondary text-secondary-foreground cursor-pointer"
                              onClick={() =>
                                setForm((s) => ({
                                  ...s,
                                  prerequisites: s.prerequisites.filter((id) => id !== pid),
                                }))
                              }
                              title="Remove prerequisite"
                            >
                              {pc ? `${pc.code}` : pid} ✕
                            </Badge>
                          );
                        })
                      )}
                    </div>
                  </CardContent>
                </Card>
              </form>
            </TabsContent>

            {/* Enrollment */}
            <TabsContent value="enroll" className="mt-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Workflow className="h-5 w-5 text-primary" aria-hidden="true" />
                      <CardTitle className="text-lg">Select Course</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select value={enrollCourseId} onValueChange={setEnrollCourseId}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Choose a course" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Courses</SelectLabel>
                          {courses.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.code} • {c.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {enrollCourse ? (
                      <div className="text-sm text-muted-foreground">
                        {enrollCourse.code} • {enrollCourse.name}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">Choose a course to manage enrollments.</div>
                    )}
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Enrollment Manager</CardTitle>
                      <div className="text-sm text-muted-foreground">
                        Drag and drop or click to move students between lists.
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div
                        className={classNames(
                          "rounded-lg border bg-background p-3 min-h-64",
                          enrollCourse ? "opacity-100" : "opacity-60"
                        )}
                        onDragOver={onDragOver}
                        onDrop={onDropUnenroll}
                        aria-label="Available students"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium">Available</div>
                          <Badge variant="secondary" className="bg-secondary">
                            {availableStudents.length}
                          </Badge>
                        </div>
                        <ul className="space-y-2">
                          {availableStudents.map((s) => (
                            <li
                              key={s.id}
                              draggable={!!enrollCourse}
                              onDragStart={(e) => onDragStart(e, s.id)}
                              className="flex items-center justify-between gap-2 rounded-md border bg-card px-3 py-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <Grab className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                                <span className="truncate">{s.name}</span>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => enrollCourse && enrollStudent(enrollCourse.id, s.id)}
                                disabled={!enrollCourse}
                              >
                                Add
                              </Button>
                            </li>
                          ))}
                          {availableStudents.length === 0 ? (
                            <li className="text-sm text-muted-foreground">No available students.</li>
                          ) : null}
                        </ul>
                      </div>

                      <div
                        className={classNames(
                          "rounded-lg border bg-background p-3 min-h-64",
                          enrollCourse ? "opacity-100" : "opacity-60"
                        )}
                        onDragOver={onDragOver}
                        onDrop={onDropEnroll}
                        aria-label="Enrolled students"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium">Enrolled</div>
                          <Badge variant="secondary" className="bg-secondary">
                            {enrolledStudents.length}
                          </Badge>
                        </div>
                        <ul className="space-y-2">
                          {enrolledStudents.map((s) => (
                            <li
                              key={s.id}
                              draggable={!!enrollCourse}
                              onDragStart={(e) => onDragStart(e, s.id)}
                              className="flex items-center justify-between gap-2 rounded-md border bg-card px-3 py-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <Grab className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                                <span className="truncate">{s.name}</span>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => enrollCourse && unenrollStudent(enrollCourse.id, s.id)}
                                disabled={!enrollCourse}
                              >
                                Remove
                              </Button>
                            </li>
                          ))}
                          {enrolledStudents.length === 0 ? (
                            <li className="text-sm text-muted-foreground">No students enrolled.</li>
                          ) : null}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex items-center justify-end">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        if (!enrollCourse) return;
                        toast("Enrollment updated", {
                          description: `${enrollCourse.code} • ${enrollCourse.name}`,
                        });
                      }}
                      disabled={!enrollCourse}
                    >
                      Save changes
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            {/* Grades */}
            <TabsContent value="grades" className="mt-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <UserPen className="h-5 w-5 text-primary" aria-hidden="true" />
                      <CardTitle className="text-lg">Select Course</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select value={gradeCourseId} onValueChange={setGradeCourseId}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Choose a course" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Courses</SelectLabel>
                          {courses.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.code} • {c.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {gradeCourse ? (
                      <div className="text-sm text-muted-foreground">
                        {gradeCourse.code} • {gradeCourse.name}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">Choose a course to enter grades.</div>
                    )}
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <BookOpenCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                      <CardTitle className="text-lg">Gradebook</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {gradeCourse ? (
                      <div className="w-full overflow-x-auto">
                        <div className="min-w-[480px]">
                          <div className="grid grid-cols-3 gap-3 text-sm font-medium text-muted-foreground border-b pb-2">
                            <div>Student</div>
                            <div>Grade</div>
                            <div>Notes</div>
                          </div>
                          <div className="divide-y">
                            {gradeCourse.enrolled.length === 0 ? (
                              <div className="py-6 text-sm text-muted-foreground">No enrolled students.</div>
                            ) : (
                              gradeCourse.enrolled.map((sid) => {
                                const s = studentById.get(sid);
                                return (
                                  <div key={sid} className="grid grid-cols-3 gap-3 items-center py-3">
                                    <div className="truncate">{s ? s.name : sid}</div>
                                    <div>
                                      <Input
                                        aria-label={`Grade for ${s?.name || sid}`}
                                        placeholder="e.g., 92 or A-"
                                        value={gradeValues[sid] || ""}
                                        onChange={(e) => setGrade(sid, e.target.value)}
                                        className="bg-background"
                                      />
                                    </div>
                                    <div>
                                      <Input
                                        aria-label={`Notes for ${s?.name || sid}`}
                                        placeholder="Optional notes"
                                        className="bg-background"
                                      />
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">Select a course to view the gradebook.</div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button onClick={saveGrades} disabled={!gradeCourse}>
                      Save grades
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            {/* Attendance */}
            <TabsContent value="attendance" className="mt-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Bookmark className="h-5 w-5 text-primary" aria-hidden="true" />
                      <CardTitle className="text-lg">Select Course & Date</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select value={attendanceCourseId} onValueChange={setAttendanceCourseId}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Choose a course" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Courses</SelectLabel>
                          {courses.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.code} • {c.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <div className="space-y-2">
                      <Label htmlFor="att-date">Date</Label>
                      <Input
                        id="att-date"
                        type="date"
                        value={attendanceDate}
                        onChange={(e) => setAttendanceDate(e.target.value)}
                        className="bg-background"
                      />
                    </div>
                    {attCourse ? (
                      <div className="text-sm text-muted-foreground">
                        {attCourse.code} • {attCourse.name}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">Choose a course to take attendance.</div>
                    )}
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <BookMarked className="h-5 w-5 text-primary" aria-hidden="true" />
                      <CardTitle className="text-lg">Attendance</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {attCourse ? (
                      <div className="space-y-3">
                        {attCourse.enrolled.length === 0 ? (
                          <div className="text-sm text-muted-foreground">No enrolled students.</div>
                        ) : (
                          <ul className="divide-y">
                            {attCourse.enrolled.map((sid) => {
                              const s = studentById.get(sid);
                              const present = !!attForDate[sid];
                              return (
                                <li key={sid} className="flex items-center justify-between py-3 gap-3">
                                  <div className="min-w-0 truncate">{s ? s.name : sid}</div>
                                  <div className="flex items-center gap-3">
                                    <Label className="text-sm text-muted-foreground">Present</Label>
                                    <Switch
                                      checked={present}
                                      onCheckedChange={(v) => toggleAttendance(sid, v)}
                                      aria-label={`Mark ${s?.name || sid} present`}
                                    />
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">Select a course and date.</div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button onClick={saveAttendance} disabled={!attCourse}>
                      Save attendance
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}