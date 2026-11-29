import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="11" fill="#0F172A" />
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          rx="4"
          fill="#1E3A8A"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />
        <path
          d="M13 8V32"
          stroke="#06B6D4"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M18 17V23"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M22 14V26"
          stroke="#38BDF8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M26 16.5V23.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {!compact && (
        <div className="leading-tight">
          <span className="block text-base font-bold tracking-tight text-slate-900">
            BoliKhata <span className="text-blue-600">AI</span>
          </span>
          {showTagline && (
            <span className="block text-[11px] font-medium text-slate-500">
              Your Business Ledger. Just by Speaking.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
