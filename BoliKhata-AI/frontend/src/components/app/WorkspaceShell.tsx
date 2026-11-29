"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Mic,
  Users,
  BookOpen,
  ReceiptText,
  BarChart3,
  Settings,
  LogOut,
  MoreHorizontal,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo, Badge, Button, useToast } from "@/components/ui";
import { AuthGuard } from "@/components/AuthGuard";
import { useAuth } from "@/hooks/useAuth";
import { resetDemoData } from "@/services/auth";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

const SIDEBAR_ITEMS = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/voice", label: "Voice Assistant", icon: Mic },
  { href: "/app/customers", label: "Customers", icon: Users },
  { href: "/app/ledger", label: "Ledger", icon: BookOpen },
  { href: "/app/transactions", label: "History", icon: ReceiptText },
  { href: "/app/trustloop", label: "TrustLoop", icon: ShieldCheck },
  { href: "/app/reports", label: "Reports", icon: BarChart3 },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

function WorkspaceShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [moreOpen, setMoreOpen] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resettingDemo, setResettingDemo] = useState(false);

  const handleConfirmReset = async () => {
    setResettingDemo(true);
    try {
      const res = await resetDemoData();
      setConfirmingReset(false);
      window.dispatchEvent(new Event("bolikhata:ledger-updated"));
      showToast({
        variant: "success",
        title: "Demo Data Reset",
        description: res.message,
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Reset Failed",
        description: err instanceof Error ? err.message : "Could not reset demo data.",
      });
    } finally {
      setResettingDemo(false);
    }
  };

  const activeLang = SUPPORTED_LANGUAGES.find(
    (l) => l.code === user?.preferred_language
  );

  return (
    <div className="min-h-screen bg-slate-50/70 flex overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center px-5 border-b border-slate-200">
          <Link href="/app">
            <BrandLogo />
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto" aria-label="Application sidebar">
          <div className="space-y-1">
            <p className="px-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Core Ledger
            </p>
            {SIDEBAR_ITEMS.slice(0, 4).map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`min-h-[40px] flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-blue-50 text-blue-700 font-semibold border border-blue-100"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="space-y-1">
            <p className="px-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Intelligence &amp; Tools
            </p>
            {SIDEBAR_ITEMS.slice(4).map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`min-h-[40px] flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-blue-50 text-blue-700 font-semibold border border-blue-100"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-3">
          {user && (
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-900 truncate">
                {user.business_name || user.name}
              </p>
              <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
            </div>
          )}
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={logout}
            leftIcon={<LogOut className="h-4 w-4" />}
          >
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-14 sm:h-16 border-b border-slate-200 bg-white/95 backdrop-blur px-3 sm:px-6 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 lg:hidden min-w-0">
            <Link href="/app" className="shrink-0">
              <BrandLogo compact />
            </Link>
            <span className="text-sm font-semibold text-slate-900 truncate">
              {user?.business_name || "BoliKhata AI"}
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-800">
              {user?.business_name || "Merchant Workspace"}
            </span>
            {user?.business_category && (
              <Badge variant="default">{user.business_category}</Badge>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeLang && (
              <Badge variant="cyan" className="hidden xs:inline-flex">
                {activeLang.name.split(" ")[0]}
              </Badge>
            )}
            <Link href="/app/voice">
              <Button size="sm" leftIcon={<Mic className="h-4 w-4" />}>
                Speak
              </Button>
            </Link>
          </div>
        </header>

        <main className="flex-1 px-3 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-10 max-w-6xl w-full mx-auto">
          {user?.is_demo && (
            <div
              role="status"
              className="mb-4 rounded-2xl border border-cyan-200 bg-cyan-50/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="flex items-center gap-2 text-xs text-cyan-950">
                <Badge variant="cyan">DEMO MODE</Badge>
                <span className="font-medium">
                  You are exploring <strong>BoliKhata Demo Store</strong> (isolated demonstration ledger).
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href="/app"
                  onClick={() =>
                    window.dispatchEvent(new Event("bolikhata:open-demo-guide"))
                  }
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white border-cyan-300 text-cyan-900"
                    leftIcon={<Sparkles className="h-3.5 w-3.5 text-blue-600" />}
                  >
                    Demo Guide
                  </Button>
                </Link>
                {!confirmingReset ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setConfirmingReset(true)}
                    className="bg-white border-cyan-300 text-slate-700"
                    leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  >
                    Reset Demo Data
                  </Button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="danger"
                      size="sm"
                      loading={resettingDemo}
                      onClick={handleConfirmReset}
                    >
                      Confirm Reset
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={resettingDemo}
                      onClick={() => setConfirmingReset(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation: Home · Customers · Ledger · History · More */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <div className="grid grid-cols-5 items-center h-16">
          <Link
            href="/app"
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname === "/app" ? "text-blue-600 font-semibold" : "text-slate-500"
            }`}
          >
            <Home className="h-5 w-5" />
            <span>Home</span>
          </Link>
          <Link
            href="/app/customers"
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname.startsWith("/app/customers")
                ? "text-blue-600 font-semibold"
                : "text-slate-500"
            }`}
          >
            <Users className="h-5 w-5" />
            <span>Customers</span>
          </Link>
          <Link
            href="/app/ledger"
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname === "/app/ledger" ? "text-blue-600 font-semibold" : "text-slate-500"
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span>Ledger</span>
          </Link>
          <Link
            href="/app/transactions"
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname === "/app/transactions"
                ? "text-blue-600 font-semibold"
                : "text-slate-500"
            }`}
          >
            <ReceiptText className="h-5 w-5" />
            <span>History</span>
          </Link>
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-label="More options"
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              moreOpen ||
              pathname === "/app/voice" ||
              pathname === "/app/reports" ||
              pathname === "/app/settings"
                ? "text-blue-600 font-semibold"
                : "text-slate-500"
            }`}
          >
            <MoreHorizontal className="h-5 w-5" />
            <span>More</span>
          </button>
        </div>
      </nav>

      {/* Mobile "More" Drawer */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="More navigation options"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMoreOpen(false)}
          />
          <div className="relative z-10 w-full rounded-t-3xl bg-white p-5 pb-8 space-y-3 shadow-[var(--bk-shadow-lg)]">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-sm font-bold text-slate-900">
                {user?.business_name || "BoliKhata AI"}
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Link
                href="/app/voice"
                onClick={() => setMoreOpen(false)}
                className="min-h-[44px] flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                <Mic className="h-4 w-4 text-blue-600" />
                Voice Assistant
              </Link>
              <Link
                href="/app/trustloop"
                onClick={() => setMoreOpen(false)}
                className="min-h-[44px] flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                TrustLoop &amp; Receipts
              </Link>
              <Link
                href="/app/reports"
                onClick={() => setMoreOpen(false)}
                className="min-h-[44px] flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                <BarChart3 className="h-4 w-4 text-cyan-600" />
                Business Reports &amp; CSV
              </Link>
              <Link
                href="/app/settings"
                onClick={() => setMoreOpen(false)}
                className="min-h-[44px] flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                <Settings className="h-4 w-4 text-slate-600" />
                Language &amp; Account Settings
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMoreOpen(false);
                  logout();
                }}
                className="min-h-[44px] flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 text-left"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard requireOnboarding>
      <WorkspaceShellInner>{children}</WorkspaceShellInner>
    </AuthGuard>
  );
}
