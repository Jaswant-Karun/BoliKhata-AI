"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Mic,
  ShieldCheck,
  Store,
  User,
} from "lucide-react";
import {
  BrandLogo,
  Button,
  Dropdown,
  Input,
  useToast,
} from "@/components/ui";
import { DemoAccessButton } from "@/components/DemoAccessButton";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import { loginMerchant, registerMerchant } from "@/services/auth";
import { LanguageCode } from "@/types";

const AUTH_HIGHLIGHTS = [
  "Record credit and repayments in seconds by speaking",
  "Spoken & visual confirmation before anything is saved",
  "Private merchant-isolated MongoDB customer ledger",
];

function AuthForm() {
  const router = useRouter();
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "register" ? "register" : "login";

  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>("en-IN");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const switchMode = (nextMode: "login" | "register") => {
    setError(null);
    setMode(nextMode);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "register" && name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (password.length < 8 && mode === "register") {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "register") {
        await registerMerchant({
          name: name.trim(),
          email: email.trim(),
          password,
          business_name: businessName.trim() || undefined,
          preferred_language: preferredLanguage,
        });
        showToast({
          variant: "success",
          title: "Account Created",
          description: "Complete your shop profile to start.",
        });
        router.push("/onboarding");
      } else {
        const data = await loginMerchant({ email: email.trim(), password });
        showToast({
          variant: "success",
          title: "Welcome Back",
          description: `Signed in as ${data.user.name}.`,
        });
        router.push(data.user.onboarding_completed ? "/app" : "/onboarding");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(11,31,58,0.14)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Left Brand Panel */}
      <div className="lg:col-span-5 bg-[#0B1F3A] text-white p-7 sm:p-9 flex flex-col justify-between gap-8 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-blue-600/25 blur-2xl"
        />

        <div className="relative space-y-6">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Mic className="h-4 w-4" />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              BoliKhata <span className="text-cyan-400">AI</span>
            </span>
          </Link>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
              Voice-First Digital Khata
            </span>
            <h2 className="text-2xl sm:text-[1.65rem] font-bold leading-snug text-white">
              Your Business Ledger.{" "}
              <span className="text-cyan-300">Just by Speaking.</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sign in or create a free merchant account to manage customer credit,
              repayments, and spoken balance queries.
            </p>
          </div>

          <ul className="space-y-3 pt-2">
            {AUTH_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3.5 py-2.5 text-xs text-slate-300">
          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>Protected by JWT sessions and merchant data isolation.</span>
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="flex items-center justify-between">
            <div className="lg:hidden">
              <Link href="/">
                <BrandLogo />
              </Link>
            </div>
            <Link
              href="/"
              className="text-xs font-medium text-slate-500 hover:text-blue-600 ml-auto"
            >
              &larr; Back to Home
            </Link>
          </div>

          {/* Segmented Mode Tabs */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-2 rounded-xl bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              onClick={() => switchMode("login")}
              className={`min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                mode === "login"
                  ? "bg-white text-[#0B1F3A] shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Merchant Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              onClick={() => switchMode("register")}
              className={`min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                mode === "register"
                  ? "bg-white text-[#0B1F3A] shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Start for Free
            </button>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
              {mode === "register" ? "Create your merchant account" : "Welcome back"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              {mode === "register"
                ? "Set up your shop profile in under a minute."
                : "Sign in to access your Voice Workspace and Customer Ledger."}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <Input
                  label="Merchant Name"
                  placeholder="e.g. Karthik Sundaram"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  leftIcon={<User className="h-4 w-4" />}
                  required
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input
                    label="Business Name"
                    placeholder="e.g. Sri Murugan Stores"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    leftIcon={<Store className="h-4 w-4" />}
                  />
                  <Dropdown
                    label="Preferred Language"
                    value={preferredLanguage}
                    onChange={(val) => setPreferredLanguage(val as LanguageCode)}
                    options={SUPPORTED_LANGUAGES.map((l) => ({
                      value: l.code,
                      label: l.name,
                    }))}
                  />
                </div>
              </>
            )}

            <Input
              label="Email Address"
              type="email"
              placeholder="e.g. karthik@kirana.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder={
                  mode === "register" ? "Minimum 8 characters" : "Enter your password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-4 w-4" />}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-[34px] flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            <Button
              type="submit"
              size="lg"
              loading={loading}
              className="w-full min-h-[48px] shadow-md shadow-blue-600/20"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              {mode === "register" ? "Create Account" : "Sign In"}
            </Button>
          </form>

          {/* Dedicated Judge / Visitor Demo Access */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#0B1F3A]">
                Evaluating for Hackathon / Demo?
              </span>
              <span className="rounded-full bg-cyan-100 px-2 py-0.5 text-[10px] font-semibold text-cyan-800">
                No Signup Needed
              </span>
            </div>
            <DemoAccessButton
              label="Explore Live Demo"
              variant="outline"
              className="w-full min-h-[44px] bg-white border-blue-200 text-blue-700 hover:bg-blue-50"
            />
          </div>

          <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
            {mode === "register" ? "Already have an account?" : "New to BoliKhata AI?"}{" "}
            <button
              type="button"
              onClick={() => switchMode(mode === "register" ? "login" : "register")}
              className="font-semibold text-blue-600 hover:underline"
            >
              {mode === "register" ? "Sign In" : "Create a free account"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <Suspense fallback={<div className="text-sm text-slate-500">Loading...</div>}>
        <AuthForm />
      </Suspense>
    </div>
  );
}
