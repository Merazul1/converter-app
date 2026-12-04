import React, { useEffect } from 'react';
import { ArrowLeft, Coins, ShieldCheck, Database, Award, Users, CheckCircle, Mail, Globe } from 'lucide-react';
import { Footer } from './Footer';
import type { LegalTab } from './LegalModal';

interface AboutPageProps {
  onBackToHome: () => void;
  onOpenGuides?: () => void;
  onOpenLegal?: (tab: LegalTab) => void;
  onSelectPair?: (from: string, to: string) => void;
  onSelectGuide?: (slug: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onBackToHome,
  onOpenGuides,
  onOpenLegal,
  onSelectPair,
  onSelectGuide,
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'About CurrenFlow & Exchange-Rate Methodology | CurrenFlow';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'CurrenFlow provides transparent mid-market exchange rates, central bank methodology, and consumer-first financial tools.'
      );
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://www.currenflow.com/about');
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToHome}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-black shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Coins size={22} />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              Curren<span className="text-blue-600">Flow</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Live Converter
          </button>
        </div>
      </header>

      {/* Hero Banner */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100/70 text-blue-700 border border-blue-200 mb-4">
            <ShieldCheck size={14} /> Transparency in Global Finance
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            About CurrenFlow &amp; Our Exchange Rate Methodology
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            CurrenFlow helps visitors calculate currency conversions and understand indicative exchange-rate information.
          </p>
        </div>

        {/* Mission Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm mb-10 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Award className="text-blue-600" size={24} /> Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              CurrenFlow was created to make currency conversion easier to understand and use.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Rates and fees vary between banks, exchange offices and money-transfer providers. Visitors should compare the final amount received and all disclosed charges before making a transaction.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              CurrenFlow displays indicative reference rates to help visitors understand currency values. These figures are not guaranteed transaction quotes and may differ from rates offered by financial providers.
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* Data Methodology Section */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Database className="text-emerald-600" size={24} /> Data Sources &amp; Calculation Methodology
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              CurrenFlow calculates indicative conversion amounts from the data providers identified below. Provider availability and update timing may vary.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-1 text-sm">
                  <CheckCircle size={16} className="text-emerald-600" /> Fiat Rates via open.er-api.com
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Fiat currency rates are fetched from open.er-api.com (ExchangeRate-API open access) in USD base and converted via cross-rate division (`toRate / fromRate`).
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-1 text-sm">
                  <CheckCircle size={16} className="text-emerald-600" /> Crypto Spot Benchmarks
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Static pair pages fetch BTC and ETH spot reference prices from Coinbase (`api.coinbase.com`) during daily builds at 02:15 UTC.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-1 text-sm">
                  <CheckCircle size={16} className="text-emerald-600" /> 30-Minute Browser Cache &amp; Fallback
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  In the browser, fetched rates are cached in localStorage for 30 minutes. If the API is unreachable, the app labels rates clearly as cached or offline fallback.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-1 text-sm">
                  <CheckCircle size={16} className="text-emerald-600" /> Indicative Only (Not Financial Advice)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  CurrenFlow is a calculation and reference tool, not a currency exchange service. Actual provider quotes may differ based on their rates, spreads, fees and timing.
                </p>
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Editorial Standards & Integrity */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Globe className="text-blue-600" size={24} /> Editorial Standards &amp; Educational Focus
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              CurrenFlow publishes educational information about currency conversion, exchange rates and international payments. Content is maintained by the CurrenFlow website team:
            </p>
            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li><strong>Clear Sources:</strong> Rate information is attributed to the data provider used for the relevant conversion.</li>
              <li><strong>Indicative Rates:</strong> Displayed rates are reference information and may differ from rates offered by banks and transfer providers.</li>
              <li><strong>Corrections:</strong> Visitors can report inaccuracies or request corrections by contacting support@currenflow.com.</li>
            </ul>
          </div>

          <hr className="border-slate-100" />

          {/* Corporate Transparency & Contact */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Users className="text-indigo-600" size={24} /> Who We Are &amp; Contact Information
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              CurrenFlow is a web-based currency conversion tool maintained by its website team. The converter does not require an account. Please review our Privacy Policy for information about browser storage, technical logs and third-party services.
            </p>
            <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-slate-900">Have questions, feedback, or API partnership inquiries?</div>
                <div className="text-xs text-slate-500 mt-0.5">Contact us with questions, feedback or correction requests.</div>
              </div>
              <a
                href="mailto:support@currenflow.com"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                <Mail size={14} /> support@currenflow.com
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer
        onSelectPair={(from, to) => onSelectPair && onSelectPair(from, to)}
        onOpenLegal={(tab) => onOpenLegal && onOpenLegal(tab)}
        onOpenAbout={() => {}}
        onOpenGuides={() => onOpenGuides && onOpenGuides()}
        onSelectGuide={(slug) => onSelectGuide && onSelectGuide(slug)}
      />
    </div>
  );
};
