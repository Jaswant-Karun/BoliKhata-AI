"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Store, MapPin } from "lucide-react";
import {
  BrandLogo,
  Button,
  Card,
  Badge,
  Input,
  Dropdown,
  useToast,
} from "@/components/ui";
import { LanguageSelector } from "@/components/LanguageSelector";
import { AuthGuard } from "@/components/AuthGuard";
import { useLanguage } from "@/hooks/useLanguage";
import { submitOnboarding } from "@/services/auth";
import { BusinessCategory } from "@/types";

const BUSINESS_CATEGORIES: BusinessCategory[] = [
  "Kirana Store",
  "Street Vendor",
  "Retail Shop",
  "Wholesale",
  "Services",
  "Other",
];

function OnboardingForm() {
  const router = useRouter();
  const { showToast } = useToast();
  const { language, setLanguage } = useLanguage();

  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState<BusinessCategory>("Kirana Store");
  const [location, setLocation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (businessName.trim().length < 2) {
      setError("Please enter your shop or business name.");
      return;
    }

    setLoading(true);
    try {
      await submitOnboarding({
        business_name: businessName.trim(),
        business_category: category,
        preferred_language: language,
        location: location.trim() || undefined,
      });
      showToast({
        variant: "success",
        title: "Shop Setup Complete",
        description: "Your voice ledger is ready.",
      });
      router.replace("/workspace");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save onboarding.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-10">
      <Card className="w-full max-w-2xl p-6 sm:p-8 space-y-6 shadow-[var(--bk-shadow-md)]">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogo />
          </div>
          <Badge variant="cyan">Merchant Onboarding</Badge>
          <h1 className="text-2xl font-bold text-slate-900">
            Set Up Your Business &amp; Voice Language
          </h1>
          <p className="text-sm text-slate-600">
            Tell us about your shop so BoliKhata AI can personalize your ledger.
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

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Business / Shop Name"
              placeholder="e.g. Sri Murugan Kirana"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              leftIcon={<Store className="h-4 w-4" />}
              required
            />

            <Dropdown
              label="Business Category"
              value={category}
              onChange={(val) => setCategory(val as BusinessCategory)}
              options={BUSINESS_CATEGORIES.map((c) => ({ value: c, label: c }))}
            />
          </div>

          <Input
            label="Location (Optional)"
            placeholder="e.g. Chennai, Tamil Nadu"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            leftIcon={<MapPin className="h-4 w-4" />}
          />

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-800">
              Preferred Speech Language
            </p>
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>

          <Button
            type="submit"
            size="lg"
            loading={loading}
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Save &amp; Launch Voice Workspace
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <AuthGuard requireOnboarding={false}>
      <OnboardingForm />
    </AuthGuard>
  );
}
