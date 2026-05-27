import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collaborate from './components/Collaborate';
import About from './components/About';
import Contact from './components/Contact';
import Faq from './components/Faq';
import Footer from './components/Footer';
import { SectionId } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  // Track scroll position to update the matching section light bulb color indicator in the logo
  useEffect(() => {
    const handleScroll = () => {
      const sections: SectionId[] = ['hero', 'collaborate', 'about', 'contact', 'faq'];
      const scrollPos = window.scrollY + 200; // offset factor for header heights

      for (let i = 0; i < sections.length; i++) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const topOffset = el.offsetTop;
          const outerHeight = el.offsetHeight;
          if (scrollPos >= topOffset && scrollPos < topOffset + outerHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger run once on mount
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scrolling handle
  const handleNavigate = (sectionId: SectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 80; // height of the sticky nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setActiveSection(sectionId);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setActiveSection('hero');
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased selection:bg-orange-100 selection:text-orange-900" id="illummedia-app-root">
      
      {/* Dynamic Header Navbar with colored bulb tracking */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
      />

      {/* Main Single Page Sections flow with matching Anchor Identifiers */}
      <main id="main-content-flow">
        
        {/* Section 1: Hero / Above the Fold plays AI Tutorial videos */}
        <Hero 
          onNavigate={(target) => handleNavigate(target as any)} 
        />

        {/* Section 2: Collaborate Honeycomb section with Framer Motion simulations */}
        <Collaborate 
          onNavigateToContact={() => handleNavigate('contact')} 
        />

        {/* Section 3: About GEO LLM and Search paradigm transformations (white & light-gray based) */}
        <About 
          onNavigateToContact={() => handleNavigate('contact')} 
        />

        {/* Section 4: High-Tech Custom GEO scanning audit contact forms */}
        <Contact />

        {/* Section 5: Common FAQ references */}
        <Faq />

      </main>

      {/* Structured footer with global indicators */}
      <Footer 
        onScrollToTop={handleScrollToTop} 
      />

    </div>
  );
}
