import { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight,
  Info
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface HeroProps {
  language: Language;
  onPageChange: (page: any) => void;
  openConsultation: () => void;
}

export default function Hero({ language, onPageChange, openConsultation }: HeroProps) {
  const t = TRANSLATIONS[language];

  // Stats Counters state
  const [counters, setCounters] = useState({
    projects: 0,
    satisfaction: 0,
    growth: 0,
    automations: 0,
  });

  // Numeric counter animation on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let currentStepNum = 0;

    const timer = setInterval(() => {
      currentStepNum++;
      setCounters({
        projects: Math.min(Math.round((240 / steps) * currentStepNum), 240),
        satisfaction: Math.min(parseFloat(((99.4 / steps) * currentStepNum).toFixed(1)), 99.4),
        growth: Math.min(Math.round((180 / steps) * currentStepNum), 180),
        automations: Math.min(parseFloat(((1.2 / steps) * currentStepNum).toFixed(1)), 1.2),
      });

      if (currentStepNum >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero-section" className="relative flex flex-col justify-center py-16 sm:py-24 md:py-28 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Background visual accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Animated glowing blobs */}
        <div className="absolute top-[10%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-blue-600/10 dark:bg-blue-600/5 blur-[120px] animate-pulse duration-[8000ms]"></div>
        <div className="absolute bottom-[15%] right-[10%] w-[35rem] h-[35rem] rounded-full bg-cyan-500/10 dark:bg-cyan-500/5 blur-[100px] animate-pulse duration-[6000ms]"></div>
        {/* Elegant structural grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center space-y-8 sm:space-y-10">
        
        {/* Animated badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 backdrop-blur-sm animate-fade-in">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="font-sans text-[11px] font-bold tracking-wide uppercase text-blue-600 dark:text-cyan-400">
            {language === 'en' ? 'Next-Generation IT Agency' : 'Uuden sukupolven IT-toimisto'}
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 dark:text-white leading-[1.12] max-w-4xl mx-auto">
          <span className="block">{language === 'en' ? 'Grow Your Business' : 'Kasvata yritystäsi'}</span>
          <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 bg-clip-text text-transparent block mt-1 sm:mt-2">
            {language === 'en' ? 'With AI & Modern Web' : 'Tekoälyllä & Nykyaikaisella Verkolla'}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t.heroSubheadline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
          <button
            onClick={openConsultation}
            id="hero-primary-cta"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
          >
            {t.heroPrimaryCTA}
            <ArrowRight size={16} />
          </button>
          <button
            onClick={() => {
              onPageChange('services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            id="hero-secondary-cta"
            className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-sans font-bold text-sm transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {t.heroSecondaryCTA}
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 sm:pt-14 border-t border-slate-200 dark:border-slate-800/80 w-full max-w-4xl mx-auto">
          <div className="flex flex-col items-center">
            <span className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {counters.projects === 240 ? t.statProjectsVal : `${counters.projects}+`}
            </span>
            <span className="font-sans text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              {t.completedProjects}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {counters.satisfaction === 99.4 ? t.statSatisfactionVal : `${counters.satisfaction}%`}
            </span>
            <span className="font-sans text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              {t.clientSatisfaction}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {counters.growth === 180 ? t.statGrowthVal : `+${counters.growth}%`}
            </span>
            <span className="font-sans text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              {t.averageGrowth}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {counters.automations === 1.2 ? t.statAutomationsVal : `${counters.automations}M+`}
            </span>
            <span className="font-sans text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              {t.activeAutomations}
            </span>
          </div>
        </div>

      </div>


    </section>
  );
}
