export interface ProjectExtra {
  durationEn: string;
  durationFi: string;
  countryEn: string;
  countryFi: string;
  industryEn: string;
  industryFi: string;
  servicesEn: string[];
  servicesFi: string[];
  challengeEn: string;
  challengeFi: string;
  solutionEn: string;
  solutionFi: string;
  gallery: string[];
  video?: string;
  clientReview: {
    avatar: string;
    name: string;
    roleEn: string;
    roleFi: string;
    company: string;
    reviewEn: string;
    reviewFi: string;
  };
  relatedProjectIds: string[];
}

export const PROJECT_EXTRAS: Record<string, ProjectExtra> = {
  'nordic-health': {
    durationEn: '6 Weeks',
    durationFi: '6 viikkoa',
    countryEn: 'Finland 🇫🇮',
    countryFi: 'Suomi 🇫🇮',
    industryEn: 'Healthcare',
    industryFi: 'Terveydenhuolto',
    servicesEn: ['Patient Portal', 'Bilingual UX/UI', 'HubSpot CRM Sync', 'WCAG AA Audit'],
    servicesFi: ['Potilasportaali', 'Kaksikielinen UX/UI', 'HubSpot CRM -synkronointi', 'WCAG-auditointi'],
    challengeEn: 'Nordic Care Group operated multiple clinic sites with fragmented phone scheduling, poor local SEO visibility, and non-compliant accessibility architectures that alienated potential patients.',
    challengeFi: 'Nordic Care -konsernilla oli useita erillisiä toimipisteitä hajanaisilla puhelinvarauksilla, huonolla hakukonelöydettävyydellä ja puutteellisella saavutettavuudella, mikä karkotti asiakkaita.',
    solutionEn: 'We engineered a unified SSR scheduling hub using Next.js, integrated a seamless calendar API synced with HubSpot CRM, and performed a strict audit achieving 100% WCAG 2.1 AA compliance.',
    solutionFi: 'Suunnittelimme ja toteutimme yhtenäisen Next.js-potilasvarausportaalin hyödyntäen palvelinpuolen renderöintiä (SSR). Integroimme reaaliaikaisen, HubSpot CRM:ään synkronoidun ajanvarausjärjestelmän ja auditoimme saavutettavuuden täydelliseksi.',
    gallery: [
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80'
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-doctor-with-stencil-writing-at-desk-41551-large.mp4',
    clientReview: {
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      name: 'Dr. Annika Virtanen',
      roleEn: 'Chief Operating Officer',
      roleFi: 'Operatiivinen johtaja',
      company: 'Nordic Care Group',
      reviewEn: 'TWK Forge delivered our entire patient portal ahead of schedule. The speed is absolute magic and the HubSpot synchronization has automated half of our manual scheduling tasks.',
      reviewFi: 'TWK Forge toimitti potilasportaalimme etuajassa. Nopeus on käsittämätön, ja HubSpot-integraatio on automatisoinut puolet manuaalisista varauksistamme.'
    },
    relatedProjectIds: ['lumi-bags', 'polar-bots']
  },
  'lumi-bags': {
    durationEn: '5 Weeks',
    durationFi: '5 viikkoa',
    countryEn: 'Finland 🇫🇮',
    countryFi: 'Suomi 🇫🇮',
    industryEn: 'E-Commerce',
    industryFi: 'Verkkokauppa',
    servicesEn: ['Headless Storefront', 'International SEO', 'Stripe Checkout', 'Visual Design'],
    servicesFi: ['Headless-kauppa', 'Kansainvälinen SEO', 'Stripe-maksuportaali', 'Visuaalinen ilme'],
    challengeEn: 'Lumi Atelier suffered from high cart abandonment rates and slow product page loading speeds on mobile devices, restricting their international direct-to-consumer expansion efforts.',
    challengeFi: 'Lumi Atelier kärsi korkeasta ostoskorien hylkäysprosentista ja verkkokaupan hitaudesta mobiililaitteilla, mikä rajoitti heidän kansainvälistä suoramyyntiään.',
    solutionEn: 'We designed a custom headless Shopify storefront on Vite & React, incorporating optimized custom checkout pipelines with Stripe and instant geo-targeted localization routing.',
    solutionFi: 'Rakennoimme huippunopean headless Shopify -verkkokaupan hyödyntäen Viteä ja Reactia, lisäten kustomoidun Stripe-maksusivun sekä automaattisen maakohtaisen reitityksen.',
    gallery: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1472851294608-062f824d296e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80'
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-shopping-bags-on-a-table-40114-large.mp4',
    clientReview: {
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      name: 'Sofia Laine',
      roleEn: 'Founder & Head Designer',
      roleFi: 'Perustaja & pääsuunnittelija',
      company: 'Lumi Design Oy',
      reviewEn: 'Our checkout abandonment rate fell dramatically by 38% after launch. The headless transition has made our site feel as responsive as an iPhone app.',
      reviewFi: 'Ostoskorien hylkäysprosentti putosi 38 % heti julkaisun jälkeen. Headless-arkkitehtuuri sai sivustomme tuntumaan yhtä nopealta kuin natiivisovellus.'
    },
    relatedProjectIds: ['nordic-health', 'apex-ads']
  },
  'aurora-law': {
    durationEn: '4 Weeks',
    durationFi: '4 viikkoa',
    countryEn: 'Finland 🇫🇮',
    countryFi: 'Suomi 🇫🇮',
    industryEn: 'Law Firms',
    industryFi: 'Asianajotoimistot',
    servicesEn: ['Technical SEO Audit', 'Localized Schema', 'Speed Optimization', 'Astro SSG Development'],
    servicesFi: ['Tekninen SEO', 'Skeemamerkinnät', 'Nopeusoptimointi', 'Astro-kehitys'],
    challengeEn: 'Aurora Partners lacked organic search authority, forcing them to spend heavily on highly expensive, low-yielding Google pay-per-click bids for key business legal terms.',
    challengeFi: 'Asianajotoimisto Aurora Partnersilla ei ollut orgaanista näkyvyyttä, minkä vuoksi he olivat täysin riippuvaisia kalliista hakusanamainonnasta asiakashankinnassaan.',
    solutionEn: 'We developed an Astro static landing hub configured with structured JSON-LD schema schemas and executed a focused on-page SEO campaign targeted at high-intent transactional legal queries.',
    solutionFi: 'Kehitimme Astro-pohjaisen huippunopean staattisen sivuston varustettuna monipuolisilla Schema JSON-LD -merkinnöillä ja teimme kohdennetun sisällöllisen hakukoneoptimoinnin.',
    gallery: [
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505664194779-8bebcb95c024?auto=format&fit=crop&w=800&q=80'
    ],
    clientReview: {
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      name: 'Mikael Holmberg',
      roleEn: 'Senior Partner',
      roleFi: 'Johtava osakas',
      company: 'Aurora Partners Oy',
      reviewEn: 'We now rank #1 for our most important search phrases. Our organic corporate inquiries have tripled, saving us thousands in ad spend monthly.',
      reviewFi: 'Sijoitumme nyt ykköseksi kaikilla meille tärkeillä hakusanoilla. Yhteydenotot ovat kolminkertaistuneet samalla kun säästämme tuhansia euroja kuukausittain mainonnassa.'
    },
    relatedProjectIds: ['polar-bots', 'apex-ads']
  },
  'polar-bots': {
    durationEn: '8 Weeks',
    durationFi: '8 viikkoa',
    countryEn: 'Finland 🇫🇮',
    countryFi: 'Suomi 🇫🇮',
    industryEn: 'Real Estate',
    industryFi: 'Kiinteistönvälitys',
    servicesEn: ['Gemini LLM Training', 'Salesforce CRM Middleware', 'Make Pipeline Automation', 'Live Chat Interface'],
    servicesFi: ['Gemini LLM -koulutus', 'Salesforce-integraatio', 'Make-automaatiot', 'Live Chat -käyttöliittymä'],
    challengeEn: 'Polaris Real Estate was losing over 40% of weekend and evening buyer inquiries because their human brokers were unable to qualify and book property viewing slots instantly.',
    challengeFi: 'Polaris Kiinteistöt menetti yli 40 % iltaisin ja viikonloppuisin tulleista ostotiedusteluista, koska välittäjät eivät kyenneet vastaamaan ja sopimaan näyttöjä heti.',
    solutionEn: 'We trained and deployed an intelligent conversational Gemini AI agent integrated with Salesforce CRM and calendar scheduling tools, automating 78% of their customer service funnel.',
    solutionFi: 'Koulutimme ja integroimme älykkään Gemini-tekoälyagentin osaksi heidän Salesforce CRM:ää ja kalentereita, automatisoiden 78 % saapuvista ensitiedusteluista.',
    gallery: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    clientReview: {
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      name: 'Tuomas Salo',
      roleEn: 'Digital Director',
      roleFi: 'Digijohtaja',
      company: 'Polaris Real Estate',
      reviewEn: 'The Gemini AI agent operates flawlessly 24/7. It qualifies buyers and secures viewings in our calendar before our competitors even see the email.',
      reviewFi: 'Gemini-pohjainen tekoälyagentti toimii moitteettomasti kellon ympäri. Se karsii liidit ja varaa näytöt kalenteriimme ennen kuin kilpailijat ovat edes heränneet.'
    },
    relatedProjectIds: ['nordic-health', 'aurora-law']
  },
  'apex-ads': {
    durationEn: '4 Weeks',
    durationFi: '4 viikkoa',
    countryEn: 'Finland 🇫🇮',
    countryFi: 'Suomi 🇫🇮',
    industryEn: 'Construction',
    industryFi: 'Rakennusala',
    servicesEn: ['Funnel Design', 'Conversions API Integration', 'Meta Ads Campaigning', 'Google Search Ads'],
    servicesFi: ['Laskeutumissivut', 'Conversions API -seuranta', 'Meta-mainoskampanjat', 'Google-mainonta'],
    challengeEn: 'Apex Construction wanted to capture premium renovation and residential building contracts but suffered from highly expensive lead costs and low-intent forms.',
    challengeFi: 'Apex Rakennus halusi hankkia enemmän korkean katteen kylpyhuone- ja huoneistoremonttiurakoita, mutta kärsi kalliista liideistä ja huonosta laadusta.',
    solutionEn: 'We developed highly focused, fast-loading, single-screen landing funnels configured with Conversions API tracking, paired with precise local ad targeting campaigns on Meta and Google.',
    solutionFi: 'Kehitimme tarkasti kohdennetut, nopeasti latautuvat laskeutumissivut Conversions API -seurannalla, ja loimme tehokkaat paikallismainonnan kampanjat Metassa ja Googlessa.',
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    ],
    clientReview: {
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80',
      name: 'Juha Niemi',
      roleEn: 'Managing Director',
      roleFi: 'Toimitusjohtaja',
      company: 'Apex Rakennus Oy',
      reviewEn: "Our client acquisition cost (CAC) fell by 41% while our inbound lead stream doubled. This is by far the highest-yielding marketing investment we've ever made.",
      reviewFi: "Asiakashankintahintamme (CAC) tippui 41 % samalla kun saatujen liidien määrä kaksinkertaistui. Tämä on ollut tähän asti tuottavin markkinointi-investointimme."
    },
    relatedProjectIds: ['lumi-bags', 'aurora-law']
  }
};

