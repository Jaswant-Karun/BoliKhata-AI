"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, BookOpen } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { BrandLogo, Button, Card, CardContent, Badge } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import { fadeSlideUp } from "@/lib/motion";

export default function WelcomePage() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center px-4 py-10">
      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-2xl space-y-6"
      >
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BrandLogo />
          </div>
          <Badge variant="cyan">Your Business Ledger. Just by Speaking.</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Voice-First Credit &amp; Repayment Ledger
          </h1>
          <p className="text-base text-slate-600 max-w-lg mx-auto">
            Built for Indian kirana shopkeepers, street vendors, and small
            merchants. Record credit, track repayments, and check balances
            simply by speaking.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="bg-slate-50/70">
            <CardContent className="p-4 flex items-start gap-3">
              <BookOpen className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Speak, Confirm, Save
                </p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  &ldquo;Add 500 rupees credit to Ravi&rdquo; or ask balances
                  hands-free.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-50/70">
            <CardContent className="p-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Verified Balances
                </p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Every entry requires explicit confirmation before saving to
                  MongoDB.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Select Your Preferred Language
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              English and Tamil-English (Tanglish) are prioritized for the
              initial demonstration.
            </p>
          </div>

          <LanguageSelector value={language} onChange={setLanguage} />

          <div className="pt-2 space-y-2">
            <Button
              size="lg"
              className="w-full"
              rightIcon={<ArrowRight className="h-5 w-5" />}
              onClick={() => router.push("/workspace")}
            >
              Start Using BoliKhata AI
            </Button>
            <div className="text-center">
              <Link
                href="/design-system"
                className="text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors"
              >
                View BoliKhata AI Design System &amp; UI Kit
              </Link>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
