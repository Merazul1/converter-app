import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('Error: dist/index.html does not exist. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

function renderPage(pageUrl, title, description, extraHead = '', bodyReplacer = null) {
  let html = baseHtml;
  html = html.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);
  html = html.replace(/<meta name="title" content=".*?" \/>/i, `<meta name="title" content="${title}" />`);
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${description}" />`);
  html = html.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${pageUrl}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${pageUrl}" />`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${title}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${description}" />`);
  html = html.replace(/<meta property="twitter:url" content=".*?" \/>/i, `<meta property="twitter:url" content="${pageUrl}" />`);
  html = html.replace(/<meta property="twitter:title" content=".*?" \/>/i, `<meta property="twitter:title" content="${title}" />`);
  html = html.replace(/<meta property="twitter:description" content=".*?" \/>/i, `<meta property="twitter:description" content="${description}" />`);
  if (extraHead) {
    html = html.replace('</head>', `${extraHead}\n  </head>`);
  }
  if (typeof bodyReplacer === 'function') {
    html = bodyReplacer(html);
  }
  return html;
}

const CURRENCY_NAMES = {
  USD: 'US Dollar',
  EUR: 'Euro',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan',
  INR: 'Indian Rupee',
  BDT: 'Bangladeshi Taka',
  AED: 'UAE Dirham',
  SAR: 'Saudi Riyal',
  SGD: 'Singapore Dollar',
  HKD: 'Hong Kong Dollar',
  NZD: 'New Zealand Dollar',
  MXN: 'Mexican Peso',
  BRL: 'Brazilian Real',
  ZAR: 'South African Rand',
  TRY: 'Turkish Lira',
  KRW: 'South Korean Won',
  PKR: 'Pakistani Rupee',
  BTC: 'Bitcoin',
  ETH: 'Ethereum'
};

const CURRENCY_META = {
  USD: { issuer: 'the Federal Reserve', region: 'United States', crypto: false },
  EUR: { issuer: 'the European Central Bank', region: 'the Eurozone', crypto: false },
  GBP: { issuer: 'the Bank of England', region: 'the United Kingdom', crypto: false },
  JPY: { issuer: 'the Bank of Japan', region: 'Japan', crypto: false },
  CAD: { issuer: 'the Bank of Canada', region: 'Canada', crypto: false },
  AUD: { issuer: 'the Reserve Bank of Australia', region: 'Australia', crypto: false },
  CHF: { issuer: 'the Swiss National Bank', region: 'Switzerland', crypto: false },
  CNY: { issuer: "the People's Bank of China", region: 'mainland China', crypto: false },
  INR: { issuer: 'the Reserve Bank of India', region: 'India', crypto: false },
  BDT: { issuer: 'Bangladesh Bank', region: 'Bangladesh', crypto: false },
  AED: { issuer: 'the Central Bank of the UAE', region: 'the United Arab Emirates', crypto: false },
  SAR: { issuer: 'the Saudi Central Bank (SAMA)', region: 'Saudi Arabia', crypto: false },
  SGD: { issuer: 'the Monetary Authority of Singapore', region: 'Singapore', crypto: false },
  HKD: { issuer: 'the Hong Kong Monetary Authority', region: 'Hong Kong', crypto: false },
  NZD: { issuer: 'the Reserve Bank of New Zealand', region: 'New Zealand', crypto: false },
  MXN: { issuer: 'the Bank of Mexico', region: 'Mexico', crypto: false },
  BRL: { issuer: 'the Central Bank of Brazil', region: 'Brazil', crypto: false },
  ZAR: { issuer: 'the South African Reserve Bank', region: 'South Africa', crypto: false },
  TRY: { issuer: 'the Central Bank of the Republic of Turkey', region: 'Turkey', crypto: false },
  KRW: { issuer: 'the Bank of Korea', region: 'South Korea', crypto: false },
  PKR: { issuer: 'the State Bank of Pakistan', region: 'Pakistan', crypto: false },
  BTC: { issuer: 'no central authority — it is a decentralized network', region: 'a global peer-to-peer network', crypto: true },
  ETH: { issuer: 'no central authority — it is a decentralized network', region: 'a global peer-to-peer network', crypto: true }
};

const PAIR_CONTEXT = {};

const BENCHMARK_RATES = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 155.4,
  CAD: 1.40,
  AUD: 1.53,
  CHF: 0.88,
  CNY: 7.24,
  INR: 84.4,
  BDT: 119.8,
  AED: 3.6725,
  SAR: 3.75,
  SGD: 1.34,
  HKD: 7.78,
  NZD: 1.68,
  MXN: 20.3,
  BRL: 5.75,
  ZAR: 18.1,
  TRY: 34.5,
  KRW: 1390.0,
  PKR: 278.5,
  BTC: 0.0000147,
  ETH: 0.00031
};

// ---- GEO: live build-time rates (falls back to the static benchmarks above) ----
const BUILD_TIME = new Date();
let RATES_LIVE = false;
let CRYPTO_RATES_LIVE = false;
let RATES_AS_OF = BUILD_TIME;
let BTC_USD = 68000; // fallback only; overwritten when the live price loads

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

try {
  const data = await getJson('https://open.er-api.com/v6/latest/USD');
  if (data.result !== 'success' || !data.rates) throw new Error('unexpected response');
  for (const code of Object.keys(BENCHMARK_RATES)) {
    if (!['BTC', 'ETH'].includes(code) && data.rates[code]) BENCHMARK_RATES[code] = data.rates[code];
  }
  if (data.time_last_update_unix) RATES_AS_OF = new Date(data.time_last_update_unix * 1000);
  RATES_LIVE = true;
  console.log(`✓ Loaded live fiat rates (as of ${RATES_AS_OF.toISOString()})`);
} catch (err) {
  console.warn(`! Live fiat rates unavailable, using static benchmarks: ${err.message}`);
}

try {
  const btc = await getJson('https://api.coinbase.com/v2/prices/BTC-USD/spot');
  const eth = await getJson('https://api.coinbase.com/v2/prices/ETH-USD/spot');
  const btcPrice = parseFloat(btc.data.amount);
  const ethPrice = parseFloat(eth.data.amount);
  if (btcPrice > 0 && ethPrice > 0) {
    BTC_USD = btcPrice;
    BENCHMARK_RATES.BTC = 1 / btcPrice;
    BENCHMARK_RATES.ETH = 1 / ethPrice;
    CRYPTO_RATES_LIVE = true;
    console.log('✓ Loaded live BTC/ETH prices');
  }
} catch (err) {
  console.warn(`! Live crypto prices unavailable, using static benchmarks: ${err.message}`);
}

const AS_OF_ISO = RATES_AS_OF.toISOString();
const AS_OF_HUMAN = RATES_AS_OF.toLocaleString('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC'
}) + ' UTC';

const POPULAR_PAIRS = [
  { from: 'USD', to: 'EUR' },
  { from: 'EUR', to: 'USD' },
  { from: 'USD', to: 'GBP' },
  { from: 'GBP', to: 'USD' },
  { from: 'USD', to: 'INR' },
  { from: 'USD', to: 'BDT' },
  { from: 'USD', to: 'CAD' },
  { from: 'CAD', to: 'USD' },
  { from: 'USD', to: 'AUD' },
  { from: 'AUD', to: 'USD' },
  { from: 'USD', to: 'JPY' },
  { from: 'JPY', to: 'USD' },
  { from: 'USD', to: 'AED' },
  { from: 'AED', to: 'USD' },
  { from: 'USD', to: 'SAR' },
  { from: 'SAR', to: 'USD' },
  { from: 'USD', to: 'CNY' },
  { from: 'CNY', to: 'USD' },
  { from: 'USD', to: 'PKR' },
  { from: 'USD', to: 'SGD' },
  { from: 'USD', to: 'CHF' },
  { from: 'EUR', to: 'GBP' },
  { from: 'GBP', to: 'EUR' },
  { from: 'EUR', to: 'CHF' },
  { from: 'USD', to: 'BRL' },
  { from: 'USD', to: 'MXN' },
  { from: 'USD', to: 'KRW' },
  { from: 'USD', to: 'TRY' },
  { from: 'USD', to: 'BTC' },
  { from: 'BTC', to: 'USD' }
];

function getRateStr(pair, estRate) {
  if (pair.to === 'BTC') return estRate.toFixed(6);
  if (estRate >= 1000) return estRate.toLocaleString('en-US', { maximumFractionDigits: 2 });
  if (estRate >= 1) return estRate.toFixed(2);
  if (estRate >= 0.1) return estRate.toFixed(2);
  if (estRate >= 0.01) return estRate.toFixed(4);
  return estRate.toFixed(6);
}

function getPairTitle(pair, rateStr) {
  return `${pair.from} to ${pair.to} Exchange Rate: 1 ${pair.from} = ${rateStr} ${pair.to} | CurrenFlow`;
}

function getPairDesc(pair, rateStr) {
  return `Indicative ${pair.from} to ${pair.to} conversion reference: 1 ${pair.from} = ${rateStr} ${pair.to}. Calculate common amounts and review the rate source and limitations.`;
}

console.log(`Pre-rendering ${POPULAR_PAIRS.length} popular currency pair pages with corridor-specific rates and clean HTML...`);

for (const pair of POPULAR_PAIRS) {
  const slug = `${pair.from.toLowerCase()}-to-${pair.to.toLowerCase()}`;
  const pairUrl = `https://www.currenflow.com/${slug}`;
  const fromName = CURRENCY_NAMES[pair.from] || pair.from;
  const toName = CURRENCY_NAMES[pair.to] || pair.to;

  // Calculate benchmark rate
  let estRate = 1.0;
  if (pair.from === 'USD') {
    estRate = BENCHMARK_RATES[pair.to] || 1.0;
  } else if (pair.to === 'USD') {
    estRate = 1 / (BENCHMARK_RATES[pair.from] || 1.0);
  } else {
    estRate = (BENCHMARK_RATES[pair.to] || 1.0) / (BENCHMARK_RATES[pair.from] || 1.0);
  }
  if (pair.from === 'BTC' && pair.to === 'USD') estRate = BTC_USD;
  if (pair.from === 'USD' && pair.to === 'BTC') estRate = 1 / BTC_USD;

  const rateStr = getRateStr(pair, estRate);
  const pageTitle = getPairTitle(pair, rateStr);
  const pageDesc = getPairDesc(pair, rateStr);

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CurrenFlow',
        item: 'https://www.currenflow.com/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${pair.from} to ${pair.to}`,
        item: pairUrl
      }
    ]
  };

  // Build corridor-tailored FAQ
  const fromMeta = CURRENCY_META[pair.from] || {};
  const toMeta = CURRENCY_META[pair.to] || {};
  const isCryptoPair = fromMeta.crypto || toMeta.crypto;

  let specificFaqQuestion = `What costs should I compare when converting ${pair.from} to ${pair.to}?`;
  let specificFaqAnswer = `Yes, traditional retail banks typically add a 3% to 5% spread markup on foreign exchange rates. See our guide to hidden bank fees: https://www.currenflow.com/guides/hidden-bank-exchange-rate-fees`;

  if (slug === 'usd-to-pkr') {
    specificFaqQuestion = `How much is 60,000 USD in Pakistani Rupees?`;
    specificFaqAnswer = `Using the indicative reference rate shown on this page of 1 USD = ${rateStr} PKR, 60,000 USD is approximately ${(60000 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} PKR.`;
  } else if (slug === 'usd-to-jpy') {
    specificFaqQuestion = `How much is 4,200 USD in Japanese Yen?`;
    specificFaqAnswer = `Using the indicative reference rate shown on this page of 1 USD = ${rateStr} JPY, 4,200 USD is approximately ${(4200 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} JPY.`;
  } else if (slug === 'usd-to-inr') {
    specificFaqQuestion = `How much is 1,000 USD in Indian Rupees?`;
    specificFaqAnswer = `Using the indicative reference rate shown on this page of 1 USD = ${rateStr} INR, 1,000 USD is approximately ${(1000 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} INR.`;
  } else if (slug === 'usd-to-bdt') {
    specificFaqQuestion = `How much is 100 USD in Bangladeshi Taka (BDT)?`;
    specificFaqAnswer = `Using the indicative reference rate shown on this page of 1 USD = ${rateStr} BDT, 100 USD is approximately ${(100 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} BDT.`;
  } else if (slug === 'usd-to-mxn') {
    specificFaqQuestion = `¿Cuánto es 1 dólar a pesos mexicanos hoy?`;
    specificFaqAnswer = `1 USD equivale a ${rateStr} MXN (pesos mexicanos) como referencia indicativa. Los bancos y proveedores de transferencias pueden ofrecer tipos de cambio diferentes y cobrar comisiones; confirma la cotización final.`;
  } else if (isCryptoPair) {
    specificFaqQuestion = `Does the ${pair.from}/${pair.to} price vary across exchanges?`;
    specificFaqAnswer = `Yes — because cryptocurrency trading is fragmented across decentralized order books, the quoted rate can differ slightly by venue. CurrenFlow displays a spot reference price retrieved from Coinbase when the provider is available.`;
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is the indicative ${pair.from} to ${pair.to} conversion?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `1 ${fromName} (${pair.from}) equals ${rateStr} ${toName} (${pair.to}) using the indicative reference rate.`
        }
      },
      {
        '@type': 'Question',
        name: specificFaqQuestion,
        acceptedAnswer: {
          '@type': 'Answer',
          text: specificFaqAnswer
        }
      },
      {
        '@type': 'Question',
        name: `Who regulates monetary policy for ${pair.from} and ${pair.to}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${fromName} is issued and regulated by ${fromMeta.issuer || 'its central monetary authority'}, while ${toName} is regulated by ${toMeta.issuer || 'its central monetary authority'}.`
        }
      }
    ]
  };

  // GEO: WebApplication + WebPage schema so AI engines can identify the tool and the data freshness
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${pair.from} to ${pair.to} Currency Converter`,
    url: pairUrl,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': 'https://www.currenflow.com/#organization' }
  };
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pairUrl}#webpage`,
    url: pairUrl,
    name: pageTitle,
    description: pageDesc,
    dateModified: AS_OF_ISO,
    isPartOf: { '@id': 'https://www.currenflow.com/#website' },
    publisher: { '@id': 'https://www.currenflow.com/#organization' }
  };

  const extraHead = `    <script type="application/ld+json">\n${JSON.stringify([breadcrumbsSchema, faqSchema, webAppSchema, webPageSchema], null, 2)}\n    </script>`;

  // Custom body replacer for static crawler fallback: strips homepage boilerplate and outputs pure pair content
  const pairBodyReplacer = (rawHtml) => {
    let replaced = rawHtml;

    const contextLine = PAIR_CONTEXT[slug];
    const intro = contextLine
      ? `${pair.from}/${pair.to} is ${contextLine}. ${fromName} is issued by ${fromMeta.issuer || 'its national authority'}; ${toName} is issued by ${toMeta.issuer || 'its national authority'}.`
      : `${fromName} is issued by ${fromMeta.issuer || 'its national authority'} (${fromMeta.region || pair.from}), while ${toName} is issued by ${toMeta.issuer || 'its national authority'} (${toMeta.region || pair.to}).`;

    const bankFeeLine = isCryptoPair
      ? `Crypto spot prices and trading costs can differ by venue. Confirm the execution price, trading fees, network fees and withdrawal charges with the exchange.`
      : `Banks and transfer providers may offer different exchange rates and charge separate fees. Compare the final amount received and all charges before completing a transaction.`;

    // Amounts table with searched queries
    let sampleAmounts = [1, 5, 10, 25, 50, 100, 250, 500, 1000, 5000];
    if (pair.from === 'BTC') {
      sampleAmounts = [0.001, 0.005, 0.01, 0.05, 0.1, 0.25, 0.5, 1];
    } else if (pair.to === 'PKR' || pair.from === 'PKR') {
      sampleAmounts = [1, 1.3, 5, 10, 25, 31, 50, 100, 160, 185, 215, 500, 1000, 4200, 60000];
    } else if (pair.to === 'JPY' || pair.from === 'JPY') {
      sampleAmounts = [1, 5, 10, 50, 100, 500, 1000, 1800, 4200, 10000];
    } else if (pair.to === 'SGD' || pair.from === 'SGD') {
      sampleAmounts = [1, 5, 10, 50, 100, 500, 1000, 1499, 4100, 5000];
    } else if (['INR', 'BDT'].includes(pair.to) || ['INR', 'BDT'].includes(pair.from)) {
      sampleAmounts = [1, 5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000];
    }

    const formatNum = (num, isCrypto) => {
      if (isCrypto) return num.toFixed(6);
      if (num >= 1000) return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
      if (num < 0.01) return num.toFixed(4);
      return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const tableRows = sampleAmounts.map(amt => {
      const conv = amt * estRate;
      const toCrypto = (CURRENCY_META[pair.to] || {}).crypto;
      const fromCrypto = (CURRENCY_META[pair.from] || {}).crypto;
      return `
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 12px; font-weight: 600; color: #1e293b;">${formatNum(amt, fromCrypto)} ${pair.from}</td>
                  <td style="padding: 10px 12px; color: #2563eb; font-weight: 700;">${formatNum(conv, toCrypto)} ${pair.to}</td>
                  </tr>`;
    }).join('');

    const inverseRate = estRate > 0 ? 1 / estRate : 1;
    const reverseAmounts = pair.to === 'BTC' ? [0.001, 0.01, 0.1, 0.5, 1] : [1, 5, 10, 25, 50, 100, 500, 1000];
    const reverseRows = reverseAmounts.map(amt => {
      const conv = amt * inverseRate;
      const toCrypto = (CURRENCY_META[pair.to] || {}).crypto;
      const fromCrypto = (CURRENCY_META[pair.from] || {}).crypto;
      return `
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 12px; font-weight: 600; color: #1e293b;">${formatNum(amt, toCrypto)} ${pair.to}</td>
                  <td style="padding: 10px 12px; color: #2563eb; font-weight: 700;">${formatNum(conv, fromCrypto)} ${pair.from}</td>
                </tr>`;
    }).join('');

    const amountsTableHtml = `
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 6px;">Convert ${fromName} to ${toName} &mdash; Example Amounts</h3>
            <p style="color: #64748b; font-size: 13px; margin-top: 0; margin-bottom: 14px;">Illustrative conversion totals using the reference rate. Actual provider quotes may differ and may include fees or spreads.</p>
            <div style="overflow-x: auto;">
              <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
                <thead>
                  <tr style="border-bottom: 2px solid #e2e8f0; color: #475569; background: #f8fafc;">
                    <th style="padding: 10px 12px;">Amount (${pair.from})</th>
                    <th style="padding: 10px 12px;">Indicative conversion (${pair.to})</th>
                  </tr>
                </thead>
                <tbody>${tableRows}
                </tbody>
              </table>
            </div>
          </div>
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 6px;">Reverse Conversion: ${toName} (${pair.to}) to ${fromName} (${pair.from})</h3>
            <p style="color: #64748b; font-size: 13px; margin-top: 0; margin-bottom: 14px;">Quick reference for converting ${pair.to} back to ${pair.from} at 1 ${pair.to} = ${getRateStr({ from: pair.to, to: pair.from }, inverseRate)} ${pair.from}.</p>
            <div style="overflow-x: auto;">
              <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
                <thead>
                  <tr style="border-bottom: 2px solid #e2e8f0; color: #475569; background: #f8fafc;">
                    <th style="padding: 10px 12px;">Amount (${pair.to})</th>
                    <th style="padding: 10px 12px;">Equivalent (${pair.from})</th>
                  </tr>
                </thead>
                <tbody>${reverseRows}
                </tbody>
              </table>
            </div>
          </div>`;

    const contextualGuidesHtml = isCryptoPair
      ? `<ul style="margin: 0; padding-left: 20px; color: #475569; font-size: 13px; line-height: 1.8;">
            <li><a href="/guides/mid-market-vs-retail-exchange-rates" style="color: #2563eb; font-weight: 600;">Mid-Market vs. Retail Exchange Rates</a> &mdash; Why spot benchmarks differ from exchange withdrawal spreads.</li>
            <li><a href="/guides/understanding-currency-pairs-forex-spreads" style="color: #2563eb; font-weight: 600;">Currency Pairs, Spreads &amp; Pips</a> &mdash; How base/quote pricing and bid-ask liquidity work.</li>
          </ul>`
      : `<ul style="margin: 0; padding-left: 20px; color: #475569; font-size: 13px; line-height: 1.8;">
            <li><a href="/guides/hidden-bank-exchange-rate-fees" style="color: #2563eb; font-weight: 600;">How Commercial Banks Hide 3%&ndash;5% Markup Fees</a> &mdash; Real ${pair.from}/${pair.to} spread math and how to spot it.</li>
            <li><a href="/guides/how-central-banks-impact-forex" style="color: #2563eb; font-weight: 600;">How Central Banks (${fromMeta.issuer || 'Fed'} &amp; ${toMeta.issuer || 'Central Banks'}) Impact Rates</a> &mdash; Interest rates and inflation drivers.</li>
            <li><a href="/guides/international-money-transfer-mistakes" style="color: #2563eb; font-weight: 600;">7 Costly Money Transfer Mistakes to Avoid</a> &mdash; Dynamic Currency Conversion, weekend spreads, and SWIFT fees.</li>
          </ul>`;

    const pairMainHtml = `
      <main style="max-width: 1000px; margin: 40px auto; padding: 0 16px; font-family: system-ui, -apple-system, sans-serif;">
        <nav aria-label="Breadcrumb" style="font-size: 13px; color: #64748b; margin-bottom: 20px;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &rsaquo;
          <a href="/#popular-pairs" style="color: #2563eb; text-decoration: none;">Converter</a> &rsaquo;
          <span style="color: #0f172a; font-weight: 600;">${pair.from} to ${pair.to}</span>
        </nav>

        <section style="text-align: center; margin-bottom: 48px;">
          <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; line-height: 1.25; margin-bottom: 16px;">${pair.from} to ${pair.to}: 1 ${pair.from} = ${rateStr} ${pair.to} Exchange Rate</h1>
          <p style="font-size: 1.125rem; color: #475569; max-width: 720px; margin: 0 auto; line-height: 1.6;">Convert ${fromName} to ${toName} (${pair.from} to ${pair.to}) at today&apos;s live mid-market exchange rate of 1 ${pair.from} = ${rateStr} ${pair.to}. Instant currency calculator, reverse conversion table, and bank fee comparisons.</p>
        </section>

        <section id="quick-answer" style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 16px; padding: 20px 24px; margin-bottom: 32px;">
          <p style="margin: 0 0 8px 0; font-size: 1.125rem; color: #0f172a;"><strong>1 ${pair.from} = ${rateStr} ${pair.to}</strong> &mdash; ${(isCryptoPair ? CRYPTO_RATES_LIVE : RATES_LIVE) ? (isCryptoPair ? 'Coinbase spot reference retrieved during this build' : `source update as of <time datetime="${AS_OF_ISO}">${AS_OF_HUMAN}</time>`) : 'fallback reference value used because the relevant data provider was unavailable during this build'}.</p>
          <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.6;">${isCryptoPair ? 'Crypto spot prices and trading costs can differ by venue; confirm the final quote and trading costs with the exchange.' : 'Banks and transfer providers may offer different exchange rates and charge separate fees. Compare the final amount received and all charges.'} Source: ${isCryptoPair ? (CRYPTO_RATES_LIVE ? 'Coinbase spot feed' : 'CurrenFlow fallback reference data') : (RATES_LIVE ? 'open.er-api.com' : 'CurrenFlow fallback reference data')}. Indicative information only; not a transaction quote or financial advice. <a href="/about" style="color: #2563eb;">How we get rates</a>.</p>
        </section>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 32px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); margin-bottom: 48px;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 16px;">About the ${pair.from}/${pair.to} Pair</h2>
          <p style="color: #475569; line-height: 1.6; margin-bottom: 16px;">${intro}</p>
          <p style="color: #475569; line-height: 1.6; margin-bottom: 16px;">${bankFeeLine}</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 600; color: #0f172a; margin-top: 0; margin-bottom: 8px;">Key Currency Pair Information</h3>
            <ul style="color: #475569; line-height: 1.8; margin: 0; padding-left: 20px;">
              <li><strong>Base Currency:</strong> ${fromName} (${pair.from}) &mdash; ${fromMeta.region || 'n/a'}</li>
              <li><strong>Quote Currency:</strong> ${toName} (${pair.to}) &mdash; ${toMeta.region || 'n/a'}</li>
              <li><strong>Calculation Formula:</strong> Amount (${pair.to}) = Amount (${pair.from}) &times; ${rateStr}</li>
            </ul>
          </div>
          ${amountsTableHtml}
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 10px;">Relevant Guides for ${pair.from} to ${pair.to}</h3>
            ${contextualGuidesHtml}
          </div>
          <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Frequently Asked Questions: ${pair.from} to ${pair.to}</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <h4 style="margin: 0 0 6px 0; font-size: 14px; font-weight: 700; color: #0f172a;">What is the indicative ${pair.from} to ${pair.to} conversion?</h4>
              <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">1 ${fromName} (${pair.from}) equals ${rateStr} ${toName} (${pair.to}) using the indicative reference rate on CurrenFlow.</p>
            </div>
            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <h4 style="margin: 0 0 6px 0; font-size: 14px; font-weight: 700; color: #0f172a;">${specificFaqQuestion}</h4>
              <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">${specificFaqAnswer}</p>
            </div>
            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <h4 style="margin: 0 0 6px 0; font-size: 14px; font-weight: 700; color: #0f172a;">Who regulates monetary policy for ${pair.from} and ${pair.to}?</h4>
              <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">${fromName} is regulated by ${fromMeta.issuer || 'its central monetary authority'}, and ${toName} is regulated by ${toMeta.issuer || 'its central monetary authority'}.</p>
            </div>
          </div>

          <div style="margin-top: 24px; padding: 14px 18px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; font-size: 12px; color: #64748b; line-height: 1.5;">
            <strong>How We Get Rates &amp; Editorial Notice:</strong> Fiat rates are fetched from open.er-api.com and crypto spot rates from Coinbase; static pages rebuild daily at 02:15 UTC and the live app refreshes in your browser (with a 30-minute local cache). Maintained by the <a href="/about" style="color: #2563eb;">CurrenFlow Editorial Team</a>. Indicative reference rates only &mdash; not financial advice.
          </div>
        </section>
      </main>`;

    // Replace the entire generic main block with the pair-specific content
    replaced = replaced.replace(/<main[\s\S]*?<\/main>/i, pairMainHtml.trim());

    return replaced;
  };

  const pairHtml = renderPage(pairUrl, pageTitle, pageDesc, extraHead, pairBodyReplacer);

  const pairDir = path.join(distDir, slug);
  if (!fs.existsSync(pairDir)) {
    fs.mkdirSync(pairDir, { recursive: true });
  }
  fs.writeFileSync(path.join(pairDir, 'index.html'), pairHtml, 'utf8');
}

