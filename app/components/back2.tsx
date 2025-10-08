"use client";

import React, { useState } from "react";
import Dropzone from "../components/Dropzone";
import { useRouter } from "next/navigation";

const Back2 = () => {
  const router = useRouter();

  // ✅ State management
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ Backend call
  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload your CV file.");
      return;
    }

    if (!jd.trim()) {
      setError("Please enter or paste a job description.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("cv", file);
      formData.append("jd", jd);

      const res = await fetch("https://c-vanalyzerbackend.vercel.app/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to analyze CV. Please try again.");

      const result = await res.json();

      // ✅ Store backend response for Result page
      sessionStorage.setItem("cv-analysis", JSON.stringify(result));

      // ✅ Navigate to results page
      router.push("/results");
    } catch (err: any) {
      setError(err.message || "Something went wrong while analyzing your CV.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex bg-[#1F202A] overflow-hidden relative isolate items-center justify-center">
      {/* Background Circles */}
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

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Title */}
        <div className="flex flex-col mb-6">
          <h1 className="text-white font-extrabold text-4xl md:text-6xl leading-tight">
            Analyze & see your chances
          </h1>
          <h1 className="text-white font-extrabold text-4xl md:text-6xl leading-tight">
            to grab the job
          </h1>
        </div>

        {/* Dropzone */}
        <div className="w-full max-w-xl p-6">
          <Dropzone onFile={setFile} />
        </div>

        {/* Job Description Input */}
        <div className="flex flex-col items-start w-full max-w-xl text-left mt-4">
          <label
            htmlFor="jobDescription"
            className="text-white font-semibold text-lg"
          >
            Description{" "}
            <span className="text-white/50 text-sm font-normal">(optional)</span>
          </label>
          <textarea
            id="jobDescription"
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the job description here..."
            className="mt-2 w-full rounded-xl border border-white/20 bg-transparent px-4 py-3 text-white focus:ring-2 focus:ring-emerald-400 outline-none min-h-[120px]"
          />
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-8 px-10 py-3 rounded-2xl bg-emerald-400 text-black font-bold text-lg shadow-lg hover:scale-105 transition-transform cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Analyzing..." : "See Results"}
        </button>

        {/* Back Button */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-4 bg-gray-200 text-black px-4 py-2 rounded cursor-pointer hover:bg-gray-300"
        >
          Back
        </button>

        {/* Error Message */}
        {error && (
          <p className="mt-4 text-red-400 text-sm font-medium">{error}</p>
        )}
      </div>
    </main>
  );
};

export default Back2;
