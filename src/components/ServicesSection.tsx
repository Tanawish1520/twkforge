import { useState } from 'react';
import { 
  Palette, 
  Cpu, 
  Layers, 
  ShoppingBag, 
  Target, 
  RefreshCw, 
  Shield, 
  MapPin, 
  Code, 
  CheckSquare, 
  MessageSquareText, 
  Zap, 
  Workflow, 
  Shuffle, 
  Share2, 
  PenTool, 
  TrendingUp, 
  Sparkles, 
  Gauge, 
  Users, 
  ArrowRight, 
  X, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import { Service, Language } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../translations';

interface ServicesSectionProps {
  language: Language;
  openConsultation: (servicePreSelect?: string) => void;
}

// Icon mapper for dynamic string keys to Lucide Components
const iconMap: Record<string, any> = {
  Palette,
  Cpu,
  Layers,
  ShoppingBag,
  Target,
  RefreshCw,
  Shield,
  MapPin,
  Code,
  CheckSquare,
  MessageSquareText,
  Zap,
  Workflow,
  Shuffle,
  Share2,
  PenTool,
  TrendingUp,
  Sparkles,
  Gauge,
  Users
};

export default function ServicesSection({ language, openConsultation }: ServicesSectionProps) {
  const t = TRANSLATIONS[language];
  const [activeCategory, setActiveCategory] = useState<'all' | 'web' | 'seo' | 'ai' | 'marketing'>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const categories = [
    { id: 'all', label: t.serviceCategoryAll },
    { id: 'web', label: t.serviceCategoryWeb },
    { id: 'seo', label: t.serviceCategorySeo },
    { id: 'ai', label: t.serviceCategoryAi },
    { id: 'marketing', label: t.serviceCategoryMarketing }
  ];

  const filteredServices = SERVICES_DATA.filter(service => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'marketing') {
      // merge ads and marketing under growth category for easier navigation
      return service.category === 'marketing' || service.category === 'ads';
    }
    return service.category === activeCategory;
  });

  return (
    <section id="services-page" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
      {/* Background visual highlight */}
      <div className="absolute top-[30%] right-[-5%] w-[35rem] h-[35rem] rounded-full bg-blue-600/5 dark:bg-blue-600/3 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            {language === 'en' ? 'Bespoke Capabilities' : 'Korkealuokkaiset osaamisalueet'}
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.servicesTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.servicesSubtitle}
          </p>
        </div>

        {/* Category Tabs Switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              id={`service-tab-${cat.id}`}
              className={`px-5 py-2.5 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900 shadow-lg shadow-slate-900/10'
                  : 'bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Zap;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="group relative bg-white dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 sm:p-8 hover:border-blue-500/50 dark:hover:border-cyan-500/50 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-cyan-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Glow border on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                <div className="space-y-4 relative z-10">
                  {/* Icon wrap */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                    <IconComponent size={22} />
                  </div>

                  {/* Title */}
                  <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {language === 'en' ? service.titleEn : service.titleFi}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {language === 'en' ? service.descriptionEn : service.descriptionFi}
                  </p>
                </div>

                {/* Details Trigger */}
                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between relative z-10">
                  <span className="font-sans text-xs text-slate-400 uppercase tracking-widest font-bold">
                    {service.category === 'web' 
                      ? 'Core Tech' 
                      : service.category === 'seo' 
                      ? 'SEO' 
                      : service.category === 'ai' 
                      ? 'AI Work' 
                      : 'Growth'}
                  </span>
                  <button
                    onClick={() => setSelectedService(service)}
                    id={`service-detail-btn-${service.id}`}
                    className="flex items-center gap-1.5 font-sans text-xs font-bold text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 group-hover:translate-x-0.5 transition-all cursor-pointer"
                  >
                    {t.viewDetails}
                    <ArrowRight size={13} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Details Modal Drawer */}
      {selectedService && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div 
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
              aria-hidden="true"
            ></div>

            {/* Trick browser to center */}
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            {/* Modal Body */}
            <div className="inline-block align-bottom bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl sm:w-full">
              
              {/* Header Cover Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 sm:p-8 text-white relative">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 p-2 rounded-full transition-colors cursor-pointer"
                  aria-label="Close dialog"
                >
                  <X size={16} />
                </button>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold">
                    {(() => {
                      const IconComponent = iconMap[selectedService.icon] || Zap;
                      return <IconComponent size={20} />;
                    })()}
                  </div>
                  <span className="text-[10px] uppercase font-extrabold tracking-widest bg-white/20 px-2 py-0.5 rounded">
                    {selectedService.category.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-sans font-extrabold text-2xl" id="modal-title">
                  {language === 'en' ? selectedService.titleEn : selectedService.titleFi}
                </h3>
              </div>

              {/* Contents list */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Long description */}
                <div className="space-y-2">
                  <h4 className="font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {language === 'en' ? 'Service Overview' : 'Palvelukuvaus'}
                  </h4>
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'en' ? selectedService.descriptionEn : selectedService.descriptionFi}
                  </p>
                </div>

                {/* What is included checklist */}
                <div className="space-y-3">
                  <h4 className="font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {language === 'en' ? 'What’s Included' : 'Mitä palvelu sisältää'}
                  </h4>
                  <ul className="grid grid-cols-1 gap-2.5 font-sans text-sm text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        {language === 'en' 
                          ? '100% Customized bespoke design (no visual template builders)' 
                          : '100 % yksilöllinen räätälöity ulkoasu (ei valmispohjia)'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        {language === 'en' 
                          ? 'Engineered for top-tier Google speed (Lighthouse score 95+)' 
                          : 'Optimoitu huippunopeaksi (Google Lighthouse 95+)'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        {language === 'en' 
                          ? 'Structured Schema metadata markups and meta tags integrated' 
                          : 'Skeemamerkinnät ja SEO-metatiedot valmiiksi integroituna'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        {language === 'en' 
                          ? 'Fully accessible responsive interface compliant with WCAG' 
                          : 'Täysin WCAG-saavutettava ja mobiilioptimoitu käyttöliittymä'}
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Turnaround timelines */}
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800/40 font-sans text-xs sm:text-sm">
                  <Clock size={16} className="text-blue-600 dark:text-cyan-400 shrink-0" />
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    {language === 'en' ? 'Standard turnaround: ' : 'Tyypillinen valmistumisaika: '}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-white">
                    {selectedService.category === 'web' 
                      ? (language === 'en' ? '2 to 4 weeks' : '2-4 viikkoa')
                      : selectedService.category === 'ai'
                      ? (language === 'en' ? '1 to 3 weeks' : '1-3 viikkoa')
                      : (language === 'en' ? 'Ongoing monthly or 1 week setup' : 'Jatkuva kk-palvelu tai 1 viikon aloitus')}
                  </span>
                </div>

              </div>

              {/* Footer Buttons */}
              <div className="bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 px-6 py-4 sm:px-8 flex sm:flex-row-reverse gap-3">
                <button
                  onClick={() => {
                    const serviceName = language === 'en' ? selectedService.titleEn : selectedService.titleFi;
                    setSelectedService(null);
                    openConsultation(serviceName);
                  }}
                  id="modal-cta-book-service"
                  className="flex-1 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-sans font-bold text-sm rounded-xl hover:bg-blue-600 dark:hover:bg-cyan-400 dark:hover:text-white transition-all text-center cursor-pointer"
                >
                  {t.bookConsultation}
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="flex-1 sm:flex-none px-5 py-2.5 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 font-sans font-semibold text-sm rounded-xl transition-all cursor-pointer"
                >
                  {t.close}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
