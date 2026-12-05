// Build-time 13-week rate history (weekly samples) for ALL currencies, one request per sample date.
// Source: fawazahmed0/currency-api (free, no key, daily snapshots, covers PKR/BDT/AED/SAR/BTC/ETH too).
// Fails soft: returns null on any problem and the trend section is simply omitted.
const STEP_DAYS = 7;
const POINTS = 14; // today + 13 weeks back

const isoDay = (d) => d.toISOString().slice(0, 10);

async function fetchSnapshot(dateStr) {
  const path = `v1/currencies/usd.json`;
  const urls = dateStr === 'latest'
    ? [`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/${path}`, `https://latest.currency-api.pages.dev/${path}`]
    : [`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${dateStr}/${path}`, `https://${dateStr}.currency-api.pages.dev/${path}`];
  for (const url of urls) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (!res.ok) continue;
      const json = await res.json();
      if (json && json.usd) return json;
    } catch { /* try next mirror */ }
  }
  return null;
}

export async function loadRateHistory(codes) {
  const today = new Date();
  const dates = [];
  for (let i = POINTS - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * STEP_DAYS * 86400000);
    dates.push(i === 0 ? 'latest' : isoDay(d));
  }
  const snaps = await Promise.all(dates.map(fetchSnapshot));
  const ok = snaps.filter(Boolean).length;
  if (ok < 8) {
    console.warn(`! Rate history unavailable (${ok}/${POINTS} snapshots) — trend section skipped`);
    return null;
  }
  const usd = {};
  for (const code of codes) {
    const key = code.toLowerCase();
    usd[code] = snaps.map((s) => (code === 'USD' ? 1 : s && s.usd[key] > 0 ? s.usd[key] : null));
  }
  const labels = dates.map((d, i) => (d === 'latest' ? isoDay(today) : d));
  console.log(`✓ Loaded rate history (${ok}/${POINTS} weekly snapshots)`);
  return { asOf: isoDay(today), step: STEP_DAYS, dates: labels, usd };
}

// ---- pure helpers (mirrored in src/components/RateTrendSection.tsx) ----
export function pairSeries(h, from, to) {
  if (!h || !h.usd[from] || !h.usd[to]) return null;
  const s = h.usd[to].map((v, i) => {
    const f = h.usd[from][i];
    return v && f ? v / f : null;
  });
  return s.filter((v) => v !== null).length >= 8 ? s : null;
}

const fmt = (n) => (n >= 1000 ? n.toLocaleString('en-US', { maximumFractionDigits: 2 }) : n >= 1 ? n.toFixed(2) : n >= 0.01 ? n.toFixed(4) : n.toFixed(6));
const pct = (a, b) => (a && b ? ((b - a) / a) * 100 : null);
const sgn = (p) => `${p >= 0 ? '+' : ''}${p.toFixed(2)}%`;

export function renderTrendHtml(pair, h) {
  const s = pairSeries(h, pair.from, pair.to);
  if (!s) return '';
  const vals = s.filter((v) => v !== null);
  const last = vals[vals.length - 1], first = vals[0];
  const hi = Math.max(...vals), lo = Math.min(...vals);
  const at = (back) => s[s.length - 1 - back] ?? null;
  const rows = [['1 week', 1], ['4 weeks', 4], ['13 weeks', 13]]
    .map(([label, back]) => {
      const p = pct(at(back), last);
      return p === null ? '' : `<tr><td style="padding:8px 12px;font-weight:600">${label} ago</td><td style="padding:8px 12px">${fmt(at(back))} ${pair.to}</td><td style="padding:8px 12px;font-weight:700;color:${p >= 0 ? '#16a34a' : '#dc2626'}">${sgn(p)}</td></tr>`;
    }).join('');
  const W = 560, H = 120, pad = 6, span = hi - lo || 1;
  const pts = s.map((v, i) => v === null ? null : `${(pad + (i / (s.length - 1)) * (W - 2 * pad)).toFixed(1)},${(H - pad - ((v - lo) / span) * (H - 2 * pad)).toFixed(1)}`).filter(Boolean).join(' ');
  const total = pct(first, last);
  return `
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-bottom:24px;">
            <h3 style="font-size:1.125rem;font-weight:700;color:#0f172a;margin-top:0;margin-bottom:6px;">${pair.from} to ${pair.to} Exchange Rate Trend (Last 13 Weeks)</h3>
            <p style="color:#475569;font-size:14px;line-height:1.6;margin:0 0 12px;">Over the last 13 weeks, ${pair.from}/${pair.to} moved from ${fmt(first)} to ${fmt(last)} (${sgn(total)}), trading between ${fmt(lo)} and ${fmt(hi)} in weekly samples (${h.dates[0]} to ${h.dates[h.dates.length - 1]}).</p>
            <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${pair.from} to ${pair.to} 13-week trend" style="width:100%;height:auto;background:#f8fafc;border-radius:8px"><polyline fill="none" stroke="#2563eb" stroke-width="2" points="${pts}"/></svg>
            <div style="overflow-x:auto;margin-top:12px"><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left"><thead><tr style="background:#f8fafc;color:#475569"><th style="padding:8px 12px">Period</th><th style="padding:8px 12px">1 ${pair.from} was</th><th style="padding:8px 12px">Change to today</th></tr></thead><tbody>${rows}</tbody></table></div>
            <p style="color:#94a3b8;font-size:12px;margin:10px 0 0">Weekly mid-market samples, not tick data. Past movement does not predict future rates.</p>
          </div>`;
}
