import React from 'react';
import { Play } from 'lucide-react';

export default function InterviewSetup({ company, setCompany, roundType, setRoundType, onStart, loading }) {
  return (
    <div className="card card-pad max-w-2xl">
      <h2 className="font-serif text-lg text-ink">Configure Mock Interview Session</h2>
      <p className="mt-1 text-xs text-ink-soft">
        Uses past drive questions from seniors and role-specific prompts graded against a fixed 4-part rubric.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="label-caps mb-1.5 block">Target Company</label>
          <select
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="input-base"
          >
            <option value="Infosys">Infosys (Specialist Programmer)</option>
            <option value="TCS">TCS Digital</option>
            <option value="Cognizant">Cognizant GenC Next</option>
          </select>
        </div>

        <div>
          <label className="label-caps mb-1.5 block">Round Type</label>
          <select
            value={roundType}
            onChange={(e) => setRoundType(e.target.value)}
            className="input-base"
          >
            <option value="All">Mixed (Technical + HR)</option>
            <option value="Technical">Technical Only</option>
            <option value="HR">HR Only</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onStart}
            disabled={loading}
            className="btn-primary w-full"
          >
            <Play className="h-3.5 w-3.5" />
            {loading ? 'Loading Questions…' : 'Start Interview Round'}
          </button>
        </div>
      </div>
    </div>
  );
}