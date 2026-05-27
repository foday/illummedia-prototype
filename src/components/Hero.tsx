import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Pause, Volume2, SkipForward, ArrowRight, Sparkles, Youtube, 
  Settings, Layers, Download, Check, FileCode, Radio, Cpu, RefreshCw
} from 'lucide-react';
import { EDUCATIONAL_VIDEOS } from '../data';
import { VideoSnippet } from '../types';

interface HeroProps {
  onNavigate: (sectionId: 'collaborate' | 'contact') => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [renderSuccess, setRenderSuccess] = useState(false);

  const videoRef = EDUCATIONAL_VIDEOS[activeVideoIndex];
  const maxSlides = videoRef.slides.length;
  
  // Simulated timer loop to make the video player "play" smoothly
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + (1 * playbackSpeed);
          // If past threshold slide timer, advance slide
          const totalSlides = videoRef.slides.length;
          const slideDuration = 100 / totalSlides;
          const currentSlide = Math.floor(next / slideDuration);
          
          if (currentSlide < totalSlides) {
            setActiveSlideIndex(currentSlide);
          }
          
          if (next >= 100) {
            setActiveSlideIndex(0);
            return 0; // restart video
          }
          return next;
        });
      }, 400); // speed up playback loop
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, activeVideoIndex, videoRef]);

  // Handle switching videos
  const handleSelectVideo = (index: number) => {
    setActiveVideoIndex(index);
    setCurrentTime(0);
    setActiveSlideIndex(0);
    setIsPlaying(true);
  };

  // Convert progress percentage to a user-friendly mm:ss simulated timestamp
  const getPlayTimestamp = () => {
    const totalSecs = parseInt(videoRef.duration.split(':')[0]) * 60 + parseInt(videoRef.duration.split(':')[1]);
    const currentSecs = Math.floor((currentTime / 100) * totalSecs);
    const mins = Math.floor(currentSecs / 60);
    const secs = currentSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Trigger simulated Remotion rendering pipeline
  const handleSimulateRender = () => {
    if (isRendering) return;
    setIsRendering(true);
    setRenderProgress(0);
    setRenderSuccess(false);

    const interval = setInterval(() => {
      setRenderProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRendering(false);
          setRenderSuccess(true);
          setTimeout(() => setRenderSuccess(false), 5000); // clear banner after 5s
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  const activeSlide = videoRef.slides[activeSlideIndex] || videoRef.slides[0];

  return (
    <section 
      className="relative min-h-screen bg-linear-to-b from-slate-50 via-slate-100/50 to-white pt-28 pb-20 overflow-hidden"
      id="hero"
    >
      {/* Dynamic Background Grids */}
      <div className="absolute inset-0 z-0 opacity-[0.03] select-none pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP BRAND STAT/HEADER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/50 border border-slate-200 text-slate-800 text-2xs font-extrabold tracking-wide uppercase">
              <Radio className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
              Illummedia Remotion Player
            </div>

            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1]">
              The SEO algorithm changed.<br />
              <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                Now optimize for LLMs.
              </span>
            </h1>

            <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-xl">
              Generative engines don’t show lists of links. They answer queries using highly trained semantic association maps. Educate yourself below on how to survive the SEO shift.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-lg font-bold text-sm transition-all"
                id="hero-scan-btn"
              >
                Get Free GEO Scan
                <ArrowRight className="w-4 h-4 text-orange-400" />
              </button>
              <button
                onClick={() => onNavigate('collaborate')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-orange-50 hover:bg-orange-100/50 text-orange-700 border border-orange-200 rounded-xl font-bold text-sm transition-all"
                id="hero-collaboration-btn"
              >
                Learn Data Collaboration
              </button>
            </div>
          </div>

          {/* DYNAMIC VIDEOS SIDE LIST FOR SWITCHING MAPS */}
          <div className="lg:col-span-6">
            <div className="bg-white/80 p-5 rounded-2xl border border-slate-100 shadow-xl space-y-4">
              <h3 className="font-sans font-bold text-xs text-slate-400 tracking-wider uppercase mb-2">
                Simulated Masterclass Playlist
              </h3>
              <div className="space-y-3">
                {EDUCATIONAL_VIDEOS.map((vid, idx) => (
                  <button
                    key={vid.id}
                    onClick={() => handleSelectVideo(idx)}
                    className={`w-full text-left p-4 rounded-xl transition-all border outline-none flex items-start gap-4 select-none ${
                      activeVideoIndex === idx
                        ? 'bg-orange-50/30 border-orange-200 shadow-sm'
                        : 'bg-transparent border-slate-100 hover:bg-slate-50 hover:border-slate-200'
                    }`}
                    id={`video-select-${vid.id}`}
                  >
                    <div className={`p-2 rounded-lg mt-0.5 ${activeVideoIndex === idx ? 'bg-orange-500 text-white' : 'bg-slate-150 text-slate-600'}`}>
                      <Youtube className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-3xs font-extrabold tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded-sm uppercase">
                          {vid.category}
                        </span>
                        <span className="text-2xs font-bold text-slate-400">
                          {vid.duration} Tutorial
                        </span>
                      </div>
                      <h4 className={`text-sm font-bold tracking-tight mt-1 lines-ellipsis-1 ${activeVideoIndex === idx ? 'text-slate-900' : 'text-slate-700'}`}>
                        {vid.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                        {vid.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CUSTOM GLASS PLAYER TERMINAL (REMOTION DRIVEN) */}
        <div className="bg-slate-900/95 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden" id="remotion-terminal-frame">
          
          {/* Terminal Title Bar */}
          <div className="px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-xs text-slate-450 tracking-wider font-bold">
                remotion-preview-host://{videoRef.id}.tsx [Compiled successfully]
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleSimulateRender}
                disabled={isRendering}
                className="inline-flex items-center gap-1 bg-orange-500 text-slate-950 font-bold px-3 py-1 rounded text-2xs transition-colors hover:bg-orange-400 disabled:opacity-50"
                id="simulate-render-btn"
              >
                <RefreshCw className={`w-3 h-3 ${isRendering ? 'animate-spin' : ''}`} />
                {isRendering ? `Rendering ${renderProgress}%` : 'Render Multi-Video Asset'}
              </button>
              <div className="px-2 py-1 rounded bg-slate-800 text-3xs font-mono font-bold text-slate-400">
                1080p60
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* LEFT COLUMN: INTERACTIVE VISUAL CANVAS PATH */}
            <div className="lg:col-span-8 p-6 flex flex-col justify-between min-h-[380px] bg-linear-to-tr from-slate-950 via-slate-900 to-slate-950 border-r border-slate-800">
              
              {/* Top watermark */}
              <div className="flex items-center justify-between text-2xs font-mono text-slate-500 mb-4 select-none">
                <span className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  <Cpu className="w-3 h-3 text-orange-500" />
                  GPU ACCELERATED CANVAS
                </span>
                <span>FP: {getPlayTimestamp()} / {videoRef.duration}</span>
              </div>

              {/* Animated visual display depending on current slide visual type */}
              <div className="my-auto flex flex-col items-center justify-center min-h-[220px]">
                <AnimatePresence mode="wait">
                  {activeSlide.visualData.type === 'chart' && (
                    <motion.div
                      key="chart-visual"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full max-w-md bg-slate-950/80 p-5 rounded-xl border border-slate-800 shadow-inner"
                      id="visual-chart"
                    >
                      <h4 className="text-xs font-mono font-bold text-slate-400 tracking-wider mb-4 border-b border-slate-800 pb-1.5 uppercase">
                        {activeSlide.visualData.title}
                      </h4>
                      <div className="space-y-3.5">
                        {activeSlide.visualData.metrics?.map((m: any, i: number) => (
                          <div key={i} className="space-y-1">
                            <div className="flex justify-between text-2xs font-mono">
                              <span className="text-slate-300 font-medium">{m.label}</span>
                              <span className={m.trend === 'up' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                                {m.value} {m.trend && (m.trend === 'up' ? '↑' : '↓')}
                              </span>
                            </div>
                            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: m.value }}
                                transition={{ duration: 0.8 }}
                                className={`h-full rounded-full ${
                                  m.trend === 'up' 
                                    ? 'bg-linear-to-r from-orange-500 to-amber-500' 
                                    : 'bg-linear-to-r from-slate-600 to-slate-500'
                                }`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeSlide.visualData.type === 'network' && (
                    <motion.div
                      key="network-visual2"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full max-w-sm bg-slate-950/80 p-5 rounded-xl border border-slate-800 text-center"
                      id="visual-network"
                    >
                      <h4 className="text-xs font-mono font-bold text-slate-450 tracking-wider mb-4 uppercase">
                        Active Entity Mesh Layout
                      </h4>
                      <div className="flex items-center justify-around py-4 relative">
                        {/* Connecting SVGs */}
                        <svg className="absolute inset-x-0 h-16 w-full pointer-events-none stroke-current text-orange-500 opacity-60">
                          <line x1="20%" y1="50%" x2="50%" y2="50%" strokeWidth="2" strokeDasharray="4 3" />
                          <line x1="50%" y1="50%" x2="80%" y2="50%" strokeWidth="2" strokeDasharray="4 3" />
                        </svg>

                        <div className="w-12 h-12 rounded-full border border-orange-500/50 bg-orange-950/40 text-orange-500 flex items-center justify-center font-bold text-xs ring-4 ring-orange-900/10 z-10">
                          CRE
                        </div>
                        <div className="w-14 h-14 rounded-full border border-orange-500/80 bg-orange-500 text-slate-950 flex items-center justify-center font-extrabold text-xs shadow-[0_0_12px_rgba(249,115,22,0.4)] z-10">
                          LLM
                        </div>
                        <div className="w-12 h-12 rounded-full border border-orange-500/50 bg-orange-950/40 text-orange-500 flex items-center justify-center font-bold text-xs ring-4 ring-orange-900/10 z-10">
                          IT
                        </div>
                      </div>
                      <div className="mt-3 text-[10px] font-mono text-slate-500 leading-normal">
                        Proximity Index: Strong. Entities resolve to same localized intent coordinate.
                      </div>
                    </motion.div>
                  )}

                  {activeSlide.visualData.type === 'feed' && (
                    <motion.div
                      key="feed-visual"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full max-w-md bg-slate-950 p-4 border border-slate-800 rounded-lg space-y-2.5 font-mono text-[11px]"
                      id="visual-feed"
                    >
                      <h4 className="text-xs font-bold text-slate-400 tracking-wide pb-1 border-b border-slate-800 mb-2 uppercase">
                        {activeSlide.visualData.title}
                      </h4>
                      {activeSlide.visualData.details?.map((item, idx) => (
                        <div key={idx} className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300">
                          {item}
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeSlide.visualData.type === 'logs' && (
                    <motion.div
                      key="logs-visual"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full max-w-md bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-[11px] leading-snug text-emerald-400"
                      id="visual-logs"
                    >
                      <div className="flex items-center justify-between text-2xs text-slate-500 border-b border-slate-800 pb-1 mb-2">
                        <span>CRAWLER STREAM INDEX</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      {activeSlide.visualData.details?.map((log, idx) => (
                        <div key={idx} className="font-mono">
                          <span className="text-slate-500">[{new Date().toLocaleTimeString()}]</span> {log}
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* Fallback to text metrics if any other */}
                  {(!['chart', 'network', 'feed', 'logs'].includes(activeSlide.visualData.type)) && (
                    <motion.div
                      key="metric-visual"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="grid grid-cols-3 gap-3 w-full max-w-md"
                    >
                      {activeSlide.visualData.metrics?.map((m: any, idx: number) => (
                        <div key={idx} className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-center">
                          <span className="text-2xs font-mono text-slate-500 block uppercase">{m.label}</span>
                          <span className="text-sm font-bold text-orange-500 tracking-tight mt-1 block">{m.value}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dynamic Transcript Underlay */}
              <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl mt-6 relative overflow-hidden flex gap-3">
                <div className="text-orange-500 p-1 bg-orange-950/30 rounded mt-0.5 max-sm:hidden">
                  <Youtube className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-3xs font-mono text-slate-500 font-bold block mb-1 uppercase tracking-wider">
                    Voiceover Captions (Timestamp: {activeSlide.timestamp})
                  </span>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans font-medium hover:text-white transition-colors">
                    {activeSlide.caption}
                  </p>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: DETAILED TRANSCRIPTS & LIVE SPEED CODEBAR */}
            <div className="lg:col-span-4 p-5 flex flex-col justify-between bg-slate-950 text-slate-400">
              
              <div className="space-y-4">
                <h4 className="text-2xs font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">
                  Layer Timeline Outline
                </h4>
                
                <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                  {videoRef.slides.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveSlideIndex(idx);
                        setCurrentTime((idx / videoRef.slides.length) * 100);
                      }}
                      className={`w-full text-left p-2.5 rounded font-mono text-[11px] border transition-colors flex items-center gap-2 select-none ${
                        activeSlideIndex === idx
                          ? 'bg-slate-900 border-slate-800 text-orange-400'
                          : 'bg-transparent border-transparent text-slate-500 hover:text-slate-350'
                      }`}
                      id={`slide-select-${idx}`}
                    >
                      <Layers className="w-3.5 h-3.5 opacity-70" />
                      <span className="font-bold shrink-0">{s.timestamp}</span>
                      <span className="truncate">{s.caption}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-900 space-y-4">
                {/* RENDER SUCCESS BANNER DETECTOR */}
                {renderSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3.5 bg-emerald-950 border border-emerald-800 rounded bg-opacity-70 text-emerald-400 flex items-center gap-2 text-2xs font-mono"
                    id="render-success-msg"
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Assets compiled! Export file generated at `/public/remotion_${videoRef.id}.mp4`</span>
                  </motion.div>
                )}

                <div>
                  <h4 className="text-3xs font-mono font-bold text-slate-600 uppercase tracking-widest mb-2.5">
                    Render Configuration
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-3xs font-mono bg-slate-900 p-3 rounded border border-slate-800">
                    <div>
                      <span className="text-slate-600 block">OUTPUT_FORMAT</span>
                      <span className="text-slate-300 font-bold block mt-0.5">MP4 (H.264)</span>
                    </div>
                    <div>
                      <span className="text-slate-600 block">AUDIO_SYNDICATE</span>
                      <span className="text-slate-300 font-bold block mt-0.5">Sub-Channel Mix</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* LOWER INTERACTIVE PLAYBAR PLAYER CONTROLS */}
          <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-4 w-full sm:w-auto">
              {/* Play / Pause Toggle Button */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                id="play-pause-btn"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950 ml-0.5" />}
              </button>

              <div className="text-xs font-mono">
                <span className="font-bold text-slate-200">{getPlayTimestamp()}</span>
                <span className="text-slate-600"> / {videoRef.duration}</span>
              </div>
            </div>

            {/* Simulated Seek slider bar */}
            <div className="w-full flex-1 max-w-lg px-2 flex items-center gap-3">
              <span className="text-3xs font-mono text-slate-600">00:00</span>
              <div 
                className="h-1.5 flex-1 bg-slate-800 rounded-full relative overflow-hidden cursor-pointer"
                onClick={(e) => {
                  const bounds = e.currentTarget.getBoundingClientRect();
                  const pct = ((e.clientX - bounds.left) / bounds.width) * 100;
                  setCurrentTime(pct);
                }}
              >
                {/* Active progress bar indicator */}
                <div 
                  className="h-full bg-linear-to-r from-orange-500 to-amber-500 rounded-full"
                  style={{ width: `${currentTime}%` }}
                />
              </div>
              <span className="text-3xs font-mono text-slate-500">{videoRef.duration}</span>
            </div>

            {/* Playback speed switcher */}
            <div className="flex items-center gap-3 shrink-0">
              <Volume2 className="w-4 h-4 text-slate-500" />
              
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded px-2 py-1">
                {/* Speed buttons */}
                {[1, 1.5, 2].map((sp) => (
                  <button
                    key={sp}
                    onClick={() => setPlaybackSpeed(sp)}
                    className={`px-1.5 py-0.5 text-3xs font-mono font-bold rounded cursor-pointer ${
                      playbackSpeed === sp 
                        ? 'bg-orange-500 text-slate-950' 
                        : 'text-slate-500 hover:text-slate-350'
                    }`}
                    id={`speed-btn-${sp}`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
