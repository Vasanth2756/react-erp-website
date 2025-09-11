"use client";

import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  GraduationCap,
  Grid2x2Check,
  SquareUser,
  CalendarSearch,
  Megaphone,
  Bell,
  ListPlus,
  CalendarFold,
  Newspaper,
  University,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Announcement {
  id: string;
  title: string;
  message: string;
  from: string;
  date: Date;
  read?: boolean;
}

interface Metrics {
  totalStudents: number;
  totalFaculty: number;
  totalCourses: number;
  totalEvents: number;
}

interface QuickActions {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
}

interface DashboardOverviewProps {
  className?: string;
  announcements?: Announcement[];
  metrics?: Metrics;
  quickActions?: QuickActions[];
  // Accept props used by page.tsx
  userName?: string;
  role?: string;
  onAddStudent?: () => void;
  onCreateCourse?: () => void;
  onGenerateReport?: () => void;
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
};

const useNow = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
};

const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

const startOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

const endOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

const addMonths = (date: Date, months: number): Date => {
  return new Date(date.getFullYear(), date.getMonth() + months, date.getDate());
};

const getMonthMatrix = (date: Date): Date[][] => {
  const monthStart = startOfMonth(date);
  const startDate = new Date(monthStart);
  startDate.setDate(startDate.getDate() - monthStart.getDay());

  const matrix: Date[][] = [];
  const weekCount = 6;
  const dayCount = 7;

  let currentDay = new Date(startDate);

  for (let week = 0; week < weekCount; week++) {
    const weekArray: Date[] = [];
    for (let day = 0; day < dayCount; day++) {
      weekArray.push(new Date(currentDay));
      currentDay.setDate(currentDay.getDate() + 1);
    }
    matrix.push(weekArray);
  }

  return matrix;
};

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  icon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon,
  className,
  onClick,
}) => (
  <Card
    className={cn(
      "p-4 transition-all hover:shadow-md cursor-pointer border-border/50",
      className
    )}
    onClick={onClick}
  >
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        {change && (
          <p
            className={cn(
              "text-xs mt-1",
              change.startsWith("+") ? "text-green-600" : "text-red-600"
            )}
          >
            {change} from last month
          </p>
        )}
      </div>
      {icon && (
        <div className="p-2 rounded-lg bg-primary/10 text-primary">{icon}</div>
      )}
    </div>
  </Card>
);

interface MiniCalendarProps {
  className?: string;
}

const MiniCalendar: React.FC<MiniCalendarProps> = ({ className }) => {
  const now = useNow();
  const monthMatrix = getMonthMatrix(now);

  const handlePrevMonth = () => {
    console.log("Previous month");
  };

  const handleNextMonth = () => {
    console.log("Next month");
  };

  const handleDateClick = (date: Date) => {
    console.log("Date clicked:", date);
  };

  return (
    <Card className={cn("p-4", className)}>
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={handlePrevMonth}
          className="h-8 w-8"
        >
          <span className="text-lg">‹</span>
        </Button>
        <div className="text-center">
          <h3 className="text-md font-semibold">
            {now.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleNextMonth}
          className="h-8 w-8"
        >
          <span className="text-lg">›</span>
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <div key={day} className="text-xs text-center text-muted-foreground">
            {day}
          </div>
        ))}
        {monthMatrix.flat().map((date, index) => {
          const isToday = isSameDay(date, now);
          const isCurrentMonth = date.getMonth() === now.getMonth();
          return (
            <Button
              key={index}
              variant="ghost"
              size="icon"
              onClick={() => handleDateClick(date)}
              className={cn(
                "h-8 w-8 text-xs",
                !isCurrentMonth && "text-muted-foreground/50",
                isToday && "bg-primary text-primary-foreground"
              )}
            >
              {date.getDate()}
            </Button>
          );
        })}
      </div>
    </Card>
  );
};

