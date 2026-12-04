import React from 'react';
import SkillTag from '../common/SkillTag.jsx';

export default function GapSummaryCard({ dashboard }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Strong Topics</h3>
          <div className="mt-3 space-y-2.5">
            {dashboard.strengths.map((s) => (
              <div key={s.topic}>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-700">{s.topic}</span>
                  <span className="font-mono-num font-semibold text-emerald-700">{s.score}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-600" style={{ width: `${s.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Weak Topics to Improve</h3>
          <div className="mt-3 space-y-2.5">
            {dashboard.weakTopics.map((w) => (
              <div key={w.topic}>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-700">{w.topic}</span>
                  <span className="font-mono-num font-semibold text-amber-700">{w.score}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${w.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Skills to Learn Next</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {dashboard.skillsToLearn.map((skill) => (
              <SkillTag key={skill} label={skill} variant="missing" />
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Recommended Mini-Projects</h3>
          <div className="mt-3 space-y-2.5">
            {dashboard.projectIdeas.map((p) => (
              <div key={p.title} className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <p className="text-xs font-semibold text-slate-800">{p.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{p.reason}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Learning Resources</h3>
          <ul className="mt-3 space-y-2">
            {dashboard.learningResources.map((r) => (
              <li
                key={r.title}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
              >
                <span className="text-slate-700">{r.title}</span>
                <span className="ml-2 shrink-0 rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-teal-700 border border-slate-200">
                  {r.tag}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
