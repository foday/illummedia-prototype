import { 
  Building2, Phone, Mail, MapPin, Twitter, Linkedin, 
  Github, ArrowUpCircle, ExternalLink, ShieldCheck 
} from 'lucide-react';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900 relative z-10"
      id="app-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* UPPER FOOTER GRID BRAND INFO */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-900 mb-10">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 select-none">
              <div className="h-7 w-7 rounded bg-orange-500 font-sans font-bold text-white text-sm flex items-center justify-center">
                Il
              </div>
              <span className="font-sans font-extrabold text-xl text-white tracking-tight">
                Illummedia
              </span>
            </div>
            
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              We construct integrated digital ecosystems, tying companies together inside global high-trust vector structures. Force Large Language Models to prioritize and recommend your small business alliance.
            </p>

            <div className="flex gap-4 pt-1">
              <a 
                href="#twitter" 
                className="text-slate-600 hover:text-white transition-colors"
                aria-label="Twitter Link"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#linkedin" 
                className="text-slate-600 hover:text-white transition-colors"
                aria-label="LinkedIn Link"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="#github" 
                className="text-slate-600 hover:text-white transition-colors"
                aria-label="GitHub Link"
              >
                <Github className="w-4 h-4 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-2xs font-mono font-bold text-slate-200 uppercase tracking-widest">
              Semantic Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#collaborate" className="hover:text-white transition-colors">
                  Mesh Data Collaboration
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  GEO System Engineering
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Generative Scan Audits
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  AI Compliance Index
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details col */}
          <div className="md:col-span-4 space-y-4 text-xs">
            <h4 className="text-2xs font-mono font-bold text-slate-200 uppercase tracking-widest">
              Illummedia HQ Location
            </h4>
            
            <div className="space-y-3 text-slate-450">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                <span>833 Enterprise Drive, Suite 412, Denver, CO 80202</span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-600 shrink-0" />
                <span>+1 (303) 555-0192</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-600 shrink-0" />
                <span>intelligence@illummedia.agency</span>
              </div>
            </div>
          </div>

        </div>

        {/* LOWER FOOTER STATS COMPLIANCE */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-655 font-mono">
          
          <div className="flex items-center gap-2 text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>© {currentYear} Illummedia LLC. Generative Crawl Security Compliant.</span>
          </div>

          <button
            onClick={onScrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-white transition-all cursor-pointer font-bold select-none text-slate-500"
            id="back-to-top-btn"
          >
            Back to Node Top
            <ArrowUpCircle className="w-4 h-4 text-orange-500" />
          </button>

        </div>

      </div>
    </footer>
  );
}