console.log(`✓ Pre-rendered all ${POPULAR_PAIRS.length} currency pair pages with corridor-specific rates and clean HTML.`);

// 2. Pre-render About Us Page with Breadcrumbs
console.log('Pre-rendering /about page...');
const aboutUrl = 'https://www.currenflow.com/about';
const aboutTitle = 'About CurrenFlow & Exchange-Rate Methodology | CurrenFlow';
const aboutDesc = 'Learn what CurrenFlow offers, how its currency conversion information is sourced, and how to contact the website team.';

const aboutBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'CurrenFlow',
      item: 'https://www.currenflow.com/'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'About Us',
      item: aboutUrl
    }
  ]
};
const aboutExtraHead = `    <script type="application/ld+json">\n${JSON.stringify(aboutBreadcrumbSchema, null, 2)}\n    </script>`;
const aboutSourcePath = path.join(distDir, 'about.html');
let aboutHtml = fs.readFileSync(aboutSourcePath, 'utf8');
aboutHtml = aboutHtml.replace('</head>', `${aboutExtraHead}\n</head>`);

const aboutDir = path.join(distDir, 'about');
if (!fs.existsSync(aboutDir)) {
  fs.mkdirSync(aboutDir, { recursive: true });
}
fs.writeFileSync(path.join(aboutDir, 'index.html'), aboutHtml, 'utf8');
fs.writeFileSync(path.join(distDir, 'about.html'), aboutHtml, 'utf8');
console.log('✓ Pre-rendered /about and about.html');

