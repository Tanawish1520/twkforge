import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Sparkles, 
  Folder, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Cpu,
  ShoppingBag,
  Globe,
  Star,
  Clock,
  Calendar,
  Layers,
  BookOpen,
  ArrowLeft,
  Play,
  Heart,
  Check,
  Zap,
  Info,
  Activity,
  Gavel,
  Calculator,
  HardHat,
  Rocket,
  Store,
  Utensils,
  GraduationCap,
  Briefcase,
  HelpCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { Project, Language } from '../types';
import { PORTFOLIO_DATA, TRANSLATIONS } from '../translations';
import { 
  PROJECT_EXTRAS, 
  TESTIMONIALS_DATA, 
  PROCESS_STEPS, 
  STATS_DATA, 
  TECH_DATA, 
  INDUSTRIES_SERVED, 
  FAQS_DATA,
  ProjectExtra
} from './portfolioData';

interface PortfolioSectionProps {
  language: Language;
  openConsultation: (subject?: string) => void;
}

// Icon mapper helper
const getIcon = (name: string, size = 20, className = "") => {
  const icons: Record<string, any> = {
    Cpu, Globe, Folder, ShoppingBag, TrendingUp, Users: Cpu, CheckCircle2, Sparkles,
    Clock, Calendar, Layers, BookOpen, ArrowLeft, ArrowRight, Play, Heart, Star,
    Check, Zap, Info, Activity, Gavel, Calculator, HardHat, Rocket, Store,
    Utensils, GraduationCap, Briefcase, HelpCircle, ChevronDown, ShieldCheck, Award
  };
  const IconComponent = icons[name] || Folder;
  return <IconComponent size={size} className={className} />;
};

