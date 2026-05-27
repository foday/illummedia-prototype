import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { FAQS } from '../data';

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>('q1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section 
      className="relative py-24 bg-linear-to-b from-slate-100/50 via-white to-slate-50" 
      id="faq"
    >
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-emerald-100/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-2xs font-extrabold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            Knowledge Base
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
            Everything you need to know about preparing your web profiles for indexing bots, crawlers, and AI synthesizers.
          </p>
        </div>

        {/* ACCORDION GROUP CARD */}
        <div className="bg-white border border-slate-150 rounded-2xl shadow-xl overflow-hidden p-2 sm:p-5 space-y-3" id="faq-accordions-group">
          
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id} 
                className={`rounded-xl border transition-all ${
                  isOpen 
                    ? 'border-emerald-500/20 bg-emerald-50/5/10 bg-slate-50/40 shadow-sm' 
                    : 'border-slate-100 bg-transparent hover:bg-slate-50/20'
                }`}
                id={`faq-item-${faq.id}`}
              >
                {/* Accordion header button */}
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 py-4.5 flex justify-between items-center gap-4 select-none outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  id={`faq-trigger-${faq.id}`}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-extrabold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-2 py-0.5 rounded-sm">
                      {faq.category}
                    </span>
                    <h4 className="font-sans font-bold text-sm sm:text-base text-slate-800 tracking-tight mt-1.5 leading-snug">
                      {faq.question}
                    </h4>
                  </div>
                  
                  <div className={`p-1.5 rounded-full border border-slate-150 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-slate-900 text-white' : 'text-slate-450'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Smooth folding container */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                      id={`faq-panel-${faq.id}`}
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

        </div>

        {/* CATCH-ALL HELP CARD */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-450 font-mono">
          <span>Still have machine ingestion questions?</span>
          <a href="#contact" className="text-emerald-600 font-bold hover:underline flex items-center gap-1">
            Interrogated custom scanner specs
            <Sparkles className="w-3 h-3 text-emerald-500" />
          </a>
        </div>

      </div>
    </section>
  );
}
