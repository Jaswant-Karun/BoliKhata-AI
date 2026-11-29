"use client";

import { useState } from "react";
import { Search, Mic, Users, Plus } from "lucide-react";
import { PublicShell } from "@/components/landing/PublicShell";
import {
  BrandLogo,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Badge,
  Input,
  Modal,
  Dialog,
  Dropdown,
  useToast,
  LoadingState,
  EmptyState,
} from "@/components/ui";

const COLORS = [
  { name: "White", hex: "#FFFFFF", role: "Primary Canvas", darkText: true },
  { name: "Surface", hex: "#F8FAFC", role: "App Background", darkText: true },
  { name: "Navy 900", hex: "#0F172A", role: "Primary Typography", darkText: false },
  { name: "Navy 800", hex: "#1E293B", role: "Secondary Headings", darkText: false },
  { name: "Primary Blue", hex: "#2563EB", role: "Primary Actions", darkText: false },
  { name: "Cyan 500", hex: "#06B6D4", role: "Voice & Accents", darkText: false },
  { name: "Emerald 600", hex: "#059669", role: "Repaid / Verified", darkText: false },
  { name: "Red 600", hex: "#DC2626", role: "Validation / Danger", darkText: false },
];

export default function DesignSystemPage() {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [langValue, setLangValue] = useState("en-IN");
  const [customerInput, setCustomerInput] = useState("");

  return (
    <PublicShell>
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        <div className="space-y-1">
          <Badge variant="cyan">Design System v1.0</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            BoliKhata AI Visual Identity &amp; UI Kit
          </h1>
          <p className="text-sm text-slate-600">
            Tagline: <span className="font-semibold text-slate-900">&ldquo;Your Business Ledger. Just by Speaking.&rdquo;</span>
          </p>
        </div>

        {/* 1. Brand & Logo */}
        <Card>
          <CardHeader>
            <CardTitle>1. Brand Logo &amp; SVG Assets</CardTitle>
            <CardDescription>
              Combines a financial ledger spine with a live voice waveform. Available in full lockup and compact mark.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-8 pb-5">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <BrandLogo showTagline />
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <BrandLogo compact />
            </div>
          </CardContent>
        </Card>

        {/* 2. Color System */}
        <Card>
          <CardHeader>
            <CardTitle>2. Color Palette</CardTitle>
            <CardDescription>
              Accessible white, navy, fintech blue, and cyan tokens with WCAG AA contrast.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-5">
            {COLORS.map((c) => (
              <div key={c.name} className="rounded-xl border border-slate-200 overflow-hidden">
                <div
                  className="h-14 flex items-end p-2 text-[11px] font-mono font-semibold"
                  style={{
                    backgroundColor: c.hex,
                    color: c.darkText ? "#0F172A" : "#FFFFFF",
                  }}
                >
                  {c.hex}
                </div>
                <div className="p-2.5 bg-white">
                  <p className="text-xs font-semibold text-slate-900">{c.name}</p>
                  <p className="text-[11px] text-slate-500">{c.role}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 3. Typography */}
        <Card>
          <CardHeader>
            <CardTitle>3. Typography Scale</CardTitle>
            <CardDescription>
              Plus Jakarta Sans for UI &amp; headings; JetBrains Mono for currency amounts and IDs.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pb-5">
            <div className="border-b border-slate-100 pb-2">
              <span className="text-[11px] font-mono text-slate-400">H1 / 30px / Bold</span>
              <p className="text-3xl font-bold tracking-tight text-slate-900">Your Business Ledger</p>
            </div>
            <div className="border-b border-slate-100 pb-2">
              <span className="text-[11px] font-mono text-slate-400">H2 / 20px / SemiBold</span>
              <p className="text-xl font-semibold text-slate-900">Customer Credit Summary</p>
            </div>
            <div className="border-b border-slate-100 pb-2">
              <span className="text-[11px] font-mono text-slate-400">Body / 14px / Regular</span>
              <p className="text-sm text-slate-700 leading-relaxed">
                Speak naturally to record credit, track repayments, and verify customer balances.
              </p>
            </div>
            <div>
              <span className="text-[11px] font-mono text-slate-400">Mono / Currency</span>
              <p className="font-mono text-lg font-semibold text-blue-700">₹1,250.00</p>
            </div>
          </CardContent>
        </Card>

        {/* 4. Buttons & Badges */}
        <Card>
          <CardHeader>
            <CardTitle>4. Buttons &amp; Badges</CardTitle>
            <CardDescription>
              Touch-friendly minimum 44px height for primary controls with keyboard focus rings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pb-5">
            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary" leftIcon={<Mic className="h-4 w-4" />}>
                Primary Action
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" loading>
                Saving
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="primary">Credit</Badge>
              <Badge variant="cyan">Voice Ready</Badge>
              <Badge variant="success">Confirmed</Badge>
              <Badge variant="warning">Pending</Badge>
              <Badge variant="danger">Overdue</Badge>
            </div>
          </CardContent>
        </Card>

        {/* 5. Form Controls, Modals & Toasts */}
        <Card>
          <CardHeader>
            <CardTitle>5. Inputs, Dropdown, Modal, Dialog &amp; Toasts</CardTitle>
            <CardDescription>
              Interactive examples with Escape-key dismissal and ARIA attributes.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Customer Name"
                placeholder="e.g. Ravi Kumar"
                value={customerInput}
                onChange={(e) => setCustomerInput(e.target.value)}
                leftIcon={<Search className="h-4 w-4" />}
                helperText="Used for manual lookup fallback."
              />
              <Dropdown
                label="Speech Language"
                value={langValue}
                onChange={setLangValue}
                options={[
                  { value: "en-IN", label: "English (India)", hint: "Priority tested" },
                  { value: "ta-IN", label: "Tamil (India)", hint: "Tanglish supported" },
                  { value: "hi-IN", label: "Hindi (India)" },
                ]}
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button variant="outline" onClick={() => setModalOpen(true)}>
                Open Modal
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(true)}>
                Open Confirm Dialog
              </Button>
              <Button
                variant="primary"
                onClick={() =>
                  showToast({
                    variant: "success",
                    title: "Transaction Saved",
                    description: "₹500 credit added to Ravi's ledger.",
                  })
                }
              >
                Trigger Success Toast
              </Button>
            </div>
          </CardContent>
          <CardFooter>
            <span className="text-xs text-slate-500">Breakpoints: Mobile &lt;640px · Tablet 640-1024px · Desktop &gt;1024px</span>
          </CardFooter>
        </Card>

        {/* 6. Loading & Empty States */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>6a. Loading State</CardTitle>
            </CardHeader>
            <CardContent className="pb-5">
              <LoadingState variant="skeleton" label="Loading ledger..." />
            </CardContent>
          </Card>

          <EmptyState
            icon={<Users className="h-6 w-6" />}
            title="No Customers Yet"
            description="Say 'Add 500 rupees credit to Ravi' or add a customer manually."
            action={
              <Button
                size="sm"
                leftIcon={<Plus className="h-4 w-4" />}
                onClick={() => setModalOpen(true)}
              >
                Add Customer
              </Button>
            }
          />
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Customer"
        description="Create a customer ledger entry."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Save</Button>
          </>
        }
      >
        <Input label="Customer Name" placeholder="Enter full name" />
      </Modal>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={() => {
          setDialogOpen(false);
          showToast({
            variant: "info",
            title: "Dialog Confirmed",
            description: "Action confirmed via accessible Dialog.",
          });
        }}
        title="Confirm Credit Entry"
        description="Add ₹500 credit to Ravi?"
        confirmLabel="Confirm & Save"
      />
      </div>
    </PublicShell>
  );
}
