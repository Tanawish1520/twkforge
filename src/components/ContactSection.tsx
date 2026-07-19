import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Sparkles, AlertCircle, Calendar } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface ContactSectionProps {
  language: Language;
  openConsultation?: () => void;
  servicePreSelect?: string;
}

export default function ContactSection({ language, openConsultation, servicePreSelect }: ContactSectionProps) {
  const t = TRANSLATIONS[language];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    service: servicePreSelect || 'cloud',
    budget: '25k-50k',
    timeline: '3months',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const services = [
    { id: 'cloud', labelEn: 'Cloud & DevOps', labelFi: 'Pilvipalvelut & DevOps' },
    { id: 'cyber', labelEn: 'Cybersecurity', labelFi: 'Kyberturvallisuus' },
    { id: 'ai', labelEn: 'Custom AI & ML', labelFi: 'Tekoäly & ML' },
    { id: 'software', labelEn: 'Enterprise Software', labelFi: 'Ohjelmistokehitys' },
    { id: 'consulting', labelEn: 'Tech Consulting', labelFi: 'Konsultointi' },
  ];

  const budgets = [
    { id: '10k-25k', labelEn: '€10k - €25k', labelFi: '10k€ - 25k€' },
    { id: '25k-50k', labelEn: '€25k - €50k', labelFi: '25k€ - 50k€' },
    { id: '50k-100k', labelEn: '€50k - €100k', labelFi: '50k€ - 100k€' },
    { id: '100k+', labelEn: '€100k+', labelFi: '100k€+' },
  ];

  const timelines = [
    { id: '1month', labelEn: '< 1 Month', labelFi: '< 1 Kuukausi' },
    { id: '3months', labelEn: '1-3 Months', labelFi: '1-3 Kuukautta' },
    { id: '6months', labelEn: '3-6 Months', labelFi: '3-6 Kuukautta' },
    { id: 'ongoing', labelEn: 'Long-term', labelFi: 'Pitkäaikainen' },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg(language === 'en' ? 'Please fill in all required fields (*).' : 'Täytäthän kaikki pakolliset kentät (*).');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Save contact request to localStorage to simulate DB persistence
      const requests = JSON.parse(localStorage.getItem('twkforge_contacts') || '[]');
      requests.push({
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('twkforge_contacts', JSON.stringify(requests));

      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        message: '',
        service: 'cloud',
        budget: '25k-50k',
        timeline: '3months',
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            {language === 'en' ? 'Let’s Partner Up' : 'Rakennetaan yhdessä'}
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.contactTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Info & Stats */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-white dark:bg-slate-900/40 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-850/50 space-y-8 shadow-sm">
              <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="text-blue-600 dark:text-cyan-400" size={20} />
                {language === 'en' ? 'Helsinki Headquarters' : 'Helsingin pääkonttori'}
              </h3>
              
              <div className="space-y-6">
                
                {/* Location */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {language === 'en' ? 'Office Location' : 'Toimiston sijainti'}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Mannerheimintie 12A, 00100 Helsinki, Finland
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {language === 'en' ? 'Email Address' : 'Sähköpostiosoite'}
                    </h4>
                    <a 
                      href="mailto:hello@twkforge.com"
                      className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 mt-1 block transition-colors"
                    >
                      hello@twkforge.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {language === 'en' ? 'Phone Helpline' : 'Puhelinvaihde'}
                    </h4>
                    <a 
                      href="tel:+35891234567"
                      className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 mt-1 block transition-colors"
                    >
                      +358 (0)9 123 4567
                    </a>
                  </div>
                </div>

              </div>

              {/* Work commitment info block */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {language === 'en' 
                  ? '🛡️ NDAs ready prior to engagement. Client intellectual property resides exclusively on localized, GDPR-compliant Nordic data servers.' 
                  : '🛡️ Salassapitosopimukset (NDA) valmiina heti. Asiakkaiden IP-oikeudet ja data tallennetaan poikkeuksetta paikallisiin, GDPR-yhteensopiviin pohjoismaisiin konesaleihin.'}
              </div>
            </div>

            {/* Quick response stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-white dark:bg-slate-900/30 rounded-2xl border border-slate-200/50 dark:border-slate-850/50">
                <div className="font-sans font-extrabold text-2xl text-blue-600 dark:text-cyan-400">
                  &lt; 2h
                </div>
                <div className="font-sans text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {language === 'en' ? 'Average Response' : 'Keskimääräinen vastaus'}
                </div>
                <div className="font-sans text-[10px] text-slate-400 mt-0.5">
                  {language === 'en' ? 'On business days' : 'Arkipäivisin'}
                </div>
              </div>
              
              <div className="p-5 bg-white dark:bg-slate-900/30 rounded-2xl border border-slate-200/50 dark:border-slate-850/50">
                <div className="font-sans font-extrabold text-2xl text-blue-600 dark:text-cyan-400">
                  100%
                </div>
                <div className="font-sans text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {language === 'en' ? 'Secure Encryption' : 'Suojattu yhteys'}
                </div>
                <div className="font-sans text-[10px] text-slate-400 mt-0.5">
                  {language === 'en' ? 'SSL & GDPR compliant' : 'SSL & GDPR-yhteensopiva'}
                </div>
              </div>
            </div>

          </div>

          {/* Column 2: Interactive Intake Form */}
          <div className="lg:col-span-7">
            
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/20 dark:shadow-none">
              
              {submitSuccess ? (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sans font-extrabold text-2xl text-slate-900 dark:text-white">
                      {language === 'en' ? 'Inquiry Submitted Successfully!' : 'Yhteydenottopyyntö lähetetty!'}
                    </h3>
                    <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      {language === 'en'
                        ? 'Thank you for contacting TWK Forge. A Senior technical director will review your requirements and reach back within 2 business hours.'
                        : 'Kiitos yhteydenotostasi TWK Forgeen. Johtava teknologia-arkkitehtimme arvioi tarpeenne ja palaa asiaan 2 arkisunnin kuluessa.'}
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      id="contact-submit-success-reset-btn"
                      className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 font-sans text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer transition-all"
                    >
                      {language === 'en' ? 'Send Another Message' : 'Lähetä uusi viesti'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Service Selector Pills */}
                  <div className="space-y-2">
                    <label className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {language === 'en' ? 'Project Category' : 'Projektin kategoria'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, service: svc.id })}
                          id={`contact-service-${svc.id}`}
                          className={`px-3 py-2 rounded-xl font-sans text-xs font-bold border transition-all cursor-pointer ${
                            formData.service === svc.id
                              ? 'bg-blue-50 border-blue-500/50 text-blue-700 dark:bg-blue-950/40 dark:border-cyan-500/50 dark:text-cyan-400'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          {language === 'en' ? svc.labelEn : svc.labelFi}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dual columns: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {language === 'en' ? 'Full Name *' : 'Koko nimi *'}
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        required
                        placeholder="e.g. Pekka Virtanen"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {language === 'en' ? 'Email Address *' : 'Sähköpostiosoite *'}
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        placeholder="e.g. pekka@company.fi"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Dual columns: Company & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-company" className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {language === 'en' ? 'Company Name' : 'Yritys'}
                      </label>
                      <input
                        type="text"
                        id="contact-company"
                        placeholder="e.g. Acme Oy"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-phone" className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {language === 'en' ? 'Phone Number' : 'Puhelinnumero'}
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        placeholder="e.g. +358 40 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Budget & Timeline Selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {language === 'en' ? 'Target Budget' : 'Arvioitu budjetti'}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {budgets.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, budget: b.id })}
                            id={`contact-budget-${b.id}`}
                            className={`p-2.5 rounded-xl font-sans text-xs font-bold border text-center transition-all cursor-pointer ${
                              formData.budget === b.id
                                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 border-transparent shadow-sm'
                                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-750'
                            }`}
                          >
                            {language === 'en' ? b.labelEn : b.labelFi}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {language === 'en' ? 'Timeline Goal' : 'Aikataulutoive'}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {timelines.map((tItem) => (
                          <button
                            key={tItem.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeline: tItem.id })}
                            id={`contact-timeline-${tItem.id}`}
                            className={`p-2.5 rounded-xl font-sans text-xs font-bold border text-center transition-all cursor-pointer ${
                              formData.timeline === tItem.id
                                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 border-transparent shadow-sm'
                                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-750'
                            }`}
                          >
                            {language === 'en' ? tItem.labelEn : tItem.labelFi}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block font-sans font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {language === 'en' ? 'Project Requirements *' : 'Projektin vaatimukset *'}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder={language === 'en' ? 'Tell us about your objectives, tech stack, and milestones...' : 'Kuvaile tarpeitanne, tavoitteita ja teknologisia toiveita...'}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                    />
                  </div>

                  {/* Error Message */}
                  {errorMsg && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-sans font-bold border border-red-200/50 dark:border-red-900/30">
                      <AlertCircle size={14} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      id="contact-submit-btn"
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white font-sans text-xs sm:text-sm font-bold rounded-xl cursor-pointer shadow-lg shadow-blue-600/20 dark:shadow-cyan-500/10 transition-all hover:-translate-y-0.5"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>{language === 'en' ? 'Encrypting & Sending...' : 'Suojataan ja lähetetään...'}</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>{language === 'en' ? 'Submit Secure Project Proposal' : 'Lähetä suojattu projektiehdotus'}</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
