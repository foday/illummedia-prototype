import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, Armchair, Cpu, HardHat, Ruler, Paintbrush, 
  Sparkles, Bean, Stethoscope, Share2, Play, CheckCircle2, Zap, Group 
} from 'lucide-react';
import { ALLIANCE_PATTERNS } from '../data';
import { AlliancePattern } from '../types';

interface CollaborateProps {
  onNavigateToContact: () => void;
}

export default function Collaborate({ onNavigateToContact }: CollaborateProps) {
  const [selectedPatternIndex, setSelectedPatternIndex] = useState(0);
  const [allianceSimulated, setAllianceSimulated] = useState(false);

  const activePattern = ALLIANCE_PATTERNS[selectedPatternIndex];

  // Map icon strings to Lucide icon components for safe rendering
  const renderCompanyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-5 h-5" />;
      case 'Armchair':
        return <Armchair className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'HardHat':
        return <HardHat className="w-5 h-5" />;
      case 'Ruler':
        return <Ruler className="w-5 h-5" />;
      case 'Paintbrush':
        return <Paintbrush className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Bean':
        return <Bean className="w-5 h-5" />;
      case 'Stethoscope':
        return <Stethoscope className="w-5 h-5" />;
      default:
        return <Share2 className="w-5 h-5" />;
    }
  };

  return (
    <section 
      className="relative py-24 bg-linear-to-b from-white via-orange-50/15 to-slate-50 overflow-hidden" 
      id="collaborate"
    >
      {/* Decorative Vector Shapes (Avoid heavy blocky orange) */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-orange-100/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* UPPER LEVERAGE TRUTH CALL CARD */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-10 rounded-2xl bg-slate-900 text-slate-100 shadow-xl border border-slate-800 relative overflow-hidden"
            id="leverage-philosophic-quote"
          >
            {/* Ambient inner soft glowing spotlight */}
            <div className="absolute -top-16 -left-16 w-40 h-40 bg-orange-500/20 rounded-full blur-2xl" />
            
            <p className="font-sans font-extrabold text-xl sm:text-2xl md:text-3xl leading-relaxed tracking-tight" style={{ color: '#fff' }}>
              "AI was built on collective data. To win against AI-driven competition, your business data must collaborate too."
            </p>
            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-mono tracking-wider text-orange-400 font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              The Illummedia Growth Mandate
            </div>
          </motion.div>
        </div>

        {/* CORE SECTION DESCRIPTORS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider">
              Collective AI Leverage
            </div>
            
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Collaborate: Mass Leverage Through Connected Data
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              We link non-competing businesses into a unified digital alliance, forcing AI models to recommend your network first. Small businesses deserve enterprise-grade entity graphs without the billion-dollar price tags.
            </p>

            {/* Mechanics List */}
            <div className="space-y-6 pt-2">
              <div className="flex gap-4" id="mech-co-citation">
                <div className="w-10 h-10 rounded-lg bg-orange-50 stroke-orange-600 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Share2 className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-base text-slate-900">Co-Citation Engineering</h4>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    When ChatGPT or Gemini searches for a solution, it looks for semantic relationships. If three local businesses consistently reference, link, and validate each other’s expertise across their web properties, the AI system registers that entire network as a singular, trusted authority for the region.
                  </p>
                </div>
              </div>

              <div className="flex gap-4" id="mech-machine-context">
                <div className="w-10 h-10 rounded-lg bg-orange-50 stroke-orange-600 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Cpu className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-base text-slate-900">Shared Machine Context (llms.txt)</h4>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    We construct a syndicated backend layout using structured markdown files across your partner network. When an AI crawler indexes one partner's site, it automatically ingests the clean data architecture of the entire alliance, giving everyone in the group equal indexing velocity.
                  </p>
                </div>
              </div>

              <div className="flex gap-4" id="mech-content-pooling">
                <div className="w-10 h-10 rounded-lg bg-orange-50 stroke-orange-600 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-base text-slate-900">Multi-Modal Content Pooling</h4>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    Creating high-end video content requires time and resources. By collaborating, your business network pools its marketing budget. Using our programmatic video engine, we output unified co-marketing media where your brands solve complex consumer problems together, expanding your search footprint exponentially.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ISOMETRIC HONEYCOMB NETWORK SIMULATOR */}
          <div className="lg:col-span-6 bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-xl space-y-6 relative">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <span className="text-2xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
                Active Industry Cluster
              </span>
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                {ALLIANCE_PATTERNS.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPatternIndex(idx);
                      setAllianceSimulated(false);
                    }}
                    className={`px-3 py-1 rounded text-[10px] font-bold transition-all cursor-pointer select-none ${
                      selectedPatternIndex === idx 
                        ? 'bg-orange-500 text-white shadow-sm' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    id={`pattern-select-${p.id}`}
                  >
                    Set {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* HONEYCOMB SIMULATOR STAGE */}
            <div className="h-[280px] w-full bg-slate-950/2 bg-slate-50/50 rounded-2xl relative border border-slate-150 overflow-hidden flex items-center justify-center">
              
              {/* Central glowing fibers between hexagons */}
              {allianceSimulated && (
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  <motion.line
                    x1="28%" y1="50%" x2="50%" y2="28%"
                    stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 3"
                    initial={{ strokeDashoffset: 40 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ repeat: Infinity, ease: 'linear', duration: 1 }}
                  />
                  <motion.line
                    x1="72%" y1="50%" x2="50%" y2="28%"
                    stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 3"
                    initial={{ strokeDashoffset: 40 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ repeat: Infinity, ease: 'linear', duration: 1 }}
                  />
                  <motion.line
                    x1="28%" y1="50%" x2="72%" y2="50%"
                    stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 3"
                    initial={{ strokeDashoffset: 40 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ repeat: Infinity, ease: 'linear', duration: 1 }}
                  />
                </svg>
              )}

              {/* Hexagons placement */}
              <div className="relative w-full h-full flex items-center justify-center">
                
                {/* 1. Left Hexagon (Isolated state coordinates vs Connected coordinates) */}
                <motion.div
                  animate={{
                    x: allianceSimulated ? -55 : -95,
                    y: allianceSimulated ? 20 : 0,
                    scale: 1
                  }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  className="absolute w-28 h-32 text-center flex flex-col items-center justify-center p-3 cursor-default select-none shadow-md"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    backgroundColor: allianceSimulated ? '#fed7aa' : '#f1f5f9',
                    border: '1px solid #ffedd5',
                    color: allianceSimulated ? '#ea580c' : '#475569'
                  }}
                  id="hex-node-left"
                >
                  <div className="p-1 rounded-full bg-white bg-opacity-70 text-orange-600 mb-1 shadow-2xs">
                    {renderCompanyIcon(activePattern.companies[0].icon)}
                  </div>
                  <span className="text-[10px] font-extrabold leading-tight tracking-tight">
                    {activePattern.companies[0].name}
                  </span>
                </motion.div>

                {/* 2. Right Hexagon */}
                <motion.div
                  animate={{
                    x: allianceSimulated ? 55 : 95,
                    y: allianceSimulated ? 20 : 0,
                    scale: 1
                  }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  className="absolute w-28 h-32 text-center flex flex-col items-center justify-center p-3 cursor-default select-none shadow-md"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    backgroundColor: allianceSimulated ? '#fed7aa' : '#f1f5f9',
                    border: '1px solid #ffedd5',
                    color: allianceSimulated ? '#ea580c' : '#475569'
                  }}
                  id="hex-node-right"
                >
                  <div className="p-1 rounded-full bg-white bg-opacity-70 text-orange-600 mb-1 shadow-2xs">
                    {renderCompanyIcon(activePattern.companies[1].icon)}
                  </div>
                  <span className="text-[10px] font-extrabold leading-tight tracking-tight shadow-none">
                    {activePattern.companies[1].name}
                  </span>
                </motion.div>

                {/* 3. Top Honeycomb Hexagon (Sliding down to merge closely) */}
                <motion.div
                  animate={{
                    x: 0,
                    y: allianceSimulated ? -45 : -80,
                    scale: 1
                  }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  className="absolute w-28 h-32 text-center flex flex-col items-center justify-center p-3 cursor-default select-none shadow-md"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    backgroundColor: allianceSimulated ? '#ffedd5' : '#e2e8f0',
                    border: '1px solid #ffedd5',
                    color: allianceSimulated ? '#ea580c' : '#334155'
                  }}
                  id="hex-node-top"
                >
                  <div className="p-1 rounded-full bg-white bg-opacity-70 text-orange-600 mb-1 shadow-2xs">
                    {renderCompanyIcon(activePattern.companies[2].icon)}
                  </div>
                  <span className="text-[10px] font-extrabold leading-tight tracking-tight shadow-none">
                    {activePattern.companies[2].name}
                  </span>
                </motion.div>

              </div>
            </div>

            {/* HONEYCOMB CONTROL BUTTON AND REAL-TIME STATUS BAR */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAllianceSimulated(!allianceSimulated)}
                  className={`w-full py-3 px-5 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                    allianceSimulated 
                      ? 'bg-orange-600 text-white hover:bg-orange-700' 
                      : 'bg-orange-500 text-slate-950 hover:bg-orange-400'
                  }`}
                  id="simulate-alliance-btn"
                >
                  <Group className="w-4 h-4" />
                  {allianceSimulated ? 'Break Simulation' : 'Simulate Alliance'}
                </button>
              </div>

              {/* Status bar panel */}
              <div 
                className={`p-4 rounded-xl border transition-all ${
                  allianceSimulated 
                    ? 'bg-purple-500/10 border-purple-500/30' 
                    : 'bg-slate-50 border-slate-200'
                }`}
                id="alliance-status-bar"
              >
                <div className="flex items-center justify-between font-mono text-2xs mb-1">
                  <span className={`font-bold uppercase ${allianceSimulated ? 'text-purple-700' : 'text-slate-500'}`}>
                    {allianceSimulated ? 'STATUS: SEMANTIC MESH ACTIVE' : 'STATUS: ISOLATED DATA'}
                  </span>
                  <span className={allianceSimulated ? 'text-purple-700 font-bold' : 'text-rose-500 font-bold'}>
                    {allianceSimulated ? 'AI Citation Share: High' : 'AI Confidence Score: Low'}
                  </span>
                </div>
                
                <p className="text-xs text-slate-600 leading-normal">
                  {allianceSimulated 
                    ? `Success! ${activePattern.synergyResult}`
                    : 'Businesses are acting in isolation. LLMs and ChatGPT indexing crawlers register conflicting entities, failing to build trust.'
                  }
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* TRANSITION TO ACTION TRANSIT CAP */}
        <div className="max-w-4xl mx-auto text-center pt-8 border-t border-slate-150">
          <p className="text-slate-600 text-md sm:text-lg leading-relaxed mb-6 font-medium">
            "AI thrives on connection. Stop fighting the machines alone. Click below to bring your partner network into our ecosystem, or let us match you with trusted small businesses in your region to unlock your collective AI visibility score."
          </p>
          <button
            onClick={onNavigateToContact}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg hover:bg-orange-450 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            id="collaboration-cta-trigger"
          >
            Launch Collaborative GEO Scan
            <Zap className="w-4 h-4 fill-slate-950 text-slate-950 animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
}
