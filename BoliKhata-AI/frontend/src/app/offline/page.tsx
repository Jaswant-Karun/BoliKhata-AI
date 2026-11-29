"use client";

import Link from "next/link";
import { WifiOff, RefreshCw } from "lucide-react";
import { BrandLogo, Button, Card, CardContent } from "@/components/ui";

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md p-6 text-center space-y-5 shadow-[var(--bk-shadow-md)]">
        <CardContent className="p-0 space-y-4">
          <div className="flex justify-center">
            <BrandLogo />
          </div>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 border border-amber-200">
            <WifiOff className="h-7 w-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-900">
              You Are Currently Offline
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              No transactions have been saved while offline. Please reconnect to
              the internet so BoliKhata AI can verify and save your ledger
              records safely to MongoDB.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <Button
              className="w-full"
              leftIcon={<RefreshCw className="h-4 w-4" />}
              onClick={() => window.location.reload()}
            >
              Retry Connection
            </Button>
            <Link href="/app" className="w-full">
              <Button variant="outline" className="w-full">
                Go to App
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
