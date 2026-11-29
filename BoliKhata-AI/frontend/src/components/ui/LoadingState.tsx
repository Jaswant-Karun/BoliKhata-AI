import React from "react";
import { Loader2 } from "lucide-react";

export function LoadingState({
  label = "Loading...",
  variant = "spinner",
}: {
  label?: string;
  variant?: "spinner" | "skeleton";
}) {
  if (variant === "skeleton") {
    return (
      <div className="space-y-3 animate-pulse" aria-busy="true" aria-label={label}>
        <div className="h-4 w-1/3 rounded-md bg-slate-200" />
        <div className="h-16 w-full rounded-xl bg-slate-100" />
        <div className="h-16 w-full rounded-xl bg-slate-100" />
      </div>
    );
  }

  return (
    <div
      className="flex items-center justify-center gap-2.5 py-8 text-sm text-slate-600"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
      <span>{label}</span>
    </div>
  );
}
