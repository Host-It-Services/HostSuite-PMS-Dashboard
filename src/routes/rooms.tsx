import { createFileRoute } from "@tanstack/react-router";
import { BedDouble, Building2, Hotel, Sparkles } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DetailList, PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";

const roomHighlights = [
  {
    room: "504",
    type: "Deluxe Suite",
    occupant: "Leila Hassan",
    rate: "$420 / night",
    status: "Occupied",
    tone: "info" as const,
  },
  {
    room: "208",
    type: "Standard Twin",
    occupant: "Ready for check-in",
    rate: "$120 / night",
    status: "Available",
    tone: "success" as const,
  },
  {
    room: "311",
    type: "Family Room",
    occupant: "Turnaround in progress",
    rate: "$245 / night",
    status: "Cleaning",
    tone: "warning" as const,
  },
  {
    room: "617",
    type: "Executive King",
    occupant: "AC inspection",
    rate: "$368 / night",
    status: "Maintenance",
    tone: "danger" as const,
  },
];

const roomTable = [
  ["Tower A", "28", "12 available", "14 occupied", "2 cleaning"],
  ["Tower B", "36", "8 available", "24 occupied", "4 maintenance"],
  ["Garden Wing", "18", "6 available", "9 occupied", "3 cleaning"],
  ["Villas", "12", "2 available", "9 occupied", "1 maintenance"],
];

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Rooms — HostSuite PMS" },
      { name: "description", content: "Room inventory, live status tracking, and operational availability for HostSuite PMS." },
      { property: "og:title", content: "Rooms — HostSuite PMS" },
      { property: "og:description", content: "Room inventory, live status tracking, and operational availability for HostSuite PMS." },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Inventory control"
        title="Rooms"
        description="Monitor live room readiness, occupancy, and turnaround priorities without cluttering the front desk workflow."
      />

      <div className="grid gap-4 xl:grid-cols-4 md:grid-cols-2">
        {roomHighlights.map((room) => (
          <Card key={room.room} className="surface-card">
            <CardHeader className="space-y-4 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Room {room.room}</p>
                  <CardTitle className="mt-2 text-xl font-bold">{room.type}</CardTitle>
                </div>
                <StatusBadge label={room.status} tone={room.tone} />
              </div>
              <p className="text-sm text-muted-foreground">{room.occupant}</p>
            </CardHeader>
            <CardContent className="px-5 pt-0">
              <DetailList
                items={[
                  { label: "Nightly rate", value: room.rate },
                  { label: "Housekeeping", value: room.status === "Cleaning" ? "Assigned" : "Clear" },
                ]}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="surface-card">
        <CardHeader className="p-5">
          <SectionHeading
            title="Inventory summary"
            description="Room counts by wing for fast operational planning."
            extra={<StatusBadge label="94.1% availability sync" tone="premium" />}
          />
        </CardHeader>
        <CardContent className="overflow-x-auto px-0 pt-0">
          <table className="min-w-full border-collapse">
            <thead className="bg-secondary/70">
              <tr>
                <th className="table-header-cell">Wing</th>
                <th className="table-header-cell">Rooms</th>
                <th className="table-header-cell">Available</th>
                <th className="table-header-cell">Occupied</th>
                <th className="table-header-cell">Attention</th>
              </tr>
            </thead>
            <tbody>
              {roomTable.map((row) => (
                <tr key={row[0]} className="border-t border-border/70">
                  <td className="table-cell font-semibold text-foreground">{row[0]}</td>
                  <td className="table-cell">{row[1]}</td>
                  <td className="table-cell text-success">{row[2]}</td>
                  <td className="table-cell text-primary">{row[3]}</td>
                  <td className="table-cell text-warning">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="surface-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl border border-border bg-secondary p-3 text-accent">
              <Hotel className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Available rooms</p>
              <p className="text-2xl font-extrabold">28</p>
            </div>
          </CardContent>
        </Card>
        <Card className="surface-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl border border-border bg-secondary p-3 text-primary">
              <BedDouble className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Occupied tonight</p>
              <p className="text-2xl font-extrabold">56</p>
            </div>
          </CardContent>
        </Card>
        <Card className="surface-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl border border-border bg-secondary p-3 text-warning">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending maintenance</p>
              <p className="text-2xl font-extrabold">5 rooms</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
