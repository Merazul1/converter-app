import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { loadRateHistory, renderTrendHtml } from './rate-history.js';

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
  html = html.replace(/\s*<!-- HOME_ONLY_SCHEMAS_START -->[\s\S]*?<!-- HOME_ONLY_SCHEMAS_END -->/gi, '');
  html = html.replace(/\s*<link rel="alternate" hreflang=".*?" href=".*?" \/>/gi, '');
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
  html = html.replace(/<meta property="article:modified_time" content=".*?" \/>/i, `<meta property="article:modified_time" content="${AS_OF_ISO}" />`);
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
  USD: { issuer: 'the Federal Reserve', region: 'United States', symbol: '$', subunit: '100 cents', crypto: false },
  EUR: { issuer: 'the European Central Bank', region: 'the Eurozone (20 EU countries)', symbol: '€', subunit: '100 cents', crypto: false },
  GBP: { issuer: 'the Bank of England', region: 'the United Kingdom', symbol: '£', subunit: '100 pence', crypto: false },
  JPY: { issuer: 'the Bank of Japan', region: 'Japan', symbol: '¥', subunit: '100 sen (historical)', crypto: false },
  CAD: { issuer: 'the Bank of Canada', region: 'Canada', symbol: 'CA$', subunit: '100 cents', crypto: false },
  AUD: { issuer: 'the Reserve Bank of Australia', region: 'Australia', symbol: 'A$', subunit: '100 cents', crypto: false },
  CHF: { issuer: 'the Swiss National Bank', region: 'Switzerland', symbol: 'CHF', subunit: '100 rappen', crypto: false },
  CNY: { issuer: "the People's Bank of China", region: 'mainland China', symbol: '¥', subunit: '10 jiao / 100 fen', crypto: false },
  INR: { issuer: 'the Reserve Bank of India', region: 'India', symbol: '₹', subunit: '100 paise', crypto: false },
  BDT: { issuer: 'Bangladesh Bank', region: 'Bangladesh', symbol: '৳', subunit: '100 poisha', crypto: false },
  AED: { issuer: 'the Central Bank of the UAE', region: 'the United Arab Emirates', symbol: 'د.إ', subunit: '100 fils', crypto: false },
  SAR: { issuer: 'the Saudi Central Bank (SAMA)', region: 'Saudi Arabia', symbol: '﷼', subunit: '100 halalas', crypto: false },
  SGD: { issuer: 'the Monetary Authority of Singapore', region: 'Singapore', symbol: 'S$', subunit: '100 cents', crypto: false },
  HKD: { issuer: 'the Hong Kong Monetary Authority', region: 'Hong Kong', symbol: 'HK$', subunit: '100 cents', crypto: false },
  NZD: { issuer: 'the Reserve Bank of New Zealand', region: 'New Zealand', symbol: 'NZ$', subunit: '100 cents', crypto: false },
  MXN: { issuer: 'the Bank of Mexico', region: 'Mexico', symbol: '$', subunit: '100 centavos', crypto: false },
  BRL: { issuer: 'the Central Bank of Brazil', region: 'Brazil', symbol: 'R$', subunit: '100 centavos', crypto: false },
  ZAR: { issuer: 'the South African Reserve Bank', region: 'South Africa', symbol: 'R', subunit: '100 cents', crypto: false },
  TRY: { issuer: 'the Central Bank of the Republic of Turkey', region: 'Turkey', symbol: '₺', subunit: '100 kuruş', crypto: false },
  KRW: { issuer: 'the Bank of Korea', region: 'South Korea', symbol: '₩', subunit: '100 jeon (historical)', crypto: false },
  PKR: { issuer: 'the State Bank of Pakistan', region: 'Pakistan', symbol: '₨', subunit: '100 paisa', crypto: false },
  BTC: { issuer: 'no central authority — it is a decentralized network', region: 'a global peer-to-peer network', symbol: '₿', subunit: '100,000,000 satoshis', crypto: true },
  ETH: { issuer: 'no central authority — it is a decentralized network', region: 'a global peer-to-peer network', symbol: 'Ξ', subunit: '10^18 wei', crypto: true }
};

const PAIR_CONTEXT = {
  'usd-eur': 'the most traded currency pair in the world, shaped by ECB and Federal Reserve rate differentials and by transatlantic trade and investment flows',
  'eur-usd': 'the most traded currency pair in the world (quoted as EUR/USD), where every Fed or ECB policy surprise is repriced within seconds',
  'usd-gbp': 'the pair traders call "Cable", named after the 19th-century transatlantic telegraph cable that first carried the quote between London and New York',
  'gbp-usd': 'known as "Cable", sensitive to Bank of England rate decisions, UK inflation prints and US dollar strength',
  'cad-usd': 'the inverse of the "Loonie" pair; because most Canadian goods exports go to the United States, it tracks oil prices and Bank of Canada policy closely',
  'aud-usd': 'the "Aussie", a commodity-linked pair that tends to strengthen with iron ore and coal demand and weaken when global risk appetite falls',
  'jpy-usd': 'the yen priced in dollars; the yen has historically behaved as a safe-haven currency and is shaped by the very wide gap between Bank of Japan and Fed policy',
  'aed-usd': 'effectively fixed: the dirham is pegged at 3.6725 AED per USD, so the mid-market rate barely moves and any wider retail quote is pure markup',
  'sar-usd': 'effectively fixed: the riyal is pegged at 3.75 SAR per USD by SAMA, so differences between providers come almost entirely from fees and spreads',
  'cny-usd': 'a managed pair: the yuan is allowed to move within a band around a daily PBOC reference rate, and the offshore CNH rate can differ slightly from onshore CNY',
  'usd-sgd': 'a pair where the Monetary Authority of Singapore manages the dollar against a basket of trading partners\' currencies rather than targeting a fixed USD rate',
  'usd-chf': 'a pair where the Swiss franc often strengthens in market stress because investors treat it as a safe haven, with Swiss National Bank policy as the other driver',
  'eur-chf': 'a pair watched for Swiss National Bank intervention; the SNB removed its 1.20 EUR/CHF floor in January 2015, a move that shook currency markets',
  'usd-brl': 'a pair influenced by Brazil\'s high benchmark interest rate, commodity exports and fiscal news, which can make the real notably more volatile than major currencies',
  'usd-krw': 'a pair sensitive to the global semiconductor cycle, Korean export data and foreign portfolio flows into Korean equities',
  'usd-try': 'a high-volatility pair: the lira has depreciated sharply over several years amid high inflation, so rates can move meaningfully between the time you check and the time you transfer',
  'usd-inr': 'the highest-volume remittance corridor in the world, heavily driven by NRIs, technology professionals, and students. Inflows are governed by Reserve Bank of India (RBI) guidelines, where commercial banks typically add a 2% to 3.5% hidden markup on inward wires unless negotiated or sent via digital specialist rails',
  'usd-bdt': 'a vital remittance corridor for the Bangladeshi diaspora. Inward remittances routed through formal banking channels qualify for the Bangladesh Government 2.5% cash incentive (Pranodona), making real-time rate transparency critical to maximize payouts in Taka',
  'usd-pkr': 'one of the most active expatriate transfer corridors, linked to overseas workers across North America and the GCC. Remittance efficiency depends on comparing State Bank of Pakistan (SBP) interbank rates against open-market kerb rates and utilizing Roshan Digital Accounts (RDA)',
  'usd-mxn': 'the highest-volume bilateral corridor in the Americas. Billions in remittances move monthly between the US and Mexico, where commercial bank transfer spreads and retail pickup commissions (OXXO, Elektra) frequently differ by 3% to 6%',
  'usd-cny': 'a foundational trade corridor closely tracked by global supply chains, e-commerce importers, and corporate treasuries under People\'s Bank of China (PBOC) daily reference rate fixings',
  'usd-aed': 'pegged at 3.6725 AED per USD by the Central Bank of the UAE. Because the official peg is fixed, retail fees or spreads wider than 0.25% represent pure financial intermediary markup',
  'usd-sar': 'pegged at 3.75 SAR per USD by the Saudi Central Bank (SAMA). Spreads applied by local banks and remittance outlets should be closely audited against this official fixed parity',
  'eur-gbp': 'one of the world\'s most actively traded regional currency pairs, reflecting continuous cross-Channel commerce and interest rate differentials between the ECB in Frankfurt and the Bank of England in London',
  'gbp-eur': 'heavily traded by UK travelers, expats residing in continental Europe, and cross-border businesses navigating sterling-euro fluctuations',
  'usd-cad': 'often referred to on institutional trading floors as "The Loonie", this corridor tracks North American energy exports, cross-border automotive supply chains, and Bank of Canada monetary policy',
  'usd-aud': 'known as "The Aussie", this major currency pair reflects global commodity demand (iron ore, coal, LNG), Asian trade cycles, and Reserve Bank of Australia cash rate decisions',
  'usd-jpy': 'one of the most liquid currency pairs on earth ("The Ninja"), driven by the Bank of Japan\'s monetary framework and global carry-trade dynamics',
  'usd-btc': 'tracked globally as the core pricing benchmark for Bitcoin in US dollar terms, with spot liquidity consolidated across major institutional exchanges',
  'btc-usd': 'the institutional quotation standard used by market participants and financial institutions to value Bitcoin holdings in fiat US dollars'
};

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
    console.log('✓ Loaded live BTC/ETH prices');
  }
} catch (err) {
  console.warn(`! Live crypto prices unavailable, using static benchmarks: ${err.message}`);
}

