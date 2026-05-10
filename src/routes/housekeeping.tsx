import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, ClipboardList, Sparkles, TimerReset } from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";

const tasks = [
  ["Room 311", "Deep clean after family checkout", "Assigned to Mei", "In progress", "warning"],
  ["Room 208", "Ready room inspection", "Assigned to Omar", "Ready", "success"],
  ["Room 617", "Maintenance coordination", "Assigned to Liam", "Blocked", "danger"],
  ["Room 114", "Turndown preparation", "Assigned to Ava", "Queued", "info"],
] as const;

const readiness = [
  { label: "Ready", value: 38, tone: "success" as const },
  { label: "Cleaning", value: 11, tone: "warning" as const },
  { label: "Inspection", value: 6, tone: "info" as const },
  { label: "Maintenance", value: 5, tone: "danger" as const },
];

export const Route = createFileRoute("/housekeeping")({
  head: () => ({
    meta: [
      { title: "Housekeeping — HostSuite PMS" },
      { name: "description", content: "Cleaning tasks and room readiness tracking for operations teams using HostSuite PMS." },
      { property: "og:title", content: "Housekeeping — HostSuite PMS" },
      { property: "og:description", content: "Cleaning tasks and room readiness tracking for operations teams using HostSuite PMS." },
    ],
  }),
  component: HousekeepingPage,
});

function HousekeepingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations floor"
        title="Housekeeping"
        description="Keep front desk and room ops aligned with clear cleaning queues and room readiness indicators."
      />

      <div className="section-grid">
        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading title="Cleaning tasks" description="Open tasks prioritized by occupancy and arrival pressure." />
          </CardHeader>
          <CardContent className="space-y-3 px-5 pt-0">
            {tasks.map((task) => (
              <div key={task[0]} className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{task[0]}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{task[1]}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-muted-foreground">{task[2]}</span>
                    <StatusBadge label={task[3]} tone={task[4]} />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading
              title="Room readiness"
              description="Real-time overview for arrival planning and front-desk coordination."
            />
          </CardHeader>
          <CardContent className="space-y-4 px-5 pt-0">
            {readiness.map((item) => (
              <div key={item.label} className="space-y-2 rounded-xl border border-border/70 bg-secondary/70 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-foreground">{item.label}</span>
                  <StatusBadge label={`${item.value} rooms`} tone={item.tone} />
                </div>
                <div className="h-2 rounded-full bg-background">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${Math.min(item.value * 2, 100)}%` }}
                  />
                </div>
              </div>
            ))}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <ClipboardList className="h-4 w-4 text-primary" />
                <p className="mt-3 text-sm text-muted-foreground">Tasks completed today</p>
                <p className="mt-1 text-xl font-extrabold">54</p>
              </div>
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <TimerReset className="h-4 w-4 text-accent" />
                <p className="mt-3 text-sm text-muted-foreground">Average turnaround</p>
                <p className="mt-1 text-xl font-extrabold">31 min</p>
              </div>
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <BadgeCheck className="h-4 w-4 text-success" />
                <p className="mt-3 text-sm text-muted-foreground">Rooms signed off</p>
                <p className="mt-1 text-xl font-extrabold">38</p>
              </div>
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <Sparkles className="h-4 w-4 text-warning" />
                <p className="mt-3 text-sm text-muted-foreground">VIP turndown requests</p>
                <p className="mt-1 text-xl font-extrabold">7</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
