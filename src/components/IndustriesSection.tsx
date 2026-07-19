import { 
  Store, 
  Rocket, 
  Activity, 
  Utensils, 
  HardHat, 
  Gavel, 
  Calculator, 
  Home, 
  ShoppingBag, 
  Flag,
  Zap 
} from 'lucide-react';
import { Language } from '../types';
import { INDUSTRIES_DATA, TRANSLATIONS } from '../translations';

interface IndustriesSectionProps {
  language: Language;
}

const iconMap: Record<string, any> = {
  Store,
  Rocket,
  Activity,
  Utensils,
  HardHat,
  Gavel,
  Calculator,
  Home,
  ShoppingBag,
  Flag
};

export default function IndustriesSection({ language }: IndustriesSectionProps) {
  const t = TRANSLATIONS[language];

  return (
    <section id="industries-page" className="py-20 sm:py-28 bg-white dark:bg-slate-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            {language === 'en' ? 'Targeted Competence' : 'Toimialakohtainen osaaminen'}
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.industriesTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.industriesSubtitle}
          </p>
        </div>

        {/* Bento/Grid style representation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {INDUSTRIES_DATA.map((ind) => {
            const IconComp = iconMap[ind.icon] || Zap;
            return (
              <div
                key={ind.id}
                id={`industry-card-${ind.id}`}
                className="group relative bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 sm:p-8 hover:border-blue-500/30 dark:hover:border-cyan-500/30 hover:bg-white dark:hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-500/5 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                    <IconComp size={20} />
                  </div>

                  {/* Title */}
                  <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {language === 'en' ? ind.nameEn : ind.nameFi}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {language === 'en' ? ind.descEn : ind.descFi}
                  </p>
                </div>

                {/* Micro accent */}
                <div className="absolute bottom-4 right-4 h-1 w-0 bg-gradient-to-r from-blue-600 to-cyan-500 group-hover:w-8 transition-all rounded-full" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
