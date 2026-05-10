import { createFileRoute } from "@tanstack/react-router";
import { CalendarRange, Download, Filter, FunnelPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";

const bookings = [
  {
    id: "BK-24019",
    guest: "Leila Hassan",
    room: "Deluxe Suite 504",
    stay: "22 Apr – 25 Apr",
    source: "Direct",
    total: "$1,260",
    status: "Confirmed",
    tone: "premium" as const,
  },
  {
    id: "BK-24020",
    guest: "Mason Clark",
    room: "Standard Twin 208",
    stay: "22 Apr – 23 Apr",
    source: "Walk-in",
    total: "$240",
    status: "Checked-in",
    tone: "success" as const,
  },
  {
    id: "BK-24021",
    guest: "Harper Wong",
    room: "Family Room 311",
    stay: "23 Apr – 27 Apr",
    source: "OTA",
    total: "$980",
    status: "Cancelled",
    tone: "danger" as const,
  },
  {
    id: "BK-24022",
    guest: "Owen Patel",
    room: "Executive King 617",
    stay: "24 Apr – 29 Apr",
    source: "Corporate",
    total: "$1,840",
    status: "Confirmed",
    tone: "info" as const,
  },
  {
    id: "BK-24023",
    guest: "Sofia Bell",
    room: "Garden View 114",
    stay: "24 Apr – 26 Apr",
    source: "Direct",
    total: "$520",
    status: "Checked-in",
    tone: "success" as const,
  },
];

export const Route = createFileRoute("/bookings")({
  head: () => ({
    meta: [
      { title: "Bookings — HostSuite PMS" },
      { name: "description", content: "Reservation operations, filters, and live booking statuses in HostSuite PMS." },
      { property: "og:title", content: "Bookings — HostSuite PMS" },
      { property: "og:description", content: "Reservation operations, filters, and live booking statuses in HostSuite PMS." },
    ],
  }),
  component: BookingsPage,
});

function BookingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reservation command"
        title="Bookings"
        description="Fast, scan-friendly booking operations for reception teams managing arrivals, departures, and status changes."
        actions={
          <>
            <Button variant="surface">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button>
              <FunnelPlus className="h-4 w-4" />
              New booking
            </Button>
          </>
        }
      />

      <Card className="surface-card">
        <CardHeader className="gap-4 p-5">
          <SectionHeading
            title="Filter reservations"
            description="Slice bookings by arrival date, status, and room class."
          />
          <div className="flex flex-wrap gap-3">
            <button className="filter-chip">
              <CalendarRange className="mr-2 h-4 w-4" />
              22 Apr – 29 Apr
            </button>
            <button className="filter-chip">
              <Filter className="mr-2 h-4 w-4" />
              All statuses
            </button>
            <button className="filter-chip">Room type: All</button>
            <button className="filter-chip">Channel: All</button>
          </div>
        </CardHeader>
      </Card>

      <div className="table-shell">
        <div className="soft-divider flex items-center justify-between px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-card-foreground">Booking queue</h2>
            <p className="mt-1 text-sm text-muted-foreground">128 reservations across direct, OTA, and corporate channels.</p>
          </div>
          <StatusBadge label="37 arrivals today" tone="premium" />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead className="bg-secondary/70">
              <tr>
                <th className="table-header-cell">Booking ID</th>
                <th className="table-header-cell">Guest</th>
                <th className="table-header-cell">Room</th>
                <th className="table-header-cell">Stay</th>
                <th className="table-header-cell">Source</th>
                <th className="table-header-cell">Total</th>
                <th className="table-header-cell">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-t border-border/70">
                  <td className="table-cell font-semibold text-foreground">{booking.id}</td>
                  <td className="table-cell">{booking.guest}</td>
                  <td className="table-cell">{booking.room}</td>
                  <td className="table-cell text-muted-foreground">{booking.stay}</td>
                  <td className="table-cell">{booking.source}</td>
                  <td className="table-cell font-semibold text-foreground">{booking.total}</td>
                  <td className="table-cell">
                    <StatusBadge label={booking.status} tone={booking.tone} />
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
