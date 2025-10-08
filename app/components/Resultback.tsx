"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Summarycard from "./Summarycard";

interface Analysis {
  fitScore: string;
  confidencePct: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

const Resultback = () => {
  const router = useRouter();
  const [data, setData] = useState<Analysis | null>(null);

  // ✅ Load backend data stored from analyze page
  useEffect(() => {
    const saved = sessionStorage.getItem("cv-analysis");
    if (saved) {
      setData(JSON.parse(saved));
    } else {
      router.push("/analyze"); // redirect if user opens /results directly
    }
  }, [router]);

  if (!data) return null; // loading placeholder

  return (
    <main className="min-h-screen flex bg-[#1F202A] overflow-hidden relative isolate items-center justify-center">
      {/* Background circles */}
      <span
        aria-hidden="true"
        className="absolute -top-10 -left-32 h-80 w-80 bg-gray-400 rounded-full opacity-20"
      />
      <span
        aria-hidden="true"
        className="absolute -top-10 -right-32 h-80 w-80 bg-gray-400 rounded-full opacity-20"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-80 bg-gray-400 rounded-full opacity-20"
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <h1 className="text-white font-bold text-4xl md:text-5xl p-2">
          CV Analyzer - by Kalhara
        </h1>

        <div className="flex mt-8 bg-white/5 p-6 rounded-lg shadow-lg">
          <Summarycard {...data} />
        </div>

        <button
          onClick={() => router.push("/analyze")}
          className="mt-8 px-8 py-3 bg-emerald-400 text-black font-semibold text-lg rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
        >
          Analyze Again
        </button>
      </div>
    </main>
  );
};

export default Resultback;
