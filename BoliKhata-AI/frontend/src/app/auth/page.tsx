"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Lock, Phone, Store } from "lucide-react";
import { BrandLogo, Button, Card, CardContent, Input, Badge } from "@/components/ui";

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "register" ? "register" : "login";

  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [phone, setPhone] = useState("");
  const [shopName, setShopName] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) {
      setError("Please enter your mobile number.");
      return;
    }
    setError(null);
    if (mode === "register") {
      router.push("/onboarding");
    } else {
      router.push("/workspace");
    }
  };

  return (
    <Card className="w-full max-w-md p-6 sm:p-8 shadow-[var(--bk-shadow-md)]">
      <CardContent className="p-0 space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <BrandLogo />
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

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <Input
              label="Shop / Business Name"
              placeholder="e.g. Sri Murugan Kirana"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              leftIcon={<Store className="h-4 w-4" />}
            />
          )}

          <Input
            label="Mobile Number"
            type="tel"
            placeholder="e.g. 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            leftIcon={<Phone className="h-4 w-4" />}
            error={error ?? undefined}
          />

          <Input
            label="4-Digit PIN"
            type="password"
            maxLength={4}
            placeholder="••••"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            leftIcon={<Lock className="h-4 w-4" />}
          />

          <Button
            type="submit"
            size="lg"
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            {mode === "register" ? "Continue to Onboarding" : "Open Voice Workspace"}
          </Button>
        </form>

        <div className="text-center text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
          <p>
            {mode === "register" ? "Already have an account?" : "New to BoliKhata AI?"}{" "}
            <button
              type="button"
              onClick={() => setMode(mode === "register" ? "login" : "register")}
              className="font-semibold text-blue-600 hover:underline"
            >
              {mode === "register" ? "Login" : "Start for Free"}
            </button>
          </p>
          <Link href="/workspace" className="block text-slate-500 hover:text-slate-800">
            Continue directly to Demo Workspace &rarr;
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
