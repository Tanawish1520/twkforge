import { Service, Project, BlogPost, FAQItem } from './types';

export const TRANSLATIONS = {
  en: {
    // Nav
    brand: 'TWK Forge',
    tagline: 'Building Digital Growth.',
    home: 'Home',
    about: 'About',
    services: 'Services',
    portfolio: 'Portfolio',
    industries: 'Industries',
    pricing: 'Pricing',
    blog: 'Blog',
    faq: 'FAQ',
    contact: 'Contact',
    bookConsultation: 'Book Free Consultation',
    ctaHeading: 'Ready to Accelerate Your Digital Growth?',
    ctaSubheading: 'Join forward-thinking companies leveraging our websites, SEO, and AI workflows to capture market share.',
    getStarted: 'Get Started',
    learnMore: 'Learn More',

    // Hero
    heroHeadline: 'Grow Your Business With AI, Modern Websites & Digital Marketing',
    heroSubheadline: 'TWK Forge helps businesses attract more customers through beautiful websites, SEO, AI automation, and digital marketing.',
    heroPrimaryCTA: 'Book Free Consultation',
    heroSecondaryCTA: 'Explore Services',
    trustedTech: 'Trusted Technologies & Ecosystems',
    completedProjects: 'Completed Projects',
    clientSatisfaction: 'Client Satisfaction',
    averageGrowth: 'Avg. Traffic Growth',
    activeAutomations: 'Active AI Workflows',

    // Stats
    statProjectsVal: '240+',
    statSatisfactionVal: '99.4%',
    statGrowthVal: '+180%',
    statAutomationsVal: '1.2M+',

    // Bento / Why Choose Us
    whyChooseUs: 'Why Choose TWK Forge',
    whySubtitle: 'Engineering premium digital assets that translate traffic into measurable business growth.',
    bentoSpeedTitle: 'Extreme Speed & Core Web Vitals',
    bentoSpeedDesc: 'Our Next.js & Vite stacks rank in the top 99th percentile of Google Lighthouse, increasing conversion rates by up to 40%.',
    bentoAiTitle: 'AI-First Automation Architecture',
    bentoAiDesc: 'We don’t just build websites. We integrate smart agents, automated CRMs, and custom LLMs to put your repetitive tasks on autopilot.',
    bentoSeoTitle: 'ROI-Driven SEO Engineering',
    bentoSeoDesc: 'We target search intent with mathematical precision, ranking your local or international business for high-revenue keywords.',
    bentoDesignTitle: 'Bespoke Apple-Grade UX/UI',
    bentoDesignDesc: 'Every pixel is tailored. Elegant glassmorphism, fluid micro-interactions, and visual layouts designed to position you as an industry leader.',

    // Services Filter & Titles
    servicesTitle: 'Our Services',
    servicesSubtitle: 'Comprehensive technical solutions to elevate every aspect of your modern enterprise.',
    serviceCategoryAll: 'All Services',
    serviceCategoryWeb: 'Web & Apps',
    serviceCategorySeo: 'SEO & Search',
    serviceCategoryAi: 'AI & Automation',
    serviceCategoryMarketing: 'Growth Marketing',
    viewDetails: 'View Details',
    close: 'Close',

    // Portfolio
    portfolioTitle: 'Featured Client Work',
    portfolioSubtitle: 'Explore case studies of digital platforms engineered for rapid scale and high-impact conversions.',
    allProjects: 'All Projects',
    resultsLabel: 'Result achieved:',
    techUsedLabel: 'Technologies used:',

    // Industries
    industriesTitle: 'Industries We Empower',
    industriesSubtitle: 'Tailored solutions designed for the specific regulatory and commercial demands of your sector.',

    // About
    aboutTitle: 'About TWK Forge',
    aboutSubtitle: 'A team of passionate digital architects, developers, and growth engineers committed to your success.',
    missionTitle: 'Our Mission',
    missionDesc: 'To empower enterprises with high-performance web platforms and AI systems that drive continuous, automated growth.',
    visionTitle: 'Our Vision',
    visionDesc: 'To be the premium technological partner for businesses navigating the next epoch of web and artificial intelligence.',
    valuesTitle: 'Core Values',
    value1Title: 'Technical Precision',
    value1Desc: 'We do not compromise. We build clean, fast, modular code designed for long-term scalability.',
    value2Title: 'Client-Centric Growth',
    value2Desc: 'Your ROI is our ultimate compass. Every layout choice and campaign is measured by conversions.',
    value3Title: 'Continuous AI Innovation',
    value3Desc: 'We stay at the frontier of technology, integrating state-of-the-art LLMs and workflow automations.',
    processTitle: 'Our 5-Step Process',
    processStep1: 'Discovery & Audit',
    processStep1Desc: 'In-depth analysis of your business goals, competitors, SEO standing, and workflow bottlenecks.',
    processStep2: 'Strategy & Wireframing',
    processStep2Desc: 'Mapping out user journeys, visual direction, technical specifications, and AI automation potentials.',
    processStep3: 'Bespoke Design & Copywriting',
    processStep3Desc: 'Crafting pixel-perfect visual components and conversion-optimized bilingual copy.',
    processStep4: 'Agile Custom Development',
    processStep4Desc: 'Coding the platform with clean TypeScript, optimizing server-side actions, and integrating APIs.',
    processStep5: 'Quality Assurance & Launch',
    processStep5Desc: 'Exhaustive cross-device, accessibility (WCAG), speed tuning, and seamless production deployment.',

    // Pricing
    pricingTitle: 'Simple, ROI-Aligned Pricing',
    pricingSubtitle: 'Choose the structure that matches your current growth stage. Transparent billing with zero hidden costs.',
    pricingToggleMonthly: 'Monthly Growth Plans',
    pricingToggleProject: 'One-Time Custom Projects',
    pricingPopularBadge: 'Most Popular',
    perMonth: '/mo',
    setupFee: '+ custom setup',
    selectPlan: 'Select Plan',
    pricingBookBtn: 'Request Custom Proposal',

    // Blog
    blogTitle: 'Latest Insights & Engineering',
    blogSubtitle: 'Stay ahead of the curve with our insights on modern web development, SEO strategies, and AI automations.',
    searchPlaceholder: 'Search articles...',
    featuredArticle: 'Featured Post',
    readPost: 'Read Full Article',
    backToBlog: 'Back to Blog List',

    // FAQ
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Have questions about how we operate, build, and scale your business? Find answers below.',

    // Contact
    contactTitle: 'Initiate Your Digital Upgrade',
    contactSubtitle: 'Ready to build something remarkable? Connect with our senior architects for an in-depth strategy session.',
    contactFormName: 'Your Name',
    contactFormEmail: 'Email Address',
    contactFormCompany: 'Company Name',
    contactFormService: 'Service Required',
    contactFormBudget: 'Estimated Budget',
    contactFormMessage: 'How can we help you?',
    contactFormSubmit: 'Send Secure Message',
    contactFormSending: 'Transmitting encrypted data...',
    contactFormSuccess: 'Message transmitted successfully! Our senior architect will review and reply within 2 hours.',
    officeLocation: 'Helsinki Headquarters',
    officeAddress: 'Mannerheimintie 12A, 00100 Helsinki, Finland',
    whatsappLabel: 'Instant WhatsApp Chat',
    calendlyLabel: 'Schedule 15-Min Briefing',
    phoneLabel: 'Direct Hotline',
    emailLabel: 'Inquiries Email',

    // Consultation Modal
    modalTitle: 'Schedule Your Growth Audit',
    modalStep: 'Step',
    modalNext: 'Next Step',
    modalPrev: 'Previous',
    modalConfirm: 'Confirm Booking',
    modalSuccessTitle: 'Consultation Scheduled!',
    modalSuccessDesc: 'Check your inbox. A calendar invite, video link, and initial questionnaire have been sent. We look forward to analyzing your business!',
    modalClose: 'Back to Site',

    // Extra Features
    cookieTitle: 'Cookie Settings & Privacy',
    cookieDesc: 'We utilize analytical and optimization cookies to deliver a bespoke browsing experience. By accepting, you consent to our privacy guidelines.',
    cookieAccept: 'Accept Premium Cookies',
    cookieDecline: 'Decline',
    chatTitle: 'TWK Forge Digital Assistant',
    chatWelcome: 'Hello! I am TWK Forge AI. Would you like a free digital audit of your current website, SEO rankings, or manual workflows?',
    chatInputPlaceholder: 'Ask TWK Forge AI...',
    chatSend: 'Send',
    newsletterTitle: 'Subscribe to TWK Forge Briefings',
    newsletterSubtitle: 'Receive cutting-edge AI scripts, SEO secrets, and web development insights directly in your inbox.',
    newsletterInput: 'Enter your work email',
    newsletterSubmit: 'Subscribe',
    newsletterSuccess: 'Welcome to the inner circle! Your first intelligence brief is on its way.',
    topButton: 'Top',
  },
  fi: {
    // Nav
    brand: 'TWK Forge',
    tagline: 'Rakennamme digitaalista kasvua.',
    home: 'Etusivu',
    about: 'Meistä',
    services: 'Palvelut',
    portfolio: 'Portfolio',
    industries: 'Toimialat',
    pricing: 'Hinnasto',
    blog: 'Blogi',
    faq: 'UKK',
    contact: 'Yhteystiedot',
    bookConsultation: 'Varaa maksuton konsultaatio',
    ctaHeading: 'Valmiina kiihdyttämään digitaalista kasvuasi?',
    ctaSubheading: 'Liity eteenpäin katsovien yritysten joukkoon, jotka hyödyntävät verkkosivujamme, hakukoneoptimointia ja tekoälytyönkulkuja markkinaosuuden voittamiseen.',
    getStarted: 'Aloita tästä',
    learnMore: 'Lue lisää',

    // Hero
    heroHeadline: 'Kasvata liiketoimintaasi tekoälyllä, moderneilla verkkosivuilla ja digitaalisella markkinoinnilla',
    heroSubheadline: 'TWK Forge auttaa yrityksiä hankkimaan enemmän asiakkaita upeiden verkkosivujen, hakukoneoptimoinnin (SEO), tekoälyautomaation ja digitaalisen markkinoinnin avulla.',
    heroPrimaryCTA: 'Varaa maksuton konsultaatio',
    heroSecondaryCTA: 'Tutustu palveluihin',
    trustedTech: 'Luotetut teknologiat & ekosysteemit',
    completedProjects: 'Valmistunutta projektia',
    clientSatisfaction: 'Asiakastyytyväisyys',
    averageGrowth: 'Keskimääräinen liikenteen kasvu',
    activeAutomations: 'Aktiivista tekoälytyönkulkua',

    // Stats
    statProjectsVal: '240+',
    statSatisfactionVal: '99,4%',
    statGrowthVal: '+180%',
    statAutomationsVal: '1,2M+',

    // Bento / Why Choose Us
    whyChooseUs: 'Miksi valita TWK Forge',
    whySubtitle: 'Rakennamme ensiluokkaisia digitaalisia työkaluja, jotka muuttavat kävijät mitattavaksi liiketoiminnan kasvuksi.',
    bentoSpeedTitle: 'Äärimmäinen nopeus & Core Web Vitals',
    bentoSpeedDesc: 'Next.js- ja Vite-pohjaiset toteutuksemme sijoittuvat parhaaseen 1 % Google Lighthouse -mittauksissa, mikä kasvattaa konversioita jopa 40 %.',
    bentoAiTitle: 'Tekoälylähtöinen automaatioarkkitehtuuri',
    bentoAiDesc: 'Emme vain rakenna verkkosivuja. Integroimme älykkäitä agentteja, automatisoituja CRM-järjestelmiä ja räätälöityjä kielimalleja rutiinitehtäviesi ulkoistamiseksi.',
    bentoSeoTitle: 'ROI-pohjainen hakukoneoptimointi',
    bentoSeoDesc: 'Kohdistamme hakuaikeeseen matemaattisella tarkkuudella ja nostamme paikallisen tai kansainvälisen yrityksesi korkeatuottoisten hakusanojen kärkeen.',
    bentoDesignTitle: 'Räätälöity Apple-tason UX/UI-muotoilu',
    bentoDesignDesc: 'Jokainen pikseli on harkittu. Tyylikäs glassmorphism, sujuvat mikro-interaktiot ja visuaaliset asettelut, jotka asemoivat sinut toimialajohtajaksi.',

    // Services Filter & Titles
    servicesTitle: 'Palvelumme',
    servicesSubtitle: 'Kattavat tekniset ratkaisut modernin yrityksesi jokaisen osa-alueen tehostamiseen.',
    serviceCategoryAll: 'Kaikki palvelut',
    serviceCategoryWeb: 'Verkko & Sovellukset',
    serviceCategorySeo: 'SEO & Hakukoneet',
    serviceCategoryAi: 'Tekoäly & Automaatio',
    serviceCategoryMarketing: 'Kasvumarkkinointi',
    viewDetails: 'Katso tiedot',
    close: 'Sulje',

    // Portfolio
    portfolioTitle: 'Uusimmat asiakastyömme',
    portfolioSubtitle: 'Tutustu case-esimerkkeihin digitaalisista alustoista, jotka on suunniteltu nopeaan skaalaukseen ja tehokkaaseen konversioon.',
    allProjects: 'Kaikki projektit',
    resultsLabel: 'Saavutettu tulos:',
    techUsedLabel: 'Käytetyt teknologiat:',

    // Industries
    industriesTitle: 'Toimialat joita vahvistamme',
    industriesSubtitle: 'Räätälöidyt ratkaisut, jotka on suunniteltu vastaamaan toimialasi erityisiä kaupallisia ja lainsäädännöllisiä vaatimuksia.',

    // About
    aboutTitle: 'Tietoa TWK Forgesta',
    aboutSubtitle: 'Intohimoisten digitaalisten arkkitehtien, kehittäjien ja kasvuexperttien tiimi sitoutuneena menestykseesi.',
    missionTitle: 'Tehtävämme',
    missionDesc: 'Varustaa yritykset suorituskykyisillä verkkosivustoilla ja tekoälyjärjestelmillä, jotka ohjaavat jatkuvaa ja automatisoitua kasvua.',
    visionTitle: 'Visiomme',
    visionDesc: 'Olla ensisijainen teknologinen kumppani yrityksille, jotka navigoivat verkon ja tekoälyn seuraavaa aikakautta.',
    valuesTitle: 'Ydinarvomme',
    value1Title: 'Tekninen tarkkuus',
    value1Desc: 'Emme tee kompromisseja. Rakennamme puhdasta, nopeaa ja modulaarista koodia pitkäaikaiseen skaalautuvuuteen.',
    value2Title: 'Asiakaskeskeinen kasvu',
    value2Desc: 'Sijoituksesi tuotto (ROI) on kompassimme. Jokainen asetteluvalinta ja kampanja mitataan konversioilla.',
    value3Title: 'Jatkuva tekoälyinnovaatio',
    value3Desc: 'Pysymme tekniikan eturintamassa integroimalla uusimpia kielimalleja ja työnkulkuautomaatioita.',
    processTitle: '5-vaiheinen prosessimme',
    processStep1: 'Kartoitus & Auditointi',
    processStep1Desc: 'Analysoimme syvällisesti yrityksesi tavoitteet, kilpailijat, hakukonenäkyvyyden ja prosessien pullonkaulat.',
    processStep2: 'Strategia & Rautalankamallit',
    processStep2Desc: 'Suunnittelemme käyttäjäpolut, visuaalisen suunnan, tekniset vaatimukset ja tekoälyautomaation mahdollisuudet.',
    processStep3: 'Yksilöllinen design & Copywriting',
    processStep3Desc: 'Luomme pikselintarkan visuaalisen ilmeen ja konversio-optimoidut kaksikieliset tekstit.',
    processStep4: 'Ketterä kustomoitu kehitys',
    processStep4Desc: 'Koodaamme alustan puhtaalla TypeScriptillä, optimoimme palvelintoiminnot ja integroimme rajapinnat.',
    processStep5: 'Laadunvarmistus & Julkaisu',
    processStep5Desc: 'Teemme kattavat laitetestaukset, saavutettavuushienosäädöt (WCAG), nopeustunaukset ja julkaisemme alustan saumattomasti.',

    // Pricing
    pricingTitle: 'Yksinkertainen, ROI-pohjainen hinnoittelu',
    pricingSubtitle: 'Valitse rakenne, joka vastaa nykyistä kasvuvaihettasi. Läpinäkyvä laskutus ilman piilokuluja.',
    pricingToggleMonthly: 'Kuukausittaiset kasvusopimukset',
    pricingToggleProject: 'Kertaluonteiset kustomoidut projektit',
    pricingPopularBadge: 'Suosituin',
    perMonth: '/kk',
    setupFee: '+ kustomoitu aloitusmaksu',
    selectPlan: 'Valitse paketti',
    pricingBookBtn: 'Pyydä räätälöity tarjous',

    // Blog
    blogTitle: 'Uusimmat analyysit & kehitys',
    blogSubtitle: 'Pysy kehityksen kärjessä lukemalla näkemyksiämme modernista verkkokehityksestä, SEO-strategioista ja tekoälyautomaatiosta.',
    searchPlaceholder: 'Etsi artikkeleita...',
    featuredArticle: 'Suositeltu artikkeli',
    readPost: 'Lue koko artikkeli',
    backToBlog: 'Takaisin blogilistaan',

    // FAQ
    faqTitle: 'Usein kysytyt kysymykset',
    faqSubtitle: 'Onko sinulla kysyttävää siitä, miten toimimme, rakennamme ja skaalaamme liiketoimintaasi? Löydät vastaukset alta.',

    // Contact
    contactTitle: 'Aloita digitaalinen päivityksesi',
    contactSubtitle: 'Valmiina rakentamaan jotain poikkeuksellista? Ota yhteyttä asiantuntijoihimme syvällistä strategiasessiota varten.',
    contactFormName: 'Nimesi',
    contactFormEmail: 'Sähköpostiosoite',
    contactFormCompany: 'Yrityksen nimi',
    contactFormService: 'Tarvittava palvelu',
    contactFormBudget: 'Arvioitu budjetti',
    contactFormMessage: 'Miten voimme auttaa?',
    contactFormSubmit: 'Lähetä suojattu viesti',
    contactFormSending: 'Lähetetään salattua tietoa...',
    contactFormSuccess: 'Viesti lähetetty onnistuneesti! Johtava arkkitehtimme käy viestin läpi ja vastaa 2 tunnin sisällä.',
    officeLocation: 'Helsingin pääkonttori',
    officeAddress: 'Mannerheimintie 12A, 00100 Helsinki, Finland',
    whatsappLabel: 'Välitön WhatsApp-chat',
    calendlyLabel: 'Varaa 15 minuutin tapaaminen',
    phoneLabel: 'Suora puhelinlinja',
    emailLabel: 'Yhteydenotot sähköpostitse',

    // Consultation Modal
    modalTitle: 'Varaa maksuton kasvuauditointi',
    modalStep: 'Vaihe',
    modalNext: 'Seuraava vaihe',
    modalPrev: 'Edellinen',
    modalConfirm: 'Vahvista varaus',
    modalSuccessTitle: 'Konsultaatio varattu onnistuneesti!',
    modalSuccessDesc: 'Tarkista sähköpostisi. Kalenterikutsu, videolinkki ja alkukysely on lähetetty yrityksellesi. Odotamme innolla liiketoimintasi analysointia!',
    modalClose: 'Takaisin sivustolle',

    // Extra Features
    cookieTitle: 'Evästeasetukset & tietosuoja',
    cookieDesc: 'Käytämme analyyttisiä ja optimointievästeitä tarjotaksemme parhaan mahdollisen käyttökokemuksen. Hyväksymällä annat suostumuksesi tietosuojalinjauksillemme.',
    cookieAccept: 'Hyväksy evästeet',
    cookieDecline: 'Hylkää',
    chatTitle: 'TWK Forge Digitaalinen Assistentti',
    chatWelcome: 'Hei! Olen TWK Forge AI. Haluatko ilmaisen digitaalisen auditoinnin nykyisestä verkkosivustostasi, SEO-sijoituksistasi tai manuaalisista työnkuluistasi?',
    chatInputPlaceholder: 'Kysy TWK Forge AI:lta...',
    chatSend: 'Lähetä',
    newsletterTitle: 'Tilaa TWK Forge -tiedotteet',
    newsletterSubtitle: 'Vastaanota huippuluokan tekoäly-skriptejä, SEO-salaisuuksia ja verkkokehityksen näkemyksiä suoraan sähköpostiisi.',
    newsletterInput: 'Kirjoita työsähköpostisi',
    newsletterSubmit: 'Tilaa',
    newsletterSuccess: 'Tervetuloa sisäpiiriin! Ensimmäinen tiedotteesi on jo matkalla.',
    topButton: 'Ylös',
  }
};

