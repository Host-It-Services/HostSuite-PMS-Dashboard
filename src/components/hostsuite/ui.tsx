import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Tone = "success" | "info" | "warning" | "premium" | "danger";

const toneClasses: Record<Tone, string> = {
  success: "status-success",
  info: "status-info",
  warning: "status-warning",
  premium: "status-premium",
  danger: "status-danger",
};

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-3">
        <span className="premium-kicker">{eyebrow}</span>
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-4xl">{title}</h1>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground lg:text-base">{description}</p>
        </div>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  );
}

export function MetricCard({
  title,
  value,
  change,
  tone,
  icon: Icon,
  detail,
}: {
  title: string;
  value: string;
  change: string;
  tone: Tone;
  icon: LucideIcon;
  detail: string;
}) {
  const positive = !change.startsWith("-");
  const DeltaIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="metric-card">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 p-5 pb-4">
        <div className="space-y-1">
          <CardDescription>{title}</CardDescription>
          <CardTitle className="text-3xl font-extrabold tracking-tight">{value}</CardTitle>
        </div>
        <div className={cn("rounded-xl border p-3", toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent className="px-5 pt-0">
        <div className="flex items-center gap-2 text-sm">
          <span className={cn("status-badge", toneClasses[tone])}>
            <DeltaIcon className="mr-1 h-3.5 w-3.5" />
            {change}
          </span>
          <span className="text-muted-foreground">{detail}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function StatusBadge({ label, tone }: { label: string; tone: Tone }) {
  return <span className={cn("status-badge", toneClasses[tone])}>{label}</span>;
}

export function SectionHeading({
  title,
  description,
  extra,
}: {
  title: string;
  description?: string;
  extra?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-card-foreground">{title}</h2>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {extra}
    </div>
  );
}

export function DetailList({ items }: { items: Array<{ label: string; value: string }> }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border border-border/70 bg-secondary/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {item.label}
          </p>
          <p className="mt-2 text-sm font-semibold text-card-foreground">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