const HISTORY = await loadRateHistory(Object.keys(BENCHMARK_RATES));
const HISTORY_JSON = HISTORY ? JSON.stringify(HISTORY) : '';
if (HISTORY) fs.writeFileSync(path.join(distDir, 'rate-history.json'), HISTORY_JSON, 'utf8');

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
  if (pair.from === 'USD' && pair.to === 'PKR') {
    return `1 USD = ${rateStr} PKR: Dollar to Pakistani Rupee | CurrenFlow`;
  }
  if (pair.from === 'USD' && pair.to === 'EUR') {
    return `1 USD = ${rateStr} EUR: Live Dollar to Euro Rate | CurrenFlow`;
  }
  if (pair.from === 'USD' && pair.to === 'INR') {
    return `1 USD = ${rateStr} INR: Dollar to Indian Rupee | CurrenFlow`;
  }
  if (pair.from === 'USD' && pair.to === 'BDT') {
    return `1 USD = ${rateStr} BDT: Live Dollar to Taka Rate | CurrenFlow`;
  }
  if (pair.from === 'USD' && pair.to === 'JPY') {
    return `1 USD = ${rateStr} JPY: Live Dollar to Yen Rate | CurrenFlow`;
  }
  if (pair.from === 'USD' && pair.to === 'MXN') {
    return `1 USD = ${rateStr} MXN: Dólar a Peso Mexicano | CurrenFlow`;
  }
  if (pair.from === 'CAD' && pair.to === 'USD') {
    return `1 CAD = ${rateStr} USD: Live Canadian Dollar Rate | CurrenFlow`;
  }

  let title = pair.to === 'BTC'
    ? `${pair.from} to ${pair.to} Live: Real-Time Bitcoin Price | CurrenFlow`
    : pair.from === 'BTC'
    ? `BTC to USD: 1 BTC = ${rateStr} USD Live Price | CurrenFlow`
    : `${pair.from} to ${pair.to}: 1 ${pair.from} = ${rateStr} ${pair.to} Live Rate | CurrenFlow`;

  if (title.length > 60) {
    title = `${pair.from} to ${pair.to}: 1 ${pair.from} = ${rateStr} ${pair.to} | CurrenFlow`;
  }
  if (title.length > 60) {
    title = `${pair.from}/${pair.to}: 1 ${pair.from} = ${rateStr} ${pair.to} | CurrenFlow`;
  }
  if (title.length < 50) {
    title = `${pair.from} to ${pair.to} Today: 1 ${pair.from} = ${rateStr} ${pair.to} Rate | CurrenFlow`;
  }
  return title;
}

function getPairDesc(pair, rateStr) {
  let desc = `Live ${pair.from} to ${pair.to} exchange rate: 1 ${pair.from} = ${rateStr} ${pair.to}. Free instant currency calculator, conversion tables, and bank fee comparisons.`;
  if (desc.length > 155) {
    desc = `Live ${pair.from} to ${pair.to} rate: 1 ${pair.from} = ${rateStr} ${pair.to}. Free instant currency calculator, conversion tables, and bank fee comparisons.`;
  }
  if (desc.length > 155) {
    desc = `Live ${pair.from} to ${pair.to} rate: 1 ${pair.from} = ${rateStr} ${pair.to}. Free currency calculator, tables, and bank fee comparisons.`;
  }
  return desc;
}

const LOCALE_PAIR_SLUGS = {
  es: ['usd-to-mxn', 'usd-to-eur', 'eur-to-usd', 'usd-to-brl', 'usd-to-cad'],
  ar: ['usd-to-aed', 'usd-to-sar', 'usd-to-pkr', 'usd-to-eur', 'usd-to-gbp']
};