export const SERVICES_DATA: Service[] = [
  {
    id: 'web-design',
    titleEn: 'Website Design',
    titleFi: 'Verkkosivujen suunnittelu',
    descriptionEn: 'High-converting layout design pairing modern aesthetics with flawless, intuitive user experiences tailored for your target audience.',
    descriptionFi: 'Korkean konversion asettelusuunnittelu, jossa yhdistyvät moderni estetiikka ja sujuva, intuitiivinen käyttökokemus juuri sinun kohdeyleisöllesi.',
    icon: 'Palette',
    category: 'web'
  },
  {
    id: 'wordpress',
    titleEn: 'WordPress Development',
    titleFi: 'WordPress-kehitys',
    descriptionEn: 'Bespoke, blazing-fast WordPress solutions engineered without bloated builders, utilizing customized Gutenberg block systems.',
    descriptionFi: 'Räätälöidyt, salamannopeat WordPress-ratkaisut, jotka on rakennettu ilman raskaita lisäosia hyödyntäen kustomoituja lohkojärjestelmiä.',
    icon: 'Cpu',
    category: 'web'
  },
  {
    id: 'custom-apps',
    titleEn: 'Custom Web Applications',
    titleFi: 'Räätälöidyt verkkosovellukset',
    descriptionEn: 'Enterprise-grade, scalable full-stack applications coded with React, Next.js, TypeScript, and optimized database endpoints.',
    descriptionFi: 'Suuryritystason skaalautuvat full-stack-sovellukset, jotka on koodattu Reactilla, Next.js:llä, TypeScriptillä ja optimoiduilla tietokannoilla.',
    icon: 'Layers',
    category: 'web'
  },
  {
    id: 'ecommerce',
    titleEn: 'E-Commerce Development',
    titleFi: 'Verkkokauppojen kehitys',
    descriptionEn: 'Immersive Shopify, WooCommerce, or headless commerce storefronts integrated with modern payment gateways and inventory systems.',
    descriptionFi: 'Upeasti muotoillut Shopify-, WooCommerce- tai headless-verkkokaupat integroituna nykyaikaisiin maksutapoihin ja varastojärjestelmiin.',
    icon: 'ShoppingBag',
    category: 'web'
  },
  {
    id: 'landing-pages',
    titleEn: 'Landing Pages',
    titleFi: 'Laskeutumissivut',
    descriptionEn: 'Ultra-targeted visual pages focusing on a single objective, optimized to capture leads and drive advertising ROI to maximum levels.',
    descriptionFi: 'Tarkasti kohdennetut visuaaliset sivut, jotka keskittyvät yhteen tavoitteeseen, optimoitu liidien hankintaan ja mainonnan tuoton maksimointiin.',
    icon: 'Target',
    category: 'web'
  },
  {
    id: 'redesign',
    titleEn: 'Website Redesign',
    titleFi: 'Verkkosivujen uudistus',
    descriptionEn: 'Modernizing outdated corporate structures with cutting-edge layouts, fast load times, and completely refreshed corporate branding.',
    descriptionFi: 'Uudistamme vanhentuneet yrityssivustot moderneilla asetteluilla, nopeilla latausajoilla ja täysin päivitetyllä yritysilmeellä.',
    icon: 'RefreshCw',
    category: 'web'
  },
  {
    id: 'maintenance',
    titleEn: 'Website Maintenance',
    titleFi: 'Verkkosivujen ylläpito',
    descriptionEn: 'Comprehensive server security, daily off-site backups, instant core patching, and continuous performance telemetry checking.',
    descriptionFi: 'Kattava palvelintietoturva, päivittäiset varmuuskopiot, välittömät ydinpäivitykset ja jatkuva suorituskyvyn seuranta.',
    icon: 'Shield',
    category: 'maintenance'
  },
  {
    id: 'local-seo',
    titleEn: 'Local SEO',
    titleFi: 'Paikallinen hakukoneoptimointi',
    descriptionEn: 'Dominating local search query indices in Finland and international cities, ensuring high-value local prospects locate your offices easily.',
    descriptionFi: 'Hallitse paikallisia hakuja Suomessa ja kansainvälisesti, varmistaen että arvokkaat paikalliset asiakkaat löytävät toimipisteesi vaivattomasti.',
    icon: 'MapPin',
    category: 'seo'
  },
  {
    id: 'technical-seo',
    titleEn: 'Technical SEO',
    titleFi: 'Tekninen hakukoneoptimointi',
    descriptionEn: 'In-depth schema markups, semantic DOM restructuring, sitemap validation, and rendering tuning to satisfy Google Crawlers.',
    descriptionFi: 'Syvällinen skeemamerkintä, semanttinen DOM-rakenneuudistus, sivukartan validointi ja latauksen optimointi Google-botteja varten.',
    icon: 'Code',
    category: 'seo'
  },
  {
    id: 'gbp-optimization',
    titleEn: 'Google Business Profile Optimization',
    titleFi: 'Google Business -profiilin optimointi',
    descriptionEn: 'Advanced structuring of your business profile, driving organic review generation, maps ranking increases, and high contact intent.',
    descriptionFi: 'Yritysprofiilisi edistynyt jäsentäminen, mikä edistää orgaanisia arvosteluja, parantaa karttasijoituksia ja lisää yhteydenottoja.',
    icon: 'CheckSquare',
    category: 'seo'
  },
  {
    id: 'ai-chatbots',
    titleEn: 'AI Chatbots',
    titleFi: 'Tekoäly-chatbotit',
    descriptionEn: 'Smart, context-aware AI support systems trained on your company data, handling up to 80% of customer FAQs instantly 24/7.',
    descriptionFi: 'Älykkäät, kontekstitietoiset tekoäly-chatbotti-ratkaisut koulutettuna yrityksesi tietoihin, vastaten jopa 80 % asiakaskysymyksistä 24/7.',
    icon: 'MessageSquareText',
    category: 'ai'
  },
  {
    id: 'ai-automation',
    titleEn: 'AI Business Automation',
    titleFi: 'Tekoälypohjainen liiketoiminta-automaatio',
    descriptionEn: 'Automating high-frequency operational tasks using advanced LLM pipelines, summarizers, and autonomous digital agents.',
    descriptionFi: 'Korkean taajuuden rutiinitehtävien automatisointi käyttämällä edistyneitä kielimalliputkia, tiivistäjiä ja itsenäisiä tekoälyagentteja.',
    icon: 'Zap',
    category: 'ai'
  },
  {
    id: 'crm-automation',
    titleEn: 'CRM Automation',
    titleFi: 'CRM-automaatio',
    descriptionEn: 'Synchronizing client leads instantly with HubSpot, Salesforce, or ActiveCampaign, standardizing sales funnels and automated follow-ups.',
    descriptionFi: 'Liidien välitön synkronointi HubSpotin, Salesforcen tai ActiveCampaignin kanssa, luoden standardoidut myyntiputket ja seurannat.',
    icon: 'Workflow',
    category: 'ai'
  },
  {
    id: 'workflow-automation',
    titleEn: 'Workflow Automation',
    titleFi: 'Työnkulkujen automaatio',
    descriptionEn: 'Bridging isolated databases and software systems using custom API middleware or advanced Make/Zapier cloud setups.',
    descriptionFi: 'Yhdistämme erilliset tietokannat ja ohjelmistot käyttämällä kustomoituja API-rajapintoja tai edistyneitä Make/Zapier-ratkaisuja.',
    icon: 'Shuffle',
    category: 'ai'
  },
  {
    id: 'social-media',
    titleEn: 'Social Media Management',
    titleFi: 'Sosiaalisen median hallinta',
    descriptionEn: 'Cohesive multi-channel voice design, aesthetic graphic asset generation, and calendar execution across LinkedIn, Meta, and X.',
    descriptionFi: 'Yhtenäinen monikanavainen viestintä, upeiden visuaalisten materiaalien tuotanto ja julkaisukalenterin hallinta LinkedInissä ja Metassa.',
    icon: 'Share2',
    category: 'marketing'
  },
  {
    id: 'content-creation',
    titleEn: 'Content Creation',
    titleFi: 'Sisällöntuotanto',
    descriptionEn: 'SEO-driven technical writing, bilingual copy generation, and video scripts optimized to engage readers and prompt action.',
    descriptionFi: 'Hakukoneoptimoitu asiantuntijakirjoitus, kaksikielinen sisällöntuotanto ja videokäsikirjoitukset, jotka sitouttavat lukijoita.',
    icon: 'PenTool',
    category: 'marketing'
  },
  {
    id: 'google-ads',
    titleEn: 'Google Ads',
    titleFi: 'Google-mainonta',
    descriptionEn: 'Precision search and display marketing campaigns focusing heavily on conversion tracking, minimizing cost-per-acquisition (CPA).',
    descriptionFi: 'Tarkasti kohdennetut haku- ja bannerimainoskampanjat keskittyen konversioseurantaan ja hankintahinnan (CPA) minimointiin.',
    icon: 'TrendingUp',
    category: 'ads'
  },
  {
    id: 'facebook-ads',
    titleEn: 'Facebook & Instagram Ads',
    titleFi: 'Facebook- & Instagram-mainonta',
    descriptionEn: 'Dynamic lookalike-targeted visual campaigns pushing rich media ads to capture audience segments with highest shopping intent.',
    descriptionFi: 'Dynaamiset, kaksoisolentokohdennetut visuaaliset kampanjat rikkaalla medialla ostovalmiiden yleisösegmenttien tavoittamiseksi.',
    icon: 'Sparkles',
    category: 'ads'
  },
  {
    id: 'performance',
    titleEn: 'Performance Optimization',
    titleFi: 'Suorituskyvyn optimointi',
    descriptionEn: 'Compressing source codes, asset refactoring, edge caching strategies, and asset CDNs to drive load speed to sub-second thresholds.',
    descriptionFi: 'Lähdekoodien pakkaus, kuvien ja tiedostojen optimointi, välimuististrategiat ja CDN-verkot latausajan saamiseksi alle sekuntiin.',
    icon: 'Gauge',
    category: 'maintenance'
  },
  {
    id: 'consultation',
    titleEn: 'Digital Strategy Consultation',
    titleFi: 'Digitaalisen strategian konsultaatio',
    descriptionEn: 'In-depth one-on-one technology planning workshops, custom system audits, and architectural advice with senior engineers.',
    descriptionFi: 'Syvälliset henkilökohtaiset teknologiasuunnittelun työpajat, järjestelmäauditoinnit ja arkkitehtuurineuvonta asiantuntijoidemme kanssa.',
    icon: 'Users',
    category: 'maintenance'
  }
];