export interface Testimonial {
  avatar: string;
  name: string;
  roleEn: string;
  roleFi: string;
  company: string;
  industryEn: string;
  industryFi: string;
  stars: number;
  textEn: string;
  textFi: string;
  isPlaceholder?: boolean;
}

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    name: 'Dr. Annika Virtanen',
    roleEn: 'Chief Operating Officer',
    roleFi: 'Operatiivinen johtaja',
    company: 'Nordic Care Group',
    industryEn: 'Healthcare Networks',
    industryFi: 'Terveyspalvelut',
    stars: 5,
    textEn: 'TWK Forge delivered our entire patient portal ahead of schedule. The speed is absolute magic and the HubSpot synchronization has automated half of our manual scheduling tasks.',
    textFi: 'TWK Forge toimitti potilasportaalimme etuajassa. Nopeus on käsittämätön, ja HubSpot-integraatio on automatisoinut puolet manuaalisista varauksistamme.'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    name: 'Sofia Laine',
    roleEn: 'Founder & Designer',
    roleFi: 'Perustaja & suunnittelija',
    company: 'Lumi Design Oy',
    industryEn: 'Eco-Luxury Retail',
    industryFi: 'Muoti & Luksus',
    stars: 5,
    textEn: 'Our checkout abandonment rate fell dramatically by 38% after launch. The headless transition has made our site feel as responsive as an iPhone app.',
    textFi: 'Ostoskorien hylkäysprosentti putosi 38 % heti julkaisun jälkeen. Headless-arkkitehtuuri sai sivustomme tuntumaan yhtä nopealta kuin natiivisovellus.'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    name: 'Mikael Holmberg',
    roleEn: 'Managing Partner',
    roleFi: 'Johtava osakas',
    company: 'Aurora Partners Oy',
    industryEn: 'Legal Services',
    industryFi: 'Lakipalvelut',
    stars: 5,
    textEn: 'We now rank #1 for our most important search phrases. Our organic corporate inquiries have tripled, saving us thousands in ad spend monthly.',
    textFi: 'Sijoitumme nyt ykköseksi kaikilla meille tärkeillä hakusanoilla. Yhteydenotot ovat kolminkertaistuneet samalla kun säästämme tuhansia euroja kuukausittain mainonnassa.'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    name: 'Tuomas Salo',
    roleEn: 'Director of Digital',
    roleFi: 'Digijohtaja',
    company: 'Polaris Real Estate',
    industryEn: 'Real Estate',
    industryFi: 'Kiinteistönvälitys',
    stars: 5,
    textEn: 'The Gemini AI agent operates flawlessly 24/7. It qualifies buyers and secures viewings in our calendar before our competitors even see the email.',
    textFi: 'Gemini-pohjainen tekoälyagentti toimii moitteettomasti kellon ympäri. Se karsii liidit ja varaa näytöt kalenteriimme ennen kuin kilpailijat ovat edes heränneet.'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    name: 'Laura Koskinen',
    roleEn: 'Director of Marketing (Placeholder)',
    roleFi: 'Markkinointijohtaja (Placeholder)',
    company: 'Savo Logistics Oy',
    industryEn: 'Logistics',
    industryFi: 'Logistiikka',
    stars: 5,
    textEn: 'Fantastic work on our localized landing campaign. They brought us a structured, predictable stream of logistics leads.',
    textFi: 'Upeaa työtä paikallisen markkinointikampanjamme kanssa. He toivat meille selkeän ja ennustettavan virran uusia kuljetusalan liidejä.',
    isPlaceholder: true
  }
];

