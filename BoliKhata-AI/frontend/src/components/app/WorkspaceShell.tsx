"use client";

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
} from "lucide-react";
import { BrandLogo, Badge, Button } from "@/components/ui";
import { AuthGuard } from "@/components/AuthGuard";
import { useAuth } from "@/hooks/useAuth";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

const SIDEBAR_ITEMS = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/voice", label: "Voice Assistant", icon: Mic },
  { href: "/app/customers", label: "Customers", icon: Users },
  { href: "/app/ledger", label: "Ledger", icon: BookOpen },
  { href: "/app/transactions", label: "Transactions", icon: ReceiptText },
  { href: "/app/reports", label: "Reports", icon: BarChart3 },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

function WorkspaceShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const activeLang = SUPPORTED_LANGUAGES.find(
    (l) => l.code === user?.preferred_language
  );

  return (
    <div className="min-h-screen bg-slate-50/70 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center px-5 border-b border-slate-200">
          <Link href="/app">
            <BrandLogo />
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Application sidebar">
          {SIDEBAR_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`min-h-[42px] flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </Link>
            );
          })}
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
        <header className="sticky top-0 z-20 h-16 border-b border-slate-200 bg-white/95 backdrop-blur px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 lg:hidden">
            <Link href="/app">
              <BrandLogo compact />
            </Link>
            <span className="text-sm font-semibold text-slate-900 truncate max-w-[160px]">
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

          <div className="flex items-center gap-2.5">
            {activeLang && <Badge variant="cyan">{activeLang.name}</Badge>}
            <Link href="/app/voice" className="hidden sm:inline-flex">
              <Button size="sm" leftIcon={<Mic className="h-4 w-4" />}>
                Speak
              </Button>
            </Link>
            <Link href="/app/settings" className="lg:hidden">
              <Button variant="ghost" size="sm" aria-label="Settings">
                <Settings className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 py-6 pb-24 lg:pb-10 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Quick-Access Bar with Prominent Mic */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white lg:hidden"
      >
        <div className="grid grid-cols-5 items-center h-16 px-1">
          <Link
            href="/app"
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname === "/app" ? "text-blue-600" : "text-slate-500"
            }`}
          >
            <Home className="h-5 w-5" />
            Home
          </Link>
          <Link
            href="/app/customers"
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname === "/app/customers" ? "text-blue-600" : "text-slate-500"
            }`}
          >
            <Users className="h-5 w-5" />
            Customers
          </Link>

          <Link
            href="/app/voice"
            aria-label="Open Voice Microphone"
            className="flex flex-col items-center justify-center -mt-4"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/30">
              <Mic className="h-5 w-5" />
            </span>
            <span className="text-[10px] font-semibold text-blue-700 mt-0.5">
              Speak
            </span>
          </Link>

          <Link
            href="/app/ledger"
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname === "/app/ledger" ? "text-blue-600" : "text-slate-500"
            }`}
          >
            <BookOpen className="h-5 w-5" />
            Ledger
          </Link>
          <Link
            href="/app/reports"
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              pathname === "/app/reports" ? "text-blue-600" : "text-slate-500"
            }`}
          >
            <BarChart3 className="h-5 w-5" />
            Reports
          </Link>
        </div>
      </nav>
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
