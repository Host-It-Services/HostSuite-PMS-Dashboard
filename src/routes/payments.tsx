import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, ReceiptText, ShieldCheck, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DetailList, PageHeader, SectionHeading, StatusBadge } from "@/components/hostsuite/ui";

const invoices = [
  ["INV-98214", "Leila Hassan", "$1,260", "Visa ending 4481", "Paid", "success"],
  ["INV-98215", "Mason Clark", "$240", "Corporate account", "Pending", "warning"],
  ["INV-98216", "Harper Wong", "$980", "Refund initiated", "Cancelled", "danger"],
  ["INV-98217", "Owen Patel", "$1,840", "Mastercard ending 1780", "Paid", "premium"],
] as const;

export const Route = createFileRoute("/payments")({
  head: () => ({
    meta: [
      { title: "Payments — HostSuite PMS" },
      { name: "description", content: "Invoices, payment statuses, and receipt previews for hotel finance operations in HostSuite PMS." },
      { property: "og:title", content: "Payments — HostSuite PMS" },
      { property: "og:description", content: "Invoices, payment statuses, and receipt previews for hotel finance operations in HostSuite PMS." },
    ],
  }),
  component: PaymentsPage,
});

function PaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Finance desk"
        title="Payments"
        description="Invoices, secure payment processing, and receipt visibility designed for fast front-desk settlements."
        actions={
          <Button variant="premium">
            <ReceiptText className="h-4 w-4" />
            Generate invoice
          </Button>
        }
      />

      <div className="section-grid">
        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading
              title="Invoice ledger"
              description="Live billing status across direct and corporate bookings."
              extra={<StatusBadge label="97% collection rate" tone="premium" />}
            />
          </CardHeader>
          <CardContent className="overflow-x-auto px-0 pt-0">
            <table className="min-w-full border-collapse">
              <thead className="bg-secondary/70">
                <tr>
                  <th className="table-header-cell">Invoice</th>
                  <th className="table-header-cell">Guest</th>
                  <th className="table-header-cell">Amount</th>
                  <th className="table-header-cell">Method</th>
                  <th className="table-header-cell">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((row) => (
                  <tr key={row[0]} className="border-t border-border/70">
                    <td className="table-cell font-semibold text-foreground">{row[0]}</td>
                    <td className="table-cell">{row[1]}</td>
                    <td className="table-cell font-semibold text-accent">{row[2]}</td>
                    <td className="table-cell text-muted-foreground">{row[3]}</td>
                    <td className="table-cell">
                      <StatusBadge label={row[4]} tone={row[5]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card className="surface-card">
          <CardHeader className="p-5">
            <SectionHeading title="Receipt preview" description="A front-desk ready summary before charge capture." />
          </CardHeader>
          <CardContent className="space-y-5 px-5 pt-0">
            <div className="rounded-xl border border-accent/30 bg-secondary p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">HostSuite PMS</p>
                  <CardTitle className="mt-2 text-2xl font-extrabold">Receipt #INV-98214</CardTitle>
                </div>
                <StatusBadge label="Paid" tone="success" />
              </div>
              <div className="mt-5 space-y-4">
                <DetailList
                  items={[
                    { label: "Guest", value: "Leila Hassan" },
                    { label: "Stay", value: "22 Apr – 25 Apr" },
                    { label: "Room", value: "Deluxe Suite 504" },
                    { label: "Method", value: "Visa ending 4481" },
                  ]}
                />
                <div className="rounded-xl border border-border/70 bg-card p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Room charges</span>
                    <span className="font-semibold text-foreground">$1,080</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Taxes & fees</span>
                    <span className="font-semibold text-foreground">$180</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-4">
                    <span className="text-sm font-semibold text-muted-foreground">Total paid</span>
                    <span className="text-2xl font-extrabold text-accent">$1,260</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <Wallet className="h-4 w-4 text-primary" />
                <p className="mt-3 text-sm text-muted-foreground">Captured today</p>
                <p className="mt-1 text-xl font-extrabold">$18,420</p>
              </div>
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <CreditCard className="h-4 w-4 text-success" />
                <p className="mt-3 text-sm text-muted-foreground">Card approvals</p>
                <p className="mt-1 text-xl font-extrabold">92%</p>
              </div>
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-4">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <p className="mt-3 text-sm text-muted-foreground">Chargeback risk</p>
                <p className="mt-1 text-xl font-extrabold">Low</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
