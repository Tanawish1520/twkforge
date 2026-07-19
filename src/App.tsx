import { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Calendar, 
  Sparkles, 
  Shield, 
  TrendingUp, 
  Cpu, 
  Star, 
  ChevronRight, 
  Award,
  Zap,
  Quote
} from 'lucide-react';
import { Page, Language, Theme } from './types';
import { TRANSLATIONS, SERVICES_DATA, PORTFOLIO_DATA, FAQ_DATA } from './translations';

// Components imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HomeImprovedSections from './components/HomeImprovedSections';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import AboutSection from './components/AboutSection';
import IndustriesSection from './components/IndustriesSection';
import PricingSection from './components/PricingSection';
import BlogSection from './components/BlogSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import ConsultationModal from './components/ConsultationModal';
import CookieConsent from './components/CookieConsent';
import FloatingAssistant from './components/FloatingAssistant';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('twkforge_language');
      return (saved === 'en' || saved === 'fi') ? saved : 'en';
    } catch (e) {
      return 'en';
    }
  });
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('twkforge_theme') as Theme | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  });
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationPreSelect, setConsultationPreSelect] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);

  const t = TRANSLATIONS[language];

  // Save language to localStorage when changed
  useEffect(() => {
    try {
      localStorage.setItem('twkforge_language', language);
    } catch (e) {}
  }, [language]);

  // Handle scroll events for progress and back-to-top
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Sync on Mount and update
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('twkforge_theme', theme);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenConsultation = (subjectText?: string) => {
    setConsultationPreSelect(subjectText || '');
    setIsConsultationOpen(true);
  };

  // Testimonials database
  const testimonials = [
    {
      id: 1,
      quoteEn: "TWK Forge completely redesigned our booking portal and technical SEO. In just two months, our physical clinic received a 142% rise in active online reservations. Simply world-class engineers.",
      quoteFi: "TWK Forge uudisti potilasvarausportaalin ja teknisen SEO:n. Vain kahdessa kuukaudessa klinikkamme sai 142 % kasvun verkkovarauksissa. Todellista maailmanluokan osaamista.",
      author: "Heikki Kolehmainen",
      roleEn: "Founder, Nordic Care",
      roleFi: "Perustaja, Nordic Care",
      company: "Nordic Care Group",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80"
    },
    {
      id: 2,
      quoteEn: "Migrating to TWK Forge’s custom React/Next.js store gave us a 3.4x faster loading speed. Our Shopify checkout bounce rate dropped drastically, and sales values rose. Outstanding UI and conversion analytics.",
      quoteFi: "Siirtyminen TWK Forgen räätälöityyn React/Next.js-kauppaan toi 3,4 kertaa nopeamman latausajan. Ostoskorin hylkäysprosentti laski huomattavasti ja myynti kasvoi. Upea käyttöliittymä ja analytiikka.",
      author: "Laura Järvinen",
      roleEn: "Operations Lead, Lumi",
      roleFi: "Operatiivinen johtaja, Lumi",
      company: "Lumi Atelier Oy",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 antialiased font-sans">
      
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* Dynamic Navigation Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
        openConsultation={() => handleOpenConsultation()}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Pages/Sections wrapper */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <div className="animate-fade-in">
            {/* 1. Immersive Hero & Automation Playground */}
            <Hero
              language={language}
              onPageChange={setActivePage}
              openConsultation={() => handleOpenConsultation()}
            />

            {/* 2. Improved Home Sections (What We Do, Why Choose Us, Industries, Process, Starting Prices) */}
            <HomeImprovedSections 
              language={language} 
              onPageChange={setActivePage} 
              openConsultation={handleOpenConsultation} 
            />

            {/* 4. Portfolio Showcase Preview */}
            <section className="py-20 sm:py-28 bg-white dark:bg-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center md:text-left">
                    <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                      {language === 'en' ? 'Client Case Studies' : 'Referenssit'}
                    </span>
                    <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white leading-none">
                      {language === 'en' ? 'Engineered For High Growth' : 'Rakennettu nopeaan skaalaukseen'}
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      setActivePage('portfolio');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    id="home-explore-portfolio-btn"
                    className="px-5 py-3 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-sans font-bold text-xs sm:text-sm transition-all cursor-pointer"
                  >
                    {language === 'en' ? 'View All Projects' : 'Katso kaikki työt'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {PORTFOLIO_DATA.slice(0, 2).map((proj) => (
                    <div key={proj.id} className="group bg-slate-50/50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl space-y-4">
                      <div className="aspect-video overflow-hidden rounded-xl bg-slate-100 relative">
                        <img 
                          src={proj.image} 
                          alt={proj.titleEn} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white">
                          {language === 'en' ? proj.titleEn : proj.titleFi}
                        </h3>
                        <p className="font-sans text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {language === 'en' ? proj.descriptionEn : proj.descriptionFi}
                        </p>
                        <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <TrendingUp size={12} />
                          <span>{language === 'en' ? proj.resultsEn : proj.resultsFi}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* 5. Client Testimonials Carousels */}
            <section className="py-20 sm:py-24 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-200/50 dark:border-slate-800/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                    {language === 'en' ? 'Verified Client Voices' : 'Asiakkaidemme kokemuksia'}
                  </span>
                  <h2 className="font-sans font-extrabold text-3xl text-slate-900 dark:text-white">
                    {language === 'en' ? 'Trusted by Leaders in Finland & Beyond' : 'Luotettu Suomessa ja maailmalla'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {testimonials.map((test) => (
                    <div key={test.id} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6 relative shadow-sm">
                      <Quote className="absolute top-6 right-6 text-slate-200 dark:text-slate-850 h-10 w-10 pointer-events-none" />
                      
                      <div className="space-y-3 relative z-10 text-left">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={14} className="fill-yellow-400 stroke-yellow-400" />
                          ))}
                        </div>
                        <p className="font-sans text-slate-600 dark:text-slate-300 italic text-sm sm:text-base leading-relaxed">
                          "{language === 'en' ? test.quoteEn : test.quoteFi}"
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/60 relative z-10 text-left">
                        <img 
                          src={test.image} 
                          alt={test.author} 
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border border-slate-200/60"
                        />
                        <div className="font-sans">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{test.author}</h4>
                          <p className="text-[10px] text-slate-400">
                            {language === 'en' ? test.roleEn : test.roleFi} • <span className="font-bold text-blue-500">{test.company}</span>
                          </p>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* 6. Dynamic FAQ Preview (3 items) */}
            <section className="py-20 bg-white dark:bg-slate-900">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-12">
                <div className="space-y-3">
                  <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
                    {language === 'en' ? 'Frequently Answered Questions' : 'Usein kysytyt kysymykset'}
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-slate-500">
                    {language === 'en' ? 'Get quick answers to common technical queries.' : 'Vastauksia yleisimpiin kysymyksiin.'}
                  </p>
                </div>

                <div className="space-y-4 text-left">
                  {FAQ_DATA.slice(0, 3).map((item) => (
                    <div key={item.id} className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
                      <h4 className="font-sans font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {language === 'en' ? item.questionEn : item.questionFi}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                        {language === 'en' ? item.answerEn : item.answerFi}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <button
                    onClick={() => {
                      setActivePage('faq');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    id="home-explore-faq-btn"
                    className="inline-flex items-center gap-1 font-sans text-xs sm:text-sm font-bold text-blue-600 dark:text-cyan-400 hover:text-blue-700 cursor-pointer"
                  >
                    {language === 'en' ? 'See all FAQs' : 'Katso kaikki UKK-vastaukset'}
                    <ChevronRight size={15} />
                  </button>
                </div>

              </div>
            </section>

            {/* 7. Full Page Call To Action (Large conversion banner) */}
            <section className="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden">
              {/* Glowing decorative circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none"></div>

              <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-8">
                <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight max-w-3xl mx-auto">
                  {language === 'en' ? 'Ready to Grow Your Business?' : 'Valmiina kasvattamaan yritystäsi?'}
                </h2>
                <p className="font-sans text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  {language === 'en' 
                    ? "Whether you need a website, SEO, AI automation, or digital marketing, we're ready to help you build a solution that delivers measurable results."
                    : "Tarvitsetpa sitten verkkosivuston, hakukoneoptimointia (SEO), tekoälyautomaatiota tai digitaalista markkinointia, olemme valmiita auttamaan sinua rakentamaan ratkaisun, joka tuo mitattavia tuloksia."}
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                  <button
                    onClick={() => handleOpenConsultation(language === 'en' ? 'Free Proposal Request' : 'Maksuton tarjouspyyntö')}
                    id="cta-primary-btn"
                    className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 cursor-pointer transition-all hover:-translate-y-0.5"
                  >
                    {language === 'en' ? 'Request a Free Proposal' : 'Pyydä maksuton tarjous'}
                  </button>
                  <button
                    onClick={() => handleOpenConsultation(language === 'en' ? 'Book Free Consultation' : 'Varaa maksuton konsultaatio')}
                    id="cta-secondary-btn"
                    className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 border border-slate-850 hover:bg-slate-800 text-slate-200 rounded-xl font-sans font-bold text-sm cursor-pointer transition-colors"
                  >
                    {language === 'en' ? 'Book a Free Consultation' : 'Varaa maksuton konsultaatio'}
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* Dynamic Inner Page Sections */}
        {activePage === 'about' && (
          <AboutSection language={language} />
        )}
        {activePage === 'services' && (
          <ServicesSection language={language} openConsultation={handleOpenConsultation} />
        )}
        {activePage === 'portfolio' && (
          <PortfolioSection language={language} openConsultation={handleOpenConsultation} />
        )}
        {activePage === 'industries' && (
          <IndustriesSection language={language} />
        )}
        {activePage === 'pricing' && (
          <PricingSection language={language} openConsultation={handleOpenConsultation} />
        )}
        {activePage === 'blog' && (
          <BlogSection language={language} />
        )}
        {activePage === 'faq' && (
          <FAQSection language={language} onOpenConsultation={() => handleOpenConsultation()} />
        )}
        {activePage === 'contact' && (
          <ContactSection language={language} openConsultation={() => handleOpenConsultation()} servicePreSelect={consultationPreSelect} />
        )}
      </main>

      {/* Persistent Sitemap Footer */}
      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenCookies={() => setIsCookieSettingsOpen(true)}
        onPageChange={setActivePage}
      />

      {/* consultation reservation flow step-by-step wizard drawer popup */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        language={language}
        defaultService={consultationPreSelect}
      />

      {/* Cookie Consent Panel */}
      <CookieConsent
        language={language}
        isOpen={isCookieSettingsOpen}
        onClose={() => setIsCookieSettingsOpen(false)}
      />

      {/* Interactive AI Assistant */}
      <FloatingAssistant
        language={language}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Back to Top Trigger Button */}
      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          id="back-to-top-btn"
          className="fixed bottom-6 right-6 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl shadow-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-all z-40 group hover:-translate-y-0.5"
        >
          <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

    </div>
  );
}
