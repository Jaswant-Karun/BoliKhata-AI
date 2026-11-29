"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mic, Users, BarChart3, Settings, Palette } from "lucide-react";
import { BrandLogo } from "@/components/ui";

const NAV_ITEMS = [
  { href: "/workspace", label: "Voice", icon: Mic },
  { href: "/customers", label: "Ledger", icon: Users },
  { href: "/summary", label: "Summary", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50/70 flex flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="rounded-xl focus-visible:outline-offset-4">
            <BrandLogo showTagline />
          </Link>

          <nav className="hidden sm:flex items-center gap-1" aria-label="Primary">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`min-h-[40px] flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
            <Link
              href="/design-system"
              className={`min-h-[40px] flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                pathname === "/design-system"
                  ? "bg-cyan-50 text-cyan-800"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              }`}
            >
              <Palette className="h-3.5 w-3.5" />
              UI Kit
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 sm:pb-10">
        {children}
      </main>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 inset-x-0 z-20 border-t border-slate-200 bg-white sm:hidden"
      >
        <div className="grid grid-cols-4">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`min-h-[56px] flex flex-col items-center justify-center gap-1 text-xs font-medium ${
                  active ? "text-blue-600" : "text-slate-500"
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
