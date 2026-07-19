import { useState } from 'react';
import { 
  Check, 
  X, 
  HelpCircle, 
  ArrowRight, 
  Sparkles, 
  Shield, 
  Calendar, 
  Smartphone, 
  Globe, 
  Code, 
  ShoppingCart, 
  Zap, 
  Search, 
  MapPin, 
  MessageSquare, 
  Settings, 
  Target, 
  Share2, 
  PenTool, 
  Palette, 
  CheckCircle2, 
  Users, 
  Database, 
  GitMerge,
  Info,
  Laptop,
  RefreshCw
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface PricingSectionProps {
  language: Language;
  openConsultation: (planPreSelect?: string) => void;
}

const LOCAL_TRANS = {
  en: {
    pageTitle: "Transparent Pricing",
    pageSubtitle: "Flexible pricing designed to fit businesses of every size. Whether you need a simple website, ongoing maintenance, SEO, AI automation, or a completely custom solution, TWK Forge provides transparent pricing with no hidden fees.",
    
    sec1Title: "Website Development",
    sec1Subtitle: "Select from our range of bespoke development plans designed to establish a powerful, secure, and fast digital storefront.",
    startingFrom: "Starting from",
    getStarted: "Get Started",
    letsBuild: "Let's Build",
    requestQuote: "Request Quote",
    popularBadge: "Most Popular",
    
    sec2Title: "Website Care & Growth Plans",
    sec2Subtitle: "Keep your website secure, fast, and growing every month.",
    choosePlan: "Choose Plan",
    perMonth: "/month",
    
    sec3Title: "Additional Expert Services",
    sec3Subtitle: "A la carte professional services to scale your digital presence precisely when you need them.",
    startingFromLabel: "Starting From",
    customPriceLabel: "Custom",
    
    sec4Title: "Need Something Bigger?",
    sec4Subtitle: "We build custom digital solutions tailored to your business.",
    customPricing: "Custom Pricing",
    requestProposal: "Request a Free Proposal",
    
    sec5Title: "Compare Monthly Care Plans",
    sec5Subtitle: "A side-by-side comparison of deliverables across our ongoing maintenance packages.",
    featuresCol: "Included Features",
    
    sec6Title: "Need something unique?",
    sec6Subtitle: "Every business is different. Request a free custom proposal and we'll prepare a solution tailored to your goals and budget.",
    requestCustomQuote: "Request Custom Quote",
    bookFreeConsultation: "Book Free Consultation",
    
    noticeTitle: "Pricing Information & Disclaimers",
    noticeText: "All prices shown are starting prices and may vary depending on project complexity, integrations, functionality, and business requirements. Every custom project includes a detailed proposal and design wireframe blueprint before development begins."
  },
  fi: {
    pageTitle: "Läpinäkyvä hinnoittelu",
    pageSubtitle: "Joustavat hinnoittelumallit kaikenkokoisille yrityksille. Tarvitsitpa sitten yksinkertaisen verkkosivuston, jatkuvaa ylläpitoa, hakukoneoptimointia (SEO), tekoälyautomaatiota tai täysin räätälöidyn ratkaisun, TWK Forge tarjoaa läpinäkyvän hinnoittelun ilman piilokuluja.",
    
    sec1Title: "Verkkosivujen kehitys",
    sec1Subtitle: "Valitse tarpeisiisi parhaiten sopiva sivustoratkaisu, joka on optimoitu suorituskyvylle, konversiolle ja hakukonenäkyvyydelle.",
    startingFrom: "Alkaen",
    getStarted: "Aloita nyt",
    letsBuild: "Aloitetaan kehitys",
    requestQuote: "Pyydä tarjous",
    popularBadge: "Suosituin",
    
    sec2Title: "Sivuston ylläpito- ja kasvupaketit",
    sec2Subtitle: "Pidä sivustosi turvallisena, nopeana ja kasvavana kuukaudesta toiseen.",
    choosePlan: "Valitse paketti",
    perMonth: "/kk",
    
    sec3Title: "Lisäpalvelut tarpeen mukaan",
    sec3Subtitle: "Yksittäiset asiantuntijapalvelut digitaalisen näkyvyytesi tueksi silloin, kun niitä tarvitset.",
    startingFromLabel: "Hinta alkaen",
    customPriceLabel: "Räätälöity",
    
    sec4Title: "Tarvitsetko jotain suurempaa?",
    sec4Subtitle: "Rakennamme täysin räätälöityjä digitaalisia ratkaisuja yrityksesi tarpeisiin.",
    customPricing: "Yksilöllinen hinnoittelu",
    requestProposal: "Pyydä maksuton ehdotus",
    
    sec5Title: "Ylläpitopakettien vertailu",
    sec5Subtitle: "Yksityiskohtainen kuvaus kunkin kuukausipaketin sisältämistä ominaisuuksista ja palveluista.",
    featuresCol: "Ominaisuudet & Palvelut",
    
    sec6Title: "Tarvitsetko jotain ainutlaatuista?",
    sec6Subtitle: "Jokainen yritys on erilainen. Pyydä maksuton räätälöity tarjous ja laadimme tavoitteisiisi ja budjettiisi sopivan ratkaisun.",
    requestCustomQuote: "Pyydä räätälöity tarjous",
    bookFreeConsultation: "Varaa maksuton konsultaatio",
    
    noticeTitle: "Tietoa hinnoittelusta",
    noticeText: "Kaikki ilmoitetut hinnat ovat alkaen-hintoja ja voivat vaihdella projektin laajuuden, integraatioiden, toiminnallisuuksien ja liiketoiminnan vaatimusten mukaan. Jokainen räätälöity projekti sisältää yksityiskohtaisen ehdotuksen ennen kehitystyön aloittamista."
  }
};

export default function PricingSection({ language, openConsultation }: PricingSectionProps) {
  const t = TRANSLATIONS[language];
  const lt = LOCAL_TRANS[language];

  // Section 1: Website Development Plans
  const webDevPlans = [
    {
      id: "landing-page",
      nameEn: "Landing Page",
      nameFi: "Laskeutumissivu",
      price: "€199",
      descEn: "Perfect for campaigns, startups, and lead generation.",
      descFi: "Täydellinen kampanjoihin, kasvuyrityksille ja liidien hankintaan.",
      featuresEn: ["Responsive Design", "Contact Form", "Basic SEO", "Fast Loading", "SSL Setup"],
      featuresFi: ["Responsiivinen suunnittelu", "Yhteydenottolomake", "Perustason hakukoneoptimointi", "Nopea latausaika", "SSL-asennus"],
      popular: false,
      ctaEn: "Get Started",
      ctaFi: "Aloita nyt"
    },
    {
      id: "one-page",
      nameEn: "One-Page Website",
      nameFi: "Yhden sivun sivusto",
      price: "€299",
      descEn: "Perfect for freelancers and small businesses.",
      descFi: "Täydellinen freelancereille ja pienyrityksille.",
      featuresEn: ["Premium Design", "Mobile Optimization", "Contact Form", "Google Maps", "Basic SEO", "Social Media Integration"],
      featuresFi: ["Premium-suunnittelu", "Mobiilioptimointi", "Yhteydenottolomake", "Google Maps -kartta", "Perustason hakukoneoptimointi", "Sosiaalisen median integraatio"],
      popular: false,
      ctaEn: "Get Started",
      ctaFi: "Aloita nyt"
    },
    {
      id: "business-website",
      nameEn: "Business Website",
      nameFi: "Yrityssivusto",
      price: "€499",
      descEn: "Ideal for growing businesses.",
      descFi: "Ihanteellinen kasvaville yrityksille.",
      featuresEn: ["Up to 5 Pages", "Premium Responsive Design", "Contact Forms", "Google Analytics", "Google Search Console", "Basic SEO", "Speed Optimization", "Security Setup", "1 Month Support"],
      featuresFi: ["Jopa 5 sivua", "Premium-responsiivinen suunnittelu", "Yhteydenottolomakkeet", "Google Analytics", "Google Search Console", "Perustason hakukoneoptimointi", "Nopeusoptimointi", "Tietoturva-asennus", "1 kuukauden tuki"],
      popular: true,
      ctaEn: "Get Started",
      ctaFi: "Aloita nyt"
    },
    {
      id: "professional-website",
      nameEn: "Professional Website",
      nameFi: "Pro-tason sivusto",
      price: "€749",
      descEn: "Designed for businesses that need a stronger online presence.",
      descFi: "Suunniteltu yrityksille, jotka tarvitsevat vahvempaa verkkonäkyvyyttä.",
      featuresEn: ["Up to 10 Pages", "Custom UI/UX", "Blog", "Advanced SEO Setup", "Performance Optimization", "Analytics Dashboard", "Training Session", "2 Months Support"],
      featuresFi: ["Jopa 10 sivua", "Räätälöity UI/UX", "Blogi", "Edistynyt SEO-asennus", "Suorituskyvyn optimointi", "Analytiikkanäkymä", "Käyttökoulutus", "2 kuukauden tuki"],
      popular: false,
      ctaEn: "Let's Build",
      ctaFi: "Aloitetaan kehitys"
    },
    {
      id: "ecommerce-store",
      nameEn: "E-Commerce Store",
      nameFi: "Verkkokauppa",
      price: "€999",
      descEn: "Launch and grow your online business.",
      descFi: "Rakenna ja kasvata verkkokauppaasi.",
      featuresEn: ["WooCommerce or Shopify", "Secure Payment Integration", "Product Management", "Shipping Configuration", "Basic SEO", "Analytics", "Training", "2 Months Support"],
      featuresFi: ["WooCommerce tai Shopify", "Turvallinen maksutapojen integrointi", "Tuotteiden hallinta", "Toimitustapojen määritys", "Perustason hakukoneoptimointi", "Analytiikka", "Käyttökoulutus", "2 kuukauden tuki"],
      popular: false,
      ctaEn: "Request Quote",
      ctaFi: "Pyydä tarjous"
    }
  ];

  // Section 2: Monthly Care Plans
  const carePlans = [
    {
      id: "starter-care",
      nameEn: "Starter Care",
      nameFi: "Starter Care",
      price: "€39",
      descEn: "Keep your system secure and up to date.",
      descFi: "Pidä sivustosi turvallisena ja ajan tasalla.",
      featuresEn: ["WordPress Updates", "Weekly Backups", "Security Monitoring", "Uptime Monitoring", "Email Support"],
      featuresFi: ["WordPress-päivitykset", "Viikoittaiset varmuuskopiot", "Tietoturvan valvonta", "Toiminta-ajan seuranta", "Sähköpostituki"],
      popular: false,
      ctaEn: "Choose Plan",
      ctaFi: "Valitse paketti"
    },
    {
      id: "growth-care",
      nameEn: "Growth Care",
      nameFi: "Growth Care",
      price: "€99",
      descEn: "Advanced support to drive monthly business growth.",
      descFi: "Kehittynyt ylläpito liiketoiminnan kasvun tueksi.",
      featuresEn: ["Everything in Starter plus:", "Monthly SEO Check", "Performance Optimization", "1 Hour Content Updates", "Priority Support"],
      featuresFi: ["Kaikki Starter-edut sekä:", "Kuukausittainen SEO-tarkistus", "Suorituskyvyn optimointi", "1 tunti sisällönpäivityksiä", "Priorisoitu tuki"],
      popular: true,
      ctaEn: "Choose Plan",
      ctaFi: "Valitse paketti"
    },
    {
      id: "business-care",
      nameEn: "Business Care",
      nameFi: "Business Care",
      price: "€199",
      descEn: "Full technical operations and proactive automation scaling.",
      descFi: "Kokonaisvaltainen ylläpito ja tekoälyautomaatio.",
      featuresEn: ["Everything in Growth plus:", "Technical SEO", "Security Audits", "3 Hours Website Updates", "Monthly Performance Report", "Priority Response"],
      featuresFi: ["Kaikki Growth-edut sekä:", "Tekninen SEO", "Tietoturva-auditoinnit", "3 tuntia sivuston päivityksiä", "Kuukausittainen suorituskykyraportti", "Priorisoitu vastausaika"],
      popular: false,
      ctaEn: "Choose Plan",
      ctaFi: "Valitse paketti"
    }
  ];

  // Section 3: Additional Services
  const additionalServices = [
    { nameEn: "SEO Audit", nameFi: "Hakukoneoptimoinnin (SEO) auditointi", price: "€99", icon: Search },
    { nameEn: "Website Speed Optimization", nameFi: "Sivuston nopeusoptimointi", price: "€99", icon: Zap },
    { nameEn: "Google Business Profile Setup", nameFi: "Google Business -profiilin pystytys", price: "€79", icon: MapPin },
    { nameEn: "Google Ads Setup", nameFi: "Google Ads -mainonnan käynnistys", price: "€149", icon: Target },
    { nameEn: "AI Chatbot Integration", nameFi: "Tekoäly-chatboti integraatio", price: "€249", icon: MessageSquare },
    { nameEn: "Business Automation", nameFi: "Liiketoiminnan automaatio", price: "€399", icon: Settings },
    { nameEn: "Website Redesign", nameFi: "Sivuston uudistus", price: "€399", icon: RefreshCw }
  ];

  // Section 4: Enterprise Solutions
  const enterpriseCapabilities = [
    { labelEn: "SaaS Platforms", labelFi: "SaaS-alustat", icon: Laptop },
    { labelEn: "Mobile Applications", labelFi: "Mobiilisovellukset", icon: Smartphone },
    { labelEn: "CRM Systems", labelFi: "CRM-järjestelmät", icon: Users },
    { labelEn: "ERP Solutions", labelFi: "ERP-ratkaisut", icon: Database },
    { labelEn: "AI Solutions", labelFi: "Tekoälyratkaisut", icon: Sparkles },
    { labelEn: "Booking Platforms", labelFi: "Varausjärjestelmät", icon: Calendar },
    { labelEn: "Enterprise Websites", labelFi: "Suuryritysten sivustot", icon: Globe },
    { labelEn: "Custom Integrations", labelFi: "Räätälöidyt integraatiot", icon: GitMerge }
  ];

  // Section 5: Comparison Table Data
  const comparisonRows = [
    {
      featureEn: "Website Updates",
      featureFi: "Sivuston päivitykset",
      essential: "WordPress Updates only / Vain päivitykset",
      growth: "1 hour/month / 1 tunti kuukaudessa",
      business: "3 hours/month / 3 tuntia kuukaudessa"
    },
    {
      featureEn: "Security",
      featureFi: "Tietoturva",
      essential: "Standard Monitoring / Perustaso",
      growth: "Advanced Monitoring / Edistynyt",
      business: "Security Audits / Auditoinnit"
    },
    {
      featureEn: "Backups",
      featureFi: "Varmuuskopiot",
      essential: "Weekly / Viikoittain",
      growth: "Weekly / Viikoittain",
      business: "Daily / Päivittäinen"
    },
    {
      featureEn: "Performance Check",
      featureFi: "Suorituskyvyn tarkistus",
      essential: "Monthly / Kuukausittain",
      growth: "Advanced / Optimoitu",
      business: "Full Audit / Täysi auditointi"
    },
    {
      featureEn: "SEO Check",
      featureFi: "SEO-tarkistus",
      essential: false,
      growth: "Monthly SEO Check / Kuukausittainen",
      business: "Technical SEO / Tekninen SEO"
    },
    {
      featureEn: "Uptime Monitoring",
      featureFi: "Toiminta-ajan seuranta",
      essential: true,
      growth: true,
      business: true
    },
    {
      featureEn: "Content Hours",
      featureFi: "Sisältötunnit",
      essential: false,
      growth: "1 hour/month / 1 tunti kuukaudessa",
      business: "3 hours/month / 3 tuntia kuukaudessa"
    },
    {
      featureEn: "Priority Response",
      featureFi: "Priorisoitu vastausaika",
      essential: "Email support / Sähköposti",
      growth: "Priority / Priorisoitu",
      business: "Priority Response / Nopein vaste"
    }
  ];

  return (
    <section id="pricing-page" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-[10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-600/5 dark:bg-blue-600/2 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyan-500/5 dark:bg-cyan-500/2 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 inline-flex items-center gap-1.5">
            <Sparkles size={14} />
            {language === 'en' ? 'TRANSPARENT VALUE' : 'LÄPINÄKYVÄÄ ARVOA'}
          </span>
          <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {lt.pageTitle}
          </h1>
          <p className="font-sans text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            {lt.pageSubtitle}
          </p>
        </div>

        {/* ================= SECTION 1: WEBSITE DEVELOPMENT ================= */}
        <div className="space-y-12 mb-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {lt.sec1Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
              {lt.sec1Subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-stretch">
            {webDevPlans.map((tier) => (
              <div
                key={tier.id}
                id={`dev-plan-${tier.id}`}
                className={`relative bg-white dark:bg-slate-900 border rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ${
                  tier.popular
                    ? 'border-blue-500 dark:border-cyan-400 shadow-lg shadow-blue-500/5 ring-2 ring-blue-500/10'
                    : 'border-slate-200/60 dark:border-slate-800/60 hover:border-blue-500/40 dark:hover:border-cyan-400/40 shadow-sm'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-sans text-[10px] font-bold uppercase tracking-wider shadow-md">
                    {lt.popularBadge}
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-sans font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
                      {language === 'en' ? tier.nameEn : tier.nameFi}
                    </h3>
                    <div className="flex items-baseline gap-1 mt-4">
                      <span className="font-sans text-xs text-slate-400 font-semibold">
                        {lt.startingFrom}
                      </span>
                      <span className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight ml-1">
                        {tier.price}
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed min-h-[40px]">
                    {language === 'en' ? tier.descEn : tier.descFi}
                  </p>

                  <div className="h-px bg-slate-100 dark:bg-slate-800/80" />

                  <ul className="space-y-2.5 text-xs sm:text-sm font-sans text-slate-600 dark:text-slate-300">
                    {(language === 'en' ? tier.featuresEn : tier.featuresFi).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/60">
                  <button
                    onClick={() => openConsultation(language === 'en' ? `Interest: ${tier.nameEn}` : `Kiinnostus: ${tier.nameFi}`)}
                    className={`w-full py-3 rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide transition-all text-center cursor-pointer ${
                      tier.popular
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-md shadow-blue-500/10'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {language === 'en' ? tier.ctaEn : tier.ctaFi}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SECTION 2: MONTHLY CARE PLANS ================= */}
        <div className="space-y-12 mb-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {lt.sec2Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
              {lt.sec2Subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {carePlans.map((tier) => (
              <div
                key={tier.id}
                id={`care-plan-${tier.id}`}
                className={`relative bg-white dark:bg-slate-900 border rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ${
                  tier.popular
                    ? 'border-blue-500 dark:border-cyan-400 shadow-xl shadow-blue-500/5 ring-2 ring-blue-500/10'
                    : 'border-slate-200/60 dark:border-slate-800/60 hover:border-blue-500/40 dark:hover:border-cyan-400/40 shadow-sm'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-sans text-[10px] font-bold uppercase tracking-wider shadow-md">
                    {lt.popularBadge}
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white">
                      {language === 'en' ? tier.nameEn : tier.nameFi}
                    </h3>
                    <div className="flex items-baseline gap-1 mt-4">
                      <span className="font-sans font-extrabold text-4xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
                        {tier.price}
                      </span>
                      <span className="font-sans text-sm font-semibold text-slate-400">
                        {lt.perMonth}
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {language === 'en' ? tier.descEn : tier.descFi}
                  </p>

                  <div className="h-px bg-slate-100 dark:bg-slate-800/80" />

                  <ul className="space-y-3 text-xs sm:text-sm font-sans text-slate-600 dark:text-slate-300">
                    {(language === 'en' ? tier.featuresEn : tier.featuresFi).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-8 border-t border-slate-100 dark:border-slate-800/60">
                  <button
                    onClick={() => openConsultation(language === 'en' ? `Care Plan: ${tier.nameEn}` : `Ylläpito: ${tier.nameFi}`)}
                    className={`w-full py-3.5 rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide transition-all text-center cursor-pointer ${
                      tier.popular
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-cyan-400 dark:hover:text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {language === 'en' ? tier.ctaEn : tier.ctaFi}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SECTION 3: ADDITIONAL SERVICES ================= */}
        <div className="space-y-12 mb-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {lt.sec3Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
              {lt.sec3Subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <div
                  key={idx}
                  id={`srv-card-${idx}`}
                  className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 flex flex-col justify-between hover:border-blue-500/60 dark:hover:border-cyan-400/60 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-800/60 text-blue-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                        <IconComp size={20} />
                      </div>
                      <h3 className="font-sans font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                        {language === 'en' ? srv.nameEn : srv.nameFi}
                      </h3>
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="font-sans text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        {srv.price === "Custom" ? "" : lt.startingFromLabel}
                      </span>
                      <span className="font-sans font-extrabold text-base sm:text-lg text-slate-900 dark:text-white ml-1">
                        {srv.price === "Custom" ? lt.customPriceLabel : srv.price}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-50 dark:border-slate-800/40">
                    <button
                      onClick={() => openConsultation(language === 'en' ? `Service: ${srv.nameEn}` : `Palvelu: ${srv.nameFi}`)}
                      className="w-full py-2.5 rounded-lg font-sans font-bold text-[11px] sm:text-xs bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-600 dark:hover:bg-cyan-400 hover:text-white dark:hover:text-white transition-all cursor-pointer text-center"
                    >
                      {language === 'en' ? 'Request Quote' : 'Pyydä tarjous'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION 4: ENTERPRISE SOLUTIONS (DARK SECTION) ================= */}
        <div className="mb-28 bg-slate-950 text-white rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl relative">
          
          {/* Glowing element */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="p-8 sm:p-12 lg:p-16 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Headline and text */}
            <div className="lg:col-span-5 space-y-6">
              <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 font-sans text-[10px] font-bold uppercase tracking-widest inline-block">
                {language === 'en' ? 'ENTERPRISE ARCHITECTURE' : 'SUURYRITYKSET'}
              </span>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight text-white leading-tight">
                {lt.sec4Title}
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-400 leading-relaxed">
                {lt.sec4Subtitle}
              </p>

              <div className="space-y-1">
                <span className="font-sans text-xs text-slate-500 uppercase tracking-wider block">
                  {language === 'en' ? 'INVESTMENT MODEL' : 'HINNOITTELUMALLI'}
                </span>
                <span className="font-sans font-extrabold text-2xl sm:text-3xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {lt.customPricing}
                </span>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => openConsultation('Enterprise Custom Proposal')}
                  className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-blue-500/20 cursor-pointer transition-all hover:-translate-y-0.5 inline-flex items-center gap-2"
                >
                  <span>{lt.requestProposal}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Icons Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {enterpriseCapabilities.map((cap, idx) => {
                const CapIcon = cap.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/40 flex flex-col justify-between items-start gap-4 hover:border-slate-700/80 transition-all duration-300 hover:bg-slate-900"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 text-cyan-400 flex items-center justify-center">
                      <CapIcon size={18} />
                    </div>
                    <span className="font-sans font-semibold text-xs sm:text-sm text-slate-200">
                      {language === 'en' ? cap.labelEn : cap.labelFi}
                    </span>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* ================= SECTION 5: COMPARISON TABLE ================= */}
        <div className="space-y-12 mb-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {lt.sec5Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
              {lt.sec5Subtitle}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40">
                    <th className="p-5 font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white max-w-[240px]">
                      {lt.featuresCol}
                    </th>
                    <th className="p-5 font-sans font-bold text-xs sm:text-sm text-blue-600 dark:text-cyan-400 text-center">
                      Starter Care
                    </th>
                    <th className="p-5 font-sans font-bold text-xs sm:text-sm text-blue-600 dark:text-cyan-400 text-center bg-blue-50/20 dark:bg-cyan-950/10">
                      Growth Care <span className="text-[10px] ml-1 bg-blue-100 dark:bg-cyan-950 text-blue-800 dark:text-cyan-400 px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold">{language === 'en' ? 'Popular' : 'Suosituin'}</span>
                    </th>
                    <th className="p-5 font-sans font-bold text-xs sm:text-sm text-blue-600 dark:text-cyan-400 text-center">
                      Business Care
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/40 dark:hover:bg-slate-950/20 transition-colors">
                      <td className="p-5 font-sans font-bold text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        {language === 'en' ? row.featureEn : row.featureFi}
                      </td>
                      
                      {/* Essential Cell */}
                      <td className="p-5 text-center font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {typeof row.essential === "boolean" ? (
                          row.essential ? (
                            <Check className="mx-auto text-emerald-500" size={18} />
                          ) : (
                            <X className="mx-auto text-slate-300 dark:text-slate-700" size={16} />
                          )
                        ) : (
                          row.essential
                        )}
                      </td>

                      {/* Growth Cell */}
                      <td className="p-5 text-center font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-blue-50/5 dark:bg-cyan-950/5 font-semibold">
                        {typeof row.growth === "boolean" ? (
                          row.growth ? (
                            <Check className="mx-auto text-emerald-500" size={18} />
                          ) : (
                            <X className="mx-auto text-slate-300 dark:text-slate-700" size={16} />
                          )
                        ) : (
                          row.growth
                        )}
                      </td>

                      {/* Business Cell */}
                      <td className="p-5 text-center font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {typeof row.business === "boolean" ? (
                          row.business ? (
                            <Check className="mx-auto text-emerald-500" size={18} />
                          ) : (
                            <X className="mx-auto text-slate-300 dark:text-slate-700" size={16} />
                          )
                        ) : (
                          row.business
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ================= SECTION 6: CUSTOM QUOTE ================= */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-850 shadow-xl relative overflow-hidden mb-12">
          
          {/* Ambient background blur */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-3xl mx-auto text-center space-y-8 relative z-10">
            <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <MessageSquare size={28} />
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
              {lt.sec6Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
              {lt.sec6Subtitle}
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
              <button
                onClick={() => openConsultation('Request Custom Quote / Räätälöity tarjous')}
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-blue-500/20 cursor-pointer transition-all hover:-translate-y-0.5"
              >
                {lt.requestCustomQuote}
              </button>
              <button
                onClick={() => openConsultation('Free Consultation / Maksuton konsultaatio')}
                className="w-full sm:w-auto px-6 py-3.5 bg-slate-850 border border-slate-800 hover:bg-slate-800 text-slate-200 rounded-xl font-sans font-bold text-xs sm:text-sm cursor-pointer transition-all hover:-translate-y-0.5"
              >
                {lt.bookFreeConsultation}
              </button>
            </div>
          </div>
        </div>

        {/* PRICING NOTICE */}
        <div className="max-w-4xl mx-auto mt-12 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 p-6 rounded-2xl flex gap-4 items-start shadow-sm">
          <Info size={20} className="text-blue-500 dark:text-cyan-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white uppercase tracking-wider">
              {lt.noticeTitle}
            </h4>
            <p className="font-sans text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {lt.noticeText}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

