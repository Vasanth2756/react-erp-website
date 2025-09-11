"use client";

import React from "react";
import { toast } from "sonner";
import {
  IdCard,
  UserPlus,
  GraduationCap,
  CalendarPlus,
  CalendarSearch,
  SquareUser,
  Kanban,
  FolderClosed,
  Trello,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectTrigger, SelectValue, SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";

const departments = [
  "All Departments",
  "Computer Science",
  "Mathematics",
  "Physics",
  "English",
  "Business",
  "Biology",
];

const initialFaculty = [
  {
    id: "f-101",
    name: "Dr. Alice Nguyen",
    email: "alice.nguyen@college.edu",
    phone: "(555) 201-8844",
    department: "Computer Science",
    courses: ["CS101", "CS221", "CS310"],
    expertise: ["Distributed Systems", "Cloud", "Go", "Kubernetes"],
    students: 122,
    officeHours: "Tue 14:00–16:00, Thu 10:00–12:00",
    photo:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "f-102",
    name: "Prof. Michael Hart",
    email: "michael.hart@college.edu",
    phone: "(555) 442-9101",
    department: "Mathematics",
    courses: ["MATH201", "MATH420"],
    expertise: ["Topology", "Graph Theory"],
    students: 78,
    officeHours: "Mon 11:00–13:00",
    photo:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "f-103",
    name: "Dr. Priya Shah",
    email: "priya.shah@college.edu",
    phone: "(555) 772-1188",
    department: "Physics",
    courses: ["PHY130", "PHY350"],
    expertise: ["Quantum Optics", "Nanophotonics"],
    students: 96,
    officeHours: "Wed 09:00–11:00",
    photo:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop",
  },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function FacultySection({ className }) {
  const [query, setQuery] = React.useState("");
  const [deptFilter, setDeptFilter] = React.useState("All Departments");
  const [data, setData] = React.useState(initialFaculty);
  const [activeTab, setActiveTab] = React.useState("directory");

  // Add/Edit form state
  const [form, setForm] = React.useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    expertise: "",
    courses: "",
    officeHours: "",
  });
  const [isEditing, setIsEditing] = React.useState(false);

  // Assignment form
  const [assign, setAssign] = React.useState({
    facultyId: "",
    courseCode: "",
    students: "",
  });

  // Communication
  const [message, setMessage] = React.useState({
    recipientId: "",
    subject: "",
    body: "",
    urgent: false,
  });

  const filtered = React.useMemo(() => {
    return data.filter((f) => {
      const matchesDept = deptFilter === "All Departments" || f.department === deptFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.email.toLowerCase().includes(q) ||
        f.courses.join(" ").toLowerCase().includes(q) ||
        f.expertise.join(" ").toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [data, deptFilter, query]);

  function resetForm() {
    setForm({
      id: "",
      name: "",
      email: "",
      phone: "",
      department: "",
      expertise: "",
      courses: "",
      officeHours: "",
    });
    setIsEditing(false);
  }

  function handleSaveFaculty(e) {
    e.preventDefault();
    const required = ["name", "email", "department"];
    for (const k of required) {
      if (!form[k]) {
        toast.error("Please fill all required fields.");
        return;
      }
    }
    const payload = {
      id: isEditing && form.id ? form.id : `f-${Date.now()}`,
      name: form.name,
      email: form.email,
      phone: form.phone || "",
      department: form.department,
      courses: form.courses
        ? form.courses
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      expertise: form.expertise
        ? form.expertise
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      students: Math.max(
        0,
        Number.isNaN(parseInt(form.students, 10)) ? 0 : parseInt(form.students, 10)
      ),
      officeHours: form.officeHours || "",
      photo:
        "https://images.unsplash.com/photo-1541534401786-2077eed87a72?q=80&w=400&auto=format&fit=crop",
    };
    setData((prev) => {
      const exists = prev.some((f) => f.id === payload.id);
      if (exists) {
        return prev.map((f) => (f.id === payload.id ? { ...payload, students: f.students || 0 } : f));
      }
      return [payload, ...prev];
    });
    toast.success(isEditing ? "Faculty updated." : "Faculty added.");
    resetForm();
    setActiveTab("directory");
  }

  function handleEdit(existing) {
    setIsEditing(true);
    setForm({
      id: existing.id,
      name: existing.name,
      email: existing.email,
      phone: existing.phone,
      department: existing.department,
      expertise: existing.expertise.join(", "),
      courses: existing.courses.join(", "),
      officeHours: existing.officeHours,
    });
    setActiveTab("manage");
  }

  function handleDelete(id) {
    setData((prev) => prev.filter((f) => f.id !== id));
    toast.success("Faculty removed.");
  }

  function handleAssign(e) {
    e.preventDefault();
    if (!assign.facultyId || !assign.courseCode) {
      toast.error("Select faculty and enter a course code.");
      return;
    }
    setData((prev) =>
      prev.map((f) =>
        f.id === assign.facultyId
          ? {
              ...f,
              courses: Array.from(new Set([...(f.courses || []), assign.courseCode])),
              students:
                f.students +
                (Number.isNaN(parseInt(assign.students, 10)) ? 0 : parseInt(assign.students, 10)),
            }
          : f
      )
    );
    toast.success("Course assigned.");
    setAssign({ facultyId: "", courseCode: "", students: "" });
  }

  function handleSendMessage(e) {
    e.preventDefault();
    if (!message.recipientId || !message.subject || !message.body) {
      toast.error("Please complete all message fields.");
      return;
    }
    toast.success("Message sent.");
    setMessage({ recipientId: "", subject: "", body: "", urgent: false });
  }

  const totalStudents = data.reduce((sum, f) => sum + (f.students || 0), 0);
  const totalCourses = data.reduce((sum, f) => sum + (f.courses?.length || 0), 0);

  return (
    <section
      className={classNames(
        "w-full max-w-full bg-background text-foreground",
        "rounded-xl",
        className
      )}
      aria-label="Faculty management"
    >
      <Card className="bg-card border border-border shadow-sm">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-xl sm:text-2xl font-heading tracking-tight">
                Faculty Management
              </CardTitle>
              <CardDescription className="mt-1">
                Manage faculty directory, assignments, schedules, and communications.
              </CardDescription>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Button
                variant="secondary"
                className="bg-secondary text-secondary-foreground hover:bg-accent"
                onClick={() => setActiveTab("directory")}
                aria-label="Open directory"
              >
                <IdCard className="size-4 mr-2" />
                Directory
              </Button>
              <Button
                className="bg-primary text-primary-foreground hover:opacity-90"
                onClick={() => {
                  resetForm();
                  setActiveTab("manage");
                }}
                aria-label="Add faculty"
              >
                <UserPlus className="size-4 mr-2" />
                Add
              </Button>
            </div>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 bg-muted p-1 rounded-lg">
              <TabsTrigger value="directory" className="min-w-0 truncate">
                <SquareUser className="size-4 mr-2" />
                Directory
              </TabsTrigger>
              <TabsTrigger value="schedule" className="min-w-0 truncate">
                <CalendarSearch className="size-4 mr-2" />
                Schedule
              </TabsTrigger>
              <TabsTrigger value="workload" className="min-w-0 truncate">
                <Kanban className="size-4 mr-2" />
                Workload
              </TabsTrigger>
              <TabsTrigger value="performance" className="min-w-0 truncate">
                <Trello className="size-4 mr-2" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="manage" className="min-w-0 truncate">
                <FolderClosed className="size-4 mr-2" />
                Manage
              </TabsTrigger>
              <TabsTrigger value="communication" className="min-w-0 truncate">
                <GraduationCap className="size-4 mr-2" />
                Communicate
              </TabsTrigger>
            </TabsList>

            <TabsContent value="directory" className="mt-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <Input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search by name, course, expertise..."
                      className="bg-card border-input focus-visible:ring-ring"
                      aria-label="Search faculty"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Select
                      value={deptFilter}
                      onValueChange={setDeptFilter}
                    >
                      <SelectTrigger className="bg-card border-input">
                        <SelectValue placeholder="Filter by department" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        {departments.map((d) => (
                          <SelectItem value={d} key={d}>
                            {d}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Card className="bg-secondary/60 border-border">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Overview</CardTitle>
                    <CardDescription>Snapshot across faculty</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-card border p-3">
                      <div className="text-sm text-muted-foreground">Faculty</div>
                      <div className="font-heading text-xl">{data.length}</div>
                    </div>
                    <div className="rounded-lg bg-card border p-3">
                      <div className="text-sm text-muted-foreground">Courses</div>
                      <div className="font-heading text-xl">{totalCourses}</div>
                    </div>
                    <div className="rounded-lg bg-card border p-3 col-span-2">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Total Students</span>
                        <span>{totalStudents}</span>
                      </div>
                      <Progress
                        value={Math.min(100, (totalStudents / 300) * 100 || 0)}
                        className="mt-2"
                        aria-label="Total students capacity"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((f) => (
                  <Card key={f.id} className="bg-card border-border hover:shadow-sm transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                          <img
                            src={f.photo}
                            alt={f.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="min-w-0">
                          <CardTitle className="text-base truncate">{f.name}</CardTitle>
                          <CardDescription className="truncate">{f.department}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-sm space-y-1 break-words">
                        <div className="flex items-center gap-2">
                          <IdCard className="size-4 text-muted-foreground" />
                          <span className="truncate">{f.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <SquareUser className="size-4 text-muted-foreground" />
                          <span className="truncate">{f.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarPlus className="size-4 text-muted-foreground" />
                          <span className="truncate">{f.officeHours || "Office hours TBD"}</span>
                        </div>
                      </div>
                      <Separator />
                      <div>
                        <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                          Courses
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {f.courses.map((c) => (
                            <Badge key={c} variant="secondary" className="bg-accent text-foreground">
                              {c}
                            </Badge>
                          ))}
                          {f.courses.length === 0 && (
                            <span className="text-sm text-muted-foreground">No courses</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                          Expertise
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {f.expertise.map((e) => (
                            <Badge key={e} variant="outline" className="border-border">
                              {e}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Students: <span className="font-medium text-foreground">{f.students}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          className="bg-secondary hover:bg-accent"
                          onClick={() => handleEdit(f)}
                          aria-label={`Edit ${f.name}`}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(f.id)}
                          aria-label={`Remove ${f.name}`}
                        >
                          Remove
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
                {filtered.length === 0 && (
                  <div className="col-span-full text-center text-muted-foreground py-10">
                    No faculty match your search.
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="schedule" className="mt-6">
              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="bg-card border-border lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-base">Calendar</CardTitle>
                    <CardDescription>Classes and office hours</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                        <div key={day} className="rounded-lg border bg-secondary/50">
                          <div className="flex items-center justify-between px-3 py-2 border-b">
                            <div className="font-medium">{day}</div>
                            <Badge variant="secondary" className="bg-accent">
                              Week
                            </Badge>
                          </div>
                          <div className="p-3 space-y-2">
                            {data
                              .slice(0, 2)
                              .map((f, i) => (
                                <div key={f.id + i} className="rounded-md bg-card border p-2">
                                  <div className="flex items-center gap-2 text-sm">
                                    <CalendarSearch className="size-4 text-muted-foreground" />
                                    <span className="font-medium">{f.courses[i % (f.courses.length || 1)] || "TBD"}</span>
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-1">
                                    {f.name} • {["09:00", "11:00", "14:00"][i]}–{["10:15", "12:15", "15:15"][i]}
                                  </div>
                                </div>
                              ))}
                            <div className="rounded-md border-dashed border p-2 text-xs text-muted-foreground">
                              Office hours: 13:00–15:00
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-base">Quick Schedule</CardTitle>
                    <CardDescription>Add an event</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-2">
                      <Label htmlFor="qs-faculty">Faculty</Label>
                      <Select
                        value={assign.facultyId}
                        onValueChange={(v) => setAssign((s) => ({ ...s, facultyId: v }))}
                      >
                        <SelectTrigger id="qs-faculty" className="bg-card border-input">
                          <SelectValue placeholder="Select faculty" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover">
                          {data.map((f) => (
                            <SelectItem key={f.id} value={f.id}>
                              {f.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="qs-course">Course Code</Label>
                      <Input
                        id="qs-course"
                        placeholder="e.g., CS240"
                        value={assign.courseCode}
                        onChange={(e) => setAssign((s) => ({ ...s, courseCode: e.target.value }))}
                        className="bg-card border-input"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="grid gap-2">
                        <Label htmlFor="qs-date">Date</Label>
                        <Input id="qs-date" type="date" className="bg-card border-input" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="qs-time">Time</Label>
                        <Input id="qs-time" type="time" className="bg-card border-input" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between gap-2">
                    <Button
                      variant="secondary"
                      className="bg-secondary hover:bg-accent"
                      onClick={() => {
                        setAssign({ facultyId: "", courseCode: "", students: "" });
                        toast.message("Cleared");
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      className="bg-primary text-primary-foreground hover:opacity-90"
                      onClick={(e) => {
                        if (!assign.facultyId || !assign.courseCode) {
                          toast.error("Select faculty and enter a course.");
                          return;
                        }
                        toast.success("Event scheduled.");
                      }}
                    >
                      <CalendarPlus className="size-4 mr-2" />
                      Schedule
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="workload" className="mt-6">
              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="bg-card border-border lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-base">Course Assignments</CardTitle>
                    <CardDescription>Track load and student counts</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {data.map((f) => {
                      const load = Math.min(100, (f.courses.length / 5) * 100); // assume 5 as max healthy load
                      const saturation = Math.min(100, (f.students / 120) * 100);
                      return (
                        <div key={f.id} className="rounded-lg border p-4 bg-secondary/40">
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="font-medium truncate">{f.name}</div>
                              <div className="text-sm text-muted-foreground truncate">
                                {f.department} • {f.courses.length} courses
                              </div>
                            </div>
                            <Badge variant="secondary" className="bg-accent">
                              {f.students} students
                            </Badge>
                          </div>
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>Course Load</span>
                              <span>{Math.round(load)}%</span>
                            </div>
                            <Progress value={load} className="mt-1" />
                          </div>
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>Advisee/Enrollment</span>
                              <span>{Math.round(saturation)}%</span>
                            </div>
                            <Progress value={saturation} className="mt-1" />
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-base">Assign Course</CardTitle>
                    <CardDescription>Update faculty assignment</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-2">
                      <Label htmlFor="ac-faculty">Faculty</Label>
                      <Select
                        value={assign.facultyId}
                        onValueChange={(v) => setAssign((s) => ({ ...s, facultyId: v }))}
                      >
                        <SelectTrigger id="ac-faculty" className="bg-card border-input">
                          <SelectValue placeholder="Select faculty" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover">
                          {data.map((f) => (
                            <SelectItem key={f.id} value={f.id}>
                              {f.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="ac-course">Course Code</Label>
                      <Input
                        id="ac-course"
                        placeholder="e.g., ENG310"
                        value={assign.courseCode}
                        onChange={(e) => setAssign((s) => ({ ...s, courseCode: e.target.value }))}
                        className="bg-card border-input"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="ac-students">Expected Students</Label>
                      <Input
                        id="ac-students"
                        type="number"
                        min="0"
                        inputMode="numeric"
                        value={assign.students}
                        onChange={(e) => setAssign((s) => ({ ...s, students: e.target.value }))}
                        className="bg-card border-input"
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between gap-2">
                    <Button
                      variant="secondary"
                      className="bg-secondary hover:bg-accent"
                      onClick={() => setAssign({ facultyId: "", courseCode: "", students: "" })}
                    >
                      Clear
                    </Button>
                    <Button className="bg-primary text-primary-foreground hover:opacity-90" onClick={handleAssign}>
                      Assign
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="mt-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-card border-border md:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-base">Performance Metrics</CardTitle>
                    <CardDescription>Aggregates and trends</CardDescription>
                  </CardHeader>
                  <CardContent className="grid sm:grid-cols-3 gap-3">
                    <div className="rounded-lg border p-3 bg-secondary/40">
                      <div className="text-sm text-muted-foreground">Avg. Course Load</div>
                      <div className="font-heading text-2xl">
                        {(totalCourses / Math.max(1, data.length)).toFixed(1)}
                      </div>
                      <div className="mt-2">
                        <Progress
                          value={Math.min(100, ((totalCourses / Math.max(1, data.length)) / 5) * 100)}
                        />
                      </div>
                    </div>
                    <div className="rounded-lg border p-3 bg-secondary/40">
                      <div className="text-sm text-muted-foreground">Avg. Students per Faculty</div>
                      <div className="font-heading text-2xl">
                        {(totalStudents / Math.max(1, data.length)).toFixed(0)}
                      </div>
                      <div className="mt-2">
                        <Progress
                          value={Math.min(
                            100,
                            ((totalStudents / Math.max(1, data.length)) / 120) * 100
                          )}
                        />
                      </div>
                    </div>
                    <div className="rounded-lg border p-3 bg-secondary/40">
                      <div className="text-sm text-muted-foreground">Coverage</div>
                      <div className="font-heading text-2xl">
                        {Math.round((data.filter((f) => f.courses.length > 0).length / Math.max(1, data.length)) * 100)}%
                      </div>
                      <div className="mt-2">
                        <Progress
                          value={
                            (data.filter((f) => f.courses.length > 0).length / Math.max(1, data.length)) *
                            100
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-base">Highlights</CardTitle>
                    <CardDescription>Automatic insights</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Badge className="bg-primary text-primary-foreground">New</Badge>
                      <div className="min-w-0">
                        <div className="font-medium truncate">Enrollment rising</div>
                        <div className="text-sm text-muted-foreground">
                          Student count increased by 8% this term.
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge variant="secondary" className="bg-accent">Notice</Badge>
                      <div className="min-w-0">
                        <div className="font-medium truncate">Load balance</div>
                        <div className="text-sm text-muted-foreground">
                          2 faculty exceed recommended load. Consider reassignments.
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge variant="outline" className="border-border">Quality</Badge>
                      <div className="min-w-0">
                        <div className="font-medium truncate">Course outcomes</div>
                        <div className="text-sm text-muted-foreground">
                          Target learning outcomes met in 92% of courses.
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="manage" className="mt-6">
              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="bg-card border-border lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-base">
                      {isEditing ? "Edit Faculty" : "Add Faculty"}
                    </CardTitle>
                    <CardDescription>
                      {isEditing
                        ? "Update faculty information and expertise."
                        : "Create a new faculty profile."}
                    </CardDescription>
                  </CardHeader>
                  <form onSubmit={handleSaveFaculty}>
                    <CardContent className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="mf-name">Full Name</Label>
                          <Input
                            id="mf-name"
                            required
                            value={form.name}
                            onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                            placeholder="e.g., Dr. Jane Doe"
                            className="bg-card border-input"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="mf-email">Email</Label>
                          <Input
                            id="mf-email"
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                            placeholder="name@college.edu"
                            className="bg-card border-input"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="mf-phone">Phone</Label>
                          <Input
                            id="mf-phone"
                            value={form.phone}
                            onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                            placeholder="(555) 123-4567"
                            className="bg-card border-input"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="mf-dept">Department</Label>
                          <Select
                            value={form.department}
                            onValueChange={(v) => setForm((s) => ({ ...s, department: v }))}
                          >
                            <SelectTrigger id="mf-dept" className="bg-card border-input">
                              <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            <SelectContent className="bg-popover">
                              {departments
                                .filter((d) => d !== "All Departments")
                                .map((d) => (
                                  <SelectItem key={d} value={d}>
                                    {d}
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2 sm:col-span-2">
                          <Label htmlFor="mf-expertise">Expertise Areas</Label>
                          <Input
                            id="mf-expertise"
                            value={form.expertise}
                            onChange={(e) => setForm((s) => ({ ...s, expertise: e.target.value }))}
                            placeholder="Comma-separated (e.g., AI, ML, Data Mining)"
                            className="bg-card border-input"
                          />
                        </div>
                        <div className="grid gap-2 sm:col-span-2">
                          <Label htmlFor="mf-courses">Courses Taught</Label>
                          <Input
                            id="mf-courses"
                            value={form.courses}
                            onChange={(e) => setForm((s) => ({ ...s, courses: e.target.value }))}
                            placeholder="Comma-separated (e.g., CS101, CS302)"
                            className="bg-card border-input"
                          />
                        </div>
                        <div className="grid gap-2 sm:col-span-2">
                          <Label htmlFor="mf-office">Office Hours</Label>
                          <Textarea
                            id="mf-office"
                            rows={2}
                            value={form.officeHours}
                            onChange={(e) => setForm((s) => ({ ...s, officeHours: e.target.value }))}
                            placeholder="e.g., Mon 10–12, Wed 14–16"
                            className="bg-card border-input"
                          />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        className="bg-secondary hover:bg-accent"
                        onClick={resetForm}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" className="bg-primary text-primary-foreground hover:opacity-90">
                        {isEditing ? "Update Faculty" : "Add Faculty"}
                      </Button>
                    </CardFooter>
                  </form>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-base">Tips</CardTitle>
                    <CardDescription>Ensure accuracy</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex gap-2">
                      <IdCard className="size-4 mt-0.5" />
                      <p>Use an institutional email for notifications and communication.</p>
                    </div>
                    <div className="flex gap-2">
                      <UserPlus className="size-4 mt-0.5" />
                      <p>Comma-separate courses and expertise for better searching.</p>
                    </div>
                    <div className="flex gap-2">
                      <GraduationCap className="size-4 mt-0.5" />
                      <p>Keep office hours up to date for student access.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="communication" className="mt-6">
              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="bg-card border-border lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-base">Send Message</CardTitle>
                    <CardDescription>Reach faculty quickly</CardDescription>
                  </CardHeader>
                  <form onSubmit={handleSendMessage}>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="cm-recipient">Recipient</Label>
                          <Select
                            value={message.recipientId}
                            onValueChange={(v) => setMessage((s) => ({ ...s, recipientId: v }))}
                          >
                            <SelectTrigger id="cm-recipient" className="bg-card border-input">
                              <SelectValue placeholder="Select faculty" />
                            </SelectTrigger>
                            <SelectContent className="bg-popover">
                              {data.map((f) => (
                                <SelectItem key={f.id} value={f.id}>
                                  {f.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="cm-subject">Subject</Label>
                          <Input
                            id="cm-subject"
                            value={message.subject}
                            onChange={(e) => setMessage((s) => ({ ...s, subject: e.target.value }))}
                            placeholder="Subject line"
                            className="bg-card border-input"
                          />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="cm-body">Message</Label>
                        <Textarea
                          id="cm-body"
                          rows={6}
                          value={message.body}
                          onChange={(e) => setMessage((s) => ({ ...s, body: e.target.value }))}
                          placeholder="Write your message..."
                          className="bg-card border-input"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          id="cm-urgent"
                          checked={message.urgent}
                          onCheckedChange={(v) => setMessage((s) => ({ ...s, urgent: v }))}
                        />
                        <Label htmlFor="cm-urgent" className="text-sm">
                          Mark as urgent
                        </Label>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        className="bg-secondary hover:bg-accent"
                        onClick={() =>
                          setMessage({ recipientId: "", subject: "", body: "", urgent: false })
                        }
                      >
                        Clear
                      </Button>
                      <Button type="submit" className="bg-primary text-primary-foreground hover:opacity-90">
                        Send
                      </Button>
                    </CardFooter>
                  </form>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-base">Templates</CardTitle>
                    <CardDescription>Quick messages</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      { t: "Syllabus Reminder", b: "Please upload your course syllabus by Friday." },
                      { t: "Office Hours Update", b: "Kindly confirm your office hours for this term." },
                      { t: "Assessment Review", b: "Share midterm assessment plans by next week." },
                    ].map((tpl) => (
                      <button
                        key={tpl.t}
                        type="button"
                        onClick={() =>
                          setMessage((s) => ({ ...s, subject: tpl.t, body: tpl.b }))
                        }
                        className="w-full text-left rounded-md border bg-secondary/50 hover:bg-accent transition-colors p-3"
                        aria-label={`Use ${tpl.t} template`}
                      >
                        <div className="font-medium">{tpl.t}</div>
                        <div className="text-sm text-muted-foreground">{tpl.b}</div>
                      </button>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}