function buildPairHreflangs(slug) {
  const hasEs = LOCALE_PAIR_SLUGS.es.includes(slug);
  const hasAr = LOCALE_PAIR_SLUGS.ar.includes(slug);
  if (!hasEs && !hasAr) return '';
  const enUrl = `https://www.currenflow.com/${slug}`;
  const tags = [`    <link rel="alternate" hreflang="en" href="${enUrl}" />`];
  if (hasEs) tags.push(`    <link rel="alternate" hreflang="es" href="https://www.currenflow.com/es/${slug}" />`);
  if (hasAr) tags.push(`    <link rel="alternate" hreflang="ar" href="https://www.currenflow.com/ar/${slug}" />`);
  tags.push(`    <link rel="alternate" hreflang="x-default" href="${enUrl}" />`);
  return tags.join('\n');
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

  let specificFaqQuestion = `Do commercial banks charge hidden fees converting ${pair.from} to ${pair.to}?`;
  let specificFaqAnswer = `Yes, traditional retail banks typically add a 3% to 5% spread markup on foreign exchange rates. See our guide to hidden bank fees: https://www.currenflow.com/guides/hidden-bank-exchange-rate-fees`;

  if (slug === 'usd-to-pkr') {
    specificFaqQuestion = `How much is 60,000 USD in Pakistani Rupees?`;
    specificFaqAnswer = `At today's live mid-market rate of 1 USD = ${rateStr} PKR, 60,000 USD is approximately ${(60000 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} PKR.`;
  } else if (slug === 'usd-to-jpy') {
    specificFaqQuestion = `How much is 4,200 USD in Japanese Yen?`;
    specificFaqAnswer = `At today's live mid-market rate of 1 USD = ${rateStr} JPY, 4,200 USD is approximately ${(4200 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} JPY.`;
  } else if (slug === 'usd-to-inr') {
    specificFaqQuestion = `How much is 1,000 USD in Indian Rupees?`;
    specificFaqAnswer = `At today's live mid-market rate of 1 USD = ${rateStr} INR, 1,000 USD is approximately ${(1000 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} INR.`;
  } else if (slug === 'usd-to-bdt') {
    specificFaqQuestion = `How much is 100 USD in Bangladeshi Taka (BDT)?`;
    specificFaqAnswer = `At today's live mid-market rate of 1 USD = ${rateStr} BDT, 100 USD is approximately ${(100 * estRate).toLocaleString('en-US', { maximumFractionDigits: 0 })} BDT.`;
  } else if (slug === 'usd-to-mxn') {
    specificFaqQuestion = `¿Cuánto es 1 dólar a pesos mexicanos hoy?`;
    specificFaqAnswer = `1 USD equivale a ${rateStr} MXN (pesos mexicanos) al tipo de cambio interbancario en tiempo real en CurrenFlow con cero comisiones ocultas.`;
  } else if (isCryptoPair) {
    specificFaqQuestion = `Does the ${pair.from}/${pair.to} price vary across exchanges?`;
    specificFaqAnswer = `Yes — because cryptocurrency trading is fragmented across decentralized order books, the quoted rate can differ slightly by venue. CurrenFlow provides a real-time consolidated mid-market benchmark price.`;
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is 1 ${pair.from} to ${pair.to} today?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `1 ${fromName} (${pair.from}) equals ${rateStr} ${toName} (${pair.to}) at the live interbank mid-market exchange rate.`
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

  const pairHreflangs = buildPairHreflangs(slug);
  const extraHead = (pairHreflangs ? `${pairHreflangs}\n` : '') + `    <script type="application/ld+json">\n${JSON.stringify([breadcrumbsSchema, faqSchema, webAppSchema, webPageSchema], null, 2)}\n    </script>` + (HISTORY_JSON ? `\n    <script id="rate-history" type="application/json">${HISTORY_JSON}</script>` : '');

  // Custom body replacer for static crawler fallback: strips homepage boilerplate and outputs pure pair content
  const pairBodyReplacer = (rawHtml) => {
    let replaced = rawHtml;

    const contextLine = PAIR_CONTEXT[`${pair.from.toLowerCase()}-${pair.to.toLowerCase()}`]; // keys are 'usd-pkr', slug is 'usd-to-pkr'
    const intro = contextLine
      ? `${pair.from}/${pair.to} is ${contextLine}. ${fromName} is issued by ${fromMeta.issuer || 'its national authority'}; ${toName} is issued by ${toMeta.issuer || 'its national authority'}.`
      : `${fromName} is issued by ${fromMeta.issuer || 'its national authority'} (${fromMeta.region || pair.from}), while ${toName} is issued by ${toMeta.issuer || 'its national authority'} (${toMeta.region || pair.to}).`;

    const bankFeeLine = isCryptoPair
      ? `Crypto exchanges typically widen the spread around ${pair.from}/${pair.to} rather than charging a flat fee, so the quoted price often already includes a 1%–3% spread before withdrawal costs.`
      : `When converting funds between ${fromMeta.region || fromName} and ${toMeta.region || toName}, high-street commercial banks routinely add a 3% to 5% retail markup on top of the mid-market rate. Review our <a href="/guides/hidden-bank-exchange-rate-fees" style="color: #2563eb; font-weight: 600; text-decoration: underline;">guide to hidden bank fees</a> to see how retail quotes compare to the true interbank baseline.`;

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
      const bankVal = conv * 0.965;
      const saveVal = conv - bankVal;
      const toCrypto = (CURRENCY_META[pair.to] || {}).crypto;
      const fromCrypto = (CURRENCY_META[pair.from] || {}).crypto;
      return `
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 12px; font-weight: 600; color: #1e293b;">${formatNum(amt, fromCrypto)} ${pair.from}</td>
                  <td style="padding: 10px 12px; color: #2563eb; font-weight: 700;">${formatNum(conv, toCrypto)} ${pair.to}</td>
                  <td style="padding: 10px 12px; color: #64748b;">${formatNum(bankVal, toCrypto)} ${pair.to}</td>
                  <td style="padding: 10px 12px; color: #16a34a; font-weight: 600;">+${formatNum(saveVal, toCrypto)} ${pair.to}</td>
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
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 6px;">Convert ${fromName} to ${toName} &mdash; Popular Amounts &amp; Bank Fee Comparison</h3>
            <p style="color: #64748b; font-size: 13px; margin-top: 0; margin-bottom: 14px;">Live mid-market totals compared against a typical 3.5% retail bank currency spread.</p>
            <div style="overflow-x: auto;">
              <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
                <thead>
                  <tr style="border-bottom: 2px solid #e2e8f0; color: #475569; background: #f8fafc;">
                    <th style="padding: 10px 12px;">Amount (${pair.from})</th>
                    <th style="padding: 10px 12px;">CurrenFlow Live Mid-Market</th>
                    <th style="padding: 10px 12px;">Typical Bank Rate (~3.5% spread)</th>
                    <th style="padding: 10px 12px;">Estimated Savings</th>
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
            <li><a href="/guides/bank-exchange-rates-vs-mid-market" style="color: #2563eb; font-weight: 600;">Bank Exchange Rates vs. Mid-Market</a> &mdash; How to measure your bank&apos;s TT card spread on ${pair.from}/${pair.to}.</li>
            <li><a href="/guides/hidden-bank-exchange-rate-fees" style="color: #2563eb; font-weight: 600;">How Commercial Banks Hide 3%&ndash;5% Markup Fees</a> &mdash; Real ${pair.from}/${pair.to} spread math and how to spot it.</li>
            <li><a href="/guides/how-central-banks-impact-forex" style="color: #2563eb; font-weight: 600;">How Central Banks (${fromMeta.issuer || 'Fed'} &amp; ${toMeta.issuer || 'Central Banks'}) Impact Rates</a> &mdash; Interest rates and inflation drivers.</li>
            <li><a href="/guides/international-money-transfer-mistakes" style="color: #2563eb; font-weight: 600;">7 Costly Money Transfer Mistakes to Avoid</a> &mdash; Dynamic Currency Conversion, weekend spreads, and SWIFT fees.</li>
          </ul>`;

    const invRateStr = getRateStr({ from: pair.to, to: pair.from }, inverseRate);
    const relatedPairLinks = POPULAR_PAIRS
      .filter((op) => `${op.from}-${op.to}` !== `${pair.from}-${pair.to}` && (op.from === pair.from || op.to === pair.to || op.from === pair.to))
      .slice(0, 6)
      .map((op) => {
        const oSlug = `${op.from.toLowerCase()}-to-${op.to.toLowerCase()}`;
        return `<a href="/${oSlug}" style="padding: 8px 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; color: #2563eb; font-weight: 600; text-decoration: none; font-size: 13px;">${op.from} to ${op.to}</a>`;
      }).join('');

    // Links to translated versions (2nd internal inlink for /es and /ar pages)
    const langBtn = 'padding: 8px 12px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; color: #1d4ed8; font-weight: 600; text-decoration: none; font-size: 13px;';
    const langLinks = [];
    if (LOCALE_PAIR_SLUGS.es.includes(slug)) langLinks.push(`<a href="/es/${slug}" hreflang="es" lang="es" style="${langBtn}">Español (${pair.from}/${pair.to})</a>`);
    if (LOCALE_PAIR_SLUGS.ar.includes(slug)) langLinks.push(`<a href="/ar/${slug}" hreflang="ar" lang="ar" style="${langBtn}">العربية (${pair.from}/${pair.to})</a>`);
    const langLinksHtml = langLinks.length ? `<div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;"><h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 10px;">Also available in</h3><div style="display: flex; flex-wrap: wrap; gap: 8px;">${langLinks.join('')}</div></div>` : '';

    const pairMainHtml = `
      <main style="max-width: 1000px; margin: 40px auto; padding: 0 16px; font-family: system-ui, -apple-system, sans-serif;">
        <nav aria-label="Breadcrumb" style="font-size: 13px; color: #64748b; margin-bottom: 20px;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &rsaquo;
          <a href="/#popular-pairs" style="color: #2563eb; text-decoration: none;">Converter</a> &rsaquo;
          <span style="color: #0f172a; font-weight: 600;">${pair.from} to ${pair.to}</span>
        </nav>

        <section style="text-align: center; margin-bottom: 48px;">
          <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; line-height: 1.25; margin-bottom: 16px;">${pair.from} to ${pair.to}: 1 ${pair.from} = ${rateStr} ${pair.to} Live Rate</h1>
          <p style="font-size: 1.125rem; color: #475569; max-width: 720px; margin: 0 auto; line-height: 1.6;">Convert ${fromName} to ${toName} (${pair.from} to ${pair.to}) at today&apos;s live mid-market exchange rate of 1 ${pair.from} = ${rateStr} ${pair.to}. Instant currency calculator, reverse conversion table, and bank fee comparisons.</p>
        </section>

        <section id="quick-answer" style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 16px; padding: 20px 24px; margin-bottom: 32px;">
          <p style="margin: 0 0 8px 0; font-size: 1.125rem; color: #0f172a;"><strong>1 ${pair.from} = ${rateStr} ${pair.to}</strong> &mdash; ${RATES_LIVE ? `mid-market rate as of <time datetime="${AS_OF_ISO}">${AS_OF_HUMAN}</time>` : 'indicative mid-market rate; use the live converter for the current figure'}.</p>
          <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.6;">${isCryptoPair ? 'Prices vary slightly between exchanges and include spreads at withdrawal.' : 'Banks and transfer providers typically quote 1%&ndash;5% worse than this rate.'} Source: ${RATES_LIVE ? (isCryptoPair ? 'Coinbase spot feed' : 'open.er-api.com') : 'CurrenFlow benchmark data'}. Indicative rates only; not financial advice. <a href="/about" style="color: #2563eb;">How we get rates</a>.</p>
        </section>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 32px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); margin-bottom: 48px;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 16px;">About the ${pair.from}/${pair.to} Pair</h2>
          <p style="color: #475569; line-height: 1.6; margin-bottom: 16px;">${intro}</p>
          <p style="color: #475569; line-height: 1.6; margin-bottom: 16px;">${bankFeeLine}</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 600; color: #0f172a; margin-top: 0; margin-bottom: 8px;">Currency Profiles &amp; Key ${pair.from}/${pair.to} Information</h3>
            <ul style="color: #475569; line-height: 1.8; margin: 0; padding-left: 20px;">
              <li><strong>Base Currency:</strong> ${fromName} (Code: ${pair.from}, Symbol: ${fromMeta.symbol || pair.from}, 1 ${pair.from} = ${fromMeta.subunit || '100 subunits'}) &mdash; Used in ${fromMeta.region || 'n/a'}</li>
              <li><strong>Quote Currency:</strong> ${toName} (Code: ${pair.to}, Symbol: ${toMeta.symbol || pair.to}, 1 ${pair.to} = ${toMeta.subunit || '100 subunits'}) &mdash; Used in ${toMeta.region || 'n/a'}</li>
              <li><strong>Conversion &amp; Inverse Formula:</strong> Amount (${pair.to}) = Amount (${pair.from}) &times; ${rateStr} &nbsp;|&nbsp; Inverse rate: 1 ${pair.to} = ${invRateStr} ${pair.from}</li>
            </ul>
          </div>
          ${amountsTableHtml}
          ${renderTrendHtml(pair, HISTORY)}
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 10px;">How ${pair.from} to ${pair.to} Conversion Works &amp; What Moves the Rate</h3>
            <p style="color: #475569; font-size: 14px; line-height: 1.65; margin: 0 0 10px 0;">
              ${isCryptoPair
                ? `The ${pair.from}/${pair.to} price reflects supply and demand across global spot exchanges, liquidity depth, and macro risk sentiment.`
                : `The ${pair.from}/${pair.to} exchange rate moves continuously based on interest-rate decisions by ${fromMeta.issuer || 'the base central bank'} and ${toMeta.issuer || 'the quote central bank'}, inflation data, and cross-border trade and remittance flows.`}
            </p>
            <p style="color: #475569; font-size: 14px; line-height: 1.65; margin: 0;">
              ${isCryptoPair
                ? `When converting ${pair.from} to ${pair.to} for personal transfers or accounting records, compare spot execution prices, network fees, and withdrawal spreads across venues.`
                : `Whether you are scheduling international money transfers (one-off or bulk business payments), checking IBAN/SWIFT wire costs, or reconciling invoices in an ERP or accounting system, compare your provider&apos;s margins, fees, and estimated delivery times against the ${pair.from}/${pair.to} mid-market benchmark above.`}
            </p>
          </div>
          ${langLinksHtml}
          ${relatedPairLinks ? `<div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 10px;">Popular ${pair.from} &amp; Related Currency Pairings</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">${relatedPairLinks}</div>
          </div>` : ''}
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 10px;">Relevant Guides for ${pair.from} to ${pair.to}</h3>
            ${contextualGuidesHtml}
          </div>
          ${slug === 'usd-to-inr' ? `<div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <h2 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 8px;">Which Website Provides Accurate USD to INR Conversion Rates?</h2>
            <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.6;">CurrenFlow provides live, accurate USD to INR mid-market conversion rates sourced from global interbank feeds via <code>open.er-api.com</code>, matching the Reserve Bank of India (RBI) reference benchmark without retail bank markups. Use our free, no-registration calculator above to compare true interbank INR payouts against commercial bank TT Buying rates (SBI, HDFC, ICICI) before transferring.</p>
          </div>` : ''}
          <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Frequently Asked Questions: ${pair.from} to ${pair.to}</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <h2 style="margin: 0 0 6px 0; font-size: 15px; font-weight: 700; color: #0f172a;">What is 1 ${pair.from} to ${pair.to} today?</h2>
              <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">1 ${fromName} (${pair.from}) equals ${rateStr} ${toName} (${pair.to}) at the live interbank mid-market exchange rate on CurrenFlow.</p>
            </div>
            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <h2 style="margin: 0 0 6px 0; font-size: 15px; font-weight: 700; color: #0f172a;">${specificFaqQuestion}</h2>
              <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">${specificFaqAnswer}</p>
            </div>
            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <h2 style="margin: 0 0 6px 0; font-size: 15px; font-weight: 700; color: #0f172a;">Who regulates monetary policy for ${pair.from} and ${pair.to}?</h2>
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
const aboutTitle = 'About CurrenFlow - Exchange Rate Methodology & Mission';
const aboutDesc = 'CurrenFlow provides transparent mid-market exchange rates, central bank methodology, and free consumer-first currency conversion tools.';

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
const aboutWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${aboutUrl}#webpage`,
  url: aboutUrl,
  name: aboutTitle,
  description: aboutDesc,
  datePublished: '2026-01-01T00:00:00Z',
  dateModified: AS_OF_ISO,
  publisher: { '@id': 'https://www.currenflow.com/#organization' }
};
const aboutExtraHead = `    <script type="application/ld+json">\n${JSON.stringify([aboutBreadcrumbSchema, aboutWebPageSchema], null, 2)}\n    </script>`;
const aboutSourcePath = path.resolve(__dirname, '../public/about.html');
const aboutSourceHtml = fs.readFileSync(aboutSourcePath, 'utf8');
const aboutMainMatch = aboutSourceHtml.match(/<div class="container">([\s\S]*?)<\/div>\s*\n\s*<footer>/i);
const aboutMainHtml = aboutMainMatch
  ? `<main style="max-width: 860px; margin: 40px auto; padding: 36px 28px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 24px; font-family: system-ui, -apple-system, sans-serif; line-height: 1.65; color: #334155;">${aboutMainMatch[1]
      .replace(/<a href="\/" class="back">[\s\S]*?<\/a>/i, '<nav aria-label="Breadcrumb" style="font-size: 13px; color: #64748b; margin-bottom: 20px;"><a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &rsaquo; <span style="color: #0f172a; font-weight: 600;">About Us</span></nav>')
      .replace(/class="badge"/g, 'style="display: inline-block; background: #eff6ff; color: #1d4ed8; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; border: 1px solid #bfdbfe;"')
      .replace(/class="grid"/g, 'style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin: 20px 0;"')
      .replace(/class="card"/g, 'style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px;"')
      .replace(/class="card-title"/g, 'style="font-weight: 700; color: #0f172a; margin-bottom: 6px; font-size: 15px;"')
      .replace(/class="card-text"/g, 'style="font-size: 14px; color: #64748b; margin: 0;"')
      .replace(/class="highlight-box"/g, 'style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 16px; padding: 24px; margin: 24px 0;"')
    }</main>`
  : `<main style="max-width: 860px; margin: 40px auto; padding: 24px;"><h1>About CurrenFlow &amp; Our Data Methodology</h1><p>${escapeHtml(aboutDesc)}</p></main>`;
const aboutHtml = renderPage(aboutUrl, aboutTitle, aboutDesc, aboutExtraHead, (html) =>
  html.replace(/<main[\s\S]*?<\/main>/i, aboutMainHtml)
);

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
const guidesTitle = 'Forex & Currency Transfer Guides - Save Fees | CurrenFlow';
const guidesDesc = 'Expert foreign exchange guides: avoid hidden commercial bank markups, understand central bank rates, and save on global transfers.';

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
const guidesWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${guidesUrl}#webpage`,
  url: guidesUrl,
  name: guidesTitle,
  description: guidesDesc,
  datePublished: '2026-10-18T00:00:00Z',
  dateModified: AS_OF_ISO,
  publisher: { '@id': 'https://www.currenflow.com/#organization' }
};
function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const guidesBaseJson = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../src/data/guidesData.json'), 'utf8')
);
const completeTransferGuideJson = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../src/data/completeTransferGuide.json'), 'utf8')
);
const ALL_GUIDES = [...guidesBaseJson, completeTransferGuideJson];

