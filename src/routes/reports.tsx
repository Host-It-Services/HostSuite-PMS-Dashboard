import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MetricCard, PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";
import { ChartNoAxesColumn, DollarSign, Hotel, TrendingUp } from "lucide-react";

const revenueData = [
  { label: "Jan", revenue: 92000, occupancy: 74 },
  { label: "Feb", revenue: 98000, occupancy: 78 },
  { label: "Mar", revenue: 104000, occupancy: 82 },
  { label: "Apr", revenue: 112000, occupancy: 87 },
  { label: "May", revenue: 118000, occupancy: 89 },
  { label: "Jun", revenue: 126000, occupancy: 91 },
];

const channelData = [
  { label: "Direct", value: 42 },
  { label: "OTA", value: 31 },
  { label: "Corporate", value: 18 },
  { label: "Groups", value: 9 },
];

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — HostSuite PMS" },
      { name: "description", content: "Revenue analytics and occupancy trends for hotel leaders using HostSuite PMS." },
      { property: "og:title", content: "Reports — HostSuite PMS" },
      { property: "og:description", content: "Revenue analytics and occupancy trends for hotel leaders using HostSuite PMS." },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Executive view"
        title="Reports"
        description="Premium performance reporting for occupancy, channel mix, and revenue health across the property."
      />

      <div className="grid gap-4 xl:grid-cols-4 md:grid-cols-2">
        <MetricCard title="Revenue YTD" value="$650K" change="+12.8%" tone="premium" icon={DollarSign} detail="vs. last year" />
        <MetricCard title="Occupancy" value="89%" change="+4.2%" tone="info" icon={Hotel} detail="rolling 30-day average" />
        <MetricCard title="ADR" value="$184" change="+6.1%" tone="success" icon={TrendingUp} detail="average daily rate" />
        <MetricCard title="RevPAR" value="$164" change="+8.4%" tone="warning" icon={ChartNoAxesColumn} detail="per available room" />
      </div>

      <div className="section-grid">
        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading title="Revenue analytics" description="Monthly revenue performance with occupancy overlay." />
          </CardHeader>
          <CardContent className="h-[360px] px-3 pb-5 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                    color: "var(--color-card-foreground)",
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" fill="color-mix(in oklab, var(--primary) 24%, transparent)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading
              title="Channel mix"
              description="Distribution across booking channels."
              extra={<StatusBadge label="Direct up 8%" tone="premium" />}
            />
          </CardHeader>
          <CardContent className="h-[360px] px-3 pb-5 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelData}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                    color: "var(--color-card-foreground)",
                  }}
                />
                <Bar dataKey="value" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
