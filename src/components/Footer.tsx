import { useState, FormEvent } from 'react';
import { ArrowUp, Mail, Globe, Shield, CheckCircle, Flame } from 'lucide-react';
import { Language, Page } from '../types';
import { TRANSLATIONS } from '../translations';
import BrandLogo from './BrandLogo';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenConsultation: () => void;
  onOpenCookies: () => void;
  onPageChange: (page: Page) => void;
}

export default function Footer({ language, onLanguageChange, onOpenConsultation, onOpenCookies, onPageChange }: FooterProps) {
  const t = TRANSLATIONS[language];
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate subscription
    setTimeout(() => {
      setSuccess(true);
      const subs = JSON.parse(localStorage.getItem('twkforge_subscribers') || '[]');
      subs.push({ email, timestamp: new Date().toISOString() });
      localStorage.setItem('twkforge_subscribers', JSON.stringify(subs));
      setEmail('');
    }, 800);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      
      {/* Top Banner (CTA) */}
      <div className="border-b border-slate-200 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-sans font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
              {language === 'en' ? 'Ready to elevate your IT architecture?' : 'Valmis uudistamaan IT-arkkitehtuurisi?'}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {language === 'en' 
                ? 'Join 50+ enterprise companies building the resilient software of tomorrow.' 
                : 'Liity yli 50 yrityksen joukkoon, jotka rakentavat huomisen kestävää ohjelmistoa.'}
            </p>
          </div>
          <div>
            <button
              onClick={onOpenConsultation}
              id="footer-top-consultation-btn"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white font-sans text-xs sm:text-sm font-bold rounded-xl cursor-pointer transition-all hover:-translate-y-0.5 shadow-md shadow-blue-500/10"
            >
              {language === 'en' ? 'Start Free IT Audit' : 'Aloita ilmainen IT-auditointi'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          
          {/* Col 1: Bio */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo size={36} />

            <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              {language === 'en'
                ? 'Nordic technology consulting agency delivering custom-crafted cybersecurity, DevOps pipelines, custom AI orchestration, and enterprise-grade software architectures.'
                : 'Pohjoismainen teknologiakonsultointi, joka toimittaa räätälöityä kyberturvallisuutta, DevOps-pilvipalveluita, tekoälyintegraatioita ja yritysluokan ohjelmistoarkkitehtuureja.'}
            </p>

            {/* Language switcher */}
            <div className="flex items-center gap-2 pt-2">
              <Globe size={14} className="text-slate-400" />
              <button
                onClick={() => onLanguageChange('en')}
                id="footer-lang-en"
                className={`font-sans text-xs font-bold px-2 py-1 rounded transition-colors cursor-pointer ${
                  language === 'en' 
                    ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-cyan-400' 
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
              >
                English
              </button>
              <span className="text-slate-300">|</span>
              <button
                onClick={() => onLanguageChange('fi')}
                id="footer-lang-fi"
                className={`font-sans text-xs font-bold px-2 py-1 rounded transition-colors cursor-pointer ${
                  language === 'fi' 
                    ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-cyan-400' 
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
              >
                Suomi
              </button>
            </div>
          </div>

          {/* Col 2: Services links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-slate-900 dark:text-white">
              {language === 'en' ? 'Core Capabilities' : 'Ydinosaaminen'}
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: language === 'en' ? 'Cloud Architecture' : 'Pilviarkkitehtuuri', page: 'services' as Page },
                { label: language === 'en' ? 'Cybersecurity Defense' : 'Kyberturvallisuus', page: 'services' as Page },
                { label: language === 'en' ? 'Cognitive AI Pipelines' : 'Kognitiiviset tekoälyt', page: 'services' as Page },
                { label: language === 'en' ? 'Enterprise Software' : 'Yritysohjelmistot', page: 'services' as Page },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      onPageChange(link.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="font-sans text-xs sm:text-sm text-slate-500 hover:text-slate-850 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-slate-900 dark:text-white">
              TWK Forge
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: language === 'en' ? 'Case Studies' : 'Asiakastarinat', page: 'portfolio' as Page },
                { label: language === 'en' ? 'Our Philosophy' : 'Filosofia', page: 'about' as Page },
                { label: language === 'en' ? 'Target Industries' : 'Toimialat', page: 'industries' as Page },
                { label: language === 'en' ? 'Engagement Pricing' : 'Hinnasto', page: 'pricing' as Page },
                { label: language === 'en' ? 'Knowledge Hub' : 'Tietopankki', page: 'blog' as Page },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      onPageChange(link.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="font-sans text-xs sm:text-sm text-slate-500 hover:text-slate-850 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter sign-up */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-slate-900 dark:text-white">
              {language === 'en' ? 'The Tech Stack Digest' : 'Teknologiakatsaus'}
            </h4>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Bi-weekly briefing on cloud architecture optimization, security standards, and Finnish enterprise IT compliance.'
                : 'Kahden viikon välein ilmestyvä katsaus pilviarkkitehtuuriin, kyberturvallisuuteen ja suomalaiseen IT-sääntelyyn.'}
            </p>

            {success ? (
              <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-sans font-bold border border-emerald-200/50 dark:border-emerald-900/30">
                <CheckCircle size={14} />
                <span>{language === 'en' ? 'Subscribed successfully!' : 'Tilaus vastaanotettu!'}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="e.g. tech@corporation.fi"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="footer-newsletter-input"
                  className="w-full pl-4 pr-12 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-xs text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                />
                <button
                  type="submit"
                  id="footer-newsletter-submit-btn"
                  className="absolute right-1.5 p-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg cursor-pointer transition-colors"
                >
                  <Mail size={14} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright & details bar */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-[11px] text-slate-400 font-sans">
            <span>© {new Date().getFullYear()} TWK Forge Oy. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <button 
              onClick={onOpenCookies}
              id="footer-cookie-trigger-btn"
              className="hover:text-slate-700 dark:hover:text-white cursor-pointer"
            >
              {language === 'en' ? 'Cookie Consent & Policy' : 'Evästeasetukset & tietosuoja'}
            </button>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400 font-sans">
            <span className="flex items-center gap-1">
              <Shield size={12} className="text-emerald-500" />
              GDPR Compliant
            </span>
            <span>ALV/VAT: FI31298455</span>
            <button
              onClick={handleScrollToTop}
              id="footer-scroll-top-btn"
              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 text-slate-500 hover:text-slate-850 dark:hover:text-white transition-colors cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
