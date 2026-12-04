import React from 'react';

/**
 * Editorial score display.
 * size: 'hero' | 'card' | 'inline'
 * tone: 'strong' | 'mid' | 'weak' | undefined (neutral)
 */
export default function ScoreDisplay({ value, suffix = '%', size = 'card', tone, label }) {
  const toneClass =
    tone === 'strong' ? 'text-accent'
    : tone === 'mid' ? 'text-warn'
    : tone === 'weak' ? 'text-danger'
    : 'text-ink';

  const sizes = {
    hero: { num: 'text-7xl', suf: 'text-2xl', lab: 'text-xs' },
    card: { num: 'text-4xl', suf: 'text-base', lab: 'text-xs' },
    inline: { num: 'text-lg', suf: 'text-xs', lab: 'text-[11px]' },
  }[size];

  return (
    <div>
      {label && (
        <p className={`mb-1 uppercase tracking-[0.14em] ${sizes.lab} text-ink-faint`}>
          {label}
        </p>
      )}
      <p className={`font-serif ${toneClass} ${sizes.num} leading-none tabular-nums`}>
        {value}
        <span className={`ml-0.5 font-sans text-ink-faint ${sizes.suf}`}>{suffix}</span>
      </p>
    </div>
  );
}