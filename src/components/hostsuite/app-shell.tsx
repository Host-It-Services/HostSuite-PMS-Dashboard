import {
  Bell,
  BookOpenCheck,
  BriefcaseBusiness,
  CreditCard,
  LayoutGrid,
  Moon,
  Search,
  Settings,
  SunMedium,
  Users,
  WalletCards,
  House,
} from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", to: "/", icon: LayoutGrid },
  { label: "Bookings", to: "/bookings", icon: BookOpenCheck },
  { label: "Rooms", to: "/rooms", icon: House },
  { label: "Guests", to: "/guests", icon: Users },
  { label: "Payments", to: "/payments", icon: CreditCard },
  { label: "Housekeeping", to: "/housekeeping", icon: BriefcaseBusiness },
  { label: "Reports", to: "/reports", icon: WalletCards },
  { label: "Settings", to: "/settings", icon: Settings },
] as const;

function HostSuiteLogo() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sidebar-border bg-secondary shadow-sm">
      <div className="hostsuite-logo-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export function HostSuiteAppShell({
  children,
  theme,
  onToggleTheme,
}: {
  children: React.ReactNode;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const location = useLocation();

  return (
    <div className="app-shell">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[17.5rem] border-r border-sidebar-border bg-sidebar px-5 py-6 md:flex md:flex-col">
        <div className="flex items-center gap-3 border-b border-sidebar-border pb-6">
          <HostSuiteLogo />
          <div>
            <p className="text-lg font-extrabold tracking-tight text-sidebar-foreground">HostSuite PMS</p>
            <p className="text-sm text-muted-foreground">Host IT Services</p>
          </div>
        </div>

        <nav className="mt-6 flex-1 space-y-2">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={cn("sidebar-link", active && "sidebar-link-active")}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="surface-card p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Portfolio view</p>
          <p className="mt-2 text-sm font-semibold text-sidebar-foreground">Grand Horizon Hotel</p>
          <p className="mt-1 text-sm text-muted-foreground">142 rooms · 3 properties synced</p>
        </div>
      </aside>

      <header className="fixed left-0 right-0 top-0 z-20 border-b border-border/70 bg-background/90 backdrop-blur-md md:left-[17.5rem]">
        <div className="flex flex-col gap-3 px-4 py-4 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-3 md:hidden">
            <div className="flex items-center gap-3">
              <HostSuiteLogo />
              <div>
                <p className="text-base font-extrabold tracking-tight text-foreground">HostSuite PMS</p>
                <p className="text-xs text-muted-foreground">Host IT Services</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-sm lg:w-[26rem]">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              aria-label="Search"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              placeholder="Search reservations, guests, room numbers..."
            />
          </div>

          <div className="flex items-center gap-3 self-end lg:self-auto">
            <Button
              variant="surface"
              size="icon"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={onToggleTheme}
            >
              {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button variant="surface" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-accent">
                <span className="text-sm font-bold">AM</span>
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-foreground">Arielle Morgan</p>
                <p className="text-xs text-muted-foreground">Operations Manager</p>
              </div>
            </div>
          </div>
        </div>

        <div className="scrollbar-none flex gap-2 overflow-x-auto px-4 pb-4 md:hidden">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  "inline-flex min-w-max items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium",
                  active
                    ? "border-border bg-secondary text-foreground"
                    : "border-border/70 bg-card text-muted-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>

      <main className="px-4 pb-8 pt-32 md:pl-[20rem] md:pr-8 lg:px-8 lg:pb-10 lg:pt-30 lg:pl-[20rem]">
        <div className="mx-auto max-w-[1440px]">{children}</div>
      </main>
    </div>
  );
}
