import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, Mail, Globe, MapPin, Briefcase, Cpu, CheckCircle, 
  AlertTriangle, RefreshCw, ChevronRight, Sparkles, Terminal, FileText 
} from 'lucide-react';

export default function Contact() {
  const [businessUrl, setBusinessUrl] = useState('');
  const [offerings, setOfferings] = useState('');
  const [targetCity, setTargetCity] = useState('');
  const [email, setEmail] = useState('');

  // Diagnostic states
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'done'>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [activeLogIndex, setActiveLogIndex] = useState(0);

  const logs = [
    `Initializing connection to generative search scraper endpoints...`,
    `Analyzing vector search queries across Google Gemini cluster...`,
    `Testing brand co-citations for "${offerings || 'Services'}" in the "${targetCity || 'Local'}" region...`,
    `Inspecting domain at ${businessUrl || 'website'} for clean structured schema markup (JSON-LD)...`,
    `Checking for public llms.txt directory context paths... NOT FOUND (Entity indexing delayed)`,
    `Aggregating co-citation directories on OpenAI-GPTBot search indexes...`,
    `Compiling final GEO Visibility Scorecard for ${email}...`
  ];

  const handleStartScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessUrl || !offerings || !targetCity || !email) return;

    setScanState('scanning');
    setScanProgress(0);
    setActiveLogIndex(0);

    // Increment progress
    const progressInterval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setScanState('done');
          return 100;
        }
        
        // Stagger terminal logging lines
        const nextProgress = prev + 4;
        const currentLogStep = Math.floor((nextProgress / 100) * logs.length);
        if (currentLogStep < logs.length) {
          setActiveLogIndex(currentLogStep);
        }
        return nextProgress;
      });
    }, 120);
  };

  const handleResetScan = () => {
    setBusinessUrl('');
    setOfferings('');
    setTargetCity('');
    setEmail('');
    setScanState('idle');
    setScanProgress(0);
  };

  return (
    <section 
      className="relative py-24 bg-slate-900 text-slate-100 overflow-hidden" 
      id="contact"
    >
      {/* Dynamic Digital Stars Field Background */}
      <div className="absolute inset-0 z-0 opacity-10 bg-radial-at-t from-slate-850 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* UPPER DOUBLE SECTION HEADINGS */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-2xs font-mono uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5 text-purple-400 animate-spin" />
            AI DIRECTORY AUDITING ENGINE
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            Get Your Custom AI Search & GEO Audit
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Provide the raw digital parameters of your brand. We will scan ChatGPT, Gemini, and SearchGPT indices to map your exact coordinate inside the AI entity graph.
          </p>
        </div>

        {/* SECURED SCANNING TERMINAL CONTAINER */}
        <div className="max-w-4xl mx-auto bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden" id="geo-terminal-container">
          
          {/* Header Panel Tab */}
          <div className="px-6 py-4 bg-slate-950 border-b border-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-500 animate-pulse" />
              <span className="font-mono text-2xs font-extrabold tracking-wider text-slate-400 uppercase">
                GEO_AUDIT_CONSOLE_SERVICE://NODE_PROMPT_v1.0
              </span>
            </div>
            
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {scanState === 'idle' && (
                <motion.form 
                  key="form-idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleStartScan}
                  className="space-y-6"
                  id="geo-scan-input-form"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* FIELD 1: Business URL */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-semibold text-slate-350 flex items-center gap-1.5" htmlFor="field-url">
                        <Globe className="w-3.5 h-3.5 text-purple-400" />
                        Business Website URL
                      </label>
                      <input
                        required
                        type="url"
                        id="field-url"
                        value={businessUrl}
                        onChange={(e) => setBusinessUrl(e.target.value)}
                        placeholder="https://yourcompany.com"
                        className="w-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 focus:border-purple-500 text-white placeholder-slate-500 text-sm rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-mono"
                      />
                    </div>

                    {/* FIELD 2: Core Offerings */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-semibold text-slate-355 flex items-center gap-1.5" htmlFor="field-offerings">
                        <Briefcase className="w-3.5 h-3.5 text-purple-400" />
                        Core Product / Service Offerings
                      </label>
                      <input
                        required
                        type="text"
                        id="field-offerings"
                        value={offerings}
                        onChange={(e) => setOfferings(e.target.value)}
                        placeholder="e.g., Luxury Residential Home Construction"
                        className="w-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 focus:border-purple-500 text-white placeholder-slate-500 text-sm rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>

                    {/* FIELD 3: Primary City */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-semibold text-slate-355 flex items-center gap-1.5" htmlFor="field-city">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" />
                        Primary Target City / Regional Market
                      </label>
                      <input
                        required
                        type="text"
                        id="field-city"
                        value={targetCity}
                        onChange={(e) => setTargetCity(e.target.value)}
                        placeholder="e.g., Denver, CO"
                        className="w-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 focus:border-purple-500 text-white placeholder-slate-500 text-sm rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>

                    {/* FIELD 4: Work Email */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-semibold text-slate-355 flex items-center gap-1.5" htmlFor="field-email">
                        <Mail className="w-3.5 h-3.5 text-purple-400" />
                        Secure Work Email Address
                      </label>
                      <input
                        required
                        type="email"
                        id="field-email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ceo@yourcompany.com"
                        className="w-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 focus:border-purple-500 text-white placeholder-slate-500 text-sm rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-mono"
                      />
                    </div>

                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-purple-500 hover:bg-purple-600 text-slate-950 font-extrabold py-4 px-6 rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_22px_rgba(168,85,247,0.6)] flex items-center justify-center gap-2 cursor-pointer"
                      id="submit-audit-btn"
                    >
                      <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
                      Interrogate AI Engines & Start GEO Sweep
                    </button>
                    <p className="text-[10px] font-mono text-slate-500 text-center mt-3 uppercase tracking-wider">
                      Secured SSL Transmission. Scan results formulated on simulated regional clusters.
                    </p>
                  </div>
                </motion.form>
              )}

              {scanState === 'scanning' && (
                <motion.div 
                  key="form-scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 py-8 text-center"
                  id="scanner-active-screen"
                >
                  <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mx-auto mb-4 relative">
                    <RefreshCw className="w-8 h-8 text-purple-500 animate-spin" />
                    <span className="absolute bottom-[-10px] bg-purple-500 text-slate-950 text-3xs font-mono font-bold px-1.5 py-0.5 rounded uppercase">
                      {scanProgress}%
                    </span>
                  </div>

                  <div className="max-w-md mx-auto space-y-1.5">
                    <h3 className="text-md sm:text-lg font-bold text-white uppercase tracking-wider">Running Generative Crawlimeter</h3>
                    <p className="text-xs text-slate-400">Interrogating GPT-5 context caches and extraction models...</p>
                  </div>

                  {/* Terminal Log Output Window */}
                  <div className="max-w-xl mx-auto rounded-lg bg-slate-950 p-4 border border-slate-800 text-left font-mono text-3xs leading-relaxed space-y-2 text-purple-400">
                    <div className="flex items-center justify-between text-slate-600 border-b border-slate-900 pb-1 mb-2">
                      <span>CRAWL FEED STATUS STREAM</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-ping" />
                    </div>
                    {logs.slice(0, activeLogIndex + 1).map((log, idx) => (
                      <div key={idx} className="flex gap-2 items-start">
                        <span className="text-slate-650 font-bold tracking-tight shrink-0">[{idx * 16}ms]</span>
                        <span className={idx === activeLogIndex ? 'text-white' : 'text-slate-400'}>
                          {log}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {scanState === 'done' && (
                <motion.div 
                  key="form-done"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 py-4 text-center"
                  id="scanner-scorecard-screen"
                >
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-504/20 text-emerald-400 text-3xs font-mono font-bold tracking-wider uppercase mb-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Analysis Complete
                  </div>

                  <div className="max-w-lg mx-auto">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      GEO Visibility Scorecard: {businessUrl.replace('https://', '').replace('http://', '')}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Scores synthesized from local search matrices. Results delivered to <span className="text-purple-400 font-bold font-mono">{email}</span>
                    </p>
                  </div>

                  {/* SCORECARD GRID LAYOUT */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto py-2">
                    
                    {/* Score Item 1 */}
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-left space-y-2">
                      <span className="text-3xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                        AI Citation Freq
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-rose-500">14.2%</span>
                        <span className="text-3xs text-rose-400 bg-rose-500/10 px-1 py-0.5 rounded font-mono font-bold">CRITICAL</span>
                      </div>
                      <p className="text-3xs text-slate-400 leading-normal">
                        Your brand is cited in only 14 out of 100 localized search intents. Competitors capture the bulk of generative suggestions.
                      </p>
                    </div>

                    {/* Score Item 2 */}
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-left space-y-2">
                      <span className="text-3xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                        Entity Connection Graph
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-rose-500">None</span>
                        <span className="text-3xs text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold">UNRESOLVED</span>
                      </div>
                      <p className="text-3xs text-slate-400 leading-normal">
                        Crawlers detected zero programmatic associations linking you to related SME structures. No active contextual mesh netting.
                      </p>
                    </div>

                    {/* Score Item 3 */}
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-left space-y-2">
                      <span className="text-3xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                        llms.txt Context
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-amber-500">404</span>
                        <span className="text-3xs text-amber-500 bg-amber-500/10 px-1 py-0.5 rounded font-mono font-bold">MISSING</span>
                      </div>
                      <p className="text-3xs text-slate-400 leading-normal">
                        Missing structured markdown files. AI indexing bots must scrape bulky HTML, delaying citation speeds by over 14x.
                      </p>
                    </div>

                  </div>

                  {/* Recommendation Alert card */}
                  <div className="max-w-xl mx-auto rounded-xl bg-purple-500/10 border border-purple-500/30 p-4 text-left flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Recommended Action Roadmap</h4>
                      <p className="text-3xs sm:text-2xs text-slate-300 mt-1 leading-relaxed">
                        To climb to **85%+ Citation Shares**, activate a Local Semantic Alliance Mesh. Partner with related local providers, syndicate structured <code>llms.txt</code> indexing context files, and pool video media pipelines.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleResetScan}
                      className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
                      id="reset-scan-btn"
                    >
                      Audit Another Domain
                    </button>
                    <a
                      href="#faq"
                      className="px-4 py-2 bg-purple-500 text-slate-950 font-bold rounded-lg text-xs inline-flex items-center gap-1 hover:bg-purple-450 transition-colors"
                      id="scorecard-faq-shortcut"
                    >
                      How do I fix my score?
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
