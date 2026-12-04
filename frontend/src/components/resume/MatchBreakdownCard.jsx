import React from 'react';
import { ArrowRight } from 'lucide-react';
import ScoreDisplay from '../common/ScoreDisplay.jsx';
import SkillTag from '../common/SkillTag.jsx';

export default function MatchBreakdownCard({ drive, onPracticeInterview }) {
  if (!drive) return null;

  const tone =
    drive.totalScore >= 75 ? 'strong'
    : drive.totalScore >= 60 ? 'mid'
    : 'weak';

  const metrics = [
    { label: 'Skills coverage', weight: '40%', score: drive.breakdown.skillsCoverage },
    { label: 'Semantic similarity', weight: '35%', score: drive.breakdown.semanticSimilarity },
    { label: 'Keyword & section', weight: '25%', score: drive.breakdown.keywordSectionCoverage },
  ];

  return (
    <div className="card card-pad">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-serif text-2xl text-ink">{drive.company}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{drive.role}</p>
        </div>
        <p className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          Deadline {drive.deadline}
        </p>
      </div>

      <div className="divider" />

      <div className="flex items-end justify-between gap-4">
        <ScoreDisplay
          value={drive.totalScore}
          size="hero"
          tone={tone}
          label="Overall fit"
        />
        <div className="pb-1 text-right">
          <p className="text-xs text-ink-soft">{drive.matchedSkills.length} matched</p>
          <p className="text-xs text-ink-faint">{drive.missingSkills.length} missing</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {metrics.map((m) => (
          <div key={m.label}>
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-ink-soft">
                {m.label}
                <span className="ml-1.5 font-mono text-[10px] text-ink-faint">{m.weight}</span>
              </span>
              <span className="font-mono text-xs font-medium text-ink tabular-nums">{m.score}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-rule/50">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${m.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-rule pt-4 sm:grid-cols-2">
        <div>
          <p className="label-caps">Matched</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {drive.matchedSkills.map((s) => (
              <SkillTag key={s} label={s} variant="matched" />
            ))}
          </div>
        </div>
        <div>
          <p className="label-caps">Missing</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {drive.missingSkills.length > 0 ? (
              drive.missingSkills.map((s) => <SkillTag key={s} label={s} variant="missing" />)
            ) : (
              <span className="text-xs text-ink-faint">No major gaps.</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-rule pt-4">
        <button type="button" onClick={() => onPracticeInterview(drive)} className="btn-primary">
          Practice for {drive.company}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}