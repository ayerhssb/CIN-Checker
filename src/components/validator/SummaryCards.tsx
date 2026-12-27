import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileSpreadsheet,
  Building2,
  Briefcase,
} from "lucide-react";
import type { BatchSummary } from "@/types/identifier";

interface SummaryCardsProps {
  summary: BatchSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      label: "Total Identifiers",
      value: summary.total,
      icon: FileSpreadsheet,
      tone: "text-slate-900",
      bg: "bg-white border-slate-200",
      iconColor: "text-slate-500",
    },
    {
      label: "Valid",
      value: summary.valid,
      icon: CheckCircle2,
      tone: "text-emerald-700",
      bg: "bg-emerald-50/50 border-emerald-200",
      iconColor: "text-emerald-600",
    },
    {
      label: "Invalid",
      value: summary.invalid,
      icon: XCircle,
      tone: "text-rose-700",
      bg: "bg-rose-50/50 border-rose-200",
      iconColor: "text-rose-600",
    },
    {
      label: "Review Required",
      value: summary.reviewRequired,
      icon: AlertTriangle,
      tone: "text-amber-700",
      bg: "bg-amber-50/50 border-amber-200",
      iconColor: "text-amber-600",
    },
    {
      label: "CIN Count",
      value: summary.cinCount,
      icon: Building2,
      tone: "text-blue-700",
      bg: "bg-white border-slate-200",
      iconColor: "text-blue-600",
    },
    {
      label: "LLPIN Count",
      value: summary.llpinCount,
      icon: Briefcase,
      tone: "text-slate-800",
      bg: "bg-white border-slate-200",
      iconColor: "text-slate-600",
    },
  ];

  return (
    <section
      aria-label="Validation summary"
      aria-live="polite"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`rounded-xl border p-4 shadow-xs ${card.bg}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.iconColor}`} aria-hidden="true" />
            </div>
            <p className={`mt-2 text-2xl font-bold tracking-tight ${card.tone}`}>
              {card.value}
            </p>
          </div>
        );
      })}
    </section>
  );
}
