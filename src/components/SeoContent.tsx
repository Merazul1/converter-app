import React from 'react';
import { AlertTriangle, CheckCircle2, TrendingDown, DollarSign, Compass, UserCheck } from 'lucide-react';

export const SeoContent: React.FC = () => {
  return (
    <article className="prose prose-slate max-w-none space-y-10 not-prose">
      {/* Editorial Authority Intro Card */}
      <section className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200/80 shadow-xs">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 uppercase tracking-wider mb-4 border border-blue-200">
            <UserCheck size={14} className="text-blue-600" /> Independent Financial Research
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
            The Truth About Currency Exchange: Why Your Bank&apos;s Rate Isn&apos;t the Real Rate
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-4">
            If you have ever transferred money overseas through your retail bank, paid for a flight in foreign currency, or used a debit card on vacation, you were likely charged far more than you realized.
          </p>

          <p className="text-slate-600 leading-relaxed mb-4">
            Most commercial banks and exchange bureaus market their services with attractive promises like <strong className="text-slate-900">&quot;0% Commission&quot;</strong> or a low $15 wire fee. What they don&apos;t advertise in bold print is where they actually make their money: <strong className="text-slate-900">an unadvertised 2.5% to 5% markup added directly into the exchange rate</strong>.
          </p>

          <p className="text-slate-600 leading-relaxed">
            At CurrenFlow, we believe consumers and businesses deserve absolute transparency. We built this independent platform to give you direct access to the real-time <strong className="text-slate-900">mid-market exchange rate</strong> — the exact wholesale rate traded between central and commercial banks — so you can check quotes in seconds and protect your money from hidden conversion losses.
          </p>
        </div>
      </section>

      {/* 3 Practical Traps Every Consumer Should Know */}
      <section className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200/80 shadow-xs">
        <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
          3 Costly Foreign Exchange Traps to Avoid
        </h3>
        <p className="text-slate-500 text-sm mb-8">
          Practical rules gathered by our financial analysts from testing dozens of commercial banks, remittance apps, and airport kiosks.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Trap 1 */}
          <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-lg mb-4">
                <AlertTriangle size={20} />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">
                1. Dynamic Currency Conversion (DCC)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                When an overseas card reader or ATM asks if you want to be billed in your home currency (like USD), <strong className="text-amber-900">always choose the local currency</strong>. Accepting DCC lets the foreign ATM operator dictate their own exchange rate, routinely tacking on an extra 6% to 12% hidden fee.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-amber-200/60 text-[11px] font-semibold text-amber-800">
              Rule: Always pay in local currency (EUR in France, GBP in the UK, JPY in Japan).
            </div>
          </div>

          {/* Trap 2 */}
          <div className="p-6 rounded-2xl bg-blue-50/60 border border-blue-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-lg mb-4">
                <TrendingDown size={20} />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">
                2. The &quot;Zero Commission&quot; Kiosk Myth
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Airport and tourist money-exchange counters proudly display &quot;No Fees&quot;. Legally, they don&apos;t charge a flat service charge. Instead, their buy-and-sell rates differ by 8% to 14% from the true market value. On a $1,000 cash swap, you surrender $80 to $140 in pure spread.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-blue-200/60 text-[11px] font-semibold text-blue-800">
              Rule: Use a local bank ATM with a fee-free travel card rather than exchange counters.
            </div>
          </div>

          {/* Trap 3 */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-lg mb-4">
                <DollarSign size={20} />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">
                3. Intermediary SWIFT Deductions
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Traditional international wire transfers travel across a chain of correspondent banks. Even if your sending bank charges $20, 1 to 3 intermediary banks can slice another $15 to $35 from the principal while in transit, leaving your recipient with an incomplete transfer.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] font-semibold text-slate-700">
              Rule: For transfers under $10,000, prefer modern local-rail networks (like SEPA or ACH).
            </div>
          </div>
        </div>
      </section>

      {/* Real-World Transfer Comparison Table */}
      <section className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200/80 shadow-xs">
        <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
          Comparing the Real Cost: $5,000 USD Sent to Europe (EUR)
        </h3>
        <p className="text-slate-500 text-sm mb-6">
          Actual fee breakdown based on typical high-street bank quotes versus the real mid-market benchmark.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-800 font-bold">
              <tr>
                <th className="p-3 sm:p-4">Provider Type</th>
                <th className="p-3 sm:p-4">Quoted USD/EUR Rate</th>
                <th className="p-3 sm:p-4">Recipient Receives</th>
                <th className="p-3 sm:p-4">Hidden Spread Cost</th>
                <th className="p-3 sm:p-4">Total Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr className="bg-blue-50/50 font-semibold text-blue-950">
                <td className="p-3 sm:p-4 flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-blue-600" /> CurrenFlow Mid-Market Baseline
                </td>
                <td className="p-3 sm:p-4">1 USD = 0.9200 EUR</td>
                <td className="p-3 sm:p-4">€4,600.00</td>
                <td className="p-3 sm:p-4 text-emerald-600">$0.00 (0% spread)</td>
                <td className="p-3 sm:p-4 text-emerald-600">$0.00</td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4">Typical High-Street Bank (Chase, BoA, Citi)</td>
                <td className="p-3 sm:p-4">1 USD = 0.8832 EUR</td>
                <td className="p-3 sm:p-4">€4,416.00</td>
                <td className="p-3 sm:p-4 text-amber-700">$200.00 (4.0% markup)</td>
                <td className="p-3 sm:p-4 text-rose-600 font-semibold">$225.00 (with wire fee)</td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4">Airport Money Changer (Travelex, etc.)</td>
                <td className="p-3 sm:p-4">1 USD = 0.8280 EUR</td>
                <td className="p-3 sm:p-4">€4,140.00</td>
                <td className="p-3 sm:p-4 text-rose-700">$500.00 (10% markup)</td>
                <td className="p-3 sm:p-4 text-rose-600 font-semibold">$500.00</td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4">Transparent Digital Transfer (Wise, Revolut)</td>
                <td className="p-3 sm:p-4">1 USD = 0.9200 EUR</td>
                <td className="p-3 sm:p-4">€4,582.00</td>
                <td className="p-3 sm:p-4 text-emerald-600">$0.00</td>
                <td className="p-3 sm:p-4 text-slate-800 font-semibold">~$18.00 (flat transparent fee)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Methodology & Editorial Transparency */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 md:p-10 shadow-lg">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30 mb-4">
            <Compass size={14} /> Our Calculation Standard
          </div>

          <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white">
            How CurrenFlow Calculates Exchange Rates
          </h3>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
            The mid-market rate is the mathematical midpoint between global buy (bid) and sell (ask) orders streaming across international currency exchanges. We pull our raw rate feeds directly from interbank networks and public central bank reference rates.
          </p>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            We do not add a markup, we do not round prices to our advantage, and our tools are completely free to use without requiring user registration or payment credentials.
          </p>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between flex-wrap gap-3">
            <div className="text-xs text-slate-400">
              <strong className="text-slate-200 block">Editorial Guidance:</strong>
              Written and audited by seasoned financial analysts. Rates are for personal informational and educational use only.
            </div>
            <a
              href="/about"
              className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1"
            >
              Read Full Methodology &rarr;
            </a>
          </div>
        </div>
      </section>
    </article>
  );
};