export interface ProcessStep {
  id: number;
  titleEn: string;
  titleFi: string;
  descEn: string;
  descFi: string;
  deliverablesEn: string[];
  deliverablesFi: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    titleEn: 'Discovery',
    titleFi: 'Kartoitus (Discovery)',
    descEn: 'Deep-dive into your existing systems, tech audit, and competitor traffic analysis to uncover the biggest growth opportunities.',
    descFi: 'Syvällinen analyysi nykyisistä järjestelmistäsi, tekninen auditointi ja kilpailijoiden hakukonenäkyvyyden kartoitus.',
    deliverablesEn: ['Technical audit', 'SEO competitor map', 'Action plan'],
    deliverablesFi: ['Tekninen auditointi', 'SEO-kilpailija-analyysi', 'Toimenpidesuunnitelma']
  },
  {
    id: 2,
    titleEn: 'Planning',
    titleFi: 'Suunnittelu (Planning)',
    descEn: 'Designing the blueprint, maps of integrations, database schemas, and structured user conversion paths.',
    descFi: 'Sivustorakenteen, tietokantaskeeman, järjestelmäintegraatioiden ja konversiopolkujen yksityiskohtainen suunnittelu.',
    deliverablesEn: ['UX wireframes', 'Integration architecture', 'Tech selection'],
    deliverablesFi: ['Käyttökokemuksen rautalangat', 'Integraatioarkkitehtuuri', 'Teknologiavalinnat']
  },
  {
    id: 3,
    titleEn: 'Design',
    titleFi: 'Muotoilu (Design)',
    descEn: 'Crafting custom visual systems, high-contrast layouts, and bespoke, premium copywriting in English and Finnish.',
    descFi: 'Yksilöllisen visuaalisen ilmeen, upeiden käyttöliittymien ja vakuuttavan, kaksikielisen sisällön luominen.',
    deliverablesEn: ['Interactive Figma mockup', 'Bilingual copy', 'Brand guidelines'],
    deliverablesFi: ['Figma-malli', 'Kaksikieliset tekstit', 'Brändiohjeisto']
  },
  {
    id: 4,
    titleEn: 'Development',
    titleFi: 'Kehitys (Development)',
    descEn: 'Coding with high-precision TypeScript, building modular components, and connecting APIs securely.',
    descFi: 'Korkealuokkaisen koodin kirjoittaminen TypeScriptillä, dynaamisten komponenttien rakentaminen ja APIen turvallinen liittäminen.',
    deliverablesEn: ['TypeScript repository', 'Secure API routes', 'CRM integration'],
    deliverablesFi: ['TypeScript-koodi', 'Suojatut API-reitit', 'CRM-integraatiot']
  },
  {
    id: 5,
    titleEn: 'Launch',
    titleFi: 'Julkaisu (Launch)',
    descEn: 'Exhaustive cross-device validation, WCAG accessibility reviews, and edge CDN deployments.',
    descFi: 'Tarkka testaaminen kaikilla laitteilla, WCAG-saavutettavuustarkastus ja julkaisu maailman nopeimpaan CDN-verkkoon.',
    deliverablesEn: ['Perfect Lighthouse scores', 'WCAG AA validation', 'Live SSL server'],
    deliverablesFi: ['100/100 Lighthouse-pisteet', 'WCAG AA -todennus', 'Käynnissä oleva SSL-palvelin']
  },
  {
    id: 6,
    titleEn: 'Growth & Support',
    titleFi: 'Kasvu & Tuki (Growth)',
    descEn: 'Continuous SEO performance tracking, security monitoring, content upgrades, and AI automation expansions.',
    descFi: 'Jatkuva hakukonenäkyvyyden seuranta, tietoturvapäivitykset, sisällön kehitys ja tekoälyintegraatioiden laajennus.',
    deliverablesEn: ['SLA support plan', 'Monthly SEO analytics', 'AI behavior logging'],
    deliverablesFi: ['Ylläpito ja tekninen tuki', 'Kuukausiraportit', 'Tekoälyagenttien seuranta']
  }
];

export interface StatItem {
  labelEn: string;
  labelFi: string;
  value: string;
  targetNumber: number;
  suffix: string;
  descEn: string;
  descFi: string;
}

export const STATS_DATA: StatItem[] = [
  {
    labelEn: 'Projects Delivered',
    labelFi: 'Toimitettua projektia',
    value: '240+',
    targetNumber: 240,
    suffix: '+',
    descEn: 'Successful websites, web apps, and SEO campaigns',
    descFi: 'Onnistunutta verkkosivua, sovellusta ja hakukonekampanjaa'
  },
  {
    labelEn: 'Client Satisfaction',
    labelFi: 'Asiakastyytyväisyys',
    value: '99.4%',
    targetNumber: 99,
    suffix: '.4%',
    descEn: 'Audited survey rating across all completed works',
    descFi: 'Mitattu tyytyväisyys kaikista tehdyistä töistä'
  },
  {
    labelEn: 'Lighthouse Score',
    labelFi: 'Keskim. Lighthouse-tulos',
    value: '98/100',
    targetNumber: 98,
    suffix: '/100',
    descEn: 'Unrivaled page speed and mobile responsiveness',
    descFi: 'Huippuluokan latausnopeus ja mobiilikokemus'
  },
  {
    labelEn: 'Countries Served',
    labelFi: 'Maata palveltuna',
    value: '12+',
    targetNumber: 12,
    suffix: '+',
    descEn: 'International projects and localized setups',
    descFi: 'Kansainvälistä projektia ja maakohtaista asennusta'
  },
  {
    labelEn: 'Support Response',
    labelFi: 'Tuen vasteaika',
    value: '<2 hrs',
    targetNumber: 2,
    suffix: ' h',
    descEn: 'Direct engineer access, zero ticketing delay',
    descFi: 'Suora yhteys kehittäjään ilman jonotusta'
  }
];

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'marketing' | 'platform';
  icon: string;
  descEn: string;
  descFi: string;
}

