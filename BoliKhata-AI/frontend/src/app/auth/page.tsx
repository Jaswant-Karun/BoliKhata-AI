"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import {
  BrandLogo,
  Button,
  Card,
  CardContent,
  Input,
  Badge,
  useToast,
} from "@/components/ui";
import { loginMerchant, registerMerchant } from "@/services/auth";

function AuthForm() {
  const router = useRouter();
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "register" ? "register" : "login";

  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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
        await registerMerchant({ name: name.trim(), email: email.trim(), password });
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
        router.push(data.user.onboarding_completed ? "/workspace" : "/onboarding");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md p-6 sm:p-8 shadow-[var(--bk-shadow-md)]">
      <CardContent className="p-0 space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <Link href="/">
              <BrandLogo />
            </Link>
          </div>
          <Badge variant="cyan">
            {mode === "register" ? "Create Merchant Account" : "Merchant Sign In"}
          </Badge>
          <h1 className="text-xl font-bold text-slate-900">
            {mode === "register" ? "Start Your Voice Ledger" : "Welcome Back"}
          </h1>
          <p className="text-xs text-slate-500">
            Your Business Ledger. Just by Speaking.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <Input
              label="Merchant Name"
              placeholder="e.g. Karthik Sundaram"
              value={name}
              onChange={(e) => setName(e.target.value)}
              leftIcon={<User className="h-4 w-4" />}
              required
            />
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

          <Input
            label="Password"
            type="password"
            placeholder={mode === "register" ? "Minimum 8 characters" : "Enter your password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftIcon={<Lock className="h-4 w-4" />}
            required
          />

          <Button
            type="submit"
            size="lg"
            loading={loading}
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            {mode === "register" ? "Create Account" : "Sign In"}
          </Button>
        </form>

        <div className="text-center text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
          <p>
            {mode === "register" ? "Already have an account?" : "New to BoliKhata AI?"}{" "}
            <button
              type="button"
              onClick={() => {
                setError(null);
                setMode(mode === "register" ? "login" : "register");
              }}
              className="font-semibold text-blue-600 hover:underline"
            >
              {mode === "register" ? "Login" : "Start for Free"}
            </button>
          </p>
          <Link href="/" className="block text-slate-500 hover:text-slate-800">
            &larr; Back to Home
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-10">
      <Suspense fallback={<div className="text-sm text-slate-500">Loading...</div>}>
        <AuthForm />
      </Suspense>
    </div>
  );
}
