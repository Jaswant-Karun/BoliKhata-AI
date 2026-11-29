"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlayCircle } from "lucide-react";
import { Button, type ButtonProps, useToast } from "@/components/ui";
import { loginDemoMerchant } from "@/services/auth";

export function DemoAccessButton({
  label = "Explore Live Demo",
  variant = "outline",
  size = "md",
  className = "",
  onSuccess,
}: {
  label?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = async () => {
    setLoading(true);
    try {
      await loginDemoMerchant();
      showToast({
        variant: "success",
        title: "Demo Store Ready",
        description: "Signed in to BoliKhata Demo Store with sample MongoDB ledger.",
      });
      onSuccess?.();
      router.push("/app");
    } catch (err) {
      showToast({
        variant: "error",
        title: "Demo Unavailable",
        description:
          err instanceof Error
            ? err.message
            : "Could not connect to the backend demo service.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      loading={loading}
      onClick={handleDemoLogin}
      leftIcon={<PlayCircle className="h-4 w-4 text-blue-600" />}
      className={className}
    >
      {loading ? "Opening Demo..." : label}
    </Button>
  );
}
