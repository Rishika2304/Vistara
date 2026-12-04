import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export default function JdInputCard({ onAddDrive, loading }) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [ctc, setCtc] = useState('');
  const [jdText, setJdText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!company.trim() || !jdText.trim()) {
      setError('Company name and job description are required.');
      return;
    }
    await onAddDrive({
      company: company.trim(),
      role: role.trim() || 'Software Engineer',
      ctc: ctc.trim() || '6.5 LPA',
      jdText: jdText.trim(),
    });
    setCompany('');
    setRole('');
    setCtc('');
    setJdText('');
  };

  return (
    <form onSubmit={handleSubmit} className="card card-pad">
      <h2 className="font-serif text-lg text-ink">Add a drive</h2>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company"
          className="input-base"
        />
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role"
          className="input-base"
        />
        <input
          type="text"
          value={ctc}
          onChange={(e) => setCtc(e.target.value)}
          placeholder="CTC"
          className="input-base"
        />
      </div>

      <textarea
        rows={4}
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        placeholder="Paste the job description…"
        className="input-base mt-2.5"
      />

      {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}

      <div className="mt-3 flex justify-end">
        <button type="submit" disabled={loading} className="btn-primary">
          <Plus className="h-3.5 w-3.5" />
          {loading ? 'Scoring…' : 'Rank this drive'}
        </button>
      </div>
    </form>
  );
}