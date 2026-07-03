import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-950 text-luxury-50 border-t border-luxury-900 pt-20 pb-8 relative overflow-hidden">
      
      {/* Editorial aesthetic line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-luxury-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-luxury-900">
        
        {/* Brand & Mission column */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div className="flex flex-col gap-3">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-9 h-9">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" className="w-full h-full">
                  <path d="M50 82C50 82 20 62 20 40C20 25 32 15 45 22C50 25 50 25 50 25C50 25 50 25 55 22C68 15 80 25 80 40C80 62 50 82 50 82Z" stroke="#c97d5b" strokeWidth="4" strokeLinejoin="round" />
                  <circle cx="34" cy="40" r="5" fill="#c97d5b" />
                  <circle cx="45" cy="30" r="5.5" fill="#c97d5b" />
                  <circle cx="55" cy="30" r="5.5" fill="#c97d5b" />
                  <circle cx="66" cy="40" r="5" fill="#c97d5b" />
                  <path d="M50 48C45 48 40 52 40 58C40 64 45 68 50 68C55 68 60 64 60 58C60 52 55 48 50 48Z" fill="#c97d5b" opacity="0.85" />
                </svg>
              </div>
              <span className="font-serif text-lg tracking-[0.12em] font-semibold text-luxury-100 uppercase">
                Paws & Whiskers
              </span>
            </a>
            <p className="text-[11px] md:text-xs text-luxury-400 font-light leading-relaxed max-w-sm mt-3">
              Paws & Whiskers Luxury Pet Boutique is Pune's leading stress-free pet sanctuary, committed to premium cage-free boarding, organic diet planning, and organic coat styling. Mapped for pet happiness.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4 mt-8">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-luxury-800 hover:border-luxury-500 text-luxury-400 hover:text-white flex items-center justify-center transition-colors" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-luxury-800 hover:border-luxury-500 text-luxury-400 hover:text-white flex items-center justify-center transition-colors" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-luxury-800 hover:border-luxury-500 text-luxury-400 hover:text-white flex items-center justify-center transition-colors" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
            </a>
          </div>
        </div>

        {/* Directory links */}
        <div className="lg:col-span-2">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-luxury-500 mb-6">Directory</h4>
          <ul className="space-y-3">
            {['Home', 'About', 'Services', 'Collection', 'Transformations', 'Reviews', 'FAQ', 'Visit'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item === 'Visit' ? 'contact' : item.toLowerCase()}`}
                  className="text-xs text-luxury-400 hover:text-white transition-colors font-light"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories links */}
        <div className="lg:col-span-3">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-luxury-500 mb-6">Boutique Focus</h4>
          <ul className="space-y-3">
            {[
              'Boutique Grooming Spa',
              'Cage-Free Boarding Suites',
              'Nutritional Diet Consulting',
              'Organic Treat Selections',
              'Designer Collar & Leash',
              'Orthopedic Dog Beds'
            ].map((item) => (
              <li key={item}>
                <a href="#services" className="text-xs text-luxury-400 hover:text-white transition-colors font-light">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="lg:col-span-3">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-luxury-500 mb-6">Paw Insights</h4>
          <p className="text-[11px] text-luxury-400 font-light leading-relaxed mb-4">
            Receive monthly pet care tips, organic diet advice, and grooming slots availability in Koregaon Park.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 border border-luxury-850 rounded-xl overflow-hidden bg-primary-950 p-1">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-transparent px-3 py-2 text-xs focus:outline-none placeholder-luxury-700 text-luxury-100"
              required
            />
            <button
              type="submit"
              className="w-8 h-8 rounded-lg bg-luxury-600 hover:bg-luxury-700 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              aria-label="Submit Email"
            >
              <ArrowRight size={14} />
            </button>
          </form>
        </div>

      </div>

      {/* Under copyright block */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-wider uppercase text-luxury-600 font-semibold">
        <span>© {currentYear} Paws & Whiskers. All Rights Reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#home" className="hover:text-luxury-400 transition-colors">Privacy Policy</a>
          <a href="#home" className="hover:text-luxury-400 transition-colors">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}
