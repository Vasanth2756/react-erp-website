import React from "react";
import Link from "next/link";
import { ArrowLeft, IdCard, School, Building2, HeartPulse } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center gap-3">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Dashboard</span>
          </Link>
        </div>

        <header className="rounded-lg border bg-card p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="h-20 w-20 shrink-0 rounded-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
              VK
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold">Student Profile</h1>
              <p className="text-sm text-muted-foreground mt-1">Overview of personal, academic, campus access, and other records.</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Details */}
          <section className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <IdCard className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Personal Details</h2>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Name</dt>
                <dd className="font-medium">vasantha kumar p</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Roll No</dt>
                <dd className="font-medium">123</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Date of Birth</dt>
                <dd className="font-medium">12-01-2005</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Gender</dt>
                <dd className="font-medium">male</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Nationality</dt>
                <dd className="font-medium">Indian</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Contact</dt>
                <dd className="font-medium">9876543210</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Emergency Contact</dt>
                <dd className="font-medium">9876543210</dd>
              </div>
            </dl>
          </section>

          {/* Academic Details */}
          <section className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <School className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Academic Details</h2>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Program</dt>
                <dd className="font-medium">B.Tech</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Academic History</dt>
                <dd className="font-medium">12th</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Enrollment Status</dt>
                <dd className="font-medium">Active</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Academic Advisor</dt>
                <dd className="font-medium">someone</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">GPA</dt>
                <dd className="font-medium">9.0</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Academic Standing</dt>
                <dd className="font-medium">good</dd>
              </div>
            </dl>
          </section>

          {/* Campus Access & Hostel Allocation */}
          <section className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Campus Access & Hostel Allocation</h2>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Student Credentials</dt>
                <dd className="font-medium">wifi</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Library Access</dt>
                <dd className="font-medium">open</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Hostel</dt>
                <dd className="font-medium">yes</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Hostel No</dt>
                <dd className="font-medium">123</dd>
              </div>
            </dl>
          </section>

          {/* Other Concerns */}
          <section className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <HeartPulse className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Other Concerns</h2>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Health Record</dt>
                <dd className="font-medium">good</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Disability</dt>
                <dd className="font-medium">No</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Extra Curricular</dt>
                <dd className="font-medium">none</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Judicial Concerns</dt>
                <dd className="font-medium">none</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}