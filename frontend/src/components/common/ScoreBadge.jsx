import React from 'react';

export default function ScoreBadge({ score, suffix = '%', size = 'md' }) {
  let tone = 'bg-rose-50 text-rose-700 border-rose-200';
  if (score >= 75) {
    tone = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  } else if (score >= 60) {
    tone = 'bg-amber-50 text-amber-700 border-amber-200';
  }

  const sizeClass =
    size === 'lg'
      ? 'px-3 py-1 text-base font-semibold'
      : 'px-2.5 py-0.5 text-xs font-semibold';

  return (
    <span className={`inline-flex items-center rounded-md border font-mono-num ${tone} ${sizeClass}`}>
      {score}
      {suffix}
    </span>
  );
}
