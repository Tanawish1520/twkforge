import { motion } from 'motion/react';
import { 
  Globe, 
  Sparkles, 
  ShoppingBag, 
  TrendingUp, 
  Cpu, 
  Zap, 
  Target, 
  ShieldCheck, 
  Heart, 
  Utensils, 
  HardHat, 
  Store, 
  Gavel, 
  Calculator, 
  Rocket, 
  Briefcase, 
  ArrowRight,
  FileText,
  BadgeCheck,
  Users
} from 'lucide-react';
import { Language } from '../types';

interface HomeImprovedSectionsProps {
  language: Language;
  onPageChange: (page: any) => void;
  openConsultation: (subject?: string) => void;
}

export default function HomeImprovedSections({ 
  language, 
  onPageChange, 
  openConsultation 
}: HomeImprovedSectionsProps) {
  const isEn = language === 'en';

  // --- 1. WHAT WE DO DATA (5 Premium Category Cards) ---
  const serviceCategories = [
    {
      id: 'web-software',
      icon: Globe,
      titleEn: 'Web & Software Development',
      titleFi: 'Verkkosivut & Ohjelmistokehitys',
      descEn: 'Build fast, modern, and scalable digital experiences for businesses.',
      descFi: 'Rakenna nopeita, moderneja ja skaalautuvia digitaalisia kokemuksia yrityksille.',
      servicesEn: [
        'Business Websites',
        'Landing Pages',
        'E-commerce Stores',
        'Web Applications',
        'Website Redesign',
        'Website Maintenance'
      ],
      servicesFi: [
        'Yrityssivustot',
        'Laskeutumissivut',
        'Verkkokaupat',
        'Verkkosovellukset',
        'Sivuston uudistukset',
        'Sivuston ylläpito'
      ],
      btnEn: 'Explore Development',
      btnFi: 'Tutustu kehitykseen',
      pageLink: 'services'
    },
    {
      id: 'ai-automation',
      icon: Cpu,
      titleEn: 'AI & Business Automation',
      titleFi: 'Tekoäly & Automaatio',
      descEn: 'Automate repetitive tasks and improve customer experiences with intelligent AI solutions.',
      descFi: 'Automatisoi rutiinitehtäviä ja paranna asiakaskokemuksia älykkäillä tekoälyratkaisuilla.',
      servicesEn: [
        'AI Chatbots',
        'AI Voice Agents',
        'CRM Automation',
        'Workflow Automation',
        'AI Customer Support',
        'Custom AI Solutions'
      ],
      servicesFi: [
        'AI-chatbotit',
        'AI-puheagentit',
        'CRM-automaatio',
        'Työnkulun automaatio',
        'AI-asiakaspalvelu',
        'Kustomoidut AI-ratkaisut'
      ],
      btnEn: 'Explore AI Solutions',
      btnFi: 'Tutustu tekoälyyn',
      pageLink: 'services'
    },
    {
      id: 'marketing-growth',
      icon: TrendingUp,
      titleEn: 'Digital Marketing & Growth',
      titleFi: 'Digimarkkinointi & Kasvu',
      descEn: 'Increase your visibility, generate more leads, and grow your business online.',
      descFi: 'Paranna näkyvyyttäsi, hanki enemmän liidejä ja kasvata liiketoimintaasi verkossa.',
      servicesEn: [
        'SEO & Google Rankings',
        'Local SEO',
        'Google Ads',
        'Meta Ads',
        'Social Media Marketing',
        'Email Marketing'
      ],
      servicesFi: [
        'Hakukoneoptimointi',
        'Paikallinen SEO',
        'Google Ads -mainonta',
        'Meta-mainonta',
        'Sosiaalisen median markkinointi',
        'Sähköpostimarkkinointi'
      ],
      btnEn: 'Grow My Business',
      btnFi: 'Kasvata liiketoimintaani',
      pageLink: 'services'
    },
    {
      id: 'creative-studio',
      icon: Sparkles,
      titleEn: 'Creative Studio',
      titleFi: 'Luova Studio',
      descEn: 'Create premium visual content that captures attention and drives conversions.',
      descFi: 'Luo ensiluokkaista visuaalista sisältöä, joka herättää huomion ja lisää konversioita.',
      servicesEn: [
        '3D Product Animation',
        'CGI Product Rendering',
        'Motion Graphics',
        'TikTok Shop Creatives',
        'UGC Video Production',
        'Short-form Video Editing',
        'Product Photography Editing'
      ],
      servicesFi: [
        '3D-tuoteanimaatiot',
        'CGI-tuoterenderöinti',
        'Motion Graphics',
        'TikTok Shop -materiaalit',
        'UGC-videontuotanto',
        'Lyhytvideoiden editointi',
        'Tuotekuvien editointi'
      ],
      btnEn: 'View Creative Services',
      btnFi: 'Katso luovat palvelut',
      pageLink: 'services'
    },
    {
      id: 'ecommerce-solutions',
      icon: ShoppingBag,
      titleEn: 'E-commerce Solutions',
      titleFi: 'Verkkokaupparatkaisut',
      descEn: 'Launch, optimize, and scale successful online stores across multiple platforms.',
      descFi: 'Julkaise, optimoi ja skaalaa menestyviä verkkokauppoja useilla alustoilla.',
      servicesEn: [
        'Shopify Development',
        'WooCommerce Development',
        'Amazon Store Assets',
        'TikTok Shop Setup',
        'Conversion Rate Optimization',
        'Product Launch Campaigns'
      ],
      servicesFi: [
        'Shopify-kehitys',
        'WooCommerce-kehitys',
        'Amazon-kaupan materiaalit',
        'TikTok Shop -pystytys',
        'Konversio-optimointi',
        'Tuotelanseerauskampanjat'
      ],
      btnEn: 'Start Selling Online',
      btnFi: 'Aloita myynti verkossa',
      pageLink: 'services'
    }
  ];

  // --- 2. WHY CHOOSE US DATA ---
  const reasons = [
    {
      icon: Target,
      titleEn: 'Results-Focused Solutions',
      titleFi: 'Tuloshakuiset ratkaisut',
      descEn: 'Every line of code is written with a single goal: to drive conversions, sales, and growth for your business.',
      descFi: 'Jokainen koodirivi kirjoitetaan yksi tavoite mielessä: lisätä konversioita, myyntiä ja yrityksesi kasvua.',
    },
    {
      icon: BadgeCheck,
      titleEn: 'Transparent Pricing',
      titleFi: 'Läpinäkyvä hinnoittelu',
      descEn: 'Clear, upfront fixed pricing with no hidden fees, surprises, or unexpected ongoing charges.',
      descFi: 'Selkeä ja kiinteä hinnoittelu ilman yllättäviä piilokuluja tai odottamattomia lisäveloituksia.',
    },
    {
      icon: Cpu,
      titleEn: 'Modern Technology & AI',
      titleFi: 'Moderni teknologia & AI',
      descEn: 'We build with Next-generation React/Next.js frameworks and integrate cutting-edge AI chatbots and business automations.',
      descFi: 'Rakennamme uuden sukupolven React/Next.js-kehyksillä ja integroimme huipputason AI-chatbotit ja työnkulkuautomaatiot.',
    },
    {
      icon: Users,
      titleEn: 'Long-Term Support',
      titleFi: 'Pitkäaikainen tuki',
      descEn: 'Our team provides ongoing maintenance, proactive security checks, speed optimizations, and updates whenever you need them.',
      descFi: 'Tiimimme tarjoaa jatkuvaa ylläpitoa, ennakoivia tietoturvatarkastuksia, nopeuden optimointia ja päivityksiä aina tarvittaessa.',
    },
  ];

  // --- 3. INDUSTRIES WE HELP GROW DATA (8 Premium Cards) ---
  const industriesWithDesc = [
    {
      icon: Heart,
      labelEn: 'Healthcare',
      labelFi: 'Terveys & Hyvinvointi',
      descEn: 'GDPR-compliant booking portals and highly accessible interfaces designed to convert patient inquiries.',
      descFi: 'GDPR-yhteensopivat varausportaalit ja erittäin saavutettavat käyttäjäpolut potilasmäärien kasvattamiseen.',
    },
    {
      icon: Utensils,
      labelEn: 'Restaurants & Cafés',
      labelFi: 'Ravintolat & Kahvilat',
      descEn: 'Interactive mobile menus, local SEO, and streamlined table reservations to increase direct bookings.',
      descFi: 'Interaktiiviset mobiilimenut, paikallinen SEO ja kustomoidut varaukset paikallisen asiakasvirran lisäämiseksi.',
    },
    {
      icon: Gavel,
      labelEn: 'Law Firms',
      labelFi: 'Lakitoimistot',
      descEn: 'Prestige branding and secure intake forms to assert authority and capture high-value instructions.',
      descFi: 'Arvovaltaiset yritysbrändit ja suojatut lomakkeet luottamuksen rakentamiseen ja liidien hankintaan.',
    },
    {
      icon: HardHat,
      labelEn: 'Construction',
      labelFi: 'Rakennus & Saneeraus',
      descEn: 'High-trust project galleries, local review maps, and frictionless quotation funnels to win contracts.',
      descFi: 'Ammattimaiset työnäyte-galleriat, paikalliset arvostelut ja sujuvat tarjouspyynnöt urakkavoittoihin.',
    },
    {
      icon: ShoppingBag,
      labelEn: 'E-commerce',
      labelFi: 'Verkkokauppa',
      descEn: 'Conversion-optimized checkouts and lightning-fast storefronts built for maximum average order value.',
      descFi: 'Konversio-optimoidut ostoskorit ja huippunopeat verkkokaupat keskiostoksen maksimoimiseksi.',
    },
    {
      icon: Store,
      labelEn: 'Real Estate',
      labelFi: 'Kiinteistöala',
      descEn: 'Dynamic property listing integrations paired with AI-driven booking systems to engage buyers.',
      descFi: 'Upeat dynaamiset kohde-esittelyt ja automaattiset tekoälyagentit ostajien välittömään sitouttamiseen.',
    },
    {
      icon: Rocket,
      labelEn: 'Startups',
      labelFi: 'Startup-yritykset',
      descEn: 'Agile high-fidelity MVPs, landing pages, and rapid deployments to establish product-market fit.',
      descFi: 'Ketterät korkealaatuiset MVP-tuotteet, laskeutumissivut ja nopea kehitys markkinasopivuuden testaamiseksi.',
    },
    {
      icon: Briefcase,
      labelEn: 'Professional Services',
      labelFi: 'Asiantuntijapalvelut',
      descEn: 'Credibility-building digital footprints and automated lead pipelines to attract corporate partners.',
      descFi: 'Uskottavuutta rakentavat verkkosivut ja automatisoidut liidiputket yritysasiakkaiden hankkimiseksi.',
    }
  ];

  // --- 4. OUR PROCESS DATA ---
  const steps = [
    {
      num: '01',
      titleEn: 'Free Consultation',
      titleFi: 'Maksuton konsultaatio',
      descEn: 'We analyze your digital presence and identify growth bottlenecks.',
      descFi: 'Analysoimme digitaalisen näkyvyytesi ja kartoitamme pullonkaulat.',
    },
    {
      num: '02',
      titleEn: 'Strategy',
      titleFi: 'Strategia',
      descEn: 'A tailored blueprint detailing exact timelines, features, and projected ROI.',
      descFi: 'Räätälöity etenemissuunnitelma, aikataulut ja tulosodotukset.',
    },
    {
      num: '03',
      titleEn: 'Design & Development',
      titleFi: 'Suunnittelu & toteutus',
      descEn: 'We build your platform with premium, conversion-optimized components.',
      descFi: 'Rakennamme sivustosi tai järjestelmäsi konversio-optimoiduilla osilla.',
    },
    {
      num: '04',
      titleEn: 'Launch & Growth',
      titleFi: 'Julkaisu & kasvu',
      descEn: 'Seamless production launch followed by active optimization and marketing.',
      descFi: 'Julkaisu tuotantoon sekä jatkuva tulosten seuranta ja optimointi.',
    },
  ];

  // --- 5. STARTING PRICES DATA ---
  const startingPrices = [
    { titleEn: 'Landing Page', titleFi: 'Laskeutumissivu', price: '€199' },
    { titleEn: 'One-Page Website', titleFi: 'Yhden sivun sivusto', price: '€299' },
    { titleEn: 'Business Website', titleFi: 'Yrityssivusto', price: '€499' },
    { titleEn: 'Professional Website', titleFi: 'Pro-tason sivusto', price: '€749' },
    { titleEn: 'E-Commerce Store', titleFi: 'Verkkokauppa', price: '€999' },
    { titleEn: 'Website Redesign', titleFi: 'Sivuston uudistus', price: '€399' },
    { titleEn: 'SEO Audit', titleFi: 'SEO-auditointi', price: '€99' },
    { titleEn: 'AI Chatbot Integration', titleFi: 'AI-chatbot integraatio', price: '€249' },
    { titleEn: 'Website Maintenance', titleFi: 'Sivuston ylläpito', price: '€39/month', isMonthly: true },
  ];

  const triggerScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-0">

      {/* ==================== 1. SERVICES & VALUE PROP SECTION ==================== */}
      <section id="homepage-what-we-do" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300 relative overflow-hidden animate-fade-in">
        {/* Decorative background gradients */}
        <div className="absolute top-1/4 left-1/12 w-[30rem] h-[30rem] rounded-full bg-blue-500/5 dark:bg-blue-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/12 w-[35rem] h-[35rem] rounded-full bg-cyan-500/5 dark:bg-cyan-500/10 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          


          {/* B. Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h2 className="font-sans font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-slate-900 dark:text-white leading-tight">
              {isEn ? 'Our Services' : 'Palvelumme'}
            </h2>
            <p className="font-sans text-slate-500 dark:text-slate-400 text-sm sm:text-base md:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
              {isEn ? 'Transformative Capabilities for Digital Dominance' : 'Muutosvoimaiset palvelumme digitaaliseen menestykseen'}
            </p>
          </div>

          {/* C. Grid of 5 Premium Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((srv) => {
              const IconComp = srv.icon;
              const srvList = isEn ? srv.servicesEn : srv.servicesFi;
              return (
                <motion.div
                  key={srv.id}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-xl hover:border-blue-500/30 dark:hover:border-cyan-400/30 transition-all group relative overflow-hidden"
                >
                  {/* Hover visual glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <div className="space-y-4 relative z-10">
                    {/* Icon display frame */}
                    <div className="w-12 h-12 rounded-xl bg-blue-500/5 dark:bg-cyan-500/5 border border-blue-500/10 dark:border-cyan-500/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
                      <IconComp size={22} className="stroke-[1.75]" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-sans font-bold text-lg sm:text-xl text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {isEn ? srv.titleEn : srv.titleFi}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {isEn ? srv.descEn : srv.descFi}
                      </p>
                    </div>

                    {/* Dynamic Bullet Points Checklist */}
                    <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/40">
                      {srvList.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          <div className="w-4.5 h-4.5 rounded-full bg-emerald-550/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                            <svg className="w-2.5 h-2.5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="font-sans font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA button inside each card */}
                  <div className="pt-4 relative z-10">
                    <button
                      onClick={() => {
                        onPageChange(srv.pageLink);
                        triggerScrollToTop();
                      }}
                      className="w-full py-3 px-4 rounded-xl font-sans font-bold text-xs sm:text-sm border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-500/40 dark:hover:border-cyan-450/40 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm group/btn"
                    >
                      <span>{isEn ? srv.btnEn : srv.btnFi}</span>
                      <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* D. Strong Post-Services Call-to-Action Card */}
          <div className="mt-16 sm:mt-24 max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-950 via-slate-950 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl border border-slate-800">
              <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 blur-[100px] pointer-events-none rounded-full" />
              
              <div className="relative z-10 text-center space-y-6 max-w-2xl mx-auto">
                <h3 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
                  {isEn ? 'Not Sure Which Service You Need?' : 'Etkö ole varma, mitä palvelua tarvitset?'}
                </h3>
                <p className="font-sans text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                  {isEn 
                    ? "Book a free consultation and we'll recommend the right digital strategy based on your business goals, timeline, and budget."
                    : "Varaa maksuton konsultaatio, niin suosittelemme oikeaa digitaalista strategiaa liiketoimintasi tavoitteiden, aikataulun ja budjetin perusteella."}
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
                  <button
                    onClick={() => openConsultation(isEn ? 'Book Free Consultation' : 'Varaa maksuton konsultaatio')}
                    className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 cursor-pointer transition-all hover:-translate-y-0.5"
                  >
                    {isEn ? 'Book Free Consultation' : 'Varaa maksuton konsultaatio'}
                  </button>
                  <button
                    onClick={() => openConsultation(isEn ? 'Request Custom Proposal' : 'Pyydä räätälöity tarjous')}
                    className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-xl font-sans font-bold text-sm border border-slate-800 cursor-pointer transition-all hover:-translate-y-0.5"
                  >
                    {isEn ? 'Request Custom Proposal' : 'Pyydä räätälöity tarjous'}
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==================== 2. WHY BUSINESSES CHOOSE US ==================== */}
      <section id="homepage-why-us" className="py-16 sm:py-24 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 border border-cyan-100/50 dark:border-cyan-900/30">
              {isEn ? 'Why Choose Us' : 'Miksi valita meidät'}
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
              {isEn ? 'Why Businesses Choose Us' : 'Miksi yritykset valitsevat meidät'}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              {isEn 
                ? 'We combine high-performance design, clear economics, and proactive engineering to deliver systems that grow with your company.'
                : 'Yhdistämme huippuluokan suunnittelun, läpinäkyvän talouden ja aktiivisen ylläpidon luodaksemme järjestelmiä, jotka kasvavat yrityksesi mukana.'}
            </p>
          </div>

          {/* 4 Premium Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {reasons.map((reason, idx) => {
              const IconComp = reason.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-850 rounded-2xl p-6 space-y-4 hover:border-blue-500/30 dark:hover:border-cyan-400/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/5 dark:bg-cyan-400/5 border border-blue-500/10 dark:border-cyan-500/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                      <IconComp size={18} className="stroke-[2]" />
                    </div>
                    <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                      {isEn ? reason.titleEn : reason.titleFi}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {isEn ? reason.descEn : reason.descFi}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==================== 3. INDUSTRIES WE HELP GROW SECTION ==================== */}
      <section id="homepage-industries" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-blue-500/5 blur-[120px] pointer-events-none rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
            <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 border border-blue-100/50 dark:border-blue-900/30">
              {isEn ? 'Industries We Help Grow' : 'Toimialat joita autamme kasvamaan'}
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
              {isEn ? 'Industries We Help Grow' : 'Toimialat joita autamme kasvamaan'}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {isEn 
                ? 'Every industry has unique challenges. We build tailored digital solutions that help businesses attract customers, improve operations, and accelerate growth.'
                : 'Jokaisella toimialalla on ainutlaatuiset haasteensa. Rakennamme räätälöityjä digitaalisia ratkaisuja, jotka auttavat yrityksiä hankkimaan asiakkaita, tehostamaan toimintaansa ja nopeuttamaan kasvuaan.'}
            </p>
          </div>

          {/* 8 Premium Industry Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industriesWithDesc.map((ind, idx) => {
              const IconComp = ind.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-blue-500/30 dark:hover:border-cyan-400/30 shadow-sm hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="space-y-3">
                    {/* Icon wrap */}
                    <div className="w-10 h-10 rounded-xl bg-blue-500/5 dark:bg-cyan-500/5 text-blue-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComp size={20} />
                    </div>
                    
                    <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {isEn ? ind.labelEn : ind.labelFi}
                    </h3>
                    
                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {isEn ? ind.descEn : ind.descFi}
                    </p>
                  </div>
                  
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/40">
                    <button
                      onClick={() => {
                        onPageChange('industries');
                        triggerScrollToTop();
                      }}
                      className="inline-flex items-center gap-1 font-sans text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors cursor-pointer group/btn"
                    >
                      <span>{isEn ? 'Learn More' : 'Lue lisää'}</span>
                      <ArrowRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==================== 4. OUR PROCESS SECTION ==================== */}
      <section id="homepage-process" className="py-16 sm:py-24 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 border border-cyan-100/50 dark:border-cyan-900/30">
              {isEn ? 'How We Work' : 'Työprosessimme'}
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
              {isEn ? 'Our Process' : 'Palvelumallimme vaiheet'}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              {isEn 
                ? 'We keep our process simple, completely transparent, and focused entirely on your digital business outcomes.'
                : 'Prosessimme on pidetty suoraviivaisena, läpinäkyvänä ja puhtaasti tuloksiin keskittyvänä.'}
            </p>
          </div>

          {/* Simple 4-step process timeline layout with connecting lines */}
          <div className="relative">
            {/* Horizontal line for desktop, hidden on mobile */}
            <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-slate-100 dark:bg-slate-800 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, idx) => {
                return (
                  <div key={idx} className="text-center space-y-4 flex flex-col items-center group">
                    
                    {/* Circle wrapper with step number */}
                    <div className="w-14 h-14 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:border-blue-600 dark:group-hover:border-cyan-400 transition-colors shadow-sm relative z-10">
                      <span className="font-mono text-sm font-bold text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {step.num}
                      </span>
                    </div>

                    <div className="space-y-1.5 px-2">
                      <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                        {isEn ? step.titleEn : step.titleFi}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {isEn ? step.descEn : step.descFi}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ==================== 5. STARTING PRICES SECTION ==================== */}
      <section id="homepage-starting-prices" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8 relative z-10">
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 border border-blue-100/50 dark:border-blue-900/30">
              {isEn ? 'Starting Prices' : 'Alkaen-hinnastomme'}
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
              {isEn ? 'Affordable Solutions for Every Business' : 'Skaalautuvat ratkaisut jokaiselle yritykselle'}
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
              {isEn 
                ? 'Get premium-quality web design, digital branding, and automated CRM connections with fully transparent starter pricing.'
                : 'Laadukasta suunnittelua, brändäystä ja toiminnan tehostamista täysin selkeillä aloitusvaiheen hinnoilla.'}
            </p>
          </div>

          {/* Compact pricing previews list */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 sm:p-8 space-y-4 text-left shadow-sm">
            {startingPrices.map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-950/10 px-2 sm:px-4 rounded-xl transition-colors"
              >
                <span className="font-sans font-bold text-sm sm:text-base text-slate-800 dark:text-slate-200">
                  {isEn ? item.titleEn : item.titleFi}
                </span>
                <div className="flex items-center gap-1">
                  <span className="font-sans text-[10px] text-slate-400 font-medium">
                    {isEn ? 'From' : 'Alkaen'}
                  </span>
                  <span className="font-sans font-extrabold text-base sm:text-lg text-emerald-600 dark:text-emerald-400">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <button
              onClick={() => {
                onPageChange('pricing');
                triggerScrollToTop();
              }}
              className="px-6 py-3 border border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-cyan-400 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 rounded-xl font-sans font-bold text-sm transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>{isEn ? 'View Full Pricing' : 'Katso koko hinnasto'}</span>
              <ArrowRight size={15} />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
