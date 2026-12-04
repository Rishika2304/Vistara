import React, { useEffect, useState } from 'react';
import { getDashboard } from '../services/vistaraService.js';
import TrendChart from '../components/dashboard/TrendChart.jsx';
import GapSummaryCard from '../components/dashboard/GapSummaryCard.jsx';

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(setDashboard)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !dashboard) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-xs text-ink-faint">Loading progress dashboard…</p>
      </div>
    );
  }

  const kpis = [
    {
      label: 'Highest drive fit',
      value: `${dashboard.kpis.topDriveFit}%`,
      sub: dashboard.kpis.topDriveCompany,
    },
    {
      label: 'Avg rubric score',
      value: `${dashboard.kpis.avgInterviewScore} / 10`,
      sub: 'Across graded responses',
    },
    {
      label: 'Mock sessions',
      value: dashboard.kpis.completedSessions,
      sub: 'Technical & HR rounds',
    },
    {
      label: 'Top skill gap',
      value: `${dashboard.weakTopics.length}`,
      sub: dashboard.kpis.prioritySkillGap,
    },
  ];

  // Compute the delta between first and last session — real number, not generic copy.
  const trends = dashboard.scoreTrends;
  const delta =
    trends.length >= 2
      ? (trends[trends.length - 1].interviewScore - trends[0].interviewScore).toFixed(1)
      : null;

  const topGap = dashboard.weakTopics[0];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl text-ink">Progress dashboard</h2>
        <p className="mt-1 text-xs text-ink-soft">
          {trends.length} sessions
          {delta !== null && (
            <>
              {' '}· rubric score {delta >= 0 ? 'up +' : 'down '}
              {delta} since your first round
            </>
          )}
        </p>
      </div>

      {/* KPI strip — one card divided by hairlines, not four floating tiles */}
      <div className="card grid grid-cols-2 divide-y divide-rule sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {kpis.map((k) => (
          <div key={k.label} className="px-5 py-4">
            <p className="label-caps">{k.label}</p>
            <p className="mt-1.5 font-serif text-2xl text-ink tabular-nums">{k.value}</p>
            <p className="mt-0.5 text-[11px] text-ink-faint">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Trend + top-gap callout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrendChart data={trends} />
        </div>

        <div className="card card-pad">
          <p className="label-caps">Highest priority gap</p>
          <p className="mt-2 font-serif text-lg text-ink">{topGap.topic}</p>
          <p className="mt-1 text-xs text-ink-soft">
            Currently scoring {topGap.score}%. Closing this is the highest-impact single move
            before your next drive.
          </p>

          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] text-ink-faint">Current</span>
              <span className="font-mono text-xs text-ink tabular-nums">{topGap.score}%</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-rule/50">
              <div
                className="h-full rounded-full bg-warn"
                style={{ width: `${topGap.score}%` }}
              />
            </div>
          </div>

          <div className="mt-5 border-t border-rule pt-4">
            <p className="label-caps">Suggested first step</p>
            <p className="mt-1.5 text-xs text-ink-soft">
              {dashboard.projectIdeas[0]?.title ?? 'Build a small project that forces you to use this skill.'}
            </p>
          </div>
        </div>
      </div>

      <GapSummaryCard dashboard={dashboard} />
    </div>
  );
}