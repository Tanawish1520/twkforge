import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { FAQ_DATA, TRANSLATIONS } from '../translations';

interface FAQSectionProps {
  language: Language;
  onOpenConsultation: () => void;
}

export default function FAQSection({ language, onOpenConsultation }: FAQSectionProps) {
  const t = TRANSLATIONS[language];
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      
      {/* Decorative ambient background grids/circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 dark:bg-cyan-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 dark:bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 inline-flex items-center gap-1.5">
            <HelpCircle size={14} />
            {language === 'en' ? 'Questions & Answers' : 'Kysymykset & Vastaukset'}
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.faqTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.faqSubtitle}
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? 'bg-slate-50/60 dark:bg-slate-950/40 border-blue-500/30 dark:border-cyan-500/30 shadow-md'
                    : 'bg-white dark:bg-slate-900/10 border-slate-200 dark:border-slate-850 hover:border-slate-300 dark:hover:border-slate-800'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  id={`faq-toggle-${faq.id}`}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 cursor-pointer focus:outline-none"
                >
                  <span className="font-sans font-bold text-sm sm:text-base text-slate-900 dark:text-white pr-4">
                    {language === 'en' ? faq.questionEn : faq.questionFi}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-blue-50 dark:bg-cyan-950/40 text-blue-600 dark:text-cyan-400' : ''}`}>
                    <ChevronDown size={16} />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-5 pb-6 sm:px-6 sm:pb-8 font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 border-t border-slate-150/40 dark:border-slate-800/40 pt-4 leading-relaxed">
                    {language === 'en' ? faq.answerEn : faq.answerFi}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action below FAQ */}
        <div className="mt-16 text-center max-w-xl mx-auto p-8 rounded-3xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200/50 dark:border-slate-850/50 space-y-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-cyan-950/40 text-blue-600 dark:text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <MessageCircle size={24} />
          </div>
          <h3 className="font-sans font-extrabold text-lg text-slate-900 dark:text-white">
            {language === 'en' ? 'Still have unanswered questions?' : 'Jäikö jokin vielä askarruttamaan?'}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            {language === 'en' 
              ? 'Our consulting directors are ready to discuss your custom project guidelines and timelines.' 
              : 'Asiantuntijamme ovat valmiina keskustelemaan projektisi vaatimuksista ja aikatauluista.'}
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenConsultation}
              id="faq-cta-consultation-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-850 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 rounded-xl font-sans text-xs sm:text-sm font-bold shadow-md cursor-pointer group transition-all"
            >
              <span>{t.bookConsultation}</span>
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
