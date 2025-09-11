"use client"

import React from "react"
import { toast } from "sonner"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@/components/ui/select"
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableCell,
  TableBody,
} from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import {
  LayoutDashboard,
  Settings,
  Settings2,
  Cog,
  UserRound,
  PanelsTopLeft,
  PanelTop,
  Table as TableIcon,
} from "lucide-react"

function Stat({ label, value, delta, deltaLabel }) {
  return (
    <Card className="bg-card border rounded-lg">
      <CardHeader className="space-y-1">
        <CardDescription className="text-muted-foreground">{label}</CardDescription>
        <CardTitle className="text-2xl">{value}</CardTitle>
        {delta != null && (
          <div className="flex items-center gap-2">
            <Badge className="bg-secondary text-secondary-foreground">{delta > 0 ? `+${delta}%` : `${delta}%`}</Badge>
            <span className="text-sm text-muted-foreground">{deltaLabel}</span>
          </div>
        )}
      </CardHeader>
    </Card>
  )
}

function SectionHeader({ icon: Icon, title, description, actions }) {
  return (
    <div className="w-full max-w-full flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {Icon ? (
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          ) : null}
          <h3 className="text-lg font-semibold leading-tight tracking-tight">{title}</h3>
        </div>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  )
}

export default function AdminPanel({ className = "", onGenerateReport }) {
  const [maintenance, setMaintenance] = React.useState(false)
  const [logs] = React.useState([
    { id: "lg_001", user: "admin@college.edu", action: "Updated fee structure", when: "2m ago", status: "success" },
    { id: "lg_002", user: "registrar@college.edu", action: "Added Department: Data Science", when: "15m ago", status: "success" },
    { id: "lg_003", user: "faculty@college.edu", action: "Bulk import students", when: "22m ago", status: "warning" },
  ])
  const [departments, setDepartments] = React.useState([
    { id: "dpt-chem", name: "Chemistry", code: "CHE", head: "Dr. Alvarez" },
    { id: "dpt-cse", name: "Computer Science", code: "CSE", head: "Dr. Gupta" },
    { id: "dpt-math", name: "Mathematics", code: "MAT", head: "Dr. Chen" },
  ])
  const [editingDept, setEditingDept] = React.useState(null)
  const [examList, setExamList] = React.useState([
    { id: "ex-101", course: "CSE 201", date: "2025-12-08", time: "10:00", venue: "Hall A" },
  ])
  const [feeItems, setFeeItems] = React.useState([
    { id: "f-1", program: "B.Tech", semester: "1", amount: 800, due: "2025-08-20" },
    { id: "f-2", program: "MBA", semester: "2", amount: 1200, due: "2025-08-22" },
  ])
  const [roles, setRoles] = React.useState([
    { id: "r-1", name: "Administrator", members: 4, perms: ["manage:all", "view:all"] },
    { id: "r-2", name: "Faculty", members: 58, perms: ["grade:write", "course:read"] },
    { id: "r-3", name: "Student", members: 1240, perms: ["enroll:read", "grades:read"] },
  ])

  function handleSaveSettings(e) {
    e?.preventDefault()
    toast.success("Settings saved")
  }

  function handleImport() {
    toast.message("Import started", { description: "We’ll notify you when it’s done." })
  }

  function handleExport() {
    toast.success("Export generated", { description: "A download will start shortly." })
  }

  function handleCreateDept(data) {
    const id = `dpt-${Date.now()}`
    setDepartments((prev) => [...prev, { id, ...data }])
    toast.success("Department created")
  }

  function handleUpdateDept(id, data) {
    setDepartments((prev) => prev.map((d) => (d.id === id ? { ...d, ...data } : d)))
    toast.success("Department updated")
  }

  function handleAddExam(data) {
    const id = `ex-${Date.now()}`
    setExamList((prev) => [...prev, { id, ...data }])
    toast.success("Exam scheduled")
  }

  function handleAddFeeItem(data) {
    const id = `f-${Date.now()}`
    setFeeItems((prev) => [...prev, { id, ...data }])
    toast.success("Fee item added")
  }

  function handleCreateRole(data) {
    const id = `r-${Date.now()}`
    setRoles((prev) => [...prev, { id, members: 0, ...data }])
    toast.success("Role created")
  }

  function handleGenerateReport(payload) {
    toast.message("Generating report", { description: "Your report is being prepared." })
    if (typeof onGenerateReport === "function") onGenerateReport(payload)
  }

  return (
    <TooltipProvider>
      <div className={`w-full max-w-full ${className}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">Administrative Control Panel</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Configure system settings, manage academics, and oversee administrative operations.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" className="bg-secondary text-secondary-foreground">
                  <LayoutDashboard className="h-4 w-4 mr-2" aria-hidden="true" />
                  Overview
                </Button>
              </TooltipTrigger>
              <TooltipContent>Jump to overview</TooltipContent>
            </Tooltip>
            <Button onClick={handleSaveSettings} className="bg-primary text-primary-foreground">
              <Cog className="h-4 w-4 mr-2" aria-hidden="true" />
              Save
            </Button>
          </div>
        </div>

        <Separator className="my-6" />

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="flex flex-wrap gap-2 bg-accent/60 p-1 rounded-md">
            <TabsTrigger value="overview" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <PanelsTopLeft className="h-4 w-4 mr-2" aria-hidden="true" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <UserRound className="h-4 w-4 mr-2" aria-hidden="true" />
              Users & Roles
            </TabsTrigger>
            <TabsTrigger value="departments" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <PanelTop className="h-4 w-4 mr-2" aria-hidden="true" />
              Departments
            </TabsTrigger>
            <TabsTrigger value="academic" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <TableIcon className="h-4 w-4 mr-2" aria-hidden="true" />
              Academic
            </TabsTrigger>
            <TabsTrigger value="exams" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <Settings2 className="h-4 w-4 mr-2" aria-hidden="true" />
              Exams
            </TabsTrigger>
            <TabsTrigger value="fees" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <Settings className="h-4 w-4 mr-2" aria-hidden="true" />
              Fees
            </TabsTrigger>
            <TabsTrigger value="data" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <TableIcon className="h-4 w-4 mr-2" aria-hidden="true" />
              Data I/O
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <Cog className="h-4 w-4 mr-2" aria-hidden="true" />
              Settings
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
              <LayoutDashboard className="h-4 w-4 mr-2" aria-hidden="true" />
              Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Stat label="Active Users" value="1,482" delta={4.8} deltaLabel="vs last week" />
              <Stat label="Daily Sessions" value="5,920" delta={2.1} deltaLabel="vs last week" />
              <Stat label="Avg. Response Time" value="212ms" delta={-3.4} deltaLabel="lower is better" />
              <Stat label="System Uptime" value="99.98%" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              <Card className="bg-card border rounded-lg lg:col-span-2">
                <CardHeader>
                  <CardTitle>Usage Trends</CardTitle>
                  <CardDescription>Overview of the past 7 days</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">API Throughput</span>
                      <span className="text-sm font-medium">72%</span>
                    </div>
                    <Progress value={72} aria-label="API throughput" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">DB Load</span>
                      <span className="text-sm font-medium">56%</span>
                    </div>
                    <Progress value={56} aria-label="DB load" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Cache Hit Rate</span>
                      <span className="text-sm font-medium">91%</span>
                    </div>
                    <Progress value={91} aria-label="Cache hit rate" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border rounded-lg">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest admin and system events</CardDescription>
                </CardHeader>
                <CardContent className="max-h-[320px] overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[40%]">User</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead className="text-right">When</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {logs.map((l) => (
                        <TableRow key={l.id} className="hover:bg-accent/50">
                          <TableCell className="truncate">{l.user}</TableCell>
                          <TableCell className="min-w-0">
                            <span className="break-words">{l.action}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="text-muted-foreground">{l.when}</span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={UserRound}
                title="User Role Management"
                description="Create roles, set permissions, and assign users."
                actions={
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-primary text-primary-foreground">New Role</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Create Role</DialogTitle>
                        <DialogDescription>Define a new role and its permissions.</DialogDescription>
                      </DialogHeader>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          const formData = new FormData(e.currentTarget)
                          const name = formData.get("roleName")?.toString() || "Role"
                          const permsRaw = formData.get("perms")?.toString() || ""
                          const perms = permsRaw.split(",").map((p) => p.trim()).filter(Boolean)
                          handleCreateRole({ name, perms })
                        }}
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="roleName">Role name</Label>
                          <Input id="roleName" name="roleName" placeholder="e.g., Registrar" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="perms">Permissions (comma-separated)</Label>
                          <Input id="perms" name="perms" placeholder="e.g., student:write, course:read" />
                        </div>
                        <DialogFooter>
                          <Button type="submit" className="bg-primary text-primary-foreground">Create</Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                }
              />
              <Card className="bg-card border rounded-lg">
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Role</TableHead>
                        <TableHead>Members</TableHead>
                        <TableHead>Permissions</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {roles.map((r) => (
                        <TableRow key={r.id} className="hover:bg-accent/50">
                          <TableCell className="font-medium">{r.name}</TableCell>
                          <TableCell>{r.members}</TableCell>
                          <TableCell className="min-w-0">
                            <div className="flex flex-wrap gap-2">
                              {r.perms.map((p, i) => (
                                <Badge key={`${r.id}-p-${i}`} variant="secondary" className="bg-secondary text-secondary-foreground">
                                  {p}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="secondary" className="bg-secondary text-secondary-foreground" onClick={() => toast.info("Assign not implemented")}>
                              Assign
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="departments" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={PanelTop}
                title="Department Management"
                description="Create, edit, and manage departments."
                actions={
                  <Dialog onOpenChange={(open) => !open && setEditingDept(null)}>
                    <DialogTrigger asChild>
                      <Button className="bg-primary text-primary-foreground">Add Department</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle>{editingDept ? "Edit Department" : "Create Department"}</DialogTitle>
                        <DialogDescription>Department details used across the ERP.</DialogDescription>
                      </DialogHeader>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          const form = e.currentTarget
                          const data = new FormData(form)
                          const dto = {
                            name: data.get("name")?.toString() || "",
                            code: data.get("code")?.toString() || "",
                            head: data.get("head")?.toString() || "",
                          }
                          if (editingDept) {
                            handleUpdateDept(editingDept.id, dto)
                          } else {
                            handleCreateDept(dto)
                          }
                        }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" name="name" defaultValue={editingDept?.name} placeholder="e.g., Physics" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="code">Code</Label>
                            <Input id="code" name="code" defaultValue={editingDept?.code} placeholder="e.g., PHY" required />
                          </div>
                          <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="head">Head of Department</Label>
                            <Input id="head" name="head" defaultValue={editingDept?.head} placeholder="e.g., Dr. Rao" />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="submit" className="bg-primary text-primary-foreground">
                            {editingDept ? "Update" : "Create"}
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                }
              />
              <Card className="bg-card border rounded-lg">
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Code</TableHead>
                        <TableHead>Head</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {departments.map((d) => (
                        <TableRow key={d.id} className="hover:bg-accent/50">
                          <TableCell className="font-medium">{d.name}</TableCell>
                          <TableCell>{d.code}</TableCell>
                          <TableCell className="min-w-0">{d.head || <span className="text-muted-foreground">—</span>}</TableCell>
                          <TableCell className="text-right">
                            <Dialog onOpenChange={(open) => !open && setEditingDept(null)}>
                              <DialogTrigger asChild>
                                <Button
                                  variant="secondary"
                                  className="bg-secondary text-secondary-foreground"
                                  onClick={() => setEditingDept(d)}
                                >
                                  Edit
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-lg">
                                <DialogHeader>
                                  <DialogTitle>Edit Department</DialogTitle>
                                </DialogHeader>
                                <form
                                  onSubmit={(e) => {
                                    e.preventDefault()
                                    const data = new FormData(e.currentTarget)
                                    handleUpdateDept(d.id, {
                                      name: data.get("name")?.toString() || "",
                                      code: data.get("code")?.toString() || "",
                                      head: data.get("head")?.toString() || "",
                                    })
                                  }}
                                  className="space-y-4"
                                >
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label htmlFor={`name-${d.id}`}>Name</Label>
                                      <Input id={`name-${d.id}`} name="name" defaultValue={d.name} required />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor={`code-${d.id}`}>Code</Label>
                                      <Input id={`code-${d.id}`} name="code" defaultValue={d.code} required />
                                    </div>
                                    <div className="space-y-2 sm:col-span-2">
                                      <Label htmlFor={`head-${d.id}`}>Head</Label>
                                      <Input id={`head-${d.id}`} name="head" defaultValue={d.head} />
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button type="submit" className="bg-primary text-primary-foreground">Save changes</Button>
                                  </DialogFooter>
                                </form>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="academic" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={PanelsTopLeft}
                title="Academic Calendar & Structure"
                description="Manage academic years, semesters, and key dates."
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-card border rounded-lg">
                  <CardHeader>
                    <CardTitle>Academic Year Setup</CardTitle>
                    <CardDescription>Define current year and term.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        toast.success("Academic year updated")
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <div className="space-y-2">
                        <Label>Academic Year</Label>
                        <Select>
                          <SelectTrigger aria-label="Academic year">
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2024-2025">2024-2025</SelectItem>
                            <SelectItem value="2025-2026">2025-2026</SelectItem>
                            <SelectItem value="2026-2027">2026-2027</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Current Semester</Label>
                        <Select>
                          <SelectTrigger aria-label="Current semester">
                            <SelectValue placeholder="Select semester" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Semester 1</SelectItem>
                            <SelectItem value="2">Semester 2</SelectItem>
                            <SelectItem value="3">Semester 3</SelectItem>
                            <SelectItem value="4">Semester 4</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="acad-start">Start Date</Label>
                        <Input id="acad-start" type="date" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="acad-end">End Date</Label>
                        <Input id="acad-end" type="date" />
                      </div>
                      <div className="sm:col-span-2">
                        <Button type="submit" className="w-full sm:w-auto bg-primary text-primary-foreground">Save</Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                <Card className="bg-card border rounded-lg">
                  <CardHeader>
                    <CardTitle>Key Dates</CardTitle>
                    <CardDescription>Registration, add/drop, and holidays.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        toast.success("Key dates saved")
                      }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="reg-open">Registration Opens</Label>
                          <Input id="reg-open" type="date" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reg-close">Registration Closes</Label>
                          <Input id="reg-close" type="date" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="add-drop">Add/Drop Deadline</Label>
                          <Input id="add-drop" type="date" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="holiday">Holiday Break</Label>
                          <Input id="holiday" type="date" />
                        </div>
                      </div>
                      <Button type="submit" className="bg-primary text-primary-foreground">Save Dates</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="exams" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={Settings2}
                title="Examination Scheduling"
                description="Schedule examinations and manage venues."
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-card border rounded-lg lg:col-span-1">
                  <CardHeader>
                    <CardTitle>Schedule Exam</CardTitle>
                    <CardDescription>Add a new exam entry.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        const data = new FormData(e.currentTarget)
                        const dto = {
                          course: data.get("course")?.toString() || "",
                          date: data.get("date")?.toString() || "",
                          time: data.get("time")?.toString() || "",
                          venue: data.get("venue")?.toString() || "",
                        }
                        if (!dto.course || !dto.date || !dto.time) {
                          toast.error("Please complete required fields")
                          return
                        }
                        handleAddExam(dto)
                        e.currentTarget.reset()
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="course">Course Code</Label>
                        <Input id="course" name="course" placeholder="e.g., CSE 301" required />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="date">Date</Label>
                          <Input id="date" name="date" type="date" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="time">Time</Label>
                          <Input id="time" name="time" type="time" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="venue">Venue</Label>
                        <Input id="venue" name="venue" placeholder="e.g., Hall B" />
                      </div>
                      <Button type="submit" className="w-full bg-primary text-primary-foreground">Add</Button>
                    </form>
                  </CardContent>
                </Card>

                <Card className="bg-card border rounded-lg lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Scheduled Exams</CardTitle>
                    <CardDescription>Upcoming examinations list.</CardDescription>
                  </CardHeader>
                  <CardContent className="max-h-[360px] overflow-y-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Course</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Venue</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {examList.map((ex) => (
                          <TableRow key={ex.id} className="hover:bg-accent/50">
                            <TableCell className="font-medium">{ex.course}</TableCell>
                            <TableCell>{ex.date}</TableCell>
                            <TableCell>{ex.time}</TableCell>
                            <TableCell className="min-w-0">{ex.venue || <span className="text-muted-foreground">—</span>}</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="secondary"
                                className="bg-secondary text-secondary-foreground"
                                onClick={() => {
                                  setExamList((prev) => prev.filter((e) => e.id !== ex.id))
                                  toast.success("Exam removed")
                                }}
                              >
                                Remove
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="fees" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={Settings}
                title="Fee Structure Configuration"
                description="Define fee amounts by program and semester."
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-card border rounded-lg lg:col-span-1">
                  <CardHeader>
                    <CardTitle>Add Fee Item</CardTitle>
                    <CardDescription>Configure payable fees.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        const f = new FormData(e.currentTarget)
                        const program = f.get("program")?.toString() || ""
                        const semester = f.get("semester")?.toString() || ""
                        const amount = Number(f.get("amount")?.toString() || 0)
                        const due = f.get("due")?.toString() || ""
                        if (!program || !semester || !amount) {
                          toast.error("Please fill all required fields")
                          return
                        }
                        handleAddFeeItem({ program, semester, amount, due })
                        e.currentTarget.reset()
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label>Program</Label>
                        <Select>
                          <SelectTrigger aria-label="Program">
                            <SelectValue placeholder="Select program" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="B.Tech">B.Tech</SelectItem>
                            <SelectItem value="MBA">MBA</SelectItem>
                            <SelectItem value="M.Sc">M.Sc</SelectItem>
                          </SelectContent>
                        </Select>
                        <input type="hidden" name="program" />
                      </div>
                      <div className="space-y-2">
                        <Label>Semester</Label>
                        <Select>
                          <SelectTrigger aria-label="Semester">
                            <SelectValue placeholder="Select semester" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Semester 1</SelectItem>
                            <SelectItem value="2">Semester 2</SelectItem>
                            <SelectItem value="3">Semester 3</SelectItem>
                            <SelectItem value="4">Semester 4</SelectItem>
                          </SelectContent>
                        </Select>
                        <input type="hidden" name="semester" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="amount">Amount (USD)</Label>
                        <Input id="amount" name="amount" inputMode="decimal" placeholder="e.g., 1000" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="due">Due Date</Label>
                        <Input id="due" name="due" type="date" />
                      </div>
                      <Button type="submit" className="w-full bg-primary text-primary-foreground">Add</Button>
                    </form>
                  </CardContent>
                </Card>

                <Card className="bg-card border rounded-lg lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Configured Fees</CardTitle>
                    <CardDescription>Current fee items and due dates.</CardDescription>
                  </CardHeader>
                  <CardContent className="max-h-[360px] overflow-y-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Program</TableHead>
                          <TableHead>Semester</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Due</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {feeItems.map((f) => (
                          <TableRow key={f.id} className="hover:bg-accent/50">
                            <TableCell>{f.program}</TableCell>
                            <TableCell>{f.semester}</TableCell>
                            <TableCell>${Number(f.amount).toLocaleString()}</TableCell>
                            <TableCell>{f.due || <span className="text-muted-foreground">—</span>}</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="secondary"
                                className="bg-secondary text-secondary-foreground"
                                onClick={() => {
                                  setFeeItems((prev) => prev.filter((x) => x.id !== f.id))
                                  toast.success("Fee item removed")
                                }}
                              >
                                Remove
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="data" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={TableIcon}
                title="Bulk Data Import/Export"
                description="Upload CSV files for bulk operations or export datasets."
              />
              <Card className="bg-card border rounded-lg">
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="dataset">Dataset</Label>
                      <Select>
                        <SelectTrigger id="dataset" aria-label="Dataset">
                          <SelectValue placeholder="Choose dataset" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="students">Students</SelectItem>
                          <SelectItem value="courses">Courses</SelectItem>
                          <SelectItem value="enrollments">Enrollments</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="space-y-2">
                        <Label htmlFor="csv">CSV File</Label>
                        <Input id="csv" type="file" accept=".csv" />
                        <p className="text-xs text-muted-foreground">Max 5MB. UTF-8 CSV only.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button onClick={handleImport} className="bg-primary text-primary-foreground">Import</Button>
                        <Button variant="secondary" className="bg-secondary text-secondary-foreground" onClick={handleExport}>
                          Export
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label>Notes</Label>
                      <Textarea placeholder="Optional notes for this operation..." className="min-h-[120px]" />
                      <div className="text-xs text-muted-foreground">
                        Ensure headers match system schema. Duplicate records are ignored by default.
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={Cog}
                title="System Settings"
                description="Global preferences and security configurations."
              />
              <Card className="bg-card border rounded-lg">
                <CardContent className="pt-6 space-y-6">
                  <form onSubmit={handleSaveSettings} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label>Timezone</Label>
                        <Select>
                          <SelectTrigger aria-label="Timezone">
                            <SelectValue placeholder="Select timezone" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="UTC">UTC</SelectItem>
                            <SelectItem value="IST">IST (UTC+5:30)</SelectItem>
                            <SelectItem value="EST">EST (UTC-5)</SelectItem>
                            <SelectItem value="PST">PST (UTC-8)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Authentication</Label>
                        <Select>
                          <SelectTrigger aria-label="Authentication">
                            <SelectValue placeholder="Select method" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email/Password</SelectItem>
                            <SelectItem value="sso">SSO (SAML/OIDC)</SelectItem>
                            <SelectItem value="ldap">LDAP</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="session">Session Timeout (mins)</Label>
                        <Input id="session" inputMode="numeric" placeholder="e.g., 30" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-center justify-between rounded-md border p-4 bg-accent/30">
                        <div className="min-w-0">
                          <p className="font-medium">Maintenance mode</p>
                          <p className="text-sm text-muted-foreground">Temporarily take the system offline.</p>
                        </div>
                        <Switch
                          checked={maintenance}
                          onCheckedChange={setMaintenance}
                          aria-label="Toggle maintenance mode"
                        />
                      </div>
                      <div className="flex items-center justify-between rounded-md border p-4 bg-accent/30">
                        <div className="min-w-0">
                          <p className="font-medium">Require 2FA</p>
                          <p className="text-sm text-muted-foreground">Enforce two-factor authentication.</p>
                        </div>
                        <Switch aria-label="Toggle two-factor requirement" />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button type="submit" className="bg-primary text-primary-foreground">
                        <Settings className="h-4 w-4 mr-2" aria-hidden="true" />
                        Save Settings
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        className="bg-secondary text-secondary-foreground"
                        onClick={() => toast.info("Restored defaults")}
                      >
                        Restore Defaults
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="mt-6">
            <div className="space-y-6">
              <SectionHeader
                icon={LayoutDashboard}
                title="Reports & Analytics"
                description="Generate reports and review performance metrics."
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-card border rounded-lg lg:col-span-1">
                  <CardHeader>
                    <CardTitle>Generate Report</CardTitle>
                    <CardDescription>Choose type and date range.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        const data = new FormData(e.currentTarget)
                        const type = data.get("reportType")?.toString() || ""
                        const from = data.get("from")?.toString() || ""
                        const to = data.get("to")?.toString() || ""
                        if (!type || !from || !to) {
                          toast.error("Please select report type and date range")
                          return
                        }
                        handleGenerateReport({ type, from, to })
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label>Report Type</Label>
                        <Select>
                          <SelectTrigger aria-label="Report type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="usage">System Usage</SelectItem>
                            <SelectItem value="activity">User Activity</SelectItem>
                            <SelectItem value="performance">Performance</SelectItem>
                            <SelectItem value="finance">Finance</SelectItem>
                          </SelectContent>
                        </Select>
                        <input type="hidden" name="reportType" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="from">From</Label>
                          <Input id="from" name="from" type="date" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="to">To</Label>
                          <Input id="to" name="to" type="date" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="notes">Notes (optional)</Label>
                        <Textarea id="notes" name="notes" placeholder="Any special filters or notes..." />
                      </div>
                      <Button type="submit" className="w-full bg-primary text-primary-foreground">Generate</Button>
                    </form>
                  </CardContent>
                </Card>

                <Card className="bg-card border rounded-lg lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                    <CardDescription>Realtime health indicators.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Request Success Rate</span>
                          <span className="text-sm font-medium">99.2%</span>
                        </div>
                        <Progress value={99.2} aria-label="Success rate" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Queue Depth</span>
                          <span className="text-sm font-medium">12%</span>
                        </div>
                        <Progress value={12} aria-label="Queue depth" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">DB Query Latency</span>
                          <span className="text-sm font-medium">180ms</span>
                        </div>
                        <Progress value={68} aria-label="DB latency" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Cache Utilization</span>
                          <span className="text-sm font-medium">84%</span>
                        </div>
                        <Progress value={84} aria-label="Cache utilization" />
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-medium">User Activity Logs</h4>
                      <p className="text-sm text-muted-foreground mb-3">Snapshot of recent actions across the system.</p>
                      <div className="max-h-[260px] overflow-y-auto rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>User</TableHead>
                              <TableHead>Action</TableHead>
                              <TableHead className="text-right">Timestamp</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {logs.map((l) => (
                              <TableRow key={`rpt-${l.id}`} className="hover:bg-accent/50">
                                <TableCell className="truncate">{l.user}</TableCell>
                                <TableCell className="min-w-0">{l.action}</TableCell>
                                <TableCell className="text-right">{l.when}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  )
}