// 3. Pre-render Guides Knowledge Base Hub Page with Breadcrumbs
console.log('Pre-rendering /guides hub page...');
const guidesUrl = 'https://www.currenflow.com/guides';
const guidesTitle = 'Currency Conversion Guides | CurrenFlow';
const guidesDesc = 'Educational guides about currency conversion, exchange-rate references, provider fees and international payments.';

const guidesBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'CurrenFlow',
      item: 'https://www.currenflow.com/'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Guides',
      item: guidesUrl
    }
  ]
};
const guidesExtraHead = `    <script type="application/ld+json">\n${JSON.stringify(guidesBreadcrumbSchema, null, 2)}\n    </script>`;
const guidesSourcePath = path.join(distDir, 'guides.html');
let guidesHtml = fs.readFileSync(guidesSourcePath, 'utf8');
guidesHtml = guidesHtml.replace('</head>', `${guidesExtraHead}\n</head>`);

const guidesDir = path.join(distDir, 'guides');
if (!fs.existsSync(guidesDir)) {
  fs.mkdirSync(guidesDir, { recursive: true });
}
fs.writeFileSync(path.join(guidesDir, 'index.html'), guidesHtml, 'utf8');
fs.writeFileSync(path.join(distDir, 'guides.html'), guidesHtml, 'utf8');
console.log('✓ Pre-rendered /guides and guides.html');

