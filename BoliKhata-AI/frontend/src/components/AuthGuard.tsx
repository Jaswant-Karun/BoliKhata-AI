"use client";

import { useAuth } from "@/hooks/useAuth";
import { LoadingState } from "@/components/ui";

export function AuthGuard({
  children,
  requireOnboarding = true,
}: {
  children: React.ReactNode;
  requireOnboarding?: boolean;
}) {
  const { user, loading } = useAuth({
    requireAuth: true,
    requireOnboarding,
  });

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <LoadingState label="Verifying merchant session..." />
      </div>
    );
  }

  return <>{children}</>;
}
