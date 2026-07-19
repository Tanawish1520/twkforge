import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Terminal, Sparkles, User, HelpCircle } from 'lucide-react';
import { Language } from '../types';

interface Message {
  id: number;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

interface FloatingAssistantProps {
  language: Language;
  onOpenConsultation: () => void;
}

export default function FloatingAssistant({ language, onOpenConsultation }: FloatingAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initial bot greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 1,
          sender: 'bot',
          text: language === 'en'
            ? "Hello! I am ForgeBot, your interactive AI architectural assistant. Ask me anything about TWK Forge's custom Cloud migrations, Security frameworks, or schedule an audit."
            : "Hei! Olen ForgeBot, tekoälypohjainen arkkitehtuuriapulaisesi. Kysy minulta mitä tahansa pilvipalveluistamme, kyberturvasta tai varaa maksuton auditointi.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }
  }, [language, messages.length]);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickPrompts = language === 'en' 
    ? [
        { label: 'Do you sign NDAs?', response: "Yes, absolutely. We sign strict non-disclosure agreements (NDAs) before reviewing any client architecture or documentation. All our engineers operate under strict confidentiality." },
        { label: 'Where is data stored?', response: "TWK Forge operates exclusively on localized, GDPR-compliant Nordic cloud servers in Finland and Sweden. We ensure your data and backups never leave the EU." },
        { label: 'How long are projects?', response: "A standard DevOps migration or custom AI pipeline project usually takes 1 to 3 months. Simple security audits can be completed within 2 weeks." },
        { label: 'Book an IT Audit', action: 'audit' }
      ]
    : [
        { label: 'Allekirjoitatteko NDA:n?', response: "Kyllä, ehdottomasti. Allekirjoitamme aina kattavan salassapitosopimuksen (NDA) ennen minkään arkkitehtuurin tai dokumentaation tarkastelua." },
        { label: 'Missä data sijaitsee?', response: "TWK Forge käyttää yksinomaan paikallisia, GDPR-yhteensopivia pohjoismaisia konesaleja Suomessa ja Ruotsissa. Data pysyy aina EU-alueella." },
        { label: 'Kauanko projektit kestävät?', response: "Tyypillinen DevOps-migraatio tai tekoälyintegraatio kestää 1-3 kuukautta. Kattava tietoturva-auditointi voidaan toteuttaa jopa 2 viikossa." },
        { label: 'Varaa ilmainen auditointi', action: 'audit' }
      ];

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Bot responding logic
    setTimeout(() => {
      let replyText = '';
      const query = textToSend.toLowerCase();

      if (query.includes('audit') || query.includes('varaa') || query.includes('consult') || query.includes('tapaaminen')) {
        replyText = language === 'en'
          ? "Great! I can trigger the consultation scheduler directly for you. Please click the button below to secure your technical diagnostic slot."
          : "Hienoa! Voit avata varausjärjestelmän suoraan alta ja valita sinulle sopivan ajan johtavan arkkitehdin kalenterista.";
      } else if (query.includes('price') || query.includes('cost') || query.includes('hinta') || query.includes('maksaa')) {
        replyText = language === 'en'
          ? "Our engagements are scope-based. Audits start around €5,000, and full custom DevOps migrations or custom ML systems average €25k - €50k depending on infrastructure density. Feel free to request our detailed PDF catalog or book a briefing."
          : "Hinnoittelumme perustuu projektin laajuuteen. Auditoinnit alkavat noin 5 000 eurosta, ja täydelliset DevOps-migraatiot tai tekoälytoteutukset ovat keskimäärin 25k - 50k€. Autamme mielellämme tarkan hinta-arvion tekemisessä.";
      } else if (query.includes('gdpr') || query.includes('security') || query.includes('tietoturva')) {
        replyText = language === 'en'
          ? "Security is in our DNA. We implement absolute zero-trust environments, multi-factor IAM, end-to-end encryption for DB clusters, and comply fully with GDPR, ISO 27001 guidance, and Finnish national cybersecurity standards."
          : "Tietoturva on ytimessämme. Toteutamme aina Zero-Trust-ympäristöjä, monivaiheisia IAM-käyttöoikeuksia, tietokantojen salausta ja noudatamme täysin GDPR- sekä ISO 27001 -standardeja.";
      } else {
        replyText = language === 'en'
          ? "Understood. TWK Forge senior engineers specialize in Cloud migrations, cognitive AI agent pipelines, and high-performance React architectures. Would you like to schedule an IT Audit to dive deeper?"
          : "Selvä. TWK Forgen arkkitehdit ovat erikoistuneet pilvimigraatioihin, tekoälyputkiin ja erittäin suorituskykyisiin yritysratkaisuihin. Haluatko varata ilmaisen auditoinnin yksityiskohtien läpikäyntiin?";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleQuickClick = (item: typeof quickPrompts[0]) => {
    if ('action' in item && item.action === 'audit') {
      onOpenConsultation();
      setIsOpen(false);
      return;
    }

    // Standard preloaded response
    const userMsg: Message = {
      id: Date.now(),
      sender: 'user',
      text: item.label,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: item.response || '',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Floating Circle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          id="assistant-trigger-bubble"
          className="w-14 h-14 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer relative transition-all duration-300 hover:scale-105 group"
          title="NovaBot Assistant"
        >
          <MessageSquare size={24} />
          {/* Active pulse tag */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white dark:border-slate-950 rounded-full animate-bounce" />
          
          <span className="absolute right-16 bg-slate-900 text-white font-sans text-xs font-bold py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {language === 'en' ? 'Ask NovaBot' : 'Kysy neuvoa'}
          </span>
        </button>
      )}

      {/* Expandable Chat Dialog */}
      {isOpen && (
        <div 
          id="assistant-chat-panel"
          className="bg-white dark:bg-slate-950 w-[350px] sm:w-[400px] h-[500px] rounded-3xl border border-slate-200 dark:border-slate-850 shadow-2xl flex flex-col justify-between overflow-hidden animate-fade-in-up"
        >
          {/* Header */}
          <div className="bg-slate-900 p-4 flex items-center justify-between text-white border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-cyan-400 border border-cyan-500/20 flex items-center justify-center">
                <Terminal size={16} />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm tracking-tight flex items-center gap-1">
                  NovaBot
                  <Sparkles size={12} className="text-cyan-400 animate-pulse" />
                </h4>
                <span className="text-[10px] text-emerald-400 font-sans block">
                  ● {language === 'en' ? 'AI Systems Specialist' : 'Tekoäly-arkkitehti'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              id="assistant-close-panel-btn"
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages screen */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/40">
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div key={msg.id} className={`flex gap-2.5 ${isBot ? 'items-start' : 'items-start flex-row-reverse'}`}>
                  {/* Icon */}
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${isBot ? 'bg-blue-600/10 text-blue-600 dark:bg-cyan-950/50 dark:text-cyan-400 border border-blue-500/10' : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                    {isBot ? <Terminal size={12} /> : <User size={12} />}
                  </div>

                  {/* Bubble wrapper */}
                  <div className="space-y-1 max-w-[75%]">
                    <div className={`p-3 rounded-2xl font-sans text-xs leading-relaxed ${isBot ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-300 border border-slate-150 dark:border-slate-850' : 'bg-blue-600 text-white rounded-tr-none'}`}>
                      {msg.text}
                    </div>
                    <span className={`text-[9px] text-slate-400 font-sans block ${isBot ? 'pl-1' : 'text-right pr-1'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Typing State */}
            {isTyping && (
              <div className="flex gap-2.5 items-center">
                <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400">
                  <Terminal size={12} className="animate-pulse" />
                </div>
                <div className="flex gap-1 p-2.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Prompt shortcuts */}
          <div className="p-3 bg-white dark:bg-slate-950 border-t border-slate-150 dark:border-slate-850 space-y-2">
            <div className="text-[10px] text-slate-400 font-sans font-bold uppercase tracking-wider flex items-center gap-1">
              <HelpCircle size={10} />
              {language === 'en' ? 'Quick Topics' : 'Pikavalinnat'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickClick(item)}
                  id={`assistant-quick-${idx}`}
                  className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-850 text-[10px] text-slate-600 dark:text-slate-300 font-sans font-bold rounded-lg border border-slate-200/50 dark:border-slate-800 cursor-pointer transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Typing bar input */}
          <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-850/50">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputVal);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder={language === 'en' ? 'Type message...' : 'Kirjoita kysymys...'}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                id="assistant-chat-input"
                className="flex-1 px-3.5 py-2 text-xs font-sans rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                type="submit"
                id="assistant-chat-submit"
                className="p-2 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 rounded-xl cursor-pointer transition-colors"
              >
                <Send size={13} />
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
}
