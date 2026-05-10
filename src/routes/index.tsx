import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  BookOpenCheck,
  DollarSign,
  Hotel,
  TrendingUp,
} from "lucide-react";

import { MetricCard, PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — HostSuite PMS" },
      { name: "description", content: "Executive hotel operations dashboard for HostSuite PMS." },
      { property: "og:title", content: "Dashboard — HostSuite PMS" },
      { property: "og:description", content: "Executive hotel operations dashboard for HostSuite PMS." },
    ],
  }),
  component: Index,
});

const revenueData = [
  { day: "Mon", revenue: 14200, bookings: 22 },
  { day: "Tue", revenue: 15600, bookings: 24 },
  { day: "Wed", revenue: 14950, bookings: 21 },
  { day: "Thu", revenue: 17420, bookings: 28 },
  { day: "Fri", revenue: 19880, bookings: 33 },
  { day: "Sat", revenue: 21400, bookings: 37 },
  { day: "Sun", revenue: 18840, bookings: 29 },
];

const bookingTrends = [
  { period: "Direct", value: "42%", tone: "premium" as const },
  { period: "OTA", value: "31%", tone: "info" as const },
  { period: "Corporate", value: "18%", tone: "success" as const },
  { period: "Walk-in", value: "9%", tone: "warning" as const },
];

const recentBookings = [
  ["BK-24019", "Leila Hassan", "Suite 504", "22 Apr", "$1,260", "Confirmed", "premium"],
  ["BK-24020", "Mason Clark", "Twin 208", "22 Apr", "$240", "Checked-in", "success"],
  ["BK-24021", "Sofia Bell", "Garden 114", "24 Apr", "$520", "Checked-in", "success"],
  ["BK-24022", "Owen Patel", "King 617", "24 Apr", "$1,840", "Confirmed", "info"],
] as const;

function Index() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Live property overview"
        title="Dashboard"
        description="A premium command center for reception, finance, and operations teams managing daily hotel performance."
        actions={
          <>
            <Button variant="surface">
              <BookOpenCheck className="h-4 w-4" />
              Arrivals today
            </Button>
            <Button>
              Open operations
              <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-4 md:grid-cols-2">
        <MetricCard title="Occupancy rate" value="89.4%" change="+5.2%" tone="premium" icon={Hotel} detail="compared to last week" />
        <MetricCard title="Available rooms" value="28" change="-3.1%" tone="success" icon={Hotel} detail="ready for same-day sale" />
        <MetricCard title="Bookings today" value="37" change="+12.6%" tone="info" icon={BookOpenCheck} detail="new reservations confirmed" />
        <MetricCard title="Revenue" value="$18.4K" change="+9.8%" tone="warning" icon={DollarSign} detail="captured in the last 24h" />
      </div>

      <div className="section-grid">
        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading
              title="Revenue chart"
              description="Daily revenue performance with booking velocity for the current week."
              extra={<StatusBadge label="Peak occupancy week" tone="premium" />}
            />
          </CardHeader>
          <CardContent className="h-[360px] px-3 pb-5 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                    color: "var(--color-card-foreground)",
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" fill="url(#revenueFill)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading
              title="Booking trends"
              description="Channel mix and sales momentum at a glance."
              extra={<TrendingUp className="h-5 w-5 text-accent" />}
            />
          </CardHeader>
          <CardContent className="space-y-4 px-5 pt-0">
            {bookingTrends.map((trend) => (
              <div key={trend.period} className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{trend.period}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Share of bookings this week</p>
                  </div>
                  <StatusBadge label={trend.value} tone={trend.tone} />
                </div>
                <div className="mt-4 h-2 rounded-full bg-background">
                  <div
                    className="h-2 rounded-full bg-accent"
                    style={{ width: trend.value }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="table-shell">
        <div className="soft-divider flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-card-foreground">Recent bookings</h2>
            <p className="mt-1 text-sm text-muted-foreground">Latest reservation activity across direct and OTA channels.</p>
          </div>
          <StatusBadge label="94 check-ins scheduled" tone="info" />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead className="bg-secondary/70">
              <tr>
                <th className="table-header-cell">Booking ID</th>
                <th className="table-header-cell">Guest</th>
                <th className="table-header-cell">Room</th>
                <th className="table-header-cell">Arrival</th>
                <th className="table-header-cell">Revenue</th>
                <th className="table-header-cell">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((row) => (
                <tr key={row[0]} className="border-t border-border/70">
                  <td className="table-cell font-semibold text-foreground">{row[0]}</td>
                  <td className="table-cell">{row[1]}</td>
                  <td className="table-cell">{row[2]}</td>
                  <td className="table-cell text-muted-foreground">{row[3]}</td>
                  <td className="table-cell font-semibold text-accent">{row[4]}</td>
                  <td className="table-cell">
                    <StatusBadge label={row[5]} tone={row[6]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
