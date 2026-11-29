"use client";

import { useState } from "react";
import { RefreshCw, CheckCircle2, AlertCircle, Save, LogOut } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LanguageSelector } from "@/components/LanguageSelector";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Input,
  Dropdown,
  useToast,
} from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";
import { fetchHealth } from "@/services/api";
import { updateMerchantProfile } from "@/services/auth";
import { BusinessCategory, HealthStatus, LanguageCode, MerchantUser } from "@/types";

const BUSINESS_CATEGORIES: BusinessCategory[] = [
  "Kirana Store",
  "Street Vendor",
  "Retail Shop",
  "Wholesale",
  "Services",
  "Other",
];

function ProfileForm({
  user,
  onUpdated,
  onLanguageChange,
}: {
  user: MerchantUser;
  onUpdated: (u: MerchantUser) => void;
  onLanguageChange: (lang: LanguageCode) => void;
}) {
  const { showToast } = useToast();
  const [name, setName] = useState(user.name);
  const [businessName, setBusinessName] = useState(user.business_name ?? "");
  const [category, setCategory] = useState<BusinessCategory>(
    user.business_category ?? "Kirana Store"
  );
  const [location, setLocation] = useState(user.location ?? "");
  const [preferredLang, setPreferredLang] = useState<LanguageCode>(
    user.preferred_language
  );
  const [saving, setSaving] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await updateMerchantProfile({
        name: name.trim(),
        business_name: businessName.trim(),
        business_category: category,
        preferred_language: preferredLang,
        location: location.trim(),
      });
      onLanguageChange(preferredLang);
      onUpdated(updated);
      showToast({
        variant: "success",
        title: "Profile Updated",
        description: "Your merchant settings have been saved.",
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Update Failed",
        description: err instanceof Error ? err.message : "Could not save profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSaveProfile} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Merchant Account</CardTitle>
          <CardDescription>Signed in as {user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pb-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Merchant Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Business / Shop Name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
            />
            <Dropdown
              label="Business Category"
              value={category}
              onChange={(val) => setCategory(val as BusinessCategory)}
              options={BUSINESS_CATEGORIES.map((c) => ({ value: c, label: c }))}
            />
            <Input
              label="Location (Optional)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Speech Language</CardTitle>
          <CardDescription>
            Choose your preferred voice recognition and response language.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pb-5">
          <LanguageSelector value={preferredLang} onChange={setPreferredLang} />
          <div className="flex justify-end">
            <Button type="submit" loading={saving} leftIcon={<Save className="h-4 w-4" />}>
              Save Profile &amp; Language
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}

export default function SettingsPage() {
  const { user, setUser, logout } = useAuth();
  const { setLanguage } = useLanguage();

  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingHealth, setLoadingHealth] = useState(false);

  const checkBackend = async () => {
    setLoadingHealth(true);
    setError(null);
    try {
      const data = await fetchHealth();
      setHealth(data);
    } catch (err) {
      setHealth(null);
      setError(err instanceof Error ? err.message : "Backend unreachable");
    } finally {
      setLoadingHealth(false);
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Profile &amp; Settings</h1>
            <p className="text-sm text-slate-500">
              Manage your merchant account, speech language, and session.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            leftIcon={<LogOut className="h-4 w-4" />}
          >
            Logout
          </Button>
        </div>

        {user && (
          <ProfileForm
            key={user.user_id}
            user={user}
            onUpdated={setUser}
            onLanguageChange={setLanguage}
          />
        )}

        <Card>
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">Backend API Health</h2>
              <Button
                size="sm"
                onClick={checkBackend}
                loading={loadingHealth}
                leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              >
                Check Connection
              </Button>
            </div>

            {health && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Connected to {health.service} ({health.environment}) — status: {health.status}, DB: {health.database}
                </span>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
