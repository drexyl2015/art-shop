'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Paintbrush } from 'lucide-react';

export default function LoginForm() {
  const router  = useRouter();
  const params  = useSearchParams();
  const next    = params.get('next') ?? '/studio';
  const [pw, setPw]           = useState('');
  const [err, setErr]         = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pw }),
      });
      if (!res.ok) {
        setErr((await res.json()).error ?? 'Invalid password');
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setErr('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-stone-900 flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-10">
          <Paintbrush className="w-5 h-5 text-amber-400" />
          <span className="font-serif text-xl text-stone-100 tracking-wide">Studio Access</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-stone-400 mb-1.5 uppercase tracking-widest">
              Password
            </label>
            <input
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              required
              autoFocus
              placeholder="Enter your password"
              className="w-full border border-stone-700 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-sm bg-stone-800 text-stone-100 placeholder-stone-600 transition-colors"
            />
          </div>

          {err && <p className="text-red-400 text-xs">{err}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3.5 rounded-full font-medium transition-colors text-sm"
          >
            {loading ? 'Checking…' : 'Enter Studio'}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-stone-600">
          This page is for the artist only.
        </p>
      </div>
    </div>
  );
}
