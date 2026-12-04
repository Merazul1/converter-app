import React, { useEffect } from 'react';
import { ArrowLeft, ShieldCheck, FileText, Mail, Coins } from 'lucide-react';
import type { LegalTab } from './LegalModal';
import { ContactForm } from './ContactForm';
import { ContactInfoCard } from './ContactInfoCard';

interface LegalPageProps {
  type: LegalTab;
  onBackToHome: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onBackToHome }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const metaDesc = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');

    if (type === 'privacy') {
      document.title = 'Privacy Policy - CurrenFlow';
      if (metaDesc) {
        metaDesc.setAttribute('content', 'Read how CurrenFlow and its service providers handle browser storage, advertising technologies, search performance and privacy requests.');
      }
      if (canonical) {
        canonical.setAttribute('href', 'https://www.currenflow.com/privacy-policy');
      }
    } else if (type === 'terms') {
      document.title = 'Terms of Service - CurrenFlow';
      if (metaDesc) {
        metaDesc.setAttribute('content', 'Review CurrenFlow terms of service, conditions of use, and exchange rate information disclaimers for using our free live currency converter.');
      }
      if (canonical) {
        canonical.setAttribute('href', 'https://www.currenflow.com/terms-of-service');
      }
    } else {
      document.title = 'Contact & Support - CurrenFlow';
      if (metaDesc) {
        metaDesc.setAttribute('content', 'Contact CurrenFlow support for inquiries, currency rate questions, and API partnerships. Fast and dedicated support for our currency calculator.');
      }
      if (canonical) {
        canonical.setAttribute('href', 'https://www.currenflow.com/contact');
      }
    }
  }, [type]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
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
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Converter
          </button>
        </div>
      </header>

      {/* Main Legal Content Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200/80 shadow-sm space-y-8 text-slate-600 leading-relaxed">
          {type === 'privacy' && (
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 mb-4">
                <ShieldCheck size={14} /> Legal Documentation
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Privacy Policy</h1>
              <p className="text-xs text-slate-400 mb-8">Last updated: December 4, 2026</p>
              <div className="space-y-6 text-sm sm:text-base">
                <p>This policy explains how CurrenFlow handles information when visitors use the currency conversion website. Please also review the privacy notices of external providers identified below.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">1. Website use and information</h2>
                <p>CurrenFlow does not require account registration for currency conversions. Conversion calculations are performed in the visitor's browser. Hosting and security providers may process technical information such as IP address, request details, browser information and server logs to deliver and protect the service.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">2. Browser storage and preferences</h2>
                <p>The website may use browser storage, including localStorage, to remember selected currencies or interface preferences. Visitors can clear browser storage through their browser controls.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">3. Advertising and Google AdSense</h2>
                <p>CurrenFlow includes Google AdSense advertising tags. Google and its advertising partners may use cookies or similar technologies to deliver, measure and personalize advertisements, including based on a visitor's prior visits to this website or other websites, subject to applicable settings and consent requirements.</p>
                <p>Visitors can manage personalized advertising settings through <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google Ads Settings</a> and read <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google's advertising technology information</a>.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">4. Search performance tools</h2>
                <p>CurrenFlow uses Google Search Console to monitor aggregated search performance and technical search visibility, including search queries, impressions, clicks and indexing information. Search Console is not used as an individual visitor analytics dashboard.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">5. External data providers</h2>
                <p>Currency information is retrieved from external providers. The current build uses open.er-api.com for fiat reference rates and Coinbase for cryptocurrency spot prices where available. Their respective service and privacy terms apply to their processing.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">6. Third-party services</h2>
                <p>Third-party services used to host, secure, operate, advertise on or provide data to the website may process information as needed to provide their services. CurrenFlow does not control the independent practices of these providers.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">7. Privacy choices and requests</h2>
                <p>Privacy rights depend on the visitor's location and applicable law. Where applicable, visitors may request access, correction or deletion of personal information by contacting CurrenFlow. We may need to verify a request and may retain information where the law permits or requires it.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">8. Children's privacy</h2>
                <p>CurrenFlow is a general-purpose currency information tool and is not designed to knowingly collect personal information from children. Contact us if you believe a child has submitted personal information through the website.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">9. Policy updates</h2>
                <p>This policy may be updated when website features, service providers or legal requirements change. The date above indicates when this version was last updated.</p>
                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">10. Contact</h2>
                <p>For privacy questions or requests, contact <strong className="text-slate-900">support@currenflow.com</strong>.</p>
              </div>
            </div>
          )}

          {type === 'terms' && (
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 mb-4">
                <FileText size={14} /> Terms & Conditions
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                Terms of Service
              </h1>
              <p className="text-xs text-slate-400 mb-8">Effective Date: October 2026</p>

              <div className="space-y-6 text-sm sm:text-base">
                <p>
                  By accessing or using <strong>CurrenFlow</strong> (<a href="https://www.currenflow.com/" className="text-blue-600 font-semibold underline">https://www.currenflow.com/</a>), you agree to comply with and be bound by the following Terms of Service.
                </p>

                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">
                  1. Informational & Calculator Purpose Only
                </h2>
                <p>
                  Exchange rates, calculator outputs, and currency comparisons on CurrenFlow are provided for informational, personal reference, and educational purposes only. They do not constitute financial advice, investment counsel, or banking guarantees.
                </p>

                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">
                  2. Disclaimer of Financial Liability
                </h2>
                <p>
                  Foreign exchange rates fluctuate continuously. While CurrenFlow strives to deliver reliable mid-market rates, we do not guarantee the completeness or absolute accuracy of third-party interbank rate feeds. Users should verify live transaction rates with their financial institution before executing international wire transfers.
                </p>

                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">
                  3. External & Affiliate Partnerships
                </h2>
                <p>
                  CurrenFlow may display links to partner financial services (such as international money transfer providers). We may earn an affiliate commission if you register through partner links, at zero additional cost to you.
                </p>

                <h2 className="text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">
                  4. Governing Inquiries
                </h2>
                <p>
                  For questions or legal notifications regarding these terms, email: <strong className="text-slate-900">support@currenflow.com</strong>.
                </p>
              </div>
            </div>
          )}

          {type === 'contact' && (
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 mb-4">
                <Mail size={14} /> Get in Touch
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                Contact &amp; Support
              </h1>
              <p className="text-xs text-slate-400 mb-8">We respond within 24-48 business hours</p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
                {/* Left Column: Direct Inquiries & Support Details (5 cols) */}
                <div className="lg:col-span-5">
                  <ContactInfoCard />
                </div>

                {/* Right Column: Direct Message Form (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
                  <div className="mb-6">
                    <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-1">
                      Send Us a Direct Message
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Fill out the form below and our technical support team will reply directly to your email.
                    </p>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </div>
          )}

          <div className="pt-8 border-t border-slate-100 flex justify-between items-center">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              <ArrowLeft size={16} /> Return to Live Currency Converter
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-xs">
        <p>© {new Date().getFullYear()} CurrenFlow (currenflow.com). All rights reserved.</p>
      </footer>
    </div>
  );
};
