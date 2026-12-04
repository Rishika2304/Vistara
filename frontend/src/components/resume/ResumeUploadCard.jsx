import React, { useState } from 'react';
import { UploadCloud, Lock } from 'lucide-react';
import SkillTag from '../common/SkillTag.jsx';

export default function ResumeUploadCard({ resume, onUploadResume, loading }) {
  const [mode, setMode] = useState('pdf');
  const [rawText, setRawText] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please upload a PDF, or switch to paste text.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('PDF must be under 5 MB.');
      return;
    }
    try {
      await onUploadResume({ file });
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePasteSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onUploadResume({ rawText });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card card-pad">
      <div className="flex items-baseline justify-between">
        <h2 className="font-serif text-lg text-ink">Resume</h2>
        <div className="flex gap-4 text-[11px]">
          <button
            type="button"
            onClick={() => setMode('pdf')}
            className={`pb-0.5 transition-colors ${
              mode === 'pdf'
                ? 'border-b border-accent font-medium text-accent'
                : 'text-ink-faint hover:text-ink-soft'
            }`}
          >
            PDF
          </button>
          <button
            type="button"
            onClick={() => setMode('paste')}
            className={`pb-0.5 transition-colors ${
              mode === 'paste'
                ? 'border-b border-accent font-medium text-accent'
                : 'text-ink-faint hover:text-ink-soft'
            }`}
          >
            Paste text
          </button>
        </div>
      </div>

      {mode === 'pdf' ? (
        <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded border border-dashed border-rule bg-paper/50 px-4 py-6 text-center transition-colors hover:border-accent/40">
          <UploadCloud className="h-5 w-5 text-accent" />
          <span className="mt-2 text-xs font-medium text-ink">
            {loading ? 'Extracting…' : 'Choose a PDF'}
          </span>
          <span className="mt-0.5 text-[11px] text-ink-faint">
            Current: {resume.fileName}
          </span>
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            disabled={loading}
          />
        </label>
      ) : (
        <form onSubmit={handlePasteSubmit} className="mt-4 space-y-2.5">
          <textarea
            rows={4}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Paste plain text from your resume…"
            className="input-base"
          />
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Parsing…' : 'Use this text'}
          </button>
        </form>
      )}

      {error && <p className="mt-2.5 text-xs font-medium text-danger">{error}</p>}

      <div className="mt-5 border-t border-rule pt-3.5">
        <div className="flex items-baseline justify-between">
          <p className="label-caps">Extracted skills · {resume.extractedSkills.length}</p>
          <span className="flex items-center gap-1 text-[10px] text-ink-faint">
            <Lock className="h-2.5 w-2.5" /> File deleted after parsing
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {resume.extractedSkills.map((skill) => (
            <SkillTag key={skill} label={skill} variant="neutral" />
          ))}
        </div>
      </div>
    </div>
  );
}