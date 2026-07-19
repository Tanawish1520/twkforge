import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Globe, 
  ShoppingCart, 
  Sparkles, 
  TrendingUp, 
  Target, 
  Cpu, 
  HelpCircle, 
  ArrowRight, 
  ChevronLeft, 
  Check, 
  Calendar,
  AlertCircle,
  Clock,
  Phone,
  Mail,
  Building,
  User,
  MessageSquare
} from 'lucide-react';
import { Language } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  defaultService?: string;
}

export default function ConsultationModal({ isOpen, onClose, language, defaultService }: ConsultationModalProps) {
  const [step, setStep] = useState(1);
  const [selectedNeed, setSelectedNeed] = useState<string>('');
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('');
  
  const [contactInfo, setContactInfo] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    description: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-save form state to sessionStorage while modal is open so progress is not lost if closed by mistake
  useEffect(() => {
    if (isOpen) {
      const saved = sessionStorage.getItem('twkforge_consultation_draft');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setSelectedNeed(parsed.selectedNeed || '');
          setSelectedBudget(parsed.selectedBudget || '');
          setSelectedTimeline(parsed.selectedTimeline || '');
          setContactInfo(parsed.contactInfo || { name: '', company: '', email: '', phone: '', description: '' });
          setStep(parsed.step || 1);
        } catch (e) {
          console.error("Error reading auto-saved state", e);
        }
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && step < 6) {
      sessionStorage.setItem('twkforge_consultation_draft', JSON.stringify({
        selectedNeed,
        selectedBudget,
        selectedTimeline,
        contactInfo,
        step
      }));
    }
  }, [selectedNeed, selectedBudget, selectedTimeline, contactInfo, step, isOpen]);

  // Premium localized copy
  const trans = {
    en: {
      stepLabel: "Step {current} of 5",
      welcomeSubtitle: "Tell us a little about your project and we'll recommend the best solution for your business.",
      startBtn: "Begin Onboarding",
      nextBtn: "Continue",
      backBtn: "Back",
      submitBtn: "Get My Custom Proposal",
      submittingBtn: "Crafting Your Proposal...",
      successTitle: "Thank You!",
      successDesc: "Your request has been received successfully. Our team will review your requirements and contact you within one business day with the next steps.",
      bookCallBtn: "Book a Discovery Call",
      backToWebsite: "Return to Website",
      
      // Fields
      nameLabel: "Your Name",
      namePl: "e.g. Alex Johnson",
      companyLabel: "Company Name (optional)",
      companyPl: "e.g. Acme SaaS Ltd",
      emailLabel: "Work Email Address",
      emailPl: "you@company.com",
      phoneLabel: "Phone Number (optional)",
      phonePl: "e.g. +358 40 123 4567",
      descLabel: "Brief Project Description",
      descPl: "e.g. We need an automated client acquisition engine synced with Hubspot...",

      // Step 2: What do you need?
      step2Title: "What do you need?",
      step2Subtitle: "Select the primary scope for your tailored solution.",

      // Step 3: Budget
      step3Title: "What is your target budget?",
      step3Subtitle: "This helps us tailor the engineering team and technology stack.",

      // Step 4: Timeline
      step4Title: "What is your desired timeline?",
      step4Subtitle: "We schedule delivery pipelines depending on launch urgency.",

      // Step 5: Contact
      step5Title: "Almost there!",
      step5Subtitle: "Provide your details so our engineering partners can reach out.",

      // Validation
      errName: "Name is required",
      errEmail: "Please enter a valid email address",
      errDesc: "Please add a short brief to help us understand"
    },
    fi: {
      stepLabel: "Vaihe {current} / 5",
      welcomeSubtitle: "Kerro meille hieman projektistasi, niin suosittelemme parasta ratkaisua yrityksellesi.",
      startBtn: "Aloita kartoitus",
      nextBtn: "Jatka",
      backBtn: "Takaisin",
      submitBtn: "Hae henkilökohtainen tarjous",
      submittingBtn: "Laaditaan ehdotusta...",
      successTitle: "Kiitos!",
      successDesc: "Tarjouspyyntösi on vastaanotettu onnistuneesti. Tiimimme käy läpi vaatimuksesi ja ottaa sinuun yhteyttä yhden arkipäivän kuluessa.",
      bookCallBtn: "Varaa esittelypuhelu",
      backToWebsite: "Palaa sivustolle",

      // Fields
      nameLabel: "Nimesi",
      namePl: "esim. Matti Meikäläinen",
      companyLabel: "Yrityksen nimi (valinnainen)",
      companyPl: "esim. Esimerkki Oy",
      emailLabel: "Työsähköposti",
      emailPl: "sinun@yritys.fi",
      phoneLabel: "Puhelinnumero (valinnainen)",
      phonePl: "esim. +358 40 123 4567",
      descLabel: "Lyhyt projektin kuvaus",
      descPl: "esim. Tarvitsemme HubSpot-integroidun automaattisen asiakashankintajärjestelmän...",

      // Step 2: What do you need?
      step2Title: "Mitä tarvitset?",
      step2Subtitle: "Valitse ratkaisusi ensisijainen laajuus.",

      // Step 3: Budget
      step3Title: "Mikä on tavoitebudjettisi?",
      step3Subtitle: "Tämä auttaa meitä räätälöimään teknologiapinon ja asiantuntijatiimin.",

      // Step 4: Timeline
      step4Title: "Mikä on toivottu aikataulu?",
      step4Subtitle: "Määritämme toimitusvaiheet lanseerauksen kiireellisyyden mukaan.",

      // Step 5: Contact
      step5Title: "Melkein valmista!",
      step5Subtitle: "Anna yhteystietosi, jotta voimme toimittaa räätälöidyn ehdotuksen.",

      // Validation
      errName: "Nimi vaaditaan",
      errEmail: "Anna toimiva sähköpostiosoite",
      errDesc: "Kerro lyhyesti tarpeistasi, jotta osaamme auttaa"
    }
  }[language];

  // Dynamic Title Generator based on CTA trigger context
  const getDynamicTitle = () => {
    if (!defaultService) {
      return language === 'en' ? "Let's Build Something Amazing Together" : "Rakennetaan jotain upeaa yhdessä";
    }
    
    const lower = defaultService.toLowerCase();
    
    if (lower.includes('custom quote') || lower.includes('tarjous') || lower.includes('quote')) {
      return language === 'en' ? "Request Your Custom Quote" : "Pyydä räätälöity tarjous";
    }
    if (lower.includes('consultation') || lower.includes('konsultaatio') || lower.includes('schedule') || lower.includes('talk') || lower.includes('expert')) {
      return language === 'en' ? "Book Your Free Consultation" : "Varaa maksuton konsultaatio";
    }
    if (lower.includes('proposal') || lower.includes('proposal') || lower.includes('get started') || lower.includes('aloita')) {
      return language === 'en' ? "Get Your Free Project Proposal" : "Hae ilmainen projektiehdotus";
    }
    
    return language === 'en' ? "Let's Build Something Amazing Together" : "Rakennetaan jotain upeaa yhdessä";
  };

  const dynamicTitle = getDynamicTitle();

  // Cards for Step 2: What do you need?
  const needsList = [
    { id: 'website', icon: Globe, labelEn: 'Website Development', labelFi: 'Verkkosivukehitys', descEn: 'Bespoke high-performance digital hubs.', descFi: 'Yksilölliset, nopeat verkkosivustot.' },
    { id: 'ecommerce', icon: ShoppingCart, labelEn: 'E-Commerce Store', labelFi: 'Verkkokaupat', descEn: 'High-converting online sales setups.', descFi: 'Skaalautuvat kauppajärjestelmät.' },
    { id: 'ai', icon: Sparkles, labelEn: 'AI Automation', labelFi: 'Tekoälyautomaatio', descEn: 'Gemini workflow agent pipelines.', descFi: 'Älykkäät tekoäly- ja LLM-työnkulut.' },
    { id: 'seo', icon: TrendingUp, labelEn: 'SEO & Google Rankings', labelFi: 'Hakukoneoptimointi', descEn: 'Dominate organic search result feeds.', descFi: 'Nosta näkyvyyttä Googlen kärkeen.' },
    { id: 'marketing', icon: Target, labelEn: 'Digital Marketing', labelFi: 'Digitaalinen markkinointi', descEn: 'ROI-focused client generation systems.', descFi: 'Mitattavaa liidien hankintaa.' },
    { id: 'custom', icon: Cpu, labelEn: 'Custom Software', labelFi: 'Räätälöidyt ohjelmistot', descEn: 'High-scale SaaS, portals and databases.', descFi: 'SaaS-alustat ja yritystietokannat.' },
    { id: 'unsure', icon: HelpCircle, labelEn: "I'm Not Sure (Help Me Choose)", labelFi: 'En ole varma (Auttakaa valitsemaan)', descEn: 'Co-design with our technical directors.', descFi: 'Suunnitellaan asiantuntijamme kanssa.' }
  ];

  // Cards for Step 3: Budget
  const budgetList = [
    { id: 'under_500', value: 'under_500', labelEn: 'Under €500', labelFi: 'Alle €500', descEn: 'Simple/Micro setups', descFi: 'Kevyet perusratkaisut' },
    { id: '500_1000', value: '500_1000', labelEn: '€500 – €1,000', labelFi: '€500 – €1 000', descEn: 'Starter blueprint projects', descFi: 'Aloittavan yrityksen paketit' },
    { id: '1000_3000', value: '1000_3000', labelEn: '€1,000 – €3,000', labelFi: '€1 000 – €3 000', descEn: 'Growth pipelines & SEO setup', descFi: 'Kasvuhakuiset sivustot & SEO' },
    { id: '3000_5000', value: '3000_5000', labelEn: '€3,000 – €5,000', labelFi: '€3 000 – €5 000', descEn: 'Professional custom apps', descFi: 'Räätälöidyt verkkosovellukset' },
    { id: '5000_plus', value: '5000_plus', labelEn: '€5,000+', labelFi: 'Yli €5 000', descEn: 'Enterprise software & advanced AI', descFi: 'Laajat järjestelmät & AI-integraatiot' },
    { id: 'unsure', value: 'unsure', labelEn: 'Not Sure Yet', labelFi: 'En osaa sanoa vielä', descEn: 'Flexible planning needed', descFi: 'Kartoitetaan yhdessä tarve' }
  ];

  // Cards for Step 4: Timeline
  const timelineList = [
    { id: 'asap', labelEn: '⚡ ASAP', labelFi: '⚡ Heti / ASAP', descEn: 'Immediate allocation', descFi: 'Välitön aloitus' },
    { id: '1month', labelEn: '🗓️ Within 1 Month', labelFi: '🗓️ Kuukauden sisällä', descEn: 'Next available sprint', descFi: 'Seuraavaan kehityssprinttiin' },
    { id: '3months', labelEn: '📅 Within 3 Months', labelFi: '📅 3 kuukauden sisällä', descEn: 'Standard pipeline scheduling', descFi: 'Normaali projektiaikataulu' },
    { id: 'flexible', labelEn: '🌿 Flexible', labelFi: '🌿 Joustava aikataulu', descEn: 'Fits long-term roadmap', descFi: 'Pitkän tähtäimen suunnittelu' }
  ];

  const handleInputChange = (field: string, val: string) => {
    setContactInfo(prev => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleNext = () => {
    if (step === 2 && !selectedNeed) return;
    if (step === 3 && !selectedBudget) return;
    if (step === 4 && !selectedTimeline) return;
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const validateStep5 = () => {
    const nextErrors: Record<string, string> = {};
    if (!contactInfo.name.trim()) {
      nextErrors.name = trans.errName;
    }
    if (!contactInfo.email.trim() || !/\S+@\S+\.\S+/.test(contactInfo.email)) {
      nextErrors.email = trans.errEmail;
    }
    if (!contactInfo.description.trim()) {
      nextErrors.description = trans.errDesc;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep5()) return;

    setIsSubmitting(true);

    // Simulate sending onboarding proposal request
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(6);

      // Save consultation booking metadata to localStorage
      const submissions = JSON.parse(localStorage.getItem('twkforge_consultations') || '[]');
      submissions.push({
        id: Date.now(),
        triggerCta: defaultService || 'General CTA',
        need: selectedNeed,
        budget: selectedBudget,
        timeline: selectedTimeline,
        timestamp: new Date().toISOString(),
        ...contactInfo
      });
      localStorage.setItem('twkforge_consultations', JSON.stringify(submissions));

      // Clear draft progress since successfully submitted
      sessionStorage.removeItem('twkforge_consultation_draft');
    }, 1800);
  };

  const handleModalClose = () => {
    // Reset state only if successfully submitted
    if (step === 6) {
      setStep(1);
      setSelectedNeed('');
      setSelectedBudget('');
      setSelectedTimeline('');
      setContactInfo({ name: '', company: '', email: '', phone: '', description: '' });
    }
    onClose();
  };

  // Keyboard navigation & Esc key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleModalClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={handleModalClose}
        className="fixed inset-0 bg-slate-950/60 dark:bg-slate-950/85 backdrop-blur-md transition-opacity duration-300" 
      />

      {/* Main Glassmorphic Modal Dialog container */}
      <div 
        id="premium-consultation-modal"
        className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800/80 w-full max-w-[560px] rounded-3xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(20,184,166,0.1)] relative z-10 transition-all duration-300"
      >
        
        {/* Top Header: Step Indicator & Close Button */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse" />
            <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {step < 6 ? trans.stepLabel.replace('{current}', String(step)) : 'REQUEST STATUS'}
            </span>
          </div>
          <button
            onClick={handleModalClose}
            id="consultation-close-btn"
            aria-label="Close modal dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Welcome & Onboarding Intention */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 text-center"
              >
                <div className="space-y-3">
                  <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight leading-tight">
                    {dynamicTitle}
                  </h2>
                  <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    {trans.welcomeSubtitle}
                  </p>
                </div>

                {/* Aesthetic Selling points list */}
                <div className="bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl text-left space-y-3.5 max-w-sm mx-auto">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">
                        {language === 'en' ? 'Bespoke Architecture Solutions' : 'Räätälöidyt teknologiaratkaisut'}
                      </h4>
                      <p className="font-sans text-[10px] sm:text-xs text-slate-400">
                        {language === 'en' ? 'Tailored precisely for conversion goals and performance.' : 'Optimoituna konversioille ja korkealle nopeudelle.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">
                        {language === 'en' ? 'Rapid 24-Hour Review Pipeline' : 'Nopea 24h arviointiprosessi'}
                      </h4>
                      <p className="font-sans text-[10px] sm:text-xs text-slate-400">
                        {language === 'en' ? 'Get a detailed technical proposal draft inside one business day.' : 'Saat kattavan teknisen ehdotuksen jo seuraavan arkipäivän aikana.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-center">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 cursor-pointer transition-all hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <span>{trans.startBtn}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Choose Needs / Services Grid */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="space-y-1 text-center">
                  <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                    {trans.step2Title}
                  </h2>
                  <p className="font-sans text-xs text-slate-400">
                    {trans.step2Subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin">
                  {needsList.map((need) => {
                    const NeedIcon = need.icon;
                    const isSelected = selectedNeed === need.id;
                    return (
                      <button
                        key={need.id}
                        onClick={() => setSelectedNeed(need.id)}
                        className={`p-4 rounded-2xl border text-left flex flex-col gap-2 group transition-all duration-300 cursor-pointer relative overflow-hidden ${
                          isSelected
                            ? 'border-blue-500 dark:border-cyan-400 bg-blue-50/10 dark:bg-cyan-500/5 shadow-[0_0_15px_rgba(20,184,166,0.15)] ring-1 ring-cyan-500/20'
                            : 'border-slate-200/60 dark:border-slate-800/60 hover:border-blue-400 dark:hover:border-cyan-400/40 bg-white/50 dark:bg-slate-900/40 hover:bg-slate-100/30'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-blue-600 dark:bg-cyan-400 text-white dark:text-slate-900'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-blue-50 dark:group-hover:bg-slate-800'
                        }`}>
                          <NeedIcon size={16} />
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>{language === 'en' ? need.labelEn : need.labelFi}</span>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                          </h4>
                          <p className="font-sans text-[10px] text-slate-400 dark:text-slate-500 leading-normal mt-0.5">
                            {language === 'en' ? need.descEn : need.descFi}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Footer Navigation */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <button
                    onClick={handleBack}
                    className="px-4 py-2 rounded-xl font-sans font-bold text-xs sm:text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={16} />
                    <span>{trans.backBtn}</span>
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={!selectedNeed}
                    className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide transition-all flex items-center gap-1.5 ${
                      selectedNeed
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-cyan-400 dark:hover:text-white cursor-pointer shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <span>{trans.nextBtn}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Target Budget Select Cards */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="space-y-1 text-center">
                  <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                    {trans.step3Title}
                  </h2>
                  <p className="font-sans text-xs text-slate-400">
                    {trans.step3Subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin">
                  {budgetList.map((bud) => {
                    const isSelected = selectedBudget === bud.value;
                    return (
                      <button
                        key={bud.id}
                        onClick={() => setSelectedBudget(bud.value)}
                        className={`p-4 rounded-2xl border text-left flex flex-col gap-1 group transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'border-blue-500 dark:border-cyan-400 bg-blue-50/10 dark:bg-cyan-500/5 shadow-[0_0_15px_rgba(20,184,166,0.15)] ring-1 ring-cyan-500/20'
                            : 'border-slate-200/60 dark:border-slate-800/60 hover:border-blue-400 dark:hover:border-cyan-400/40 bg-white/50 dark:bg-slate-900/40 hover:bg-slate-100/30'
                        }`}
                      >
                        <h4 className="font-sans font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center justify-between">
                          <span>{language === 'en' ? bud.labelEn : bud.labelFi}</span>
                          {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />}
                        </h4>
                        <p className="font-sans text-[10px] text-slate-400 dark:text-slate-500">
                          {language === 'en' ? bud.descEn : bud.descFi}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Footer Navigation */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <button
                    onClick={handleBack}
                    className="px-4 py-2 rounded-xl font-sans font-bold text-xs sm:text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={16} />
                    <span>{trans.backBtn}</span>
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={!selectedBudget}
                    className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide transition-all flex items-center gap-1.5 ${
                      selectedBudget
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-cyan-400 dark:hover:text-white cursor-pointer shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <span>{trans.nextBtn}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Timelines Select Cards */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="space-y-1 text-center">
                  <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                    {trans.step4Title}
                  </h2>
                  <p className="font-sans text-xs text-slate-400">
                    {trans.step4Subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                  {timelineList.map((timeline) => {
                    const isSelected = selectedTimeline === timeline.id;
                    return (
                      <button
                        key={timeline.id}
                        onClick={() => setSelectedTimeline(timeline.id)}
                        className={`p-4 rounded-2xl border text-left flex flex-col gap-1 group transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'border-blue-500 dark:border-cyan-400 bg-blue-50/10 dark:bg-cyan-500/5 shadow-[0_0_15px_rgba(20,184,166,0.15)] ring-1 ring-cyan-500/20'
                            : 'border-slate-200/60 dark:border-slate-800/60 hover:border-blue-400 dark:hover:border-cyan-400/40 bg-white/50 dark:bg-slate-900/40 hover:bg-slate-100/30'
                        }`}
                      >
                        <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center justify-between">
                          <span>{language === 'en' ? timeline.labelEn : timeline.labelFi}</span>
                          {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />}
                        </h4>
                        <p className="font-sans text-[10px] text-slate-400 dark:text-slate-500">
                          {language === 'en' ? timeline.descEn : timeline.descFi}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Footer Navigation */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <button
                    onClick={handleBack}
                    className="px-4 py-2 rounded-xl font-sans font-bold text-xs sm:text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={16} />
                    <span>{trans.backBtn}</span>
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={!selectedTimeline}
                    className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide transition-all flex items-center gap-1.5 ${
                      selectedTimeline
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-cyan-400 dark:hover:text-white cursor-pointer shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <span>{trans.nextBtn}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 5: Simple Premium Contact Details */}
            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="space-y-1 text-center">
                  <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                    {trans.step5Title}
                  </h2>
                  <p className="font-sans text-xs text-slate-400">
                    {trans.step5Subtitle}
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-3 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <User size={12} className="opacity-70" />
                      <span>{trans.nameLabel} *</span>
                    </label>
                    <input
                      type="text"
                      value={contactInfo.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder={trans.namePl}
                      className={`w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/40 border transition-all ${
                        errors.name 
                          ? 'border-red-500 ring-1 ring-red-500/20' 
                          : 'border-slate-200 dark:border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-[10px] flex items-center gap-1 mt-0.5">
                        <AlertCircle size={10} />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Company Field */}
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Building size={12} className="opacity-70" />
                      <span>{trans.companyLabel}</span>
                    </label>
                    <input
                      type="text"
                      value={contactInfo.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      placeholder={trans.companyPl}
                      className="w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 focus:border-blue-500"
                    />
                  </div>

                  {/* Dual Grid: Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-sans text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Mail size={12} className="opacity-70" />
                        <span>{trans.emailLabel} *</span>
                      </label>
                      <input
                        type="email"
                        value={contactInfo.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder={trans.emailPl}
                        className={`w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/40 border transition-all ${
                          errors.email 
                            ? 'border-red-500 ring-1 ring-red-500/20' 
                            : 'border-slate-200 dark:border-slate-800 focus:border-blue-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-[10px] flex items-center gap-1 mt-0.5">
                          <AlertCircle size={10} />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="font-sans text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Phone size={12} className="opacity-70" />
                        <span>{trans.phoneLabel}</span>
                      </label>
                      <input
                        type="text"
                        value={contactInfo.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder={trans.phonePl}
                        className="w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Brief Description */}
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MessageSquare size={12} className="opacity-70" />
                      <span>{trans.descLabel} *</span>
                    </label>
                    <textarea
                      rows={3}
                      value={contactInfo.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder={trans.descPl}
                      className={`w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/40 border transition-all resize-none ${
                        errors.description 
                          ? 'border-red-500 ring-1 ring-red-500/20' 
                          : 'border-slate-200 dark:border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.description && (
                      <p className="text-red-500 text-[10px] flex items-center gap-1">
                        <AlertCircle size={10} />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>
                </form>

                {/* Footer Navigation */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <button
                    onClick={handleBack}
                    className="px-4 py-2.5 rounded-xl font-sans font-bold text-xs sm:text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={16} />
                    <span>{trans.backBtn}</span>
                  </button>

                  <button
                    onClick={handleFormSubmit}
                    disabled={isSubmitting}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-sans font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-blue-500/10 cursor-pointer transition-all disabled:opacity-80 disabled:cursor-wait flex items-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin shrink-0" />
                        <span>{trans.submittingBtn}</span>
                      </>
                    ) : (
                      <span>{trans.submitBtn}</span>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 6: Success Confirmation */}
            {step === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="text-center space-y-6 py-4"
              >
                {/* Checkmark animation container */}
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm ring-4 ring-emerald-500/5">
                  <Check size={32} className="animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
                    {trans.successTitle}
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    {trans.successDesc}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
                  <a
                    href="https://calendly.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-blue-500/15 cursor-pointer transition-all hover:-translate-y-0.5 text-center flex items-center justify-center gap-1.5"
                  >
                    <Calendar size={16} />
                    <span>{trans.bookCallBtn}</span>
                  </a>
                  <button
                    onClick={handleModalClose}
                    className="px-5 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl font-sans font-bold text-xs sm:text-sm cursor-pointer transition-all hover:-translate-y-0.5"
                  >
                    {trans.backToWebsite}
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