export default function DashboardOverview(props: DashboardOverviewProps) {
  const { className, announcements = [], metrics = {}, quickActions = [], userName, role, onAddStudent, onCreateCourse, onGenerateReport } = props;
  
  const now = useNow();

  const defaultMetrics: Metrics = {
    totalStudents: 12450,
    totalFaculty: 342,
    totalCourses: 89,
    totalEvents: 23,
    ...metrics
  };

  const defaultAnnouncements: Announcement[] = [
    {
      id: "1",
      title: "New Semester Registration Open",
      message: "Registration for Spring 2025 semester is now open. Deadline is January 15th, 2025.",
      from: "Academic Affairs Office",
      date: new Date(),
      read: false
    },
    {
      id: "2",
      title: "Campus Maintenance Notice",
      message: "The main library will be closed for maintenance from December 15th to December 20th. Alternative study spaces available at the Science Building.",
      from: "Facilities Management",
      date: new Date(Date.now() - 86400000),
      read: true
    },
    ...announcements
  ];

  const defaultQuickActions: QuickActions[] = [
    {
      title: "Course Management",
      description: "Manage courses, timetables, and enrollments",
      icon: <Grid2x2Check className="w-5 h-5" />,
      href: "/courses",
      badge: "4 new",
      badgeVariant: "default"
    },
    {
      title: "Student Records",
      description: "View and manage student information",
      icon: <SquareUser className="w-5 h-5" />,
      href: "/students"
    },
    {
      title: "Schedule",
      description: "View schedules and manage availability",
      icon: <CalendarSearch className="w-5 h-5" />,
      href: "/schedule"
    },
    {
      title: "Add New Announcement",
      description: "Create new announcements for students & staff",
      icon: <Megaphone className="w-5 h-5" />,
      href: "/announcements/new",
      badge: "New",
      badgeVariant: "secondary"
    },
    {
      title: "Notifications",
      description: "Manage system notifications",
      icon: <Bell className="w-5 h-5" />,
      href: "/notifications",
      badge: "3",
      badgeVariant: "destructive"
    },
    {
      title: "Add Task",
      description: "Create and manage tasks",
      icon: <ListPlus className="w-5 h-5" />,
      href: "/tasks"
    },
    ...quickActions
  ];

  const handleMetricClick = (title: string) => {
    toast.success(`${title} metrics viewed`);
  };

  const handleQuickActionClick = (title: string, href: string) => {
    toast.success(`Opening ${title}...`);
    console.log("Navigate to:", href);
  };

  const handleAnnouncementClick = (id: string) => {
    toast.info("Announcement details opening...");
  };

  const handleCreateAnnouncement = () => {
    toast.info("Opening create announcement form...");
  };

  const handleCalendarClick = () => {
    toast.info("Opening full calendar...");
  };

  const handleSeeAllAnnouncements = () => {
    toast.info("Opening all announcements...");
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-foreground">
          Good {now.getHours() < 12 ? "Morning" : now.getHours() < 18 ? "Afternoon" : "Evening"}
        </h1>
        <p className="text-muted-foreground">
          {now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </p>
        {(userName || role) && (
          <p className="text-sm text-muted-foreground">{userName ? `Welcome back, ${userName}` : "Welcome back"}{role ? ` • ${role}` : ""}</p>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Students"
          value={formatNumber(defaultMetrics.totalStudents)}
          change="+12.5%"
          icon={<University className="w-5 h-5" />}
          onClick={() => handleMetricClick("Students")}
        />
        <MetricCard
          title="Total Faculty"
          value={formatNumber(defaultMetrics.totalFaculty)}
          change="+5.3%"
          icon={<GraduationCap className="w-5 h-5" />}
          onClick={() => handleMetricClick("Faculty")}
        />
        <MetricCard
          title="Active Courses"
          value={defaultMetrics.totalCourses.toString()}
          change="+2.8%"
          icon={<Newspaper className="w-5 h-5" />}
          onClick={() => handleMetricClick("Courses")}
        />
        <MetricCard
          title="Upcoming Events"
          value={defaultMetrics.totalEvents.toString()}
          change="+8 events"
          icon={<CalendarFold className="w-5 h-5" />}
          onClick={() => handleMetricClick("Events")}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {defaultQuickActions.map((action) => (
                <Button
                  key={action.title}
                  variant="outline"
                  size="lg"
                  className="justify-start h-auto p-4 group relative transition-all duration-200 hover:scale-[1.02] hover:shadow-sm"
                  onClick={() => handleQuickActionClick(action.title, action.href)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-200">
                      {action.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium">{action.title}</p>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                    {action.badge && (
                      <span
                        className={cn(
                          "text-xs px-2 py-1 rounded-full",
                          action.badgeVariant === "default" &&
                            "bg-primary text-primary-foreground",
                          action.badgeVariant === "secondary" &&
                            "bg-secondary text-secondary-foreground",
                          action.badgeVariant === "destructive" &&
                            "bg-destructive text-destructive-foreground",
                          action.badgeVariant === "outline" &&
                            "border border-border"
                        )}
                      >
                        {action.badge}
                      </span>
                    )}
                  </div>
                </Button>
              ))}
            </div>
          </Card>

          {/* Recent Announcements */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Announcements</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCreateAnnouncement}
                className="text-primary hover:text-primary/80"
              >
                Create New
              </Button>
            </div>
            <div className="space-y-3">
              {defaultAnnouncements.slice(0, 3).map((announcement) => (
                <div
                  key={announcement.id}
                  className={cn(
                    "p-4 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer",
                    announcement.read
                      ? "bg-muted/50 border-transparent"
                      : "bg-primary/5 border-primary/20 hover:border-primary/30"
                  )}
                  onClick={() => handleAnnouncementClick(announcement.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{announcement.title}</h4>
                        {!announcement.read && (
                          <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {announcement.message}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>From: {announcement.from}</span>
                        <span>
                          {announcement.date.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {defaultAnnouncements.length > 3 && (
              <div className="mt-4">
                <Separator />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSeeAllAnnouncements}
                  className="w-full mt-2 text-muted-foreground hover:text-foreground"
                >
                  See all announcements ({defaultAnnouncements.length - 3} more)
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Calendar Widget */}
        <MiniCalendar />
      </div>
    </div>
  );
}