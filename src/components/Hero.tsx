import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { LeetCodeIcon } from './SocialIcons';

export function Hero() {
  const focusTopics = PORTFOLIO_DATA.profile.animatedFocus;
  const [focusIndex, setFocusIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % focusTopics.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [focusTopics.length]);

  const { socials } = PORTFOLIO_DATA.profile;

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#0B1120]"
    >
      {/* Subtle Architectural Grid & Ambient Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 subtle-grid opacity-70" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#3B82F6]/18 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute top-1/3 -right-28 h-[26rem] w-[26rem] rounded-full bg-[#2563EB]/14 blur-[130px]"
      />

      <div className="relative z-10 portfolio-container flex-1 flex items-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-surface text-xs font-mono-code tracking-widest text-[#60A5FA]">
              <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>{PORTFOLIO_DATA.profile.greeting}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.12]">
                {PORTFOLIO_DATA.profile.fullName}
                <span className="text-[#3B82F6]">.</span>
              </h1>

              <p className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed">
                {PORTFOLIO_DATA.profile.headline}
              </p>

              {/* Animated Focus Switcher */}
              <div className="flex items-center gap-2.5 pt-1 text-sm sm:text-base">
                <span className="text-slate-400 font-medium">Focused on</span>
                <div className="relative h-7 min-w-[190px] overflow-hidden flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={focusTopics[focusIndex]}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="font-mono-code font-semibold text-[#60A5FA]"
                    >
                      {focusTopics[focusIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-base sm:text-[17px] leading-relaxed max-w-2xl">
              {PORTFOLIO_DATA.profile.description}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/25 transition-all hover:-translate-y-0.5"
              >
                Explore My Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PORTFOLIO_DATA.profile.resumeUrl}
                download={PORTFOLIO_DATA.profile.resumeFileName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-surface hover:border-[#3B82F6]/50 hover:bg-[#111827] text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-[#60A5FA]" />
                Download Resume
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-surface text-xs font-medium text-slate-300 hover:text-white hover:border-[#3B82F6]/50 transition-all hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4 text-[#60A5FA]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-surface text-xs font-medium text-slate-300 hover:text-white hover:border-[#3B82F6]/50 transition-all hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4 text-[#60A5FA]" />
                <span>GitHub</span>
              </a>

              <a
                href={socials.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                title={
                  socials.leetcode.isPlaceholder
                    ? 'LeetCode Placeholder — update your profile URL in src/data/portfolioData.ts'
                    : 'LeetCode Profile'
                }
                aria-label="LeetCode Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-surface text-xs font-medium text-slate-300 hover:text-white hover:border-[#3B82F6]/50 transition-all hover:-translate-y-0.5"
              >
                <LeetCodeIcon className="w-4 h-4 text-[#60A5FA]" />
                <span>LeetCode</span>
              </a>

              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 ml-1">
                <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                {PORTFOLIO_DATA.profile.location}
              </span>
            </div>
          </motion.div>

          {/* Right Profile Image Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#3B82F6]/30 via-transparent to-[#60A5FA]/20 blur-xl"
              />
              <div className="relative glass-card rounded-3xl p-5 sm:p-6 space-y-5">
                {PORTFOLIO_DATA.profile.profileImageUrl ? (
                  <img
                    src={PORTFOLIO_DATA.profile.profileImageUrl}
                    alt={PORTFOLIO_DATA.profile.fullName}
                    className="w-full aspect-square object-cover rounded-2xl border border-slate-700/70"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label="Professional profile image placeholder for Adithya Kuppannagari"
                    className="w-full aspect-square rounded-2xl bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B1120] border border-[#3B82F6]/25 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden"
                  >
                    <div className="absolute inset-0 dot-grid opacity-45" />
                    <div className="relative z-10 h-24 w-24 rounded-2xl bg-[#3B82F6]/12 border border-[#3B82F6]/40 flex items-center justify-center mb-4 shadow-inner">
                      <span className="font-display text-3xl font-extrabold text-white tracking-tight">
                        AK<span className="text-[#3B82F6]">.</span>
                      </span>
                    </div>
                    <p className="relative z-10 font-display text-lg font-bold text-white">
                      {PORTFOLIO_DATA.profile.fullName}
                    </p>
                    <p className="relative z-10 text-xs text-[#60A5FA] mt-1">
                      B.Tech AI &amp; Data Science
                    </p>
                    <span className="relative z-10 mt-4 px-3 py-1 rounded-full bg-[#0B1120]/80 border border-slate-700/80 text-[11px] font-mono-code text-slate-400">
                      Profile Image Placeholder
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#0B1120]/85 border border-slate-800/90 p-3">
                    <p className="text-slate-400">Specialization</p>
                    <p className="font-semibold text-white mt-0.5">AI &amp; Data Science</p>
                  </div>
                  <div className="rounded-xl bg-[#0B1120]/85 border border-slate-800/90 p-3">
                    <p className="text-slate-400">Core Tools</p>
                    <p className="font-semibold text-white mt-0.5">Python • SQL • ML</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-10 flex justify-center">
        <motion.a
          href="#about"
          aria-label="Scroll to About Me section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="inline-flex flex-col items-center gap-2 text-[11px] font-mono-code uppercase tracking-[0.22em] text-slate-400 hover:text-white transition-colors"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="p-1.5 rounded-full border border-slate-700/80 bg-[#111827]/70"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#3B82F6]" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
