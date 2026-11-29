"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BrandLogo, Button, Card, Badge } from "@/components/ui";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/hooks/useLanguage";

export default function OnboardingPage() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-10">
      <Card className="w-full max-w-2xl p-6 sm:p-8 space-y-6 shadow-[var(--bk-shadow-md)]">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogo />
          </div>
          <Badge variant="cyan">Step 1 of 1 · Language Setup</Badge>
          <h1 className="text-2xl font-bold text-slate-900">
            Choose Your Voice Language
          </h1>
          <p className="text-sm text-slate-600">
            Select the language you speak most comfortably with your customers.
            You can change this anytime in Settings.
          </p>
        </div>

        <LanguageSelector value={language} onChange={setLanguage} />

        <Button
          size="lg"
          className="w-full"
          rightIcon={<ArrowRight className="h-4 w-4" />}
          onClick={() => router.push("/workspace")}
        >
          Launch Voice Workspace
        </Button>
      </Card>
    </div>
  );
}