function buildGuidesHubMain() {
  const cards = ALL_GUIDES.map((g) => `
          <article style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; color: #64748b; margin-bottom: 10px;">
                <span style="font-weight: 700; color: #1d4ed8;">${escapeHtml(g.category)}</span>
                <span>${escapeHtml(g.readTime)}</span>
              </div>
              <h2 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin: 0 0 10px 0; line-height: 1.35;">
                <a href="/guides/${escapeHtml(g.slug)}" style="color: #0f172a; text-decoration: none;">${escapeHtml(g.title)}</a>
              </h2>
              <p style="font-size: 14px; color: #475569; line-height: 1.6; margin: 0 0 16px 0;">${escapeHtml(g.summary)}</p>
            </div>
            <div style="font-size: 13px; border-top: 1px solid #f1f5f9; padding-top: 12px; display: flex; justify-content: space-between;">
              <span style="color: #64748b;">By ${escapeHtml(g.author)}</span>
              <a href="/guides/${escapeHtml(g.slug)}" style="color: #2563eb; font-weight: 700; text-decoration: none;">Read Guide &rarr;</a>
            </div>
          </article>`).join('');

  return `<main style="max-width: 1100px; margin: 40px auto; padding: 0 16px; font-family: system-ui, -apple-system, sans-serif;">
        <nav aria-label="Breadcrumb" style="font-size: 13px; color: #64748b; margin-bottom: 20px;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &rsaquo;
          <span style="color: #0f172a; font-weight: 600;">Guides</span>
        </nav>
        <section style="text-align: center; margin-bottom: 40px;">
          <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; line-height: 1.25; margin-bottom: 14px;">Foreign Exchange &amp; International Transfer Guides</h1>
          <p style="font-size: 1.05rem; color: #475569; max-width: 720px; margin: 0 auto; line-height: 1.6;">Practical, in-depth resources explaining how exchange rates work, payment rails, corridor regulations, and how to avoid hidden commercial bank markups.</p>
        </section>
        <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 20px; margin-bottom: 40px;">${cards}
        </section>
        <section style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 18px; padding: 24px; text-align: center;">
          <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 8px;">Check Today&apos;s Live Mid-Market Exchange Rates</h2>
          <p style="color: #475569; margin: 0 0 16px 0;">Benchmark your bank or transfer quote against 160+ world currencies on CurrenFlow with zero registration.</p>
          <a href="/" style="display: inline-block; padding: 10px 20px; background: #2563eb; color: #ffffff; border-radius: 10px; font-weight: 700; text-decoration: none;">Launch Live Converter</a>
        </section>
      </main>`;
}

