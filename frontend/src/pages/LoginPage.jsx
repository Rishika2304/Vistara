import React, { useState } from 'react';
import { loginUser } from '../services/vistaraService.js';

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('divyamanitiwari01@gmail.com');
  const [password, setPassword] = useState('gla-demo-2027');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await loginUser({ email, password });
      onLoginSuccess(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div
        className="relative hidden flex-col justify-between border-r border-rule bg-[#efece4] p-10 md:flex"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      >
        <span className="font-serif text-2xl text-accent">Vistara</span>
        <div>
          <h1 className="font-serif text-4xl leading-tight text-ink">
            Placement fit,
            <br />
            not placement guesswork.
          </h1>
          <p className="mt-4 max-w-xs text-sm text-ink-soft">
            Rank drives by how well they match your resume, and rehearse with rubric-based mock
            interviews.
          </p>
        </div>
        <p className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          GLA University · CSE · Batch 2023–2027
        </p>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <span className="font-serif text-2xl text-accent md:hidden">Vistara</span>
          <h2 className="mt-6 font-serif text-2xl text-ink md:mt-0">Sign in</h2>
          <p className="mt-1 text-xs text-ink-soft">GLA placement workspace.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
            <div>
              <label className="label-caps">University email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-base mt-1.5"
              />
            </div>
            <div>
              <label className="label-caps">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input-base mt-1.5"
              />
            </div>

            {error && <p className="text-xs font-medium text-danger">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-8 text-[10px] uppercase tracking-[0.14em] text-ink-faint">
            Internal preview · Demo credentials prefilled
          </p>
        </div>
      </div>
    </div>
  );
}