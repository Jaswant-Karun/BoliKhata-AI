"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  fetchCurrentMerchant,
  getStoredTokens,
  logoutMerchant,
} from "@/services/auth";
import { MerchantUser } from "@/types";

export function useAuth(options?: {
  requireAuth?: boolean;
  requireOnboarding?: boolean;
}) {
  const router = useRouter();
  const requireAuth = options?.requireAuth ?? false;
  const requireOnboarding = options?.requireOnboarding ?? false;

  const [user, setUser] = useState<MerchantUser | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const { access, refresh } = getStoredTokens();
    if (!access && !refresh) {
      setUser(null);
      setLoading(false);
      if (requireAuth) {
        router.replace("/auth");
      }
      return;
    }

    try {
      const me = await fetchCurrentMerchant();
      setUser(me);
      if (requireOnboarding && !me.onboarding_completed) {
        router.replace("/onboarding");
      }
    } catch {
      setUser(null);
      if (requireAuth) {
        router.replace("/auth");
      }
    } finally {
      setLoading(false);
    }
  }, [requireAuth, requireOnboarding, router]);

  useEffect(() => {
    let active = true;
    const { access, refresh } = getStoredTokens();

    if (!access && !refresh) {
      Promise.resolve().then(() => {
        if (!active) return;
        setUser(null);
        setLoading(false);
        if (requireAuth) {
          router.replace("/auth");
        }
      });
      return () => {
        active = false;
      };
    }

    fetchCurrentMerchant()
      .then((me) => {
        if (!active) return;
        setUser(me);
        if (requireOnboarding && !me.onboarding_completed) {
          router.replace("/onboarding");
        }
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        if (requireAuth) {
          router.replace("/auth");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requireAuth, requireOnboarding, router]);

  const logout = useCallback(async () => {
    await logoutMerchant();
    setUser(null);
    router.replace("/auth");
  }, [router]);

  return { user, loading, setUser, refreshUser: loadUser, logout };
}