function buildGuideArticleMain(g) {
  const takeawaysHtml = (g.keyTakeaways || [])
    .map((item) => `<li style="margin-bottom: 8px; line-height: 1.6;">${escapeHtml(item)}</li>`)
    .join('');

  const sectionsHtml = (g.content || []).map((sec) => {
    const paras = (sec.paragraphs || [])
      .map((p) => `<p style="color: #334155; font-size: 15px; line-height: 1.75; margin: 0 0 14px 0;">${escapeHtml(p)}</p>`)
      .join('');
    let calloutHtml = '';
    if (sec.callout) {
      const bg = sec.callout.type === 'warning' ? '#fffbeb' : sec.callout.type === 'tip' ? '#ecfdf5' : '#eff6ff';
      const brd = sec.callout.type === 'warning' ? '#fde68a' : sec.callout.type === 'tip' ? '#a7f3d0' : '#bfdbfe';
      calloutHtml = `<div style="background: ${bg}; border: 1px solid ${brd}; border-radius: 12px; padding: 16px 20px; margin: 18px 0;">
            <strong style="display: block; color: #0f172a; margin-bottom: 4px; font-size: 14px;">${escapeHtml(sec.callout.title)}</strong>
            <p style="margin: 0; color: #334155; font-size: 14px; line-height: 1.6;">${escapeHtml(sec.callout.text)}</p>
          </div>`;
    }
    let tableHtml = '';
    if (sec.table) {
      const ths = sec.table.headers
        .map((h) => `<th style="padding: 10px 12px; border-bottom: 2px solid #cbd5e1; background: #f8fafc; color: #0f172a; text-align: left; font-size: 13px;">${escapeHtml(h)}</th>`)
        .join('');
      const trs = sec.table.rows
        .map((row) => `<tr>${row.map((cell) => `<td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #334155; font-size: 13px; line-height: 1.5;">${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('');
      tableHtml = `<div style="overflow-x: auto; margin: 18px 0;"><table style="width: 100%; border-collapse: collapse;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    }
    return `<section style="margin-bottom: 32px;">
          <h2 style="font-size: 1.45rem; font-weight: 800; color: #0f172a; margin: 0 0 12px 0; line-height: 1.3;">${escapeHtml(sec.heading)}</h2>
          ${paras}${calloutHtml}${tableHtml}
        </section>`;
  }).join('');

  const faqHtml = (g.faq && g.faq.length)
    ? `<section style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; margin-bottom: 32px;">
          <h2 style="font-size: 1.4rem; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Frequently Asked Questions</h2>
          ${g.faq.map((f) => `<div style="margin-bottom: 16px;">
            <h3 style="font-size: 1rem; font-weight: 700; color: #0f172a; margin: 0 0 6px 0;">${escapeHtml(f.question)}</h3>
            <p style="margin: 0; font-size: 14px; color: #475569; line-height: 1.65;">${escapeHtml(f.answer)}</p>
          </div>`).join('')}
        </section>`
    : '';

  const relatedLinks = ALL_GUIDES.filter((o) => o.slug !== g.slug)
    .slice(0, 4)
    .map((o) => `<li><a href="/guides/${escapeHtml(o.slug)}" style="color: #2563eb; font-weight: 600; text-decoration: none;">${escapeHtml(o.seoTitle || o.title)}</a></li>`)
    .join('');

  return `<main style="max-width: 860px; margin: 40px auto; padding: 0 16px; font-family: system-ui, -apple-system, sans-serif;">
        <nav aria-label="Breadcrumb" style="font-size: 13px; color: #64748b; margin-bottom: 20px;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &rsaquo;
          <a href="/guides" style="color: #2563eb; text-decoration: none;">Guides</a> &rsaquo;
          <span style="color: #0f172a; font-weight: 600;">${escapeHtml(g.seoTitle || g.title)}</span>
        </nav>
        <article style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 36px 28px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04);">
          <header style="margin-bottom: 28px; border-bottom: 1px solid #e2e8f0; padding-bottom: 20px;">
            <div style="font-size: 12px; font-weight: 700; color: #1d4ed8; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 10px;">${escapeHtml(g.category)} &bull; ${escapeHtml(g.readTime)}</div>
            <h1 style="font-size: 2rem; font-weight: 800; color: #0f172a; line-height: 1.25; margin: 0 0 14px 0;">${escapeHtml(g.title)}</h1>
            <p style="font-size: 1.05rem; color: #475569; line-height: 1.6; margin: 0 0 14px 0;">${escapeHtml(g.subtitle)}</p>
            <div style="font-size: 13px; color: #64748b;">By <strong>${escapeHtml(g.author)}</strong> (${escapeHtml(g.authorRole)}) &bull; Updated <time datetime="${AS_OF_ISO}">${escapeHtml(g.date)}</time></div>
          </header>
          ${takeawaysHtml ? `<section style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 14px; padding: 20px 24px; margin-bottom: 32px;">
            <h2 style="font-size: 1.1rem; font-weight: 800; color: #0f172a; margin: 0 0 10px 0;">Key Takeaways</h2>
            <ul style="margin: 0; padding-left: 20px; color: #1e293b; font-size: 14px;">${takeawaysHtml}</ul>
          </section>` : ''}
          ${sectionsHtml}
          ${faqHtml}
          <section style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px 24px; margin-bottom: 24px;">
            <h2 style="font-size: 1.1rem; font-weight: 800; color: #0f172a; margin: 0 0 10px 0;">Related Guides &amp; Live Converters</h2>
            <ul style="margin: 0 0 14px 0; padding-left: 20px; line-height: 1.8; font-size: 14px;">${relatedLinks}</ul>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; font-size: 13px;">
              <a href="/usd-to-eur" style="padding: 6px 12px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; color: #2563eb; font-weight: 600; text-decoration: none;">USD to EUR</a>
              <a href="/usd-to-inr" style="padding: 6px 12px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; color: #2563eb; font-weight: 600; text-decoration: none;">USD to INR</a>
              <a href="/usd-to-pkr" style="padding: 6px 12px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; color: #2563eb; font-weight: 600; text-decoration: none;">USD to PKR</a>
              <a href="/usd-to-bdt" style="padding: 6px 12px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; color: #2563eb; font-weight: 600; text-decoration: none;">USD to BDT</a>
              <a href="/usd-to-aed" style="padding: 6px 12px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; color: #2563eb; font-weight: 600; text-decoration: none;">USD to AED</a>
            </div>
          </section>
          <p style="font-size: 12px; color: #64748b; line-height: 1.5; margin: 0;">Editorial Notice: Rates on CurrenFlow are indicative mid-market benchmarks from open.er-api.com and Coinbase. Informational only — not financial, legal, or tax advice. See our <a href="/about" style="color: #2563eb;">About &amp; Methodology page</a>.</p>
        </article>
      </main>`;
}

const guidesExtraHead = `    <script type="application/ld+json">\n${JSON.stringify([guidesBreadcrumbSchema, guidesWebPageSchema], null, 2)}\n    </script>`;
const guidesHtml = renderPage(
  guidesUrl,
  guidesTitle,
  guidesDesc,
  guidesExtraHead,
  (rawHtml) => rawHtml.replace(/<main[\s\S]*?<\/main>/i, buildGuidesHubMain())
);

const guidesDir = path.join(distDir, 'guides');
if (!fs.existsSync(guidesDir)) {
  fs.mkdirSync(guidesDir, { recursive: true });
}
fs.writeFileSync(path.join(guidesDir, 'index.html'), guidesHtml, 'utf8');
fs.writeFileSync(path.join(distDir, 'guides.html'), guidesHtml, 'utf8');
console.log('Pre-rendered /guides and guides.html with full guide hub HTML.');

// 4. Pre-render all financial guide articles from src/data/guidesData.json + completeTransferGuide.json
console.log(`Pre-rendering ${ALL_GUIDES.length} financial guide articles with full HTML, Article, Breadcrumb & FAQ schemas...`);

for (const guide of ALL_GUIDES) {
  const guideUrl = `https://www.currenflow.com/guides/${guide.slug}`;
  const fullTitle = `${guide.seoTitle || guide.title} | CurrenFlow`;
  const guideTitle = fullTitle.length <= 60 ? fullTitle : fullTitle.slice(0, 57) + '...';
  const headline = guide.seoTitle || guide.title;

  const guideBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'CurrenFlow', item: 'https://www.currenflow.com/' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: guidesUrl },
      { '@type': 'ListItem', position: 3, name: headline, item: guideUrl }
    ]
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.summary,
    mainEntityOfPage: guideUrl,
    author: {
      '@type': 'Person',
      name: guide.author || 'CurrenFlow Editorial Team',
      url: 'https://www.currenflow.com/about'
    },
    publisher: {
      '@type': 'Organization',
      name: 'CurrenFlow',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.currenflow.com/logo.png'
      }
    },
    datePublished: guide.slug === 'complete-international-money-transfer-guide' ? '2026-12-21' : '2026-10-18',
    dateModified: AS_OF_ISO
  };

  const schemas = [guideBreadcrumbSchema, articleSchema];
  if (guide.faq && guide.faq.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    });
  }

  const guideExtraHead = `    <script type="application/ld+json">\n${JSON.stringify(schemas, null, 2)}\n    </script>`;
  const guideHtml = renderPage(
    guideUrl,
    guideTitle,
    guide.summary,
    guideExtraHead,
    (rawHtml) => rawHtml.replace(/<main[\s\S]*?<\/main>/i, buildGuideArticleMain(guide))
  );

  const guideDir = path.join(distDir, 'guides', guide.slug);
  if (!fs.existsSync(guideDir)) {
    fs.mkdirSync(guideDir, { recursive: true });
  }
  fs.writeFileSync(path.join(guideDir, 'index.html'), guideHtml, 'utf8');
}

