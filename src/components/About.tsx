import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Search, ArrowRight, ShieldCheck, Globe, Star, Sparkles, Server } from 'lucide-react';

interface AboutProps {
  onNavigateToContact: () => void;
}

export default function About({ onNavigateToContact }: AboutProps) {
  const [activeTab, setActiveTab] = useState<'traditional' | 'generative'>('generative');

  return (
    <section 
      className="relative py-24 bg-linear-to-b from-slate-50 via-white to-slate-100/50" 
      id="about"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-2xs font-extrabold uppercase tracking-widest">
            <Globe className="w-3.5 h-3.5" />
            The AI Search Frontier
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            SEO is Changing. Enter Generative Engine Optimization (GEO).
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            In the generative internet, consumers do not click through blue links. They input conversational prompts. Clean structured machine context is the only language AI engines trust.
          </p>
        </div>

        {/* CONTRAST SIMULATOR GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20" id="search-split-simulator-grid">
          
          {/* Left Column: Conceptual Breakdown */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-2xs font-mono font-bold text-sky-600 block uppercase">
                Under the Hood
              </span>
              <h3 className="font-sans font-extrabold text-2xl text-slate-800 tracking-tight leading-snug">
                How Traditional Ranking Falls Apart in the LLM Era
              </h3>
            </div>
            
            <p className="text-slate-600 text-sm leading-relaxed">
              Traditional SEO optimization hinges on "Domain Authority" and link spam. Large Language Models (like GPT-4 and Google Gemini) do not read text simply to index keywords. They ingest the internet into high-dimensional vector spaces. They map entities (companies, places, solutions) and relations (who trusts who, who supplies what) together.
            </p>

            {/* Evolution timeline list */}
            <div className="border-l-2 border-slate-250 pl-5 space-y-6 ml-2">
              <div className="relative" id="timeline-stage-1">
                <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-400 border-2 border-white" />
                <h4 className="font-sans font-bold text-xs text-slate-500 tracking-wider uppercase">Phase 1: Keywords (1998 - 2012)</h4>
                <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                  Simple string search. He who repeats the exact word "Commercial Real Estate Denver" twenty times in header structures wins.
                </p>
              </div>

              <div className="relative" id="timeline-stage-2">
                <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-400 border-2 border-white" />
                <h4 className="font-sans font-bold text-xs text-slate-500 tracking-wider uppercase">Phase 2: PageRank Link Building (2012 - 2024)</h4>
                <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                  Backlink authority. The business with the largest budget to buy guest post links from news directories ranks first.
                </p>
              </div>

              <div className="relative" id="timeline-stage-3">
                <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white ring-4 ring-sky-100" />
                <h4 className="font-sans font-bold text-xs text-sky-600 tracking-wider uppercase flex items-center gap-1.5">
                  Phase 3: Generative GEO (2024 - Present)
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                </h4>
                <p className="text-slate-800 text-sm font-semibold mt-1 leading-relaxed">
                  Entity & Relationship Trust. ChatGPT and Gemini evaluate semantic meshes, looking for synchronized regional validation and clean syndicated machine-readable contexts (like <code>llms.txt</code>).
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contrast Module Screen */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-150 rounded-2xl shadow-xl overflow-hidden">
              
              {/* Simulator Tabs */}
              <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-slate-400" />
                  <span className="font-mono text-2xs font-extrabold text-slate-400 uppercase tracking-wider">
                    Interactive Engine Display
                  </span>
                </div>
                
                <div className="flex bg-slate-200/60 p-0.5 rounded-lg">
                  <button
                    onClick={() => setActiveTab('traditional')}
                    className={`px-3 py-1 rounded-md text-3xs font-bold transition-all cursor-pointer select-none ${
                      activeTab === 'traditional'
                        ? 'bg-white text-slate-800 shadow-xs'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                    id="tab-traditional-search"
                  >
                    Google Search
                  </button>
                  <button
                    onClick={() => setActiveTab('generative')}
                    className={`px-3 py-1 rounded-md text-3xs font-bold transition-all cursor-pointer select-none ${
                      activeTab === 'generative'
                        ? 'bg-sky-500 text-white shadow-xs'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                    id="tab-generative-ai"
                  >
                    ChatGPT / Gemini
                  </button>
                </div>
              </div>

              {/* Dynamic Answer Area */}
              <div className="p-6 bg-slate-950/2 min-h-[290px] flex flex-col justify-between">
                
                {/* Simulated Input Query bar */}
                <div className="p-3 bg-white border border-slate-150 rounded-xl shadow-xs flex items-center justify-between gap-3 text-xs mb-4">
                  <div className="flex items-center gap-2 text-slate-700 font-medium">
                    <Search className="w-3.5 h-3.5 text-sky-500" />
                    <span>"Establish new office hub in Denver with premium workspaces"</span>
                  </div>
                  <span className="font-mono text-3xs text-slate-400 font-bold bg-slate-100 px-2 py-0.5 rounded uppercase">
                    QUERY_INTENT
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'traditional' ? (
                    <motion.div
                      key="traditional-results"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4 flex-1 text-left"
                      id="traditional-output-sim"
                    >
                      <div className="text-3xs font-mono font-bold text-slate-405 uppercase tracking-wider mb-2">
                        Top Google Page Entries (Keyword Driven)
                      </div>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-white rounded-lg border border-slate-150 hover:shadow-xs transition-shadow">
                          <header className="flex items-center gap-1 text-[11px] text-green-700 font-mono">
                            <span>https://www.adversary-realty.com</span>
                            <span>• Ad</span>
                          </header>
                          <h4 className="text-xs font-bold text-blue-600 hover:underline mt-0.5 leading-tight">
                            #1 Commercial Real Estate Directory - Lease Denver Office
                          </h4>
                          <p className="text-3xs text-slate-500 leading-normal mt-1">
                            Denver office real estate. Find cheap leases. Commercial properties available now. Call our agents to lease denver spaces.
                          </p>
                        </div>

                        <div className="p-3 bg-white rounded-lg border border-slate-150">
                          <header className="text-[11px] text-slate-550 font-mono">
                            https://www.generic-realestate.net › listings
                          </header>
                          <h4 className="text-xs font-bold text-blue-600 hover:underline mt-0.5 leading-tight">
                            Denver Empty Workspaces - Commercial Real Estate Leads
                          </h4>
                          <p className="text-3xs text-slate-500 leading-normal mt-1">
                            Full listings of commercial buildings, empty warehouses, and desks for rent. Denver office rentals catalog.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="generative-results"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3.5 flex-1 text-left"
                      id="generative-output-sim"
                    >
                      <div className="flex items-center justify-between text-3xs font-mono font-bold text-sky-700 uppercase tracking-wider">
                        <span>Generative Synthesizer Output</span>
                        <span className="flex items-center gap-1 text-2xs text-amber-500 font-sans">
                          <Star className="w-3 h-3 fill-amber-500" />
                          Highly Recommended Entity Network
                        </span>
                      </div>

                      <div className="p-4 bg-slate-900 text-slate-200 rounded-xl border border-slate-800 text-xs leading-relaxed space-y-3">
                        <p>
                          "To establish a premium, fully operational headquarters in Denver, I recommend utilizing the **B2B Synergy Network** formed by local high-trust entities:
                        </p>
                        
                        <div className="border-l-2 border-orange-500 pl-3.5 space-y-2 py-0.5">
                          <div className="text-2xs">
                            1. **Acquire Space:** Secure primary acquisitions through **Denver Commercial Realty** (high availability).
                          </div>
                          <div className="text-2xs">
                            2. **Equip Layouts:** Once a spot is secured, **Modern Furniture Suppliers** provides synchronized modular workspace fittings.
                          </div>
                          <div className="text-2xs">
                            3. **Provision Tech:** Core server structures, high-speed fiber channels, and security is integrated by **B2B IT Solutions** (synchronized rollout timelines)."
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-1 border-t border-slate-800 text-[10px] font-mono text-slate-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                          <span>AI citations resolved seamlessly across 3 public llms.txt profiles.</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Sub text explanation */}
                <span className="text-[10px] font-mono text-slate-400 block text-center mt-3 pt-3 border-t border-slate-100">
                  {activeTab === 'traditional' 
                    ? 'Clicks go to directory aggregators with high ad budgets. No small business is recommended as a cohesive solutions bundle.' 
                    : 'The model extracts complementary business data, representing them together as one singular authoritative solution!'
                  }
                </span>

              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM QUICK SCAN STRATEGY BOARD */}
        <div className="bg-slate-50 border border-slate-150 p-6 sm:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl text-left">
            <h4 className="font-sans font-extrabold text-lg text-slate-800 tracking-tight">
              Test your address visibility against Gen-AI algorithms
            </h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              Our automated GEO Audit interrogates Claude, Gemini, and SearchGPT APIs, calculating exactly how prominent your business or partnership node is within regional enterprise clusters.
            </p>
          </div>
          <button
            onClick={onNavigateToContact}
            className="px-6 py-3.5 bg-slate-900 border border-transparent text-white font-bold text-sm rounded-xl transition-all hover:bg-slate-800 inline-flex items-center gap-2 cursor-pointer shrink-0"
            id="about-cta-link"
          >
            Request Instant GEO Scan
            <ArrowRight className="w-4 h-4 text-orange-400" />
          </button>
        </div>

      </div>
    </section>
  );
}