export const PORTFOLIO_DATA: Project[] = [
  {
    id: 'nordic-health',
    titleEn: 'Nordic Care Clinics',
    titleFi: 'Nordic Care -klinikat',
    category: 'web',
    descriptionEn: 'A high-performance patient scheduling portal and brand platform designed for a premium network of physical therapy clinics. Fully WCAG 2.1 AA accessible with integrated CRM workflows.',
    descriptionFi: 'Korkean suorituskyvyn potilasvarausportaali ja brändialusta suunniteltuna fysioterapiaklinikoiden verkostolle. Täysin WCAG 2.1 AA -saavutettava integroiduilla CRM-työnkuluilla.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'HubSpot API', 'GraphQL'],
    resultsEn: '+142% Increase in online bookings within 60 days, 100% compliant with accessibility requirements.',
    resultsFi: '+142 % kasvu verkkovarauksissa 60 päivässä, täysin saavutettavuusvaatimusten mukainen.',
    clientEn: 'Nordic Care Group',
    clientFi: 'Nordic Care -konserni'
  },
  {
    id: 'lumi-bags',
    titleEn: 'Lumi Atelier E-Commerce',
    titleFi: 'Lumi Atelier -verkkokauppa',
    category: 'ecommerce',
    descriptionEn: 'Headless e-commerce architecture for an eco-luxury design house. Built with a fast React frontend, custom Stripe checkout fields, and instant country-specific localization routing.',
    descriptionFi: 'Headless-verkkokauppaekorakenne ekologiselle luksusbrändille. Rakennettu nopealla React-käyttöliittymällä, kustomoidulla Stripe-maksulla ja automaattisella maakohtaisella kielireitityksellä.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    tech: ['Vite', 'React', 'Tailwind', 'Shopify Storefront API', 'Stripe'],
    resultsEn: '3.4x Faster page loading, driving a +38% rise in mobile checkout conversion rate.',
    resultsFi: '3,4x nopeampi sivun latausaika, mikä nosti mobiiliostosten konversioastetta +38 %.',
    clientEn: 'Lumi Design Oy',
    clientFi: 'Lumi Design Oy'
  },
  {
    id: 'aurora-law',
    titleEn: 'Aurora Partners Law Firm',
    titleFi: 'Asianajotoimisto Aurora Partners',
    category: 'seo',
    descriptionEn: 'Comprehensive corporate website restructuring accompanied by a targeted Technical and Local SEO campaign focusing on high-ticket legal keyword acquisition in Southern Finland.',
    descriptionFi: 'Kattava yrityssivuston rakenneuudistus yhdistettynä kohdennettuun tekniseen ja paikalliseen SEO-kampanjaan, joka keskittyi korkean arvon juridisiin hakusanoihin Etelä-Suomessa.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    tech: ['TypeScript', 'Astro', 'Tailwind CSS', 'Schema.org JSON-LD'],
    resultsEn: 'Ranked #1 for "Yritysjuristi Helsinki" and 14 other transactional phrases, tripling organic inquiries.',
    resultsFi: 'Sijoittui sijalle #1 hakusanalla "Yritysjuristi Helsinki" ja 14 muulla kaupallisella lausekkeella, kolminkertaistaen orgaaniset yhteydenotot.',
    clientEn: 'Aurora Partners Oy',
    clientFi: 'Asianajotoimisto Aurora Partners Oy'
  },
  {
    id: 'polar-bots',
    titleEn: 'Polaris CRM AI Agent',
    titleFi: 'Polaris CRM -tekoälyagentti',
    category: 'ai',
    descriptionEn: 'Custom conversational artificial intelligence engine trained on proprietary real estate data, connected to Zapier/Salesforce endpoints to capture, qualify, and book viewings instantly.',
    descriptionFi: 'Räätälöity keskusteleva tekoälymoottori, joka on koulutettu kiinteistöalan tietoihin ja yhdistetty Zapier/Salesforce-rajapintoihin liidien hankkimiseksi, karsimiseksi ja esittelyjen varaamiseksi.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    tech: ['Gemini API SDK', 'Node.js', 'Express', 'Salesforce API', 'TypeScript'],
    resultsEn: 'Automated 78% of initial inbound inquiries, booking 110+ high-value real estate appointments.',
    resultsFi: 'Automatisoi 78 % saapuvista ensitiedusteluista varaten yli 110 arvokasta kiinteistöesittelyä.',
    clientEn: 'Polaris Real Estate',
    clientFi: 'Polaris Kiinteistöt'
  },
  {
    id: 'apex-ads',
    titleEn: 'Apex Construction Scale',
    titleFi: 'Apex Rakennus -kasvukampanja',
    category: 'marketing',
    descriptionEn: 'An integrated multi-channel conversion funnel pairing highly polished landing pages with targeted Meta and Google Search campaigns targeting premium residential renovation leads.',
    descriptionFi: 'Integroitu monikanavainen konversioputki, jossa yhdistyvät upeat laskeutumissivut sekä tarkasti kohdennetut Meta- ja Google-hakukampanjat korkealuokkaisten remonttiliidien hankkimiseksi.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    tech: ['Google Ads', 'Meta Pixel', 'Tailwind Landing Page', 'ActiveCampaign'],
    resultsEn: 'Decreased overall client acquisition cost (CAC) by 41% while doubling monthly lead volume.',
    resultsFi: 'Pienensi asiakashankintakustannuksia (CAC) 41 % samalla kun kuukausittainen liidimäärä tuplaantui.',
    clientEn: 'Apex Rakennus Oy',
    clientFi: 'Apex Rakennus Oy'
  }
];