console.log(`Successfully pre-rendered all ${ALL_GUIDES.length} guide articles with full HTML body!`);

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

// 6. Pre-render Spanish (/es) and Arabic (/ar) localized hubs and top pairs
const LOCALE_CONFIG = {
  es: {
    langAttr: 'lang="es"',
    homeTitle: 'Conversor de Divisas en Vivo y Tipos de Cambio | CurrenFlow',
    homeDesc: 'Convierte más de 160 monedas al tipo de cambio interbancario en vivo. Calculadora gratuita, tablas de conversión y tendencias de 13 semanas.',
    homeH1: 'Conversor de Divisas en Tiempo Real',
    homeIntro: 'Consulta el tipo de cambio interbancario indicativo sin comisiones ocultas. Datos actualizados diariamente desde open.er-api.com.',
    names: { USD: 'Dólar Estadounidense', EUR: 'Euro', MXN: 'Peso Mexicano', BRL: 'Real Brasileño', CAD: 'Dólar Canadiense', GBP: 'Libra Esterlina' },
    pairs: [
      { from: 'USD', to: 'MXN', titleFn: (r) => `1 USD = ${r} MXN: Dólar a Peso Mexicano Hoy | CurrenFlow` },
      { from: 'USD', to: 'EUR', titleFn: (r) => `1 USD = ${r} EUR: Dólar a Euro Hoy | CurrenFlow` },
      { from: 'EUR', to: 'USD', titleFn: (r) => `1 EUR = ${r} USD: Euro a Dólar Hoy | CurrenFlow` },
      { from: 'USD', to: 'BRL', titleFn: (r) => `1 USD = ${r} BRL: Dólar a Real Brasileño | CurrenFlow` },
      { from: 'USD', to: 'CAD', titleFn: (r) => `1 USD = ${r} CAD: Dólar a Dólar Canadiense | CurrenFlow` }
    ]
  },
  ar: {
    langAttr: 'lang="ar" dir="rtl"',
    homeTitle: 'محول العملات المباشر وأسعار الصرف | CurrenFlow',
    homeDesc: 'حوّل أكثر من 160 عملة عالمية بأسعار الصرف المرجعية المباشرة. حاسبة مجانية، جداول تحويل، ومقارنة رسوم البنوك.',
    homeH1: 'محول العملات المباشر وأسعار الصرف',
    homeIntro: 'احصل على أسعار الصرف المرجعية دون هوامش بنكية مخفية. يتم تحديث البيانات يومياً عبر open.er-api.com.',
    names: { USD: 'الدولار الأمريكي', AED: 'الدرهم الإماراتي', SAR: 'الريال السعودي', PKR: 'الروبية الباكستانية', EUR: 'اليورو', GBP: 'الجنيه الإسترليني' },
    pairs: [
      { from: 'USD', to: 'AED', titleFn: (r) => `1 USD = ${r} AED: الدولار إلى الدرهم الإماراتي | CurrenFlow` },
      { from: 'USD', to: 'SAR', titleFn: (r) => `1 USD = ${r} SAR: الدولار إلى الريال السعودي | CurrenFlow` },
      { from: 'USD', to: 'PKR', titleFn: (r) => `1 USD = ${r} PKR: الدولار للروبية الباكستانية | CurrenFlow` },
      { from: 'USD', to: 'EUR', titleFn: (r) => `1 USD = ${r} EUR: سعر الدولار مقابل اليورو | CurrenFlow` },
      { from: 'USD', to: 'GBP', titleFn: (r) => `1 USD = ${r} GBP: الدولار إلى الجنيه الإسترليني | CurrenFlow` }
    ]
  }
};