export const TECH_DATA: TechItem[] = [
  { name: 'React', category: 'frontend', icon: 'Cpu', descEn: 'Modern, highly interactive and scalable user interfaces.', descFi: 'Nykyaikaiset, nopeat ja helposti skaalautuvat käyttöliittymät.' },
  { name: 'Next.js', category: 'frontend', icon: 'Globe', descEn: 'High-performance SSR React framework optimized for search engines.', descFi: 'Huippunopea palvelinpuolen renderöinti, paras teknologia hakukonenäkyvyydelle.' },
  { name: 'WordPress', category: 'frontend', icon: 'Folder', descEn: 'Custom, secure and clean Gutenberg setups for content-heavy projects.', descFi: 'Turvalliset ja helppokäyttöiset kustomoidut Gutenberg-lohkot.' },
  { name: 'WooCommerce', category: 'frontend', icon: 'ShoppingBag', descEn: 'Extremely flexible online stores built directly inside WordPress.', descFi: 'Monipuoliset ja muokattavat verkkokaupat suoraan WordPressiin.' },
  { name: 'Node.js', category: 'backend', icon: 'Cpu', descEn: 'Superb and rapid server-side API engines and runtime wrappers.', descFi: 'Salamyhkäisen nopeat ja turvalliset palvelinrajapinnat.' },
  { name: 'TypeScript', category: 'backend', icon: 'CheckCircle2', descEn: 'Strict typing patterns to prevent software crashes and compile-time bugs.', descFi: 'Tyyppiturvallinen koodi, joka estää kaatumiset ja takaa ylläpidettävyyden.' },
  { name: 'Tailwind CSS', category: 'frontend', icon: 'Sparkles', descEn: 'Utility-first layout styling driving 100/100 Core Web Vitals.', descFi: 'Kevyt ja monipuolinen tyylikirjasto täydelliseen latausnopeuteen.' },
  { name: 'Shopify', category: 'frontend', icon: 'ShoppingBag', descEn: 'Solid and secure SaaS retail infrastructure connected as headless store.', descFi: 'Maailman luotettavin kauppa-alusta kytkettynä huippunopeaan käyttöliittymään.' },
  { name: 'Google Ads', category: 'marketing', icon: 'TrendingUp', descEn: 'Precision keyword marketing driving high-ticket transactions.', descFi: 'Tarkka hakusanamainonta, joka tavoittaa ostovalmiit asiakkaat.' },
  { name: 'Meta Ads', category: 'marketing', icon: 'Users', descEn: 'Visual campaigns driving massive consumer interest and sales.', descFi: 'Visuaalinen mainonta Facebookissa ja Instagramissa herättämään ostohalun.' },
  { name: 'AI Automation', category: 'backend', icon: 'Cpu', descEn: 'Conversational LLM agents and multi-system automated CRM hooks.', descFi: 'Puhetta ja tekstiä ymmärtävät tekoälyagentit ja järjestelmäintegraatiot.' },
  { name: 'SEO', category: 'marketing', icon: 'TrendingUp', descEn: 'Structured schemas and speed profiles to win organic rankings.', descFi: 'Laadukkaat skeemamerkinnät ja sivunopeus Googlen kärkisijoille.' },
  { name: 'Cloud & CDN', category: 'platform', icon: 'Globe', descEn: 'Global edge setups ensuring sub-second response times worldwide.', descFi: 'Globaalit palvelinratkaisut, jotka takaavat latautumisen sekunnin murto-osassa.' }
];

