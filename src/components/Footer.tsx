import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { LeetCodeIcon } from './SocialIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { socials } = PORTFOLIO_DATA.profile;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1120] border-t border-slate-800/80">
      <div className="portfolio-container py-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Brand & Credit */}
          <div className="space-y-2">
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-white"
            >
              AK<span className="text-[#3B82F6]">.</span>
            </a>
            <p className="text-sm text-slate-300">
              Designed &amp; Developed by{' '}
              <span className="font-semibold text-white">Adithya Kuppannagari</span>
            </p>
          </div>

          {/* Navigation Shortcuts */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {PORTFOLIO_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl glass-surface text-slate-400 hover:text-white hover:border-[#3B82F6]/50 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl glass-surface text-slate-400 hover:text-white hover:border-[#3B82F6]/50 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={socials.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="p-2.5 rounded-xl glass-surface text-slate-400 hover:text-white hover:border-[#3B82F6]/50 transition-colors"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-medium text-slate-200 hover:text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {currentYear} Adithya Kuppannagari. All rights reserved.</p>
          <p>Built with React, TypeScript, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
