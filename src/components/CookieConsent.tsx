import { useState, useEffect } from 'react';
import { Shield, Settings, Check, X } from 'lucide-react';
import { Language } from '../types';

interface CookieConsentProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  forceShow?: boolean;
}

export default function CookieConsent({ language, isOpen, onClose, forceShow = false }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    functional: true, // Always true
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('twkforge_cookie_consent');
    if (!consent || forceShow || isOpen) {
      setVisible(true);
      if (consent) {
        setPreferences(JSON.parse(consent));
      }
    }
  }, [forceShow, isOpen]);

  if (!visible && !isOpen) return null;

  const handleAcceptAll = () => {
    const all = { functional: true, analytics: true, marketing: true };
    localStorage.setItem('twkforge_cookie_consent', JSON.stringify(all));
    setVisible(false);
    onClose();
  };

  const handleDeclineAll = () => {
    const min = { functional: true, analytics: false, marketing: false };
    localStorage.setItem('twkforge_cookie_consent', JSON.stringify(min));
    setVisible(false);
    onClose();
  };

  const handleSavePreferences = () => {
    localStorage.setItem('twkforge_cookie_consent', JSON.stringify(preferences));
    setVisible(false);
    onClose();
  };

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-40 animate-fade-in-up">
      <div id="cookie-consent-panel" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-2xl relative">
        
        {/* Close Button if opened via footer trigger */}
        {(isOpen || forceShow) && (
          <button
            onClick={() => { setVisible(false); onClose(); }}
            id="cookie-close-btn"
            className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X size={16} />
          </button>
        )}

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-cyan-950/40 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
            <Shield size={20} />
          </div>
          <div className="space-y-2">
            <h4 className="font-sans font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
              {language === 'en' ? 'Tietosuoja & Evästeet (Privacy & Cookies)' : 'Tietosuoja & Evästeet'}
            </h4>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {language === 'en' 
                ? 'We use encryption standards and minimal diagnostics to ensure secure network sessions and evaluate user experience benchmarks.' 
                : 'Käytämme evästeitä parantaaksemme sivuston käyttökokemusta, suojataksemme istuntoja ja analysoidaksemme liikennettä standardien mukaisesti.'}
            </p>
          </div>
        </div>

        {showSettings ? (
          <div className="mt-5 space-y-3 pt-4 border-t border-slate-100 dark:border-slate-850">
            {/* Functional */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 text-xs">
              <div>
                <span className="font-sans font-bold text-slate-800 dark:text-white block">
                  {language === 'en' ? 'Functional & Security (Required)' : 'Välttämättömät evästeet'}
                </span>
                <span className="text-slate-400">
                  {language === 'en' ? 'Enables SSL sessions and multi-step inputs.' : 'Sallii suojatut istunnot ja lomakkeet.'}
                </span>
              </div>
              <input type="checkbox" checked disabled className="rounded text-blue-600" />
            </div>

            {/* Analytics */}
            <div 
              onClick={() => setPreferences({ ...preferences, analytics: !preferences.analytics })}
              className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 text-xs cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-900/40"
            >
              <div>
                <span className="font-sans font-bold text-slate-800 dark:text-white block">
                  {language === 'en' ? 'Performance & Analytics' : 'Käyttökokemus & Analytiikka'}
                </span>
                <span className="text-slate-400">
                  {language === 'en' ? 'Helps benchmark navigation and load speeds.' : 'Auttaa optimoimaan latausajat ja rakenteen.'}
                </span>
              </div>
              <input 
                type="checkbox" 
                checked={preferences.analytics}
                onChange={() => {}} // handled by parent div click
                className="rounded text-blue-600 cursor-pointer" 
              />
            </div>

            {/* Marketing */}
            <div 
              onClick={() => setPreferences({ ...preferences, marketing: !preferences.marketing })}
              className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 text-xs cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-900/40"
            >
              <div>
                <span className="font-sans font-bold text-slate-800 dark:text-white block">
                  {language === 'en' ? 'Targeted Marketing' : 'Markkinointievästeet'}
                </span>
                <span className="text-slate-400">
                  {language === 'en' ? 'Evaluates campaign attribution and targets.' : 'Auttaa kohdentamaan asiantuntijapalveluita.'}
                </span>
              </div>
              <input 
                type="checkbox" 
                checked={preferences.marketing} 
                onChange={() => {}} // handled by parent div click
                className="rounded text-blue-600 cursor-pointer" 
              />
            </div>

            <div className="pt-3 flex gap-2">
              <button
                onClick={() => setShowSettings(false)}
                id="cookie-back-to-general"
                className="w-1/2 py-2 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-lg text-xs font-bold font-sans cursor-pointer hover:bg-slate-50"
              >
                {language === 'en' ? 'Back' : 'Takaisin'}
              </button>
              <button
                onClick={handleSavePreferences}
                id="cookie-save-custom-btn"
                className="w-1/2 py-2 bg-slate-900 hover:bg-slate-850 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-bold font-sans cursor-pointer"
              >
                {language === 'en' ? 'Save Choices' : 'Tallenna'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-2 pt-4 border-t border-slate-100 dark:border-slate-850">
            <div className="flex gap-2">
              <button
                onClick={handleAcceptAll}
                id="cookie-accept-all-btn"
                className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white font-sans text-xs font-bold rounded-xl cursor-pointer shadow-sm"
              >
                {language === 'en' ? 'Accept All' : 'Hyväksy kaikki'}
              </button>
              <button
                onClick={handleDeclineAll}
                id="cookie-decline-all-btn"
                className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-300 font-sans text-xs font-bold rounded-xl cursor-pointer"
              >
                {language === 'en' ? 'Essential Only' : 'Vain välttämättömät'}
              </button>
            </div>
            
            <button
              onClick={() => setShowSettings(true)}
              id="cookie-customize-trigger"
              className="w-full py-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer font-sans font-bold"
            >
              <Settings size={12} />
              {language === 'en' ? 'Customize Preferences' : 'Muokkaa asetuksia'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
