"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LampDesk, Map, Settings, UserRound, Waypoints } from "lucide-react";
import clsx from "clsx";

const items = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/workspace", icon: LampDesk, label: "Workspace" },
  { href: "/progress-map", icon: Map, label: "Progress Map" },
  { href: "/profile", icon: UserRound, label: "Profile" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-20 flex-col items-center justify-between bg-[var(--j-gold)] px-4 py-6 text-white">
      <div className="flex flex-col items-center gap-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-lg font-semibold uppercase">
          J
        </div>
        <nav className="flex flex-col items-center gap-5">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} title={item.label}>
                <span
                  className={clsx(
                    "flex h-12 w-12 items-center justify-center rounded-full transition",
                    active ? "bg-black text-white shadow-lg" : "bg-white/10",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex flex-col items-center text-xs uppercase tracking-[0.3em]">
        <Waypoints className="h-4 w-4 opacity-70" />
        <span>Jurnee</span>
      </div>
    </aside>
  );
}