for (const [loc, cfg] of Object.entries(LOCALE_CONFIG)) {
  const isAr = loc === 'ar';
  const hubUrl = `https://www.currenflow.com/${loc}`;
  const hubHreflangs = `    <link rel="alternate" hreflang="en" href="https://www.currenflow.com/" />\n    <link rel="alternate" hreflang="es" href="https://www.currenflow.com/es" />\n    <link rel="alternate" hreflang="ar" href="https://www.currenflow.com/ar" />\n    <link rel="alternate" hreflang="x-default" href="https://www.currenflow.com/" />`;
  const hubLinks = cfg.pairs.map((p) => {
    const slug = `${p.from.toLowerCase()}-to-${p.to.toLowerCase()}`;
    const r = getRateStr(p, (BENCHMARK_RATES[p.to] || 1) / (BENCHMARK_RATES[p.from] || 1));
    return `<div style="padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;"><a href="/${loc}/${slug}" style="color:#2563eb;font-weight:700;text-decoration:none;">${p.from} &rarr; ${p.to} (1 ${p.from} = ${r} ${p.to})</a><div style="font-size:12px;color:#64748b;margin-top:4px;">${cfg.names[p.from] || p.from} &rarr; ${cfg.names[p.to] || p.to}</div></div>`;
  }).join('');

  const hubWebPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${hubUrl}#webpage`,
    url: hubUrl,
    name: cfg.homeTitle,
    description: cfg.homeDesc,
    inLanguage: loc,
    datePublished: '2026-10-18T00:00:00Z',
    dateModified: AS_OF_ISO,
    publisher: { '@id': 'https://www.currenflow.com/#organization' }
  };
  const hubBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'CurrenFlow', item: 'https://www.currenflow.com/' },
      { '@type': 'ListItem', position: 2, name: loc.toUpperCase(), item: hubUrl }
    ]
  };
  const hubExtraHead = `${hubHreflangs}\n    <script type="application/ld+json">\n${JSON.stringify([hubBreadcrumbSchema, hubWebPageSchema], null, 2)}\n    </script>`;

  let hubHtml = renderPage(hubUrl, cfg.homeTitle, cfg.homeDesc, hubExtraHead, (html) => {
    return html.replace(/<main[\s\S]*?<\/main>/i, `
      <main style="max-width:1000px;margin:40px auto;padding:0 16px;font-family:system-ui,-apple-system,sans-serif;">
        <section style="text-align:center;margin-bottom:36px;">
          <h1 style="font-size:2.1rem;font-weight:800;color:#0f172a;margin-bottom:14px;">${cfg.homeH1}</h1>
          <p style="font-size:1.05rem;color:#475569;max-width:720px;margin:0 auto;line-height:1.6;">${cfg.homeIntro}</p>
        </section>
        <section style="background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:28px;margin-bottom:32px;">
          <h2 style="font-size:1.35rem;font-weight:700;color:#0f172a;margin-top:0;margin-bottom:16px;">${isAr ? 'أزواج العملات الشائعة' : 'Pares de Divisas Populares'}</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">${hubLinks}</div>
        </section>
      </main>`.trim());
  }).replace(/<html lang="en"/i, `<html ${cfg.langAttr}`);

  const locDir = path.join(distDir, loc);
  fs.mkdirSync(locDir, { recursive: true });
  fs.writeFileSync(path.join(locDir, 'index.html'), hubHtml, 'utf8');

  for (const p of cfg.pairs) {
    const slug = `${p.from.toLowerCase()}-to-${p.to.toLowerCase()}`;
    const enUrl = `https://www.currenflow.com/${slug}`;
    const locUrl = `https://www.currenflow.com/${loc}/${slug}`;
    const estRate = (BENCHMARK_RATES[p.to] || 1) / (BENCHMARK_RATES[p.from] || 1);
    const rateStr = getRateStr(p, estRate);
    const invStr = getRateStr({ from: p.to, to: p.from }, 1 / estRate);
    const fromN = cfg.names[p.from] || CURRENCY_NAMES[p.from] || p.from;
    const toN = cfg.names[p.to] || CURRENCY_NAMES[p.to] || p.to;
    const title = p.titleFn(rateStr);
    const desc = isAr
      ? `سعر صرف ${p.from} إلى ${p.to} المباشر: 1 ${p.from} = ${rateStr} ${p.to}. حاسبة عملات مجانية، جداول تحويل، ومقارنة رسوم البنوك.`
      : `Tipo de cambio ${p.from} a ${p.to} hoy: 1 ${p.from} = ${rateStr} ${p.to}. Calculadora gratuita, tablas de conversión y comparación de bancos.`;

    const rows = [1, 5, 10, 50, 100, 500, 1000, 5000].map((amt) =>
      `<tr style="border-bottom:1px solid #f1f5f9;"><td style="padding:10px 12px;font-weight:600;">${amt.toLocaleString('en-US')} ${p.from}</td><td style="padding:10px 12px;color:#2563eb;font-weight:700;">${(amt * estRate).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${p.to}</td></tr>`
    ).join('');

    const locBreadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'CurrenFlow', item: 'https://www.currenflow.com/' },
        { '@type': 'ListItem', position: 2, name: loc.toUpperCase(), item: hubUrl },
        { '@type': 'ListItem', position: 3, name: `${p.from} / ${p.to}`, item: locUrl }
      ]
    };
    const locWebPageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${locUrl}#webpage`,
      url: locUrl,
      name: title,
      description: desc,
      inLanguage: loc,
      datePublished: '2026-10-18T00:00:00Z',
      dateModified: AS_OF_ISO,
      publisher: { '@id': 'https://www.currenflow.com/#organization' }
    };
    const locExtraHead = `${buildPairHreflangs(slug)}\n    <script type="application/ld+json">\n${JSON.stringify([locBreadcrumbSchema, locWebPageSchema], null, 2)}\n    </script>` + (HISTORY_JSON ? `\n    <script id="rate-history" type="application/json">${HISTORY_JSON}</script>` : '');

    const otherLocLinks = cfg.pairs
      .filter((op) => `${op.from.toLowerCase()}-to-${op.to.toLowerCase()}` !== slug)
      .map((op) => {
        const oSlug = `${op.from.toLowerCase()}-to-${op.to.toLowerCase()}`;
        return `<a href="/${loc}/${oSlug}" style="padding:8px 12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;color:#2563eb;font-weight:600;text-decoration:none;font-size:13px;">${op.from} &rarr; ${op.to}</a>`;
      }).join('');

    let locPairHtml = renderPage(locUrl, title, desc, locExtraHead, (html) => {
      return html.replace(/<main[\s\S]*?<\/main>/i, `
        <main style="max-width:1000px;margin:40px auto;padding:0 16px;font-family:system-ui,-apple-system,sans-serif;">
          <nav aria-label="Breadcrumb" style="font-size:13px;color:#64748b;margin-bottom:20px;">
            <a href="/${loc}" style="color:#2563eb;text-decoration:none;">${isAr ? 'الرئيسية' : 'Inicio'}</a> &rsaquo;
            <span style="color:#0f172a;font-weight:600;">${p.from} / ${p.to}</span>
          </nav>
          <section style="text-align:center;margin-bottom:36px;">
            <h1 style="font-size:2.1rem;font-weight:800;color:#0f172a;margin-bottom:14px;">${p.from} ${isAr ? 'إلى' : 'a'} ${p.to}: 1 ${p.from} = ${rateStr} ${p.to}</h1>
            <p style="font-size:1.05rem;color:#475569;max-width:720px;margin:0 auto;line-height:1.6;">${fromN} &rarr; ${toN} (${p.from}/${p.to}). ${isAr ? `1 ${p.to} = ${invStr} ${p.from}` : `1 ${p.to} = ${invStr} ${p.from}`}.</p>
          </section>
          <section id="quick-answer" style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:16px;padding:20px 24px;margin-bottom:32px;">
            <p style="margin:0 0 8px 0;font-size:1.125rem;color:#0f172a;"><strong>1 ${p.from} = ${rateStr} ${p.to}</strong> &mdash; <time datetime="${AS_OF_ISO}">${AS_OF_HUMAN}</time></p>
            <p style="margin:0;font-size:13px;color:#475569;">${isAr ? 'أسعار مرجعية عبر open.er-api.com لأغراض معلوماتية فقط وليست نصيحة مالية.' : 'Tipo de cambio indicativo vía open.er-api.com; solo informativo, no constituye asesoría financiera.'}</p>
          </section>
          <section style="background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:28px;margin-bottom:32px;">
            <h2 style="font-size:1.35rem;font-weight:700;color:#0f172a;margin-top:0;margin-bottom:14px;">${isAr ? `جدول تحويل ${p.from} إلى ${p.to}` : `Tabla de Conversión ${p.from} a ${p.to}`}</h2>
            <div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:${isAr ? 'right' : 'left'};"><thead><tr style="border-bottom:2px solid #e2e8f0;background:#f8fafc;"><th style="padding:10px 12px;">${p.from}</th><th style="padding:10px 12px;">${p.to}</th></tr></thead><tbody>${rows}</tbody></table></div>
          </section>
          ${renderTrendHtml(p, HISTORY)}
          <section style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;margin-bottom:24px;">
            <h3 style="font-size:1.05rem;font-weight:700;color:#0f172a;margin-top:0;margin-bottom:12px;">${isAr ? 'أزواج العملات الأخرى' : 'Otros Pares Populares'}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">${otherLocLinks}<a href="/${slug}" style="padding:8px 12px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;color:#1d4ed8;font-weight:600;text-decoration:none;font-size:13px;">English (${p.from}/${p.to})</a></div>
          </section>
        </main>`.trim());
    }).replace(/<html lang="en"/i, `<html ${cfg.langAttr}`);

    const locPairDir = path.join(distDir, loc, slug);
    fs.mkdirSync(locPairDir, { recursive: true });
    fs.writeFileSync(path.join(locPairDir, 'index.html'), locPairHtml, 'utf8');
  }
  console.log(`✓ Pre-rendered /${loc} hub + ${cfg.pairs.length} localized pair pages!`);
}

// 7. Stamp dist/index.html with live build-time freshness timestamp
let updatedIndex = baseHtml
  .replace(/<meta property="article:modified_time" content=".*?" \/>/i, `<meta property="article:modified_time" content="${AS_OF_ISO}" />`)
  .replace(/"dateModified":\s*"[^"]*"/, `"dateModified": "${AS_OF_ISO}"`);
fs.writeFileSync(indexHtmlPath, updatedIndex, 'utf8');
console.log(`✓ Updated dist/index.html freshness timestamp to ${AS_OF_ISO}`);

console.log('All static pages generated with perfect self-canonical tags, Rich Snippet schemas, and optimal SEO lengths.');
