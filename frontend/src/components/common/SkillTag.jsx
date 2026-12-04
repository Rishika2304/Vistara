import React from 'react';

export default function SkillTag({ label, variant = 'neutral' }) {
  const styles = {
    matched: 'bg-accent-soft text-accent border-accent/20',
    missing: 'bg-danger/5 text-danger border-danger/20',
    neutral: 'bg-paper text-ink-soft border-rule',
  };

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium ${styles[variant]}`}
    >
      {label}
    </span>
  );
}