import React from 'react';
import { AlertTriangle, Sparkles } from 'lucide-react';
import ScoreBadge from '../common/ScoreBadge.jsx';

export default function RubricFeedbackCard({ feedback }) {
  if (!feedback) return null;

  const criteria = [
    { label: 'Correctness', score: feedback.rubric.correctness },
    { label: 'Completeness', score: feedback.rubric.completeness },
    { label: 'Clarity', score: feedback.rubric.clarity },
    { label: 'Examples & Depth', score: feedback.rubric.examplesAndDepth }
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Rubric-Based Answer Evaluation</h3>
          <p className="text-xs text-slate-500">Scored consistently across 4 fixed criteria (out of 10).</p>
        </div>
        <ScoreBadge score={feedback.overallScore} suffix="/10" size="lg" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {criteria.map((c) => (
          <div key={c.label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <span className="block text-[11px] font-medium text-slate-500">{c.label}</span>
            <span className="mt-1 block font-mono-num text-base font-semibold text-slate-900">
              {c.score} / 10
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
          Missing Concepts to Include
        </p>
        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-amber-900">
          {feedback.missingConcepts.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 rounded-lg border border-teal-200 bg-teal-50/50 p-3.5">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-teal-900">
          <Sparkles className="h-3.5 w-3.5 text-teal-700" />
          Improved Sample Answer Structure
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{feedback.improvedSampleAnswer}</p>
      </div>
    </div>
  );
}
