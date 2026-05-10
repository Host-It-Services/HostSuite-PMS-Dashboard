import { createFileRoute } from "@tanstack/react-router";
import { Clock3, Globe2, Phone, Star } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DetailList, PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";

const guests = [
  {
    name: "Leila Hassan",
    tier: "VIP returning guest",
    contact: "+971 55 120 4821",
    stay: "Suite 504 · 3 nights",
    preference: "Airport pickup · late checkout",
  },
  {
    name: "Mason Clark",
    tier: "Corporate traveler",
    contact: "+44 20 8842 1039",
    stay: "Twin 208 · 1 night",
    preference: "Invoice on company profile",
  },
  {
    name: "Sofia Bell",
    tier: "Family leisure",
    contact: "+1 415 992 3201",
    stay: "Garden 114 · 2 nights",
    preference: "Extra baby cot",
  },
];

const history = [
  ["Leila Hassan", "12 stays", "$8,420", "Preferred suite, airport transfer"],
  ["Mason Clark", "5 stays", "$1,960", "Corporate billing account"],
  ["Sofia Bell", "3 stays", "$1,420", "Family amenities requested"],
  ["Harper Wong", "1 stay", "$980", "Cancelled within policy"],
];

export const Route = createFileRoute("/guests")({
  head: () => ({
    meta: [
      { title: "Guests — HostSuite PMS" },
      { name: "description", content: "Guest profiles, contact details, preferences, and booking history in HostSuite PMS." },
      { property: "og:title", content: "Guests — HostSuite PMS" },
      { property: "og:description", content: "Guest profiles, contact details, preferences, and booking history in HostSuite PMS." },
    ],
  }),
  component: GuestsPage,
});

function GuestsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Guest intelligence"
        title="Guests"
        description="Profiles and stay history that help reception teams personalize service instantly."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        {guests.map((guest) => (
          <Card key={guest.name} className="surface-card">
            <CardHeader className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-bold">{guest.name}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">{guest.tier}</p>
                </div>
                <StatusBadge label="In-house" tone="success" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4 px-5 pt-0">
              <DetailList
                items={[
                  { label: "Current stay", value: guest.stay },
                  { label: "Preference", value: guest.preference },
                ]}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border/70 bg-secondary/70 p-4 text-sm text-muted-foreground">
                  <Phone className="mb-3 h-4 w-4 text-primary" />
                  {guest.contact}
                </div>
                <div className="rounded-xl border border-border/70 bg-secondary/70 p-4 text-sm text-muted-foreground">
                  <Globe2 className="mb-3 h-4 w-4 text-accent" />
                  Repeat traveler profile synced
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="surface-card">
        <CardHeader className="p-5">
          <SectionHeading
            title="Booking history"
            description="A quick guest value view for loyalty and service teams."
            extra={<StatusBadge label="Guest data synced" tone="premium" />}
          />
        </CardHeader>
        <CardContent className="overflow-x-auto px-0 pt-0">
          <table className="min-w-full border-collapse">
            <thead className="bg-secondary/70">
              <tr>
                <th className="table-header-cell">Guest</th>
                <th className="table-header-cell">Stay count</th>
                <th className="table-header-cell">Lifetime spend</th>
                <th className="table-header-cell">Profile notes</th>
              </tr>
            </thead>
            <tbody>
              {history.map((row) => (
                <tr key={row[0]} className="border-t border-border/70">
                  <td className="table-cell font-semibold text-foreground">{row[0]}</td>
                  <td className="table-cell">{row[1]}</td>
                  <td className="table-cell font-semibold text-accent">{row[2]}</td>
                  <td className="table-cell text-muted-foreground">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="surface-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl border border-border bg-secondary p-3 text-accent">
              <Star className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">VIP arrivals</p>
              <p className="text-2xl font-extrabold">6 today</p>
            </div>
          </CardContent>
        </Card>
        <Card className="surface-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl border border-border bg-secondary p-3 text-primary">
              <Clock3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Late checkouts</p>
              <p className="text-2xl font-extrabold">9 scheduled</p>
            </div>
          </CardContent>
        </Card>
        <Card className="surface-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl border border-border bg-secondary p-3 text-success">
              <Globe2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">International guests</p>
              <p className="text-2xl font-extrabold">42%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
