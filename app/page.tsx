"use client";

import { useState } from "react";

const ACCENT: [number, number, number] = [255, 70, 60];
const accentStyle = { color: `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` };
const accentBg = { backgroundColor: `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` };
const accentRing = { "--tw-ring-color": `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` } as React.CSSProperties;

export default function EthicsChecklistPage() {
  const [studyType, setStudyType] = useState("");
  const [participants, setParticipants] = useState("");
  const [risks, setRisks] = useState("");
  const [interventions, setInterventions] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studyType, participants, risks, interventions }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6" style={accentBg}>
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3">Research Ethics Checklist & IRB Protocol Generator</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate a comprehensive ethics checklist and IRB/IEC protocol language for human subjects, animal, or clinical research.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="studyType">
              Study Type <span style={accentStyle}>*</span>
            </label>
            <select
              id="studyType"
              value={studyType}
              onChange={(e) => setStudyType(e.target.value)}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all"
              style={accentRing}
            >
              <option value="">Select study type</option>
              <option value="clinical-trial">Clinical Trial (Drug/Device)</option>
              <option value="observational-human">Observational Study (Human)</option>
              <option value="survey-interview">Survey / Interview Research</option>
              <option value="cognitive-psychology">Cognitive / Behavioral Research</option>
              <option value="biomedical">Biomedical / Biomarker Research</option>
              <option value="retrospective">Retrospective Chart Review</option>
              <option value="community-research">Community-Based Research</option>
              <option value="educational">Educational Research</option>
              <option value="animal-study">Animal Research</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="participants">
              Participant Population <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              id="participants"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              placeholder="Describe your participant population: age range, health status, vulnerable populations (children, pregnant women, prisoners, cognitively impaired)..."
              rows={2}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all resize-none"
              style={accentRing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="risks">
              Known or Potential Risks <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              id="risks"
              value={risks}
              onChange={(e) => setRisks(e.target.value)}
              placeholder="Physical risks, psychological risks, privacy risks, social risks, economic risks, legal risks..."
              rows={2}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all resize-none"
              style={accentRing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="interventions">
              Study Interventions <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              id="interventions"
              value={interventions}
              onChange={(e) => setInterventions(e.target.value)}
              placeholder="Drug administration, device use, invasive procedures, behavioral interventions, data collection procedures..."
              rows={2}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all resize-none"
              style={accentRing}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 active:brightness-95"
            style={accentBg}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating Ethics Protocol...
              </span>
            ) : (
              "Generate Ethics Checklist & IRB Protocol"
            )}
          </button>
        </form>

        {error && (
          <div className="mb-8 p-4 bg-red-900/30 border border-red-800 rounded-xl text-red-300 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={accentBg} />
              <span className="text-sm font-medium text-gray-300">Ethics Checklist & IRB Protocol</span>
            </div>
            <div className="p-6">
              <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">{result}</div>
            </div>
          </div>
        )}

        <p className="text-center text-gray-600 text-xs mt-10">
          AI-generated framework only. All ethics protocols must be reviewed and approved by your institution's IRB/Ethics committee before any research begins.
        </p>
      </div>
    </div>
  );
}
