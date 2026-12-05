import React, { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';

// 13-week weekly-sample history written at build time by scripts/rate-history.js
interface History {
  asOf: string;
  dates: string[];
  usd: Record<string, (number | null)[]>;
}

let historyPromise: Promise<History | null> | null = null;

function loadHistory(): Promise<History | null> {
  // 1) inline JSON injected into prerendered pair pages (no extra request, visible to crawlers)
  try {
    const el = document.getElementById('rate-history');
    if (el?.textContent) return Promise.resolve(JSON.parse(el.textContent) as History);
  } catch { /* fall through */ }
  // 2) client-side navigation to another pair: fetch the shared file once
  if (!historyPromise) {
    historyPromise = fetch('/rate-history.json')
      .then((r) => (r.ok ? (r.json() as Promise<History>) : null))
      .catch(() => null);
  }
  return historyPromise;
}

const fmt = (n: number) =>
  n >= 1000 ? n.toLocaleString('en-US', { maximumFractionDigits: 2 })
  : n >= 1 ? n.toFixed(2)
  : n >= 0.01 ? n.toFixed(4)
  : n.toFixed(6);
const pct = (a: number | null, b: number | null) => (a && b ? ((b - a) / a) * 100 : null);
const sgn = (p: number) => `${p >= 0 ? '+' : ''}${p.toFixed(2)}%`;

export const RateTrendSection: React.FC<{ fromCurrency: string; toCurrency: string }> = ({ fromCurrency, toCurrency }) => {
  const [hist, setHist] = useState<History | null>(null);

  useEffect(() => {
    let alive = true;
    loadHistory().then((h) => alive && setHist(h));
    return () => { alive = false; };
  }, []);

  const fromS = hist?.usd[fromCurrency];
  const toS = hist?.usd[toCurrency];
  if (!hist || !fromS || !toS) return null;

  const s = toS.map((v, i) => (v && fromS[i] ? v / (fromS[i] as number) : null));
  const vals = s.filter((v): v is number => v !== null);
  if (vals.length < 8) return null;

  const first = vals[0], last = vals[vals.length - 1];
  const hi = Math.max(...vals), lo = Math.min(...vals);
  const at = (back: number) => s[s.length - 1 - back] ?? null;
  const W = 560, H = 120, pad = 6, span = hi - lo || 1;
  const points = s
    .map((v, i) => v === null ? null : `${(pad + (i / (s.length - 1)) * (W - 2 * pad)).toFixed(1)},${(H - pad - ((v - lo) / span) * (H - 2 * pad)).toFixed(1)}`)
    .filter(Boolean)
    .join(' ');
  const total = pct(first, last) ?? 0;

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-3">
        <TrendingUp className="w-5 h-5 text-blue-600" aria-hidden="true" />
        {fromCurrency} to {toCurrency} Exchange Rate Trend (Last 13 Weeks)
      </h2>
      <p className="text-sm text-slate-600 leading-relaxed mb-4">
        Over the last 13 weeks, {fromCurrency}/{toCurrency} moved from {fmt(first)} to {fmt(last)} ({sgn(total)}),
        trading between {fmt(lo)} and {fmt(hi)} in weekly samples ({hist.dates[0]} to {hist.dates[hist.dates.length - 1]}).
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${fromCurrency} to ${toCurrency} 13-week trend`} className="w-full h-auto bg-slate-50 rounded-lg">
        <polyline fill="none" stroke="#2563eb" strokeWidth="2" points={points} />
      </svg>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-600">
              <th className="px-3 py-2">Period</th>
              <th className="px-3 py-2">1 {fromCurrency} was</th>
              <th className="px-3 py-2">Change to today</th>
            </tr>
          </thead>
          <tbody>
            {([['1 week', 1], ['4 weeks', 4], ['13 weeks', 13]] as const).map(([label, back]) => {
              const p = pct(at(back), last);
              const v = at(back);
              if (p === null || v === null) return null;
              return (
                <tr key={label} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-semibold">{label} ago</td>
                  <td className="px-3 py-2">{fmt(v)} {toCurrency}</td>
                  <td className={`px-3 py-2 font-bold ${p >= 0 ? 'text-green-600' : 'text-red-600'}`}>{sgn(p)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400 mt-3">Weekly mid-market samples, not tick data. Past movement does not predict future rates.</p>
    </section>
  );
};