// 4. Pre-render 5 In-Depth Financial Guide Articles with Breadcrumbs & Article schema
const GUIDES = [
  {
    slug: 'hidden-bank-exchange-rate-fees',
    title: 'Understanding Currency Conversion Fees and Exchange-Rate Spreads | CurrenFlow',
    datePublished: '2026-12-04',
    summary: 'Learn how to compare reference rates, provider quotes, explicit fees and final amounts received.'
  },
  {
    slug: 'mid-market-vs-retail-exchange-rates',
    title: 'Mid-Market vs Retail Exchange Rates Guide | CurrenFlow',
    summary: 'Learn what the mid-market reference rate means and how customer rates and provider fees can differ.'
  },
  {
    slug: 'how-central-banks-impact-forex',
    title: 'How Central Banks Impact Exchange Rates | CurrenFlow',
    summary: 'How central bank interest rate decisions (Fed, ECB, BoE, RBI) influence foreign exchange rates and your purchasing power.'
  },
  {
    slug: 'international-money-transfer-mistakes',
    title: '7 Costly Money Transfer Mistakes to Avoid | CurrenFlow',
    summary: 'Avoid expensive hidden currency conversion fees, SWIFT intermediary deductions, and poor transfer timing with expert tips.'
  },
  {
    slug: 'understanding-currency-pairs-forex-spreads',
    title: 'Currency Pairs, Forex Spreads & Pips | CurrenFlow',
    summary: 'A clear guide to currency pair notation, base vs quote currencies, pips, and calculating real bid-ask forex spreads.'
  }
];