export default function PortfolioSection({ language, openConsultation }: PortfolioSectionProps) {
  const t = TRANSLATIONS[language];
  const [activeCategory, setActiveCategory] = useState<'all' | 'web' | 'ecommerce' | 'seo' | 'ai' | 'marketing'>('all');
  
  // Testimonial Carousel state
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // FAQ Accordion state
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  // Process Timeline active step state
  const [activeStepId, setActiveStepId] = useState<number>(1);

  // Case Study modal state
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(null);

  // Stats counting animation trigger
  const [statsTriggered, setStatsTriggered] = useState(false);
  const [animatedStats, setAnimatedStats] = useState<Record<string, number>>({});

  useEffect(() => {
    // Trigger animated counters
    setStatsTriggered(true);
  }, []);

  useEffect(() => {
    if (!statsTriggered) return;
    STATS_DATA.forEach(stat => {
      let start = 0;
      const end = stat.targetNumber;
      if (end === 0) return;
      const duration = 1200; // ms
      const increment = Math.ceil(end / (duration / 30));
      const interval = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(interval);
        }
        setAnimatedStats(prev => ({ ...prev, [stat.labelEn]: start }));
      }, 30);
    });
  }, [statsTriggered]);

  const categories = [
    { id: 'all', label: t.allProjects },
    { id: 'web', label: language === 'en' ? 'Websites' : 'Verkkosivut' },
    { id: 'ecommerce', label: language === 'en' ? 'E-Commerce' : 'Verkkokauppa' },
    { id: 'seo', label: 'SEO' },
    { id: 'ai', label: 'AI' },
    { id: 'marketing', label: language === 'en' ? 'Marketing' : 'Markkinointi' }
  ];

  const filteredProjects = PORTFOLIO_DATA.filter(project => {
    if (activeCategory === 'all') return true;
    return project.category === activeCategory;
  });

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section id="portfolio-page" className="py-16 sm:py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative background grid and blurs */}
      <div className="absolute top-0 left-1/4 w-[30rem] h-[30rem] rounded-full bg-blue-500/5 dark:bg-blue-500/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[25rem] h-[25rem] rounded-full bg-cyan-500/5 dark:bg-cyan-500/10 blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 border border-blue-100/50 dark:border-blue-900/30">
            {language === 'en' ? 'Proven Results' : 'Käytännön työnäytteet'}
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.portfolioTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.portfolioSubtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              id={`portfolio-filter-${cat.id}`}
              className={`px-4.5 py-2 rounded-xl font-sans text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid/List */}
        <div className="space-y-12 sm:space-y-16 mb-20 sm:mb-28">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const extra: ProjectExtra | undefined = PROJECT_EXTRAS[project.id];
            
            return (
              <div
                key={project.id}
                id={`portfolio-project-${project.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-50/50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/60 p-6 sm:p-8 rounded-3xl transition-all duration-300 hover:shadow-xl dark:hover:shadow-slate-950/40 hover:border-slate-200 dark:hover:border-slate-700/60"
              >
                {/* Visual Screenshot Side */}
                <div className={`lg:col-span-6 relative group overflow-hidden rounded-2xl ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}>
                  <div className="aspect-video w-full overflow-hidden relative shadow-md rounded-2xl">
                    <img
                      src={project.image}
                      alt={language === 'en' ? project.titleEn : project.titleFi}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>

                    {/* Quick Metric overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800/80 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                        <TrendingUp size={13} className="text-emerald-400" />
                        <span className="font-mono text-[10px] font-bold text-white uppercase tracking-tight">
                          {language === 'en' ? 'Audited ROI' : 'Tulos mitattu'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Text details side */}
                <div className={`lg:col-span-6 space-y-5 sm:space-y-6 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}>
                  
                  {/* Metadata and Badges Row */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 font-sans font-bold uppercase tracking-wider text-[10px]">
                      {project.category.toUpperCase()}
                    </span>
                    {extra && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 font-sans font-bold uppercase tracking-wider text-[10px]">
                          {language === 'en' ? extra.industryEn : extra.industryFi}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-sans font-bold uppercase tracking-wider text-[10px] flex items-center gap-1">
                          <Clock size={10} />
                          <span>{language === 'en' ? extra.durationEn : extra.durationFi}</span>
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="font-sans font-bold text-slate-500 dark:text-slate-400 text-[10px] uppercase">
                          {language === 'en' ? extra.countryEn : extra.countryFi}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Title & Client */}
                  <div className="space-y-1">
                    <p className="font-sans font-medium text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      {language === 'en' ? project.clientEn : project.clientFi}
                    </p>
                    <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                      {language === 'en' ? project.titleEn : project.titleFi}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {language === 'en' ? project.descriptionEn : project.descriptionFi}
                  </p>

                  {/* Key Metrics Display */}
                  <div className="p-4 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-2xl border border-emerald-500/20 space-y-1">
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase font-extrabold tracking-widest font-sans flex items-center gap-1.5">
                      <Sparkles size={11} />
                      {t.resultsLabel}
                    </div>
                    <div className="font-sans font-bold text-sm sm:text-base text-slate-950 dark:text-emerald-300">
                      {language === 'en' ? project.resultsEn : project.resultsFi}
                    </div>
                  </div>

                  {/* Services and Technologies */}
                  <div className="space-y-3.5">
                    {extra && (
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider font-sans block">
                          {language === 'en' ? 'Services provided:' : 'Toimitetut palvelut:'}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {(language === 'en' ? extra.servicesEn : extra.servicesFi).map((srv) => (
                            <span key={srv} className="px-2 py-0.5 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-cyan-300 rounded-md text-[10px] font-semibold border border-blue-100/20 dark:border-blue-900/20">
                              {srv}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider font-sans block">
                        {t.techUsedLabel}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-xs font-semibold font-sans border border-slate-200/40 dark:border-slate-700/40"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Upgraded CTAs actions bar */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setSelectedCaseStudyId(project.id)}
                      className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-cyan-400 dark:hover:text-white rounded-xl font-sans font-bold text-xs cursor-pointer transition-all hover:-translate-y-0.5 flex items-center gap-1.5"
                    >
                      <BookOpen size={12} />
                      <span>{language === 'en' ? 'View Case Study' : 'Katso case-analyysi'}</span>
                    </button>
                    
                    <button
                      onClick={() => openConsultation(language === 'en' ? `Similar to ${project.titleEn}` : `Vastaava kuin ${project.titleFi}`)}
                      className="px-4 py-2 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-sans font-bold text-xs cursor-pointer transition-all border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 flex items-center gap-1.5"
                    >
                      <Layers size={12} />
                      <span>{language === 'en' ? 'Similar Project?' : 'Samankaltainen tarve?'}</span>
                    </button>

                    <button
                      onClick={() => openConsultation(language === 'en' ? `Case Study Audit: ${project.titleEn}` : `Tulosanalyysi: ${project.titleFi}`)}
                      className="text-xs font-bold text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 flex items-center gap-1 cursor-pointer ml-auto"
                    >
                      <span>{language === 'en' ? 'Analyze Potential' : 'Analysoi hyöty'}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Client Testimonials Section */}
        <div className="mb-20 sm:mb-28">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {language === 'en' ? 'What Our Clients Say' : 'Mitä asiakkaamme sanovat'}
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {language === 'en' 
                ? "Real feedback from businesses we've helped grow through technology and digital solutions."
                : "Aitoa palautetta yrityksiltä, joita olemme auttaneet kasvamaan teknologian ja digiratkaisujen avulla."
              }
            </p>
          </div>

          {/* Desktop Testimonials: 3 per row Grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.slice(0, 3).map((item, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-50/50 dark:bg-slate-800/10 border border-slate-100 dark:border-slate-800/60 backdrop-blur-md flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 hover:shadow-lg dark:hover:shadow-slate-950/20"
              >
                <div className="space-y-4">
                  {/* Header info */}
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.avatar} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                    />
                    <div>
                      <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white leading-tight">{item.name}</h4>
                      <p className="font-sans text-xs text-slate-500 dark:text-slate-400">{item.company} • <span className="font-mono text-[9px] uppercase tracking-wide">{language === 'en' ? item.industryEn : item.industryFi}</span></p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    "{language === 'en' ? item.textEn : item.textFi}"
                  </p>
                </div>

                {/* Footer Brand Placeholder */}
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500">
                  <span>{language === 'en' ? 'Verified Client Outcome' : 'Vahvistettu tulos'}</span>
                  <div className="h-4 w-12 bg-slate-200/50 dark:bg-slate-800/50 rounded flex items-center justify-center font-bold tracking-tight text-[8px]">
                    {item.company.split(' ')[0].toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Testimonials Carousel */}
          <div className="block md:hidden relative px-4">
            <div className="p-6 rounded-2xl bg-slate-50/50 dark:bg-slate-800/10 border border-slate-100 dark:border-slate-800/60 backdrop-blur-md space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src={TESTIMONIALS_DATA[testimonialIndex].avatar} 
                  alt={TESTIMONIALS_DATA[testimonialIndex].name} 
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white">{TESTIMONIALS_DATA[testimonialIndex].name}</h4>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                    {TESTIMONIALS_DATA[testimonialIndex].company} • <span className="font-mono text-[9px] uppercase tracking-wide">{language === 'en' ? TESTIMONIALS_DATA[testimonialIndex].industryEn : TESTIMONIALS_DATA[testimonialIndex].industryFi}</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-1">
                {[...Array(TESTIMONIALS_DATA[testimonialIndex].stars)].map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="font-sans text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "{language === 'en' ? TESTIMONIALS_DATA[testimonialIndex].textEn : TESTIMONIALS_DATA[testimonialIndex].textFi}"
              </p>

              {TESTIMONIALS_DATA[testimonialIndex].isPlaceholder && (
                <span className="inline-block px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 text-[8px] font-mono tracking-tight">
                  PLACEHOLDER
                </span>
              )}

              {/* Slider Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <span className="font-mono text-[10px] text-slate-400">
                  {testimonialIndex + 1} / {TESTIMONIALS_DATA.length}
                </span>
                <div className="flex gap-2">
                  <button 
                    onClick={handlePrevTestimonial}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button 
                    onClick={handleNextTestimonial}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="mb-20 sm:mb-28 text-center space-y-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {language === 'en' ? 'Trusted By Businesses Across Industries' : 'Luotettava kumppani kaikilla toimialoilla'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 opacity-65">
            {['Nordic Care', 'Lumi Atelier', 'Aurora Partners', 'Polaris Estate', 'Apex Rakennus', 'Savo Logistics'].map((brand, i) => (
              <div 
                key={i}
                className="px-4 py-2 border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/30 dark:bg-slate-900/20 rounded-xl filter grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-default"
              >
                <span className="font-sans font-bold tracking-tight text-xs sm:text-sm text-slate-400 dark:text-slate-600 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Our Process: Interactive Timeline */}
        <div className="mb-20 sm:mb-28 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {language === 'en' ? 'Our Architectural Process' : 'Käytännön suunnitteluprosessimme'}
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {language === 'en' 
                ? "Every project is meticulously engineered following a repeatable, transparent blueprint."
                : "Jokainen projekti toteutetaan järjestelmällisen, läpinäkyvän prosessimme mukaisesti."
              }
            </p>
          </div>

          {/* Steps Horizontal Selectors (Interactive Timeline) */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
            {PROCESS_STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => setActiveStepId(step.id)}
                className={`py-2 px-3 rounded-xl text-center font-sans font-bold text-xs cursor-pointer transition-all ${
                  activeStepId === step.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className="font-mono text-[9px] block opacity-70">0{step.id}</span>
                <span>{language === 'en' ? step.titleEn : step.titleFi.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Active Step Panel */}
          <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-slate-800/10 border border-slate-100 dark:border-slate-800/60 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="font-mono text-xs font-bold text-blue-600 dark:text-cyan-400">
                {language === 'en' ? `PROCESS PHASE 0${activeStepId}` : `PROSESSIVAIHE 0${activeStepId}`}
              </span>
              <h4 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                {language === 'en' ? PROCESS_STEPS[activeStepId - 1].titleEn : PROCESS_STEPS[activeStepId - 1].titleFi}
              </h4>
              <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'en' ? PROCESS_STEPS[activeStepId - 1].descEn : PROCESS_STEPS[activeStepId - 1].descFi}
              </p>
            </div>
            
            <div className="md:col-span-5 bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-extrabold tracking-wider font-sans block">
                {language === 'en' ? 'Key Deliverables' : 'Keskeiset tuotokset'}
              </span>
              <ul className="space-y-2">
                {(language === 'en' ? PROCESS_STEPS[activeStepId - 1].deliverablesEn : PROCESS_STEPS[activeStepId - 1].deliverablesFi).map((del, index) => (
                  <li key={index} className="flex items-center gap-2 font-sans text-xs text-slate-600 dark:text-slate-300">
                    <CheckCircle2 size={13} className="text-emerald-500" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Results That Matter: Statistic Cards */}
        <div className="mb-20 sm:mb-28 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {language === 'en' ? 'Results That Matter' : 'Tulokset, joilla on merkitystä'}
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {language === 'en' 
                ? "Measurable, verified business metrics driving long-term enterprise growth."
                : "Mitattavia ja todennettuja yritystuloksia, jotka ohjaavat pitkän aikavälin kasvua."
              }
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {STATS_DATA.map((stat, idx) => (
              <div 
                key={idx}
                className="p-5 bg-slate-50/50 dark:bg-slate-800/10 border border-slate-100 dark:border-slate-800/60 rounded-2xl text-center space-y-2"
              >
                <p className="font-mono text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-cyan-400">
                  {animatedStats[stat.labelEn] !== undefined ? animatedStats[stat.labelEn] : 0}
                  {stat.suffix}
                </p>
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white leading-tight">
                    {language === 'en' ? stat.labelEn : stat.labelFi}
                  </h4>
                  <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400">
                    {language === 'en' ? stat.descEn : stat.descFi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Grid */}
        <div className="mb-20 sm:mb-28 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {language === 'en' ? 'Our Modern Stack' : 'Käyttämämme modernit teknologiat'}
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {language === 'en' 
                ? "We combine elite headless frameworks, modern databases, and state-of-the-art AI systems."
                : "Yhdistämme laadukkaat headless-rakenteet, modernit tietokannat ja uusimmat tekoälyjärjestelmät."
              }
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {TECH_DATA.map((tech) => (
              <div 
                key={tech.name}
                className="px-3.5 py-2.5 bg-slate-50/50 dark:bg-slate-800/10 border border-slate-100 dark:border-slate-800/60 rounded-xl hover:-translate-y-0.5 transition-all flex items-center gap-2 group cursor-default"
              >
                {getIcon(tech.icon, 14, "text-blue-500 dark:text-cyan-400 group-hover:scale-110 transition-transform")}
                <div>
                  <span className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">
                    {tech.name}
                  </span>
                  <span className="font-sans text-[10px] block text-slate-400 dark:text-slate-500 max-w-[12rem] truncate">
                    {language === 'en' ? tech.descEn : tech.descFi}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industries We Serve */}
        <div className="mb-20 sm:mb-28 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {language === 'en' ? 'Industries We Serve' : 'Toimialat, joita palvelemme'}
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {language === 'en' 
                ? "Tailored digital engineering designed specifically for your commercial sectors."
                : "Yksilöllistä digitaalista suunnittelua, joka vastaa tarkasti toimialasi tarpeisiin."
              }
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {INDUSTRIES_SERVED.map((ind) => (
              <div 
                key={ind.id}
                className="p-5 bg-slate-50/50 dark:bg-slate-800/10 border border-slate-100 dark:border-slate-800/60 rounded-2xl hover:border-blue-500/30 dark:hover:border-cyan-400/30 transition-all text-center space-y-3 group"
              >
                <div className="mx-auto w-10 h-10 rounded-full bg-blue-500/10 dark:bg-cyan-500/10 flex items-center justify-center text-blue-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                  {getIcon(ind.icon, 18)}
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {language === 'en' ? ind.nameEn : ind.nameFi}
                  </h4>
                  <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {language === 'en' ? ind.descEn : ind.descFi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="mb-20 sm:mb-28 max-w-3xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {language === 'en' ? 'Frequently Asked Questions' : 'Usein kysytyt kysymykset'}
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {language === 'en' 
                ? "Got questions about our portfolio, technologies, or custom budgets? Find answers here."
                : "Onko sinulla kysyttävää työnäytteistämme, prosesseistamme tai hinnoista? Löydät vastaukset tästä."
              }
            </p>
          </div>

          <div className="space-y-3">
            {FAQS_DATA.map((faq) => {
              const isOpen = expandedFaqId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-slate-800/10"
                >
                  <button
                    onClick={() => setExpandedFaqId(isOpen ? null : faq.id)}
                    className="w-full p-4 text-left flex justify-between items-center font-sans font-bold text-sm text-slate-900 dark:text-white cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <span>{language === 'en' ? faq.qEn : faq.qFi}</span>
                    <ChevronDown size={16} className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-slate-150 dark:border-slate-800/80 p-4 font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-white/40 dark:bg-transparent"
                      >
                        {language === 'en' ? faq.aEn : faq.aFi}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Section */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-950 text-white text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none"></div>
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
              {language === 'en' ? 'Ready to Build Your Next Digital Project?' : 'Oletko valmis rakentamaan seuraavan digihankkeesi?'}
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-400 leading-relaxed">
              {language === 'en' 
                ? "Let's create a website, AI solution, marketing strategy, or custom software that helps your business grow."
                : "Luodaan verkkosivusto, tekoälyratkaisu, markkinointistrategia tai kustomoitu ohjelmisto, joka auttaa yritystäsi kasvamaan."
              }
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 relative z-10 max-w-md mx-auto">
            <button
              onClick={() => openConsultation(language === 'en' ? 'Request Custom Quote' : 'Pyydä räätälöity tarjous')}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-xs tracking-wide shadow-lg shadow-blue-500/20 cursor-pointer transition-all hover:-translate-y-0.5"
            >
              {language === 'en' ? 'Request Custom Quote' : 'Pyydä räätälöity tarjous'}
            </button>
            <button
              onClick={() => openConsultation(language === 'en' ? 'Book Free Consultation' : 'Varaa maksuton konsultaatio')}
              className="w-full sm:w-auto px-6 py-3 bg-slate-900 border border-slate-850 hover:bg-slate-800 text-slate-200 rounded-xl font-sans font-bold text-xs cursor-pointer transition-colors"
            >
              {language === 'en' ? 'Book Free Consultation' : 'Varaa maksuton konsultaatio'}
            </button>
          </div>
        </div>

      </div>

      {/* Case Study slider / modal overlay */}
      <AnimatePresence>
        {selectedCaseStudyId && (() => {
          const project = PORTFOLIO_DATA.find(p => p.id === selectedCaseStudyId);
          const extra = PROJECT_EXTRAS[selectedCaseStudyId];
          if (!project || !extra) return null;

          return (
            <motion.div 
              key="case-study-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-end"
            >
              <div 
                className="absolute inset-0 cursor-pointer"
                onClick={() => setSelectedCaseStudyId(null)}
              ></div>

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative w-full max-w-4xl bg-white dark:bg-slate-900 h-full overflow-y-auto shadow-2xl p-6 sm:p-10 space-y-8 flex flex-col justify-between border-l border-slate-200 dark:border-slate-800"
              >
                <div className="space-y-6">
                  {/* Close Header */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setSelectedCaseStudyId(null)}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center gap-1 cursor-pointer font-sans text-xs font-bold"
                    >
                      <ArrowLeft size={14} />
                      <span>{language === 'en' ? 'Back' : 'Takaisin'}</span>
                    </button>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">
                      {language === 'en' ? 'Case Study Analysis' : 'Tapaustutkimus'}
                    </span>
                  </div>

                  {/* Intro Grid */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 font-sans font-bold uppercase tracking-wider">
                        {project.category.toUpperCase()}
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="px-2.5 py-1 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-sans font-bold uppercase tracking-wider">
                        {language === 'en' ? extra.industryEn : extra.industryFi}
                      </span>
                    </div>

                    <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white leading-tight">
                      {language === 'en' ? project.titleEn : project.titleFi}
                    </h3>
                    <p className="font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      {language === 'en' ? 'Client:' : 'Asiakas:'} {language === 'en' ? project.clientEn : project.clientFi} • {language === 'en' ? extra.countryEn : extra.countryFi}
                    </p>
                  </div>

                  {/* Challenge & Solution Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/80 space-y-3">
                      <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wide">
                        <Info size={14} className="text-blue-500" />
                        <span>{language === 'en' ? 'The Challenge' : 'Haaste'}</span>
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {language === 'en' ? extra.challengeEn : extra.challengeFi}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-blue-50/20 dark:bg-cyan-950/10 border border-blue-100/30 dark:border-cyan-900/20 space-y-3">
                      <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wide">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        <span>{language === 'en' ? 'The Solution' : 'Ratkaisu'}</span>
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {language === 'en' ? extra.solutionEn : extra.solutionFi}
                      </p>
                    </div>
                  </div>

                  {/* Results Metrics Box */}
                  <div className="p-5 bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/20 rounded-2xl space-y-1">
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase font-extrabold tracking-widest font-sans flex items-center gap-1.5">
                      <Sparkles size={11} />
                      {language === 'en' ? 'Audited Deliverable Performance' : 'Mitattu lopputulos suorituskyvylle'}
                    </div>
                    <div className="font-sans font-extrabold text-base sm:text-lg text-slate-900 dark:text-emerald-300 leading-tight">
                      {language === 'en' ? project.resultsEn : project.resultsFi}
                    </div>
                  </div>

                  {/* Video Integration (HTML5 custom wrapper if available) */}
                  {extra.video && (
                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider font-sans block">
                        {language === 'en' ? 'Platform Demo Video' : 'Alustan demovideo'}
                      </span>
                      <div className="aspect-video w-full rounded-2xl overflow-hidden relative border border-slate-200 dark:border-slate-800">
                        <video 
                          src={extra.video} 
                          controls 
                          playsInline
                          className="w-full h-full object-cover"
                          poster={project.image}
                        />
                      </div>
                    </div>
                  )}

                  {/* Gallery Grid */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider font-sans block">
                      {language === 'en' ? 'Interface Gallery' : 'Käyttöliittymäkuvat'}
                    </span>
                    <div className="grid grid-cols-3 gap-3">
                      {extra.gallery.map((imgUrl, i) => (
                        <div key={i} className="aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800/80">
                          <img 
                            src={imgUrl} 
                            alt={`Gallery ${i}`} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies Used badges */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider font-sans block">
                      {t.techUsedLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map(tItem => (
                        <span 
                          key={tItem}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-xs font-semibold font-sans border border-slate-200/40 dark:border-slate-700/40"
                        >
                          {tItem}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Case Study Review Section */}
                  <div className="p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800 space-y-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={extra.clientReview.avatar} 
                        alt={extra.clientReview.name} 
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h5 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-tight">
                          {extra.clientReview.name}
                        </h5>
                        <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                          {language === 'en' ? extra.clientReview.roleEn : extra.clientReview.roleFi} • {extra.clientReview.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="font-sans text-xs sm:text-sm italic text-slate-600 dark:text-slate-300 leading-relaxed">
                      "{language === 'en' ? extra.clientReview.reviewEn : extra.clientReview.reviewFi}"
                    </p>
                  </div>

                  {/* Related Projects navigation */}
                  <div className="space-y-3">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider font-sans block">
                      {language === 'en' ? 'Related Case Studies' : 'Samankaltaiset työnäytteet'}
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      {extra.relatedProjectIds.map(pId => {
                        const relP = PORTFOLIO_DATA.find(p => p.id === pId);
                        if (!relP) return null;
                        return (
                          <div 
                            key={pId}
                            onClick={() => setSelectedCaseStudyId(pId)}
                            className="p-3 border border-slate-200/60 dark:border-slate-800 rounded-xl hover:border-blue-500 dark:hover:border-cyan-400 cursor-pointer bg-slate-50/20 dark:bg-slate-900/30 transition-all text-left space-y-1.5"
                          >
                            <img src={relP.image} alt={relP.titleEn} referrerPolicy="no-referrer" className="w-full h-20 object-cover rounded-lg" />
                            <h6 className="font-sans font-bold text-xs text-slate-900 dark:text-white truncate">
                              {language === 'en' ? relP.titleEn : relP.titleFi}
                            </h6>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Floating Bottom action bar */}
                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-left">
                    <p className="font-sans text-[10px] text-slate-400 uppercase tracking-widest">{language === 'en' ? 'Solve similar challenge?' : 'Onko sinulla sama tarve?'}</p>
                    <p className="font-sans text-xs font-bold text-slate-800 dark:text-slate-200">{language === 'en' ? 'Book a strategic planning workshop.' : 'Varaa maksuton suunnittelupalaveri.'}</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCaseStudyId(null);
                      openConsultation(language === 'en' ? `Inquiry regarding ${project.titleEn}` : `Kysely liittyen: ${project.titleFi}`);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-xs tracking-wide shadow-md cursor-pointer transition-all hover:-translate-y-0.5 text-center"
                  >
                    {language === 'en' ? 'Similar Project Consultation' : 'Sovi ilmainen konsultaatio'}
                  </button>
                </div>

              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

    </section>
  );
}