export interface IndustryItem {
  id: string;
  icon: string;
  nameEn: string;
  nameFi: string;
  descEn: string;
  descFi: string;
}

export const INDUSTRIES_SERVED: IndustryItem[] = [
  { id: 'healthcare', icon: 'Activity', nameEn: 'Healthcare', nameFi: 'Terveydenhuolto', descEn: 'Accessible, GDPR-compliant scheduling platforms and medical brand architectures.', descFi: 'Saavutettavat, GDPR-yhteensopivat ajanvarausjärjestelmät ja terveysalan sivustot.' },
  { id: 'construction', icon: 'HardHat', nameEn: 'Construction', nameFi: 'Rakennusala', descEn: 'High-trust visual portfolio galleries and streamlined request-a-quote pathways.', descFi: 'Luottamusta herättävät työnäyte-galleriat ja selkeät tarjouspyyntö-polut.' },
  { id: 'restaurants', icon: 'Utensils', nameEn: 'Restaurants', nameFi: 'Ravintolat & Kahvilat', descEn: 'Interactive mobile-friendly menus and instant table booking systems.', descFi: 'Älykkäät mobiilimenut ja suoraviivaiset pöytävarausjärjestelmät.' },
  { id: 'realestate', icon: 'Store', nameEn: 'Real Estate', nameFi: 'Kiinteistönvälitys', descEn: 'Beautiful visual showcase properties paired with initial automated AI assistants.', descFi: 'Upeat kohde-esittelyt yhdistettynä itsenäisiin, yhteydenottoja hoitaviin tekoälyihin.' },
  { id: 'law', icon: 'Gavel', nameEn: 'Law Firms', nameFi: 'Asianajotoimistot', descEn: 'Prestige corporate setups optimized for secure legal consultations.', descFi: 'Arvovaltaiset verkkosivustot, jotka on optimoitu yhteydenottojen turvalliseen keräämiseen.' },
  { id: 'accounting', icon: 'Calculator', nameEn: 'Accounting & Finance', nameFi: 'Tilitoimistot', descEn: 'Engaging, clean service breakdowns with professional inquiry captures.', descFi: 'Selkeät palvelukuvaukset ja ammattimaiset tarjouspyyntölomakkeet.' },
  { id: 'startups', icon: 'Rocket', nameEn: 'Startups', nameFi: 'Startup-yritykset', descEn: 'Fast high-impact landing layouts built to validate and pitch to markets.', descFi: 'Nopeasti kehittyvät laskeutumissivut sijoittajien ja markkinoiden vakuuttamiseen.' },
  { id: 'ecommerce', icon: 'ShoppingBag', nameEn: 'E-Commerce', nameFi: 'Verkkokaupat', descEn: 'Headless storefront architectures optimized for mobile checkouts.', descFi: 'Nopeat headless-kaupat, jotka on optimoitu ostamiseen erityisesti puhelimilla.' },
  { id: 'education', icon: 'GraduationCap', nameEn: 'Education', nameFi: 'Koulutus & Kurssit', descEn: 'Interactive training systems, course portals, and custom LMS integrations.', descFi: 'Interaktiiviset opiskeluportaalit, kurssisivustot ja LMS-integraatiot.' },
  { id: 'proservices', icon: 'Briefcase', nameEn: 'Professional Services', nameFi: 'Asiantuntijapalvelut', descEn: 'Dynamic expert profiles, conversion-driven case studies, and scheduling systems.', descFi: 'Osaamista korostavat asiantuntijasivut ja automaattiset kalenterivaraukset.' }
];

