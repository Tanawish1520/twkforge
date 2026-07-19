import { useState } from 'react';
import { 
  Sparkles, 
  Target, 
  Eye, 
  CheckCircle2, 
  ArrowRight, 
  Terminal, 
  Award, 
  FileText, 
  PenTool, 
  Code, 
  Rocket 
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface AboutSectionProps {
  language: Language;
}

export default function AboutSection({ language }: AboutSectionProps) {
  const t = TRANSLATIONS[language];
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { id: 0, icon: FileText, title: t.processStep1, desc: t.processStep1Desc, phase: '01' },
    { id: 1, icon: Target, title: t.processStep2, desc: t.processStep2Desc, phase: '02' },
    { id: 2, icon: PenTool, title: t.processStep3, desc: t.processStep3Desc, phase: '03' },
    { id: 3, icon: Code, title: t.processStep4, desc: t.processStep4Desc, phase: '04' },
    { id: 4, icon: Rocket, title: t.processStep5, desc: t.processStep5Desc, phase: '05' },
  ];

  return (
    <section id="about-page" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-600/5 dark:bg-blue-600/3 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            {language === 'en' ? 'Who We Are' : 'Esittely'}
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.aboutTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.aboutSubtitle}
          </p>
        </div>

        {/* Mission & Vision split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 sm:mb-28">
          
          {/* Mission */}
          <div className="bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 p-8 sm:p-10 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-600/5 to-transparent rounded-bl-full pointer-events-none"></div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                <Target size={22} />
              </div>
              <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-white">
                {t.missionTitle}
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.missionDesc}
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 p-8 sm:p-10 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-bl-full pointer-events-none"></div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 flex items-center justify-center text-cyan-500 dark:text-cyan-400">
                <Eye size={22} />
              </div>
              <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-white">
                {t.visionTitle}
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.visionDesc}
              </p>
            </div>
          </div>

        </div>

        {/* Core Values Section */}
        <div className="space-y-12 mb-20 sm:mb-28">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {t.valuesTitle}
            </h3>
            <div className="h-1 w-12 bg-blue-600 mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: t.value1Title, desc: t.value1Desc, icon: Code },
              { title: t.value2Title, desc: t.value2Desc, icon: Award },
              { title: t.value3Title, desc: t.value3Desc, icon: Sparkles }
            ].map((val, idx) => {
              const ValIcon = val.icon;
              return (
                <div key={idx} className="bg-white dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/50 p-6 sm:p-8 rounded-2xl space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                    <ValIcon size={18} />
                  </div>
                  <h4 className="font-sans font-bold text-lg text-slate-900 dark:text-white">
                    {val.title}
                  </h4>
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Process slider / timeline */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {t.processTitle}
            </h3>
            <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
              {language === 'en' ? 'Click each phase to see details' : 'Klikkaa eri vaiheita nähdäksesi lisätiedot'}
            </p>
          </div>

          {/* Steps Horizontal Pipeline list */}
          <div className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 p-4 sm:p-6 rounded-3xl space-y-8">
            <div className="grid grid-cols-5 gap-2 relative">
              {/* Connector line */}
              <div className="absolute inset-x-0 top-[22px] h-0.5 bg-slate-200 dark:bg-slate-800 z-0 hidden sm:block" />

              {steps.map((step) => {
                const StepIcon = step.icon;
                const isCurrent = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    id={`process-step-tab-${step.id}`}
                    className="relative z-10 flex flex-col items-center group/btn focus:outline-none cursor-pointer"
                  >
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border ${
                      isCurrent
                        ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20 scale-110'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                    }`}>
                      <StepIcon size={16} />
                    </div>
                    <span className="font-sans text-[10px] sm:text-xs font-bold uppercase mt-2.5 text-center hidden sm:block truncate max-w-full text-slate-500 dark:text-slate-400">
                      {step.title.split(' ')[0]} {/* first word only for space constraints */}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Step Description Board */}
            {(() => {
              const activeStepData = steps.find(s => s.id === activeStep) || steps[0];
              const StepIcon = activeStepData.icon;
              return (
                <div className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 grid grid-cols-1 md:grid-cols-12 gap-6 items-center animate-fade-in">
                  <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left space-y-2">
                    <span className="font-mono text-4xl sm:text-5xl font-extrabold text-blue-500/30">
                      {activeStepData.phase}
                    </span>
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400 rounded-xl flex items-center justify-center">
                      <StepIcon size={22} />
                    </div>
                  </div>

                  <div className="md:col-span-9 space-y-3 text-center md:text-left">
                    <h4 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white">
                      {activeStepData.title}
                    </h4>
                    <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                      {activeStepData.desc}
                    </p>
                    
                    {activeStep < 4 && (
                      <button
                        onClick={() => setActiveStep(prev => prev + 1)}
                        className="inline-flex items-center gap-1 font-sans text-xs font-bold text-blue-600 dark:text-cyan-400 hover:translate-x-0.5 transition-transform pt-2"
                      >
                        {language === 'en' ? 'Next Phase' : 'Seuraava vaihe'}
                        <ArrowRight size={12} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

          </div>
        </div>

      </div>
    </section>
  );
}
