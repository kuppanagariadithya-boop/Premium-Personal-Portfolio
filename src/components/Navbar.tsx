import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const SECTION_IDS = PORTFOLIO_DATA.navLinks.map((link) => link.href.replace('#', ''));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0B1120]/88 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/25'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        className="portfolio-container h-[72px] flex items-center justify-between gap-4"
        aria-label="Primary Navigation"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 group shrink-0"
          aria-label="Adithya Kuppannagari — Home"
        >
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            AK<span className="text-[#3B82F6]">.</span>
          </span>
          <span className="hidden sm:inline-block h-4 w-px bg-slate-700/80" aria-hidden="true" />
          <span className="hidden xl:inline-block text-xs font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
            {PORTFOLIO_DATA.profile.fullName}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = `#${activeId}` === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative px-3 py-2 rounded-lg text-xs xl:text-[13px] font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#111827] border border-[#3B82F6]/35 -z-10"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={PORTFOLIO_DATA.profile.resumeUrl}
            download={PORTFOLIO_DATA.profile.resumeFileName}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-xs font-semibold text-white shadow-md shadow-[#3B82F6]/25 transition-all hover:-translate-y-0.5"
          >
            <Download className="w-3.5 h-3.5" />
            Download Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2.5 rounded-xl glass-surface text-slate-200 hover:text-white hover:border-[#3B82F6]/45 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-[#111827]/95 backdrop-blur-xl border-t border-slate-800/80"
          >
            <div className="portfolio-container py-5 space-y-1.5">
              {PORTFOLIO_DATA.navLinks.map((link) => {
                const isActive = `#${activeId}` === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#3B82F6]/15 text-white border border-[#3B82F6]/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-800">
                <a
                  href={PORTFOLIO_DATA.profile.resumeUrl}
                  download={PORTFOLIO_DATA.profile.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/20 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
