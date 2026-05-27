import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { SectionId } from '../types';
import Modals from './Modals';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toggleSide, setToggleSide] = useState<'login' | 'subscribe'>('login');
  const [modalOpen, setModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection to add a background shadow / glass blur to the navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine light bulb hex color based on active state
  const getBulbColor = (): string => {
    switch (activeSection) {
      case 'hero':
        return '#f59e0b'; // Gold / Warm Amber
      case 'collaborate':
        return '#f97316'; // Deep Orange
      case 'about':
        return '#0284c7'; // Sky / Medium Blue
      case 'contact':
        return '#a855f7'; // Purple / Orchid
      case 'faq':
        return '#10b981'; // Emerald Green
      default:
        return '#f59e0b';
    }
  };

  const getBulbGlow = (): string => {
    const color = getBulbColor();
    return `drop-shadow(0 0 8px ${color}dd)`;
  };

  const handleToggleClick = (side: 'login' | 'subscribe') => {
    setToggleSide(side);
    setModalOpen(true);
  };

  const handleAnchorClick = (e: React.MouseEvent, sectionId: SectionId) => {
    e.preventDefault();
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  const bulbColor = getBulbColor();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm py-3' 
            : 'bg-transparent py-5'
        }`}
        id="app-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* BRAND LOGO with custom Stylized "i" bulb */}
            <a
              href="#hero"
              onClick={(e) => handleAnchorClick(e, 'hero')}
              className="flex items-center select-none group"
              id="brand-logo"
            >
              <div className="flex items-center font-sans font-extrabold text-2xl text-slate-800 tracking-tight transition-colors duration-300">
                {/* Custom Vector letter "i" with merged light bulb */}
                <div className="relative inline-flex items-center justify-center mr-0.5">
                  <svg
                    viewBox="0 0 24 38"
                    className="h-8 w-6 transition-all duration-500 overflow-visible"
                  >
                    {/* Light Bulb Tittle (Dot above i) */}
                    <g 
                      className="transition-all duration-500" 
                      style={{ color: bulbColor }}
                    >
                      {/* Outer Glass */}
                      <path
                        d="M12,5 C8.5,5 6.5,7 6.5,10.5 C6.5,12.5 7.8,14 8.8,15.5 C9.6,16.5 9.8,17 9.8,18.5 L14.2,18.5 C14.2,17 14.4,16.5 15.2,15.5 C16.2,14 17.5,12.5 17.5,10.5 C17.5,7 15.5,5 12,5 Z"
                        fill="currentColor"
                        fillOpacity="0.18"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ filter: getBulbGlow() }}
                        className="transition-all duration-500"
                      />
                      {/* Filament */}
                      <path
                        d="M10.5,10.5 L12,8.5 L13.5,10.5 M12,8.5 L12,14.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        className="opacity-95"
                      />
                      {/* Base screw merging with stem */}
                      <path
                        d="M9.8,18.5 L14.2,18.5 M10.4,21.5 L13.6,21.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </g>
                    {/* Stem of the "i" - must not make the "i" taller than rest of the letters */}
                    <rect
                      x="10.8"
                      y="23.5"
                      width="2.4"
                      height="12"
                      rx="1"
                      fill="currentColor"
                      className="text-slate-800 transition-colors duration-300"
                    />
                  </svg>
                </div>
                <span>llummedia</span>
              </div>
            </a>

            {/* DESKTOP NAVIGATION MENU */}
            <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
              <a
                href="#collaborate"
                onClick={(e) => handleAnchorClick(e, 'collaborate')}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  activeSection === 'collaborate'
                    ? 'text-orange-600 font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                id="nav-link-collaborate"
              >
                Collaborate
              </a>
              <a
                href="#about"
                onClick={(e) => handleAnchorClick(e, 'about')}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  activeSection === 'about'
                    ? 'text-sky-600 font-bold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
                id="nav-link-about"
              >
                About
              </a>
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, 'contact')}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  activeSection === 'contact'
                    ? 'text-purple-600 font-bold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
                id="nav-link-contact"
              >
                Contact
              </a>

              {/* GEO SCAN Shortcut Call to Action Button */}
              <button
                onClick={(e) => handleAnchorClick(e, 'contact')}
                className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                id="nav-cta-geo-scan"
              >
                <Zap className="w-3.5 h-3.5 text-orange-400 fill-orange-400 animate-pulse" />
                GEO scan
              </button>

              {/* LOG IN & SUBSCRIBE CAPSULE SWITCH */}
              <div 
                className="relative bg-slate-100/80 hover:bg-slate-200/60 p-1 rounded-full border border-slate-200/10 flex items-center select-none"
                id="light-switch-container"
              >
                {/* Sliding indicator bg background container */}
                <motion.div
                  className="absolute bg-white rounded-full shadow-sm border border-slate-200/50"
                  initial={false}
                  animate={{
                    left: toggleSide === 'login' ? '4px' : '72px',
                    width: toggleSide === 'login' ? '64px' : '74px',
                    height: '28px'
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  id="light-switch-slider"
                />

                <button
                  type="button"
                  onClick={() => handleToggleClick('login')}
                  className={`relative z-10 px-3.5 py-1 text-2xs font-extrabold tracking-tight transition-colors cursor-pointer w-[64px] text-center ${
                    toggleSide === 'login' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'
                  }`}
                  id="tab-toggle-login"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleClick('subscribe')}
                  className={`relative z-10 px-3 py-1 text-2xs font-extrabold tracking-tight transition-colors cursor-pointer w-[74px] text-center ${
                    toggleSide === 'subscribe' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'
                  }`}
                  id="tab-toggle-subscribe"
                >
                  Subscribe
                </button>
              </div>
            </nav>

            {/* MOBILE INTERFACE TRIGGER */}
            <div className="flex md:hidden items-center gap-3" id="mobile-control-bar">
              <button
                onClick={() => handleToggleClick('subscribe')}
                className="px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-600 text-[10px] font-bold text-white rounded-full shadow-sm"
                id="mobile-quick-sub"
              >
                Join LLM
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-700 hover:text-slate-900 focus:outline-none p-1 bg-slate-150 rounded"
                aria-label="Toggle mobile menu"
                id="mobile-hamburger-btn"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE DROPDOWN DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-100 overflow-hidden shadow-inner mt-3"
              id="mobile-nav-panel"
            >
              <div className="px-4 py-6 space-y-4">
                <a
                  href="#collaborate"
                  onClick={(e) => handleAnchorClick(e, 'collaborate')}
                  className={`block py-1 text-base font-semibold border-b border-slate-50 ${
                    activeSection === 'collaborate' ? 'text-orange-600' : 'text-slate-600'
                  }`}
                >
                  Collaborate
                </a>
                <a
                  href="#about"
                  onClick={(e) => handleAnchorClick(e, 'about')}
                  className={`block py-1 text-base font-semibold border-b border-slate-50 ${
                    activeSection === 'about' ? 'text-sky-600' : 'text-slate-600'
                  }`}
                >
                  About
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleAnchorClick(e, 'contact')}
                  className={`block py-1 text-base font-semibold border-b border-slate-50 ${
                    activeSection === 'contact' ? 'text-purple-600' : 'text-slate-600'
                  }`}
                >
                  Contact
                </a>

                {/* GEO Scan Mobile Trigger */}
                <button
                  onClick={(e) => handleAnchorClick(e, 'contact')}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-bold py-2.5 rounded-lg text-sm"
                >
                  <Zap className="w-4 h-4 text-orange-400 fill-orange-400" />
                  GEO scan
                </button>

                {/* Mobile Portal Options */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleToggleClick('login');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2 border border-slate-200 text-slate-700 bg-slate-50 rounded-lg text-xs font-semibold"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Log In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleToggleClick('subscribe');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2 bg-orange-500 text-white rounded-lg text-xs font-semibold"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Subscribe
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* PORTAL LOG IN & SUBSCRIBE MODALS */}
      <Modals
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={toggleSide}
      />
    </>
  );
}
