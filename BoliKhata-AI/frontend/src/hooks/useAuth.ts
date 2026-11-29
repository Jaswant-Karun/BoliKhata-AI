"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  fetchCurrentMerchant,
  getStoredTokens,
  logoutMerchant,
} from "@/services/auth";
import { MerchantUser } from "@/types";

export function useAuth(options?: { requireAuth?: boolean; requireOnboarding?: boolean }) {
  const router = useRouter();
  const [user, setUser] = useState<MerchantUser | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const { access, refresh } = getStoredTokens();
    if (!access && !refresh) {
      setUser(null);
      setLoading(false);
      if (options?.requireAuth) {
        router.replace("/auth");
      }
      return;
    }

    try {
      const me = await fetchCurrentMerchant();
      setUser(me);
      if (options?.requireOnboarding && !me.onboarding_completed) {
        router.replace("/onboarding");
      }
    } catch {
      setUser(null);
      if (options?.requireAuth) {
        router.replace("/auth");
      }
    } finally {
      setLoading(false);
    }
  }, [options?.requireAuth, options?.requireOnboarding, router]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const logout = useCallback(async () => {
    await logoutMerchant();
    setUser(null);
    router.replace("/auth");
  }, [router]);

  return { user, loading, setUser, refreshUser: loadUser, logout };
}
