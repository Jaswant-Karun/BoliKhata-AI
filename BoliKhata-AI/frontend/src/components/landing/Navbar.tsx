"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo, Button } from "@/components/ui";
import { DemoAccessButton } from "@/components/DemoAccessButton";

const NAV_LINKS = [
  { href: "/#product", label: "Home" },
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#trustloop", label: "TrustLoop" },
  { href: "/#insights", label: "Business Insights" },
  { href: "/#languages", label: "Languages" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        scrolled
          ? "border-slate-200/90 bg-white/95 backdrop-blur-md shadow-sm"
          : "border-slate-200/70 bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="rounded-xl shrink-0 focus-visible:outline-none">
          <BrandLogo showTagline />
        </Link>

        <nav
          className="hidden xl:flex items-center gap-5"
          aria-label="Primary public navigation"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-slate-600 whitespace-nowrap transition-colors hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <Link href="/auth">
            <Button variant="ghost" size="sm" className="text-slate-700 hover:text-slate-900">
              Login
            </Button>
          </Link>
          <DemoAccessButton
            label="Explore Live Demo"
            variant="outline"
            size="sm"
            className="rounded-full px-3.5 border-blue-200 text-blue-700 hover:bg-blue-50"
          />
          <Link href="/auth?mode=register">
            <Button
              variant="primary"
              size="sm"
              className="rounded-full px-4 shadow-sm shadow-blue-600/20"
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
          className="xl:hidden flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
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
          <div className="space-y-2.5 pt-3 border-t border-slate-100">
            <DemoAccessButton
              label="Explore Live Demo"
              variant="outline"
              className="w-full min-h-[44px] border-blue-200 text-blue-700"
              onSuccess={() => setMobileOpen(false)}
            />
            <div className="grid grid-cols-2 gap-2.5">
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
        </div>
      )}
    </header>
  );
}
