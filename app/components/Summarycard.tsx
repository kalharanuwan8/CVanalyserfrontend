import React from "react";
import { CheckCircle, XCircle, Lightbulb, Gauge } from "lucide-react";

interface SummaryCardProps {
  fitScore: string;
  confidencePct: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  fitScore,
  confidencePct,
  strengths,
  weaknesses,
  suggestions,
}) => {
  return (
    <div className="relative w-full max-w-2xl bg-[#1F202A] text-white border border-white/10 rounded-2xl shadow-lg overflow-hidden">
      {/* Subtle gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent" />

      {/* Main content */}
      <div className="relative z-10 p-8 space-y-8 text-left">
        {/* Header section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <p className="text-lg font-semibold text-white/90">Fit Score</p>
            <span className="px-3 py-1 rounded-full bg-emerald-400/90 text-black font-semibold text-sm shadow">
              {fitScore}
            </span>
          </div>

          <div className="flex items-center gap-2 text-emerald-300 font-semibold">
            <Gauge size={18} />
            <p>{confidencePct}% Possibility to get the job</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Strengths */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={20} className="text-emerald-400" />
            <h3 className="text-lg font-semibold text-white/90">Strengths</h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-white/80 ml-1">
            {strengths.length ? (
              strengths.map((s, i) => <li key={i}>{s}</li>)
            ) : (
              <li className="text-white/40">No strengths identified.</li>
            )}
          </ul>
        </section>

        {/* Weaknesses */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <XCircle size={20} className="text-red-400" />
            <h3 className="text-lg font-semibold text-white/90">Weaknesses</h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-white/80 ml-1">
            {weaknesses.length ? (
              weaknesses.map((w, i) => <li key={i}>{w}</li>)
            ) : (
              <li className="text-white/40">No weaknesses detected.</li>
            )}
          </ul>
        </section>

        {/* Suggestions */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={20} className="text-yellow-400" />
            <h3 className="text-lg font-semibold text-white/90">Suggestions</h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-white/80 ml-1">
            {suggestions.length ? (
              suggestions.map((s, i) => <li key={i}>{s}</li>)
            ) : (
              <li className="text-white/40">No suggestions available.</li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default SummaryCard;