export interface FAQItem {
  id: string;
  qEn: string;
  qFi: string;
  aEn: string;
  aFi: string;
}

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'how-long',
    qEn: 'How long does a project take?',
    qFi: 'Kuinka kauan projekti tyypillisesti kestää?',
    aEn: 'A typical web platform or e-commerce development project takes 3 to 6 weeks, from the initial discovery workshop to final speed tuning and launch.',
    aFi: 'Räätälöity verkkosivu- tai verkkokauppaprojekti kestää yleensä 3–6 viikkoa alkukartoituksesta aina nopeustestauksiin ja julkaisuun saakka.'
  },
  {
    id: 'small-biz',
    qEn: 'Do you work with small businesses?',
    qFi: 'Työskentelettekö pienten yritysten kanssa?',
    aEn: 'Yes, we do! We build optimized, cost-efficient, lightning-fast digital sites tailored specifically to put local service businesses in front of real buyers.',
    aFi: 'Kyllä työskentelemme! Rakennamme hakukoneoptimoituja, kustannustehokkaita ja erittäin nopeita kotisivuja, jotka tuovat paikalliset palvelusi ostovalmiiden asiakkaiden eteen.'
  },
  {
    id: 'redesign',
    qEn: 'Can you redesign an existing website?',
    qFi: 'Voitteko uudistaa jo olemassa olevan sivuston?',
    aEn: 'Absolutely. We specialize in migating slow, outdated page builders into modern React/Next.js architectures while preserving your hard-earned SEO authority.',
    aFi: 'Kyllä voimme. Olemme erikoistuneet muuntamaan vanhat, hitaat sivustot nykyaikaiseen, huippunopeaan React/Next.js-arkkitehtuuriin säilyttäen samalla olemassa olevan hakukonenäkyvyytesi.'
  },
  {
    id: 'ai-sol',
    qEn: 'Can you build AI solutions?',
    qFi: 'Voitteko rakentaa tekoälyratkaisuja?',
    aEn: 'Yes! We train smart Gemini-based language agents and build secure Node.js middleware syncing these assistants directly with your email, Salesforce, or WhatsApp.',
    aFi: 'Kyllä voimme! Koulutamme älykkäitä, Gemini-pohjaisia kieliagentteja ja luomme integraatioputkia, jotka yhdistävät agentit sähköpostiisi, CRM-järjestelmääsi tai WhatsAppiin.'
  },
  {
    id: 'provide-seo',
    qEn: 'Do you provide SEO?',
    qFi: 'Tarjoatteko hakukoneoptimointia (SEO)?',
    aEn: 'Yes. Every project includes strict on-page optimization, Schema.org structural markups, semantic DOM structuring, and sub-second speed configurations.',
    aFi: 'Kyllä tarjoamme. Jokaiseen tekemäämme projektiin sisältyy valmiiksi perusteellinen hakuturvallinen on-page-optimointi, Schema.org-skeemat sekä sivunopeuden optimointi.'
  },
  {
    id: 'maintenance',
    qEn: 'Do you provide long-term maintenance?',
    qFi: 'Tarjoatteko pitkäaikaista ylläpitoa?',
    aEn: 'We offer flexible support packages that cover real-time monitoring, cloud backups, core library updates, copy adjustments, and ongoing SEO consulting.',
    aFi: 'Kyllä tarjoamme. Valinnaisiin ylläpitosopimuksiimme sisältyvät jatkuva tietoturvavalvonta, pilvivarmuuskopiot, pienet tekstitarkennukset ja jatkuva tekninen tuki.'
  }
];