export const INDUSTRIES_DATA = [
  { id: 'small-biz', icon: 'Store', nameEn: 'Small Businesses', nameFi: 'Pienyritykset', descEn: 'Cost-effective, lightning-fast digital storefronts that put local services in front of real buyers.', descFi: 'Kustannustehokkaat, salamannopeat verkkosivut, jotka tuovat paikalliset palvelusi ostovalmiiden asiakkaiden eteen.' },
  { id: 'startups', icon: 'Rocket', nameEn: 'Startups', nameFi: 'Startup-yritykset', descEn: 'High-fidelity landing pages and custom web applications optimized for investor pitches and product market fit testing.', descFi: 'Huippuluokan laskeutumissivut ja kustomoidut verkkosovellukset optimoituna sijoittajaesityksiin ja markkinasopivuuden testaukseen.' },
  { id: 'clinics', icon: 'Activity', nameEn: 'Clinics & Medical', nameFi: 'Klinikat & Terveyspalvelut', descEn: 'HIPAA/GDPR compliant appointment engines paired with clear, highly accessible layout structures.', descFi: 'Tietosuojaturvalliset (GDPR/HIPAA) ajanvarausjärjestelmät yhdistettynä selkeään ja saavutettavaan verkkosivurakenteeseen.' },
  { id: 'restaurants', icon: 'Utensils', nameEn: 'Restaurants & Food', nameFi: 'Ravintolat & Kahvilat', descEn: 'Interactive mobile menus and table booking integrations driving direct high-margin local reservations.', descFi: 'Interaktiiviset mobiilimenut ja pöytävarausintegraatiot, jotka tuovat suoria, korkeakatteisia paikallisia varauksia.' },
  { id: 'construction', icon: 'HardHat', nameEn: 'Construction & Renovation', nameFi: 'Rakennus & Remontointi', descEn: 'High-trust visual galleries and request-a-quote pathways designed to secure commercial contracts.', descFi: 'Luottamusta herättävät työnäyte-galleriat ja tarjouspyyntö-polut, jotka on suunniteltu varmistamaan urakkasopimukset.' },
  { id: 'lawyers', icon: 'Gavel', nameEn: 'Lawyers & Legal Offices', nameFi: 'Lakitoimistot & Asianajajat', descEn: 'Prestige corporate platforms demonstrating expertise, optimized for secure consultation booking.', descFi: 'Arvovaltaiset yritysalustat, jotka osoittavat asiantuntijuuden, optimoituna suojattuun konsultaation varaamiseen.' },
  { id: 'accountants', icon: 'Calculator', nameEn: 'Accountants & Finance', nameFi: 'Tilitoimistot & Talous', descEn: 'Clear explanation of complex local and international tax services with professional lead captures.', descFi: 'Selkeät palvelukuvaukset kirjanpitoon ja taloushallintoon, varustettuna ammattimaisilla liidilomakkeilla.' },
  { id: 'realestate', icon: 'Home', nameEn: 'Real Estate Agencies', nameFi: 'Kiinteistönvälitys', descEn: 'Beautiful visual property showcase systems paired with autonomous AI agents managing initial property inquiries.', descFi: 'Upeat visuaaliset kohde-esittelyt yhdistettynä itsenäisiin tekoälyagentteihin, jotka hallitsevat ensitiedusteluja.' },
  { id: 'ecommerce-ind', icon: 'ShoppingBag', nameEn: 'E-Commerce Brands', nameFi: 'Verkkokauppabrändit', descEn: 'Frictionless checkouts and personalized user experiences built to increase average order values.', descFi: 'Sujuvat ostokokemukset ja personoidut polut, jotka on suunniteltu kasvattamaan keskiostosta.' },
  { id: 'finnish-local', icon: 'Flag', nameEn: 'Local Finnish Businesses', nameFi: 'Kotimaiset yritykset', descEn: 'Perfectly optimized websites respecting Finnish design principles and ranking high on localized Google index.', descFi: 'Täydellisesti optimoidut kotimaiset verkkosivut, jotka kunnioittavat suomalaisia suunnitteluperiaatteita ja sijoittuvat Google-haun kärkeen.' }
];

