import { useState } from 'react';
import { Menu, X, Globe, Sun, Moon, Calendar, ArrowUpRight, Cpu, TrendingUp, Sparkles, ShoppingBag, ChevronDown } from 'lucide-react';
import { Page, Language, Theme } from '../types';
import { TRANSLATIONS } from '../translations';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  openConsultation: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Navbar({
  activePage,
  setActivePage,
  language,
  setLanguage,
  theme,
  toggleTheme,
  openConsultation,
  mobileMenuOpen,
  setMobileMenuOpen,
}: NavbarProps) {
  const t = TRANSLATIONS[language];
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  const navItems: { id: Page; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.about },
    { id: 'services', label: t.services },
    { id: 'portfolio', label: t.portfolio },
    { id: 'industries', label: t.industries },
    { id: 'pricing', label: t.pricing },
    { id: 'blog', label: t.blog },
    { id: 'faq', label: t.faq },
    { id: 'contact', label: t.contact },
  ];

  const megaMenuCategories = [
    {
      id: 'web-software',
      icon: Globe,
      titleEn: 'Web & Software',
      titleFi: 'Verkko & Ohjelmat',
      itemsEn: ['Business Websites', 'Landing Pages', 'E-commerce Stores', 'Web Applications', 'Website Redesigns'],
      itemsFi: ['Yrityssivustot', 'Laskeutumissivut', 'Verkkokaupat', 'Verkkosovellukset', 'Sivustojen uudistukset']
    },
    {
      id: 'ai-automation',
      icon: Cpu,
      titleEn: 'AI & Automation',
      titleFi: 'Tekoäly & Automaatio',
      itemsEn: ['AI Chatbots', 'AI Voice Agents', 'CRM Automation', 'Workflow Automation', 'Custom AI Solutions'],
      itemsFi: ['AI-chatbotit', 'AI-puheagentit', 'CRM-automaatio', 'Työnkulun automaatio', 'Kustomoidut AI-ratkaisut']
    },
    {
      id: 'marketing-growth',
      icon: TrendingUp,
      titleEn: 'Digital Marketing',
      titleFi: 'Digimarkkinointi',
      itemsEn: ['SEO & Google Rankings', 'Local SEO Services', 'Google Search Ads', 'Meta Ad Campaigns', 'Email Marketing'],
      itemsFi: ['Hakukoneoptimointi', 'Paikallinen SEO', 'Google-mainonta', 'Meta-mainoskampanjat', 'Sähköpostimarkkinointi']
    },
    {
      id: 'creative-studio',
      icon: Sparkles,
      titleEn: 'Creative Studio',
      titleFi: 'Luova Studio',
      itemsEn: ['3D Product Animation', 'CGI Product Rendering', 'Motion Graphics', 'UGC Video Production', 'Short-form Editing'],
      itemsFi: ['3D-tuoteanimaatiot', 'CGI-tuoterenderöinti', 'Motion Graphics', 'UGC-videontuotanto', 'Lyhytvideoiden editointi']
    },
    {
      id: 'ecommerce',
      icon: ShoppingBag,
      titleEn: 'E-commerce Solutions',
      titleFi: 'Verkkokaupparatkaisut',
      itemsEn: ['Shopify Development', 'WooCommerce Stores', 'Amazon Assets', 'TikTok Shop Setup', 'Conversion Rate Opt.'],
      itemsFi: ['Shopify-kehitys', 'WooCommerce-kaupat', 'Amazon-materiaalit', 'TikTok Shop -pystytys', 'Konversio-optimointi']
    }
  ];

  const handleNavClick = (page: Page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 dark:border-slate-800/50 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center cursor-pointer group"
          >
            <BrandLogo size={40} />
          </div>

          {/* Desktop Navigation links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              if (item.id === 'services') {
                return (
                  <div
                    key={item.id}
                    className=""
                    onMouseEnter={() => setIsServicesHovered(true)}
                    onMouseLeave={() => setIsServicesHovered(false)}
                  >
                    <button
                      onClick={() => handleNavClick('services')}
                      id={`nav-item-${item.id}`}
                      className={`px-3.5 py-1.5 rounded-lg font-sans text-sm font-medium transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                        isActive
                          ? 'text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={14} className={`transition-transform duration-200 ${isServicesHovered ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Mega Menu Dropdown */}
                    {isServicesHovered && (
                      <div className="absolute top-full left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 bg-white dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-2xl p-6 grid grid-cols-5 gap-4 z-50 animate-fade-in backdrop-blur-md">
                        {megaMenuCategories.map((cat) => {
                          const IconComp = cat.icon;
                          const title = language === 'en' ? cat.titleEn : cat.titleFi;
                          const items = language === 'en' ? cat.itemsEn : cat.itemsFi;
                          return (
                            <div key={cat.id} className="space-y-3">
                              <div className="flex items-center gap-1.5 font-bold font-sans text-xs text-blue-600 dark:text-cyan-400 border-b border-slate-100 dark:border-slate-800/60 pb-2">
                                <IconComp size={14} className="stroke-[2]" />
                                <span className="truncate">{title}</span>
                              </div>
                              <ul className="space-y-1.5">
                                {items.map((srvItem, i) => (
                                  <li key={i}>
                                    <button
                                      onClick={() => {
                                        handleNavClick('services');
                                        setIsServicesHovered(false);
                                      }}
                                      className="text-left font-sans text-[11px] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors block w-full py-0.5 truncate cursor-pointer"
                                    >
                                      {srvItem}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`px-3.5 py-1.5 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Controls Panel (Language, Theme, CTA) */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Premium Language Selector Segmented Toggle */}
            <div 
              title="Change Language" 
              className="relative flex items-center border border-slate-200/60 dark:border-slate-800/60 rounded-full p-1 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md shadow-sm group"
            >
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center pointer-events-none z-50">
                <span className="bg-slate-900 text-white text-[10px] px-2.5 py-1 rounded-md font-medium tracking-wide whitespace-nowrap shadow-md">
                  Change Language
                </span>
                <span className="w-1.5 h-1.5 bg-slate-900 rotate-45 -mt-0.75"></span>
              </div>

              <button
                onClick={() => setLanguage('en')}
                id="lang-en-btn"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-sans transition-all duration-300 cursor-pointer ${
                  language === 'en'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span>🇬🇧</span>
                <span>English</span>
              </button>
              <button
                onClick={() => setLanguage('fi')}
                id="lang-fi-btn"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-sans transition-all duration-300 cursor-pointer ${
                  language === 'fi'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span>🇫🇮</span>
                <span>Suomi</span>
              </button>
            </div>

            {/* Premium Theme Switcher */}
            <button
              onClick={toggleTheme}
              id="theme-toggle-btn"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              className="relative w-14 h-8 rounded-full p-1 bg-slate-200/60 dark:bg-slate-850/60 border border-slate-300/40 dark:border-slate-750/40 backdrop-blur-md cursor-pointer transition-colors duration-300 flex items-center group"
            >
              {/* sliding indicator */}
              <div 
                className={`w-6 h-6 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex items-center justify-center transition-transform duration-500 ease-out z-10 ${
                  theme === 'dark' ? 'translate-x-6' : 'translate-x-0'
                }`}
              >
                {theme === 'light' ? (
                  <Sun size={13} className="text-amber-500 fill-amber-100" />
                ) : (
                  <Moon size={13} className="text-cyan-400 fill-cyan-950/40" />
                )}
              </div>
              
              {/* background icons */}
              <div className="absolute inset-0 flex items-center justify-between px-2 text-slate-450 dark:text-slate-500 pointer-events-none">
                <Sun size={11} className={`transition-opacity duration-300 ${theme === 'light' ? 'opacity-0' : 'opacity-100'}`} />
                <Moon size={11} className={`transition-opacity duration-300 ${theme === 'dark' ? 'opacity-0' : 'opacity-100'}`} />
              </div>
            </button>

            {/* Consultation CTA */}
            <button
              onClick={openConsultation}
              id="nav-consultation-btn"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-semibold rounded-lg group bg-gradient-to-br from-blue-600 to-cyan-500 text-white hover:text-white dark:text-white focus:ring-2 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 cursor-pointer transition-all shadow-md shadow-blue-600/10 hover:shadow-blue-600/20"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-slate-900 dark:bg-slate-900 rounded-md group-hover:bg-opacity-0 flex items-center gap-1.5 font-sans font-medium text-xs tracking-wide">
                <Calendar size={13} />
                {t.bookConsultation}
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile controls & Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Premium Language Selector Mobile */}
            <div 
              title="Change Language" 
              className="relative flex items-center border border-slate-200/60 dark:border-slate-800/60 rounded-full p-0.5 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md shadow-sm"
            >
              <button
                onClick={() => setLanguage('en')}
                id="lang-en-mobile"
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold font-sans transition-all duration-300 cursor-pointer ${
                  language === 'en'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <span>🇬🇧</span>
                <span className="hidden xs:inline">EN</span>
              </button>
              <button
                onClick={() => setLanguage('fi')}
                id="lang-fi-mobile"
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold font-sans transition-all duration-300 cursor-pointer ${
                  language === 'fi'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <span>🇫🇮</span>
                <span className="hidden xs:inline">FI</span>
              </button>
            </div>

            {/* Premium Theme Switcher Mobile */}
            <button
              onClick={toggleTheme}
              id="theme-toggle-mobile"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              className="relative w-12 h-7 rounded-full p-0.5 bg-slate-200/60 dark:bg-slate-850/60 border border-slate-300/40 dark:border-slate-750/40 backdrop-blur-md cursor-pointer transition-colors duration-300 flex items-center"
            >
              <div 
                className={`w-5.5 h-5.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center transition-transform duration-505 ease-out z-10 ${
                  theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
                }`}
              >
                {theme === 'light' ? (
                  <Sun size={11} className="text-amber-500 fill-amber-100" />
                ) : (
                  <Moon size={11} className="text-cyan-400 fill-cyan-950/40" />
                )}
              </div>
            </button>

            {/* Menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
              className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-950 px-4 pt-2 pb-6 space-y-2 animate-fade-in transition-colors duration-300">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-mobile-${item.id}`}
                  className={`w-full text-left px-4 py-2.5 rounded-lg font-sans text-sm font-medium transition-all ${
                    isActive
                      ? 'text-blue-600 dark:text-cyan-400 bg-blue-50/70 dark:bg-blue-950/40'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/30'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800/60 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultation();
              }}
              id="mobile-consultation-btn"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-lg font-sans font-semibold text-sm shadow-md flex items-center justify-center gap-1.5"
            >
              <Calendar size={15} />
              {t.bookConsultation}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
