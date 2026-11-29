"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo, Button } from "@/components/ui";

const NAV_LINKS = [
  { href: "/#product", label: "Product" },
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#languages", label: "Languages" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="rounded-xl focus-visible:outline-none">
          <BrandLogo showTagline />
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary public navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/auth">
            <Button variant="ghost" size="sm" className="text-slate-700 hover:text-slate-900">
              Login
            </Button>
          </Link>
          <Link href="/auth?mode=register">
            <Button
              variant="primary"
              size="sm"
              className="shadow-sm shadow-blue-600/20"
            >
              Start for Free
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="md:hidden flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile public navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center rounded-xl px-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
            <Link href="/auth" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" className="w-full min-h-[44px]">
                Login
              </Button>
            </Link>
            <Link href="/auth?mode=register" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" className="w-full min-h-[44px]">
                Start for Free
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
