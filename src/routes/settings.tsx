import { createFileRoute } from "@tanstack/react-router";
import { BellRing, Building2, ShieldCheck, WalletCards } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — HostSuite PMS" },
      { name: "description", content: "Hotel profile, staff roles, pricing, and notifications in HostSuite PMS settings." },
      { property: "og:title", content: "Settings — HostSuite PMS" },
      { property: "og:description", content: "Hotel profile, staff roles, pricing, and notifications in HostSuite PMS settings." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="System configuration"
        title="Settings"
        description="Core hotel profile, staffing permissions, pricing rules, and alerting in one premium control surface."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="surface-card xl:col-span-1">
          <CardHeader className="p-5">
            <SectionHeading title="Hotel profile" description="Property identity and default operations settings." />
          </CardHeader>
          <CardContent className="space-y-4 px-5 pt-0">
            <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
              <Building2 className="mb-3 h-4 w-4 text-accent" />
              <p className="text-sm font-semibold text-foreground">Grand Horizon Hotel</p>
              <p className="mt-1 text-sm text-muted-foreground">Dubai Marina · 142 rooms · 3-star deluxe</p>
            </div>
            <input className="glass-input" defaultValue="reception@grandhorizon.ae" />
            <input className="glass-input" defaultValue="+971 4 883 1900" />
            <Button className="w-full">Save profile</Button>
          </CardContent>
        </Card>

        <Card className="surface-card xl:col-span-1">
          <CardHeader className="p-5">
            <SectionHeading
              title="Staff roles"
              description="Access control for front office, finance, and operations teams."
              extra={<StatusBadge label="12 active users" tone="info" />}
            />
          </CardHeader>
          <CardContent className="space-y-3 px-5 pt-0">
            {[
              ["Reception Supervisor", "Check-in/out, room moves, cash desk"],
              ["Finance Controller", "Invoices, settlements, reporting"],
              ["Housekeeping Lead", "Task allocation, readiness sign-off"],
            ].map((role) => (
              <div key={role[0]} className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <p className="text-sm font-semibold text-foreground">{role[0]}</p>
                <p className="mt-1 text-sm text-muted-foreground">{role[1]}</p>
              </div>
            ))}
            <Button variant="surface" className="w-full">
              <ShieldCheck className="h-4 w-4" />
              Manage permissions
            </Button>
          </CardContent>
        </Card>

        <Card className="surface-card xl:col-span-1">
          <CardHeader className="p-5">
            <SectionHeading title="Pricing & alerts" description="Rate defaults and operational notifications." />
          </CardHeader>
          <CardContent className="space-y-4 px-5 pt-0">
            <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
              <div className="flex items-center gap-3">
                <WalletCards className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Dynamic pricing</p>
                  <p className="text-sm text-muted-foreground">Weekday multiplier +8%, weekend +14%</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
              <div className="flex items-center gap-3">
                <BellRing className="h-4 w-4 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Arrival alerts</p>
                  <p className="text-sm text-muted-foreground">VIP arrivals, late arrivals, payment failures</p>
                </div>
              </div>
            </div>
            <Button variant="premium" className="w-full">Update pricing rules</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