export const BLOG_DATA: BlogPost[] = [
  {
    id: 'ai-automation-2026',
    titleEn: 'How to Implement Autonomous AI Agents in Small Business Operations',
    titleFi: 'Miten ottaa käyttöön itsenäiset tekoälyagentit pienyrityksen arjessa',
    summaryEn: 'Discover the exact steps, software integrations, and Gemini API capabilities needed to save 15+ hours weekly by automating customer service and CRM pipelines.',
    summaryFi: 'Lue käytännön vaiheet, ohjelmisto-integraatiot ja tekoälykyvykkyydet, joilla voit säästää yli 15 tuntia viikoittain automatisoimalla asiakaspalvelua ja CRM-prosesseja.',
    contentEn: `In 2026, artificial intelligence has evolved far beyond basic template writing. Businesses are now utilizing autonomous AI agents capable of understanding user intent, interacting directly with API endpoints, and executing multi-step business decisions on autopilot.

### Why Small Businesses Are Left Behind
Many organizations rely on human labor for high-frequency, low-cognitive tasks, such as responding to basic customer emails, scheduling viewings, or synchronizing Excel rows with CRM software. This doesn’t just drain your budget—it slows your response time, causing potential clients to choose faster competitors.

### The Modern Agent Architecture
A robust automation system relies on three core layers:
1. **The Language Processor**: Utilizing LLMs like Gemini 1.5 Pro or Flash to parse the unstructured incoming emails, messages, or audio.
2. **The Middleware**: Standardized API pipelines built on tools like Node.js, TypeScript, and Make.com to bridge systems together.
3. **The Data Storage**: Storing active context and customer logs securely in cloud platforms (e.g. Firebase Firestore) to maintain a continuous conversation history.

### Practical Implementation: The Customer Support Agent
Imagine a clinic receiving 150 appointment rescheduled requests weekly. Instead of an administrative specialist manually checking the calendar, an integrated AI agent can:
- Parse the incoming email text.
- Connect to the calendar API to find alternative open slots.
- Formulate a perfectly polite bilingual response in English or Finnish.
- Update the booking database automatically.
- Notify the team via Slack or Microsoft Teams.

By transitioning to this model, businesses report an average **80% reduction in response latency** and significant administrative cost savings. At TWK Forge, we specialize in building these advanced pipelines, tailoring the security and data boundaries precisely to Finnish and European GDPR rules.`,
    contentFi: `Vuonna 2026 tekoäly on kehittynyt huomattavasti perinteistä tekstintuottoa pidemmälle. Yritykset hyödyntävät nyt itsenäisiä tekoälyagentteja, jotka kykenevät ymmärtämään käyttäjän aikeita, kommunikoimaan suoraan rajapintojen (API) kanssa ja tekemään monivaiheisia liiketoimintapäätöksiä automaattisesti.

### Miksi monet pienyritykset jäävät jälkeen?
Monet organisaatiot tukeutuvat edelleen manuaaliseen työhön rutiinitehtävissä, kuten sähköposteihin vastaamisessa, tapaamisten sopimisessa tai tietojen manuaalisessa siirrossa Excelistä CRM-järjestelmään. Tämä kuluttaa työtunteja ja hidastaa vastausaikaa, jolloin nopeammat kilpailijat vievät asiakkaat.

### Moderni agenttiarkkitehtuuri
Kestävä automaatiojärjestelmä rakentuu kolmesta ydinrungosta:
1. **Kieliprosessori**: Kehittyneiden tekoälymallien (kuten Gemini 1.5) käyttö saapuvien viestien tai puheen tulkitsemiseen.
2. **Välikerrosohjelmisto (Middleware)**: TypeScriptillä tai Make-alustalla rakennetut integraatioputket, jotka yhdistävät eri ohjelmistot toisiinsa.
3. **Turvallinen tietokanta**: Keskusteluhistorian ja kontekstin turvallinen tallentaminen (esim. Firebase Firestore) jatkuvuuden varmistamiseksi.

### Käytännön esimerkki: Asiakaspalvelun tekoälyagentti
Kuvitellaan lääkäriklinikka, joka vastaanottaa 150 ajanvaraustoivetta tai -muutosta viikoittain. Sen sijaan, että työntekijä kävisi manuaalisesti läpi kalentereita, tekoälyagentti voi:
- Tulkiita saapuneen viestin sisällön ja toiveen.
- Kysyä kalenterirajapinnalta vapaat ajat sekunnissa.
- Muotoilla ystävällisen ja kieliopillisesti virheettömän vastauksen suomeksi tai englanniksi.
- Päivittää varauksen järjestelmään automaattisesti.
- Lähettää kuittauksen tiimille Slackiin.

Tämän työnkulun myötä vasteaika lyhenee **sekunneissa mitattavaksi**, ja hallinnolliset kustannukset putoavat huomattavasti. TWK Forgella olemme erikoistuneet rakentamaan näitä ratkaisuja tietoturva ja GDPR-vaatimukset tiukasti huomioiden.`,
    categoryEn: 'AI & Automation',
    categoryFi: 'Tekoäly & Automaatio',
    date: '2026-06-24',
    readTimeEn: '5 min read',
    readTimeFi: '5 min lukuaika',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'seo-checklist-finland',
    titleEn: 'The Ultimate 2026 Technical SEO Checklist for Finnish Businesses',
    titleFi: 'Lopullinen teknisen SEO:n tarkistuslista suomalaisille yrityksille 2026',
    summaryEn: 'How to structure your HTML metadata, optimize server-side rendering speeds, and dominate local search indices in Finland with proper Schema markup.',
    summaryFi: 'Miten rakentaa HTML-metatiedot oikein, optimoida palvelimen vasteajat ja hallita kotimaisia Google-hakutuloksia oikeilla skeemamerkinnöillä.',
    contentEn: `In Finland’s highly competitive digital landscape, having a beautiful website is no longer enough. Your technical foundation dictates whether you rank in the top Google search results or remain invisible to your prospective customers.

### 1. High-Contrast Semantic Markup & DOM Structure
Search engines rely heavily on clean semantic HTML. Ensure your titles follow a strict hierarchy (\`h1\`, \`h2\`, \`h3\`) and that all critical interactive cards utilize clear \`id\` attributes and accessibility indicators. This makes indexing seamless for search bots while improving overall accessibility compliant with WCAG standards.

### 2. Schema.org JSON-LD for Local Businesses
For local businesses in Helsinki, Tampere, or Espoo, implementing "LocalBusiness" or "ProfessionalService" Structured Data is mandatory. This markup gives search engine crawlers precise machine-readable data about your address, phone number, operating hours, and customer review scores.

### 3. Achieving Perfect Core Web Vitals on Vite & Next.js
Speed is a primary direct ranking factor. Google's Core Web Vitals measure user experience through:
- **LCP (Largest Contentful Paint)**: Render the main visual element within 1.5 seconds.
- **INP (Interaction to Next Paint)**: Ensure interface feedback is immediate under 50ms.
- **CLS (Cumulative Layout Shift)**: Zero sudden layout movements.

Using static builds, optimized assets, modern responsive images, and CDN configurations (such as Cloudflare or Vercel Edge networks) ensures your site loads instantly, even on mobile networks in Northern Finland.`,
    contentFi: `Suomen kilpaillussa digitaalisessa ympäristössä pelkkä kaunis ulkoasu ei enää riitä. Sivustosi tekninen perusta määrittää, sijoitutko Googlen hakutulosten kärkeen vai jäätkö täysin näkymättömäksi potentiaalisille asiakkaillesi.

### 1. Semanttinen rakenne ja DOM-arkkitehtuuri
Hakukoneet luottavat selkeään, standardien mukaiseen HTML-koodiin. Varmista, että otsikot noudattavat loogista rakennetta (\`h1\`, \`h2\`, \`h3\`) ja että kaikki tärkeät vuorovaikutteiset elementit sisältävät yksilölliset \`id\`-tunnisteet ja saavutettavuusmääreet. Tämä parantaa samalla sivun luettavuutta sekä saavutettavuutta (WCAG-vaatimukset).

### 2. Paikallisen yrityksen Schema.org (JSON-LD) -skeemat
Helsingissä, Tampereella tai Espoossa toimiville yrityksille paikallisen yrityksen ("LocalBusiness") skeemamerkintä on ehdoton. Tämä merkintä antaa Googlen roboteille koneluettavaa tietoa toimipisteestäsi, aukioloajoistasi, puhelinnumerostasi ja asiakasarvosteluistasi, mikä nostaa sijoitustasi Google Mapsissa.

### 3. Täydelliset Core Web Vitals -tulokset
Nopeus on suora ja kriittinen sijoitustekijä. Googlen Core Web Vitals mittaa käyttökokemusta kolmen tekijän kautta:
- **LCP (Latausnopeus)**: Pääsisällön on latauduttava alle 1,5 sekunnissa.
- **INP (Vuorovaikutusvaste)**: Sivuston on reagoitava klikkauksiin alle 50 millisekunnissa.
- **CLS (Visuaalinen vakaus)**: Sivun elementtien ei tule hyppiä ladattaessa.

Käyttämällä staattisia rakenteita, optimoituja kuvia ja nopeita CDN-reitityksiä varmistat, että sivustosi latautuu silmänräpäyksessä myös matkapuhelinverkoissa Pohjois-Suomessa.`,
    categoryEn: 'Technical SEO',
    categoryFi: 'Tekninen hakukoneoptimointi',
    date: '2026-07-02',
    readTimeEn: '4 min read',
    readTimeFi: '4 min lukuaika',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'why-headless-web-apps',
    titleEn: 'Why Headless & Custom React Platforms Beat Off-the-Shelf Builders',
    titleFi: 'Miksi headless-ratkaisut ja React-alustat voittavat valmismallit',
    summaryEn: 'An analytical review of why custom code platforms outperform standard drag-and-drop website systems in speed, search engine authority, and customization boundaries.',
    summaryFi: 'Analyyttinen katsaus siihen, miksi räätälöidyt koodialustat voittavat perinteiset valmispohjat latausnopeudessa, hakukonetehossa ja muokattavuudessa.',
    contentEn: `In the early days of corporate websites, drag-and-drop visual builders allowed quick development at low cost. However, in 2026, those same platforms are generating massive amounts of bloated code, slowing down browsers, hurting SEO authority, and exposing sites to security vulnerabilities.

### The Problem with Bloated Code
Standard builders inject heavy visual framework libraries, custom CSS sheets, and multiple conflicting plugins. A simple greeting page on some systems can weigh upwards of 5 megabytes, taking 4 to 6 seconds to load on mobile devices.

### The Custom React & Headless Architecture
By separating the database (the content manager) from the frontend (the visual interface), headless architectures provide absolute freedom:
- **Instantaneous Speed**: Pages are compiled into lightweight static files that serve instantly.
- **Impenetrable Security**: There is no direct backend database connection in the browser, making server attacks virtually impossible.
- **Customizable Boundaries**: Anything you can design in Figma can be coded directly in React, without the constraints of visual themes.

At TWK Forge, we engineer custom React platforms optimized with Tailwind CSS and modern animations to ensure your business makes a premium, premium impression within the first 5 seconds.`,
    contentFi: `Yrityssivustojen alkuaikoina graafiset valmisohjelmat tarjosivat nopean tavan rakentaa sivustoja edullisesti. Vuonna 2026 nämä samat alustat kuitenkin tuottavat valtavasti ylimääräistä, tarpeetonta koodia, mikä hidastaa selaimia, heikentää SEO-tehoa ja altistaa sivustot tietoturvariskeille.

### Kooditurvotuksen aiheuttamat haitat
Perinteiset valmisalustat lataavat lukuisia ulkoisia tyylitiedostoja ja ristiriitaisia lisäosia. Yksinkertainenkin yrityssivu saattaa painaa yli 5 megatavua, jolloin sen latautuminen kestää mobiililaitteilla 4-6 sekuntia.

### Räätälöidyn React & Headless -arkkitehtuurin hyödyt
Erottamalla sisällönhallintajärjestelmä (CMS) ja sivuston visuaalinen käyttöliittymä (Frontend) toisistaan, saavutamme täydellisen vapauden:
- **Välitön nopeus**: Sivut esikäännetään keveiksi staattisiksi tiedostoiksi, jotka latautuvat silmänräpäyksessä.
- **Murtamaton tietoturva**: Selaimella ei ole suoraa yhteyttä taustatietokantaan, mikä tekee tietoturvahyökkäyksistä käytännössä mahdottomia.
- **Rajoittamaton muokattavuus**: Kaikki mitä voidaan suunnitella Figmassa, voidaan koodata suoraan Reactissa ilman valmisteemojen rajoitteita.

TWK Forgella suunnittelemme yksilölliset React-alustat optimoituna Tailwind CSS:llä ja moderneilla animaatioilla varmistaaksemme, että yrityksesi antaa luotettavan ja ensiluokkaisen vaikutelman ensimmäisen viiden sekunnin aikana.`,
    categoryEn: 'Web Architecture',
    categoryFi: 'Verkkoarkkitehtuuri',
    date: '2026-07-08',
    readTimeEn: '6 min read',
    readTimeFi: '6 min lukuaika',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-process',
    questionEn: 'How long does a typical custom website project take?',
    questionFi: 'Kuinka kauan räätälöity verkkosivuprojekti yleensä kestää?',
    answerEn: 'A standard custom website or e-commerce project takes between 3 to 6 weeks from initial research to final launch, depending on the complexity of layouts and integrations.',
    answerFi: 'Tyypillinen räätälöity verkkosivusto- tai verkkokauppaprojekti kestää 3–6 viikkoa alkukartoituksesta lopulliseen julkaisuun, riippuen asettelujen ja integraatioiden monimutkaisuudesta.'
  },
  {
    id: 'faq-wordpress',
    questionEn: 'Do you work with WordPress, or only custom React apps?',
    questionFi: 'Teettekö WordPress-sivuja vai ainoastaan kustomoituja React-sovelluksia?',
    answerEn: 'We develop both! For content-heavy blogs or corporate sites requiring easy internal editing, we build bespoke, ultra-fast WordPress Gutenberg blocks. For SaaS, digital agents, and high-performance hubs, we recommend custom React/Next.js frameworks.',
    answerFi: 'Teemme molempia! Runsaasti sisältöä sisältäville sivustoille tai yrityssivuille, joita halutaan muokata helposti itse, luomme räätälöityjä ja erittäin nopeita WordPress Gutenberg-lohkoja. SaaS-palveluille, tekoälysovelluksille ja huippunopeille alustoille suosittelemme räätälöityä React/Next.js-kehitystä.'
  },
  {
    id: 'faq-seo',
    questionEn: 'Can you guarantee #1 rankings on Google?',
    questionFi: 'Voitteko taata ykkössijan Googlessa?',
    answerEn: 'No professional agency guarantees absolute #1 rankings due to Google’s shifting algorithm. However, we guarantee that our Technical SEO, schema markups, and page load optimization will satisfy search crawler parameters far better than your competitors, consistently driving significant growth in organic traffic and revenue.',
    answerFi: 'Yksikään ammattitaitoinen toimisto ei voi taata ehdotonta ykkössijaa Googlen jatkuvasti muuttuvien algoritmien vuoksi. Takaamme kuitenkin, että tekninen hakukoneoptimointimme, skeemamerkintämme ja latausnopeuden optimointimme täyttävät hakukoneiden vaatimukset huomattavasti kilpailijoitasi paremmin, mikä tuo merkittävää ja jatkuvaa kasvua orgaaniseen kävijämäärään ja myyntiin.'
  },
  {
    id: 'faq-bilingual',
    questionEn: 'How do you handle bilingual copywriting and translations?',
    questionFi: 'Miten hoidatte kaksikielisen sisällöntuotannon ja käännökset?',
    answerEn: 'We have native, professional English and Finnish content writers in-house. We do not use generic automatic translators. All copywriting is crafted to sound local, natural, and persuasive in both languages, ensuring maximum trust.',
    answerFi: 'Tiimissämme on äidinkielen tasoisia, kokeneita suomen- ja englanninkielisiä sisällöntuottajia. Emme käytä geneerisiä automaattikääntäjiä. Kaikki tekstit kirjoitetaan kuulostamaan luonnolliselta, asiantuntevalta ja vakuuttavalta molemmilla kielillä maksimaalisen luottamuksen saavuttamiseksi.'
  },
  {
    id: 'faq-maintenance',
    questionEn: 'What happens after the website is launched?',
    questionFi: 'Mitä tapahtuu verkkosivuston julkaisun jälkeen?',
    answerEn: 'We offer comprehensive monthly maintenance and expansion plans. This includes real-time security monitoring, cloud backups, fast speed optimization, content additions, monthly analytics reporting, and continuous technical support.',
    answerFi: 'Tarjoamme kattavia kuukausittaisia ylläpito- ja jatkokehityssopimuksia. Niihin sisältyvät reaaliaikainen tietoturvan seuranta, pilvivarmuuskopiot, nopeusoptimointi, sisällön lisäykset, kuukausittaiset analytiikkaraportit ja jatkuva tekninen tuki.'
  }
];