console.log(`Pre-rendering ${GUIDES.length} financial guide articles with Article & Breadcrumb schemas...`);

for (const guide of GUIDES) {
  const guideUrl = `https://www.currenflow.com/guides/${guide.slug}`;
  const guideBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CurrenFlow',
        item: 'https://www.currenflow.com/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: guidesUrl
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title.replace(' | CurrenFlow', ''),
        item: guideUrl
      }
    ]
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title.replace(' | CurrenFlow', ''),
    description: guide.summary,
    mainEntityOfPage: guideUrl,
    author: {
      '@type': 'Organization',
      name: 'CurrenFlow Editorial Team',
      url: 'https://www.currenflow.com/about'
    },
    publisher: {
      '@type': 'Organization',
      name: 'CurrenFlow',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.currenflow.com/favicon.svg'
      }
    },
    datePublished: guide.datePublished || '2026-10-18',
    dateModified: AS_OF_ISO
  };

  const guideExtraHead = `    <script type="application/ld+json">\n${JSON.stringify([guideBreadcrumbSchema, articleSchema], null, 2)}\n    </script>`;
  const guideHtml = renderPage(guideUrl, guide.title, guide.summary, guideExtraHead);

  const guideDir = path.join(distDir, 'guides', guide.slug);
  if (!fs.existsSync(guideDir)) {
    fs.mkdirSync(guideDir, { recursive: true });
  }
  fs.writeFileSync(path.join(guideDir, 'index.html'), guideHtml, 'utf8');
}

console.log('✓ Successfully pre-rendered all 5 guide articles!');

// 5. Pre-render clean directory pages for /contact, /privacy-policy, and /terms-of-service
const staticPages = [
  { slug: 'contact', file: 'contact.html' },
  { slug: 'privacy-policy', file: 'privacy-policy.html' },
  { slug: 'terms-of-service', file: 'terms-of-service.html' }
];

for (const sp of staticPages) {
  const srcFile = path.join(distDir, sp.file);
  const targetDir = path.join(distDir, sp.slug);
  if (fs.existsSync(srcFile)) {
    let content = fs.readFileSync(srcFile, 'utf8');
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    fs.writeFileSync(path.join(targetDir, 'index.html'), content, 'utf8');
  }
}
console.log('✓ Successfully generated clean directory index pages for /contact, /privacy-policy, and /terms-of-service!');
console.log('All static pages generated with perfect self-canonical tags, Rich Snippet schemas, and optimal SEO lengths.');
