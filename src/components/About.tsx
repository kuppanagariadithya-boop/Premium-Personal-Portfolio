import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Code2, Database, Layers, Lightbulb, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const INTEREST_ICONS = [BarChart3, Layers, Lightbulb, BrainCircuit, Database, Code2];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#111827]/65 border-y border-slate-800/70">
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="space-y-12"
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
              01 / Introduction
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              {PORTFOLIO_DATA.about.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Visual Illustration / Profile Card */}
            <div className="lg:col-span-5">
              <div className="glass-card rounded-3xl p-6 space-y-5 relative overflow-hidden">
                {PORTFOLIO_DATA.profile.profileImageUrl ? (
                  <img
                    src={PORTFOLIO_DATA.profile.profileImageUrl}
                    alt={PORTFOLIO_DATA.profile.fullName}
                    className="w-full aspect-[4/3] object-cover rounded-2xl border border-slate-800"
                  />
                ) : (
                  <div className="rounded-2xl bg-[#0B1120] border border-slate-800/90 p-5 relative overflow-hidden">
                    <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-400 mb-4">
                      <span>analytics_pipeline.py</span>
                      <span className="inline-flex items-center gap-1.5 text-[#60A5FA]">
                        <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                        AI &amp; DS
                      </span>
                    </div>

                    {/* Clean Data Pipeline Illustration */}
                    <svg viewBox="0 0 360 190" className="w-full h-auto" aria-hidden="true">
                      <defs>
                        <linearGradient id="about-line" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.9" />
                        </linearGradient>
                      </defs>

                      <g stroke="#1E293B" strokeWidth="1">
                        <line x1="20" y1="45" x2="340" y2="45" />
                        <line x1="20" y1="95" x2="340" y2="95" />
                        <line x1="20" y1="145" x2="340" y2="145" />
                      </g>

                      {/* Pipeline Nodes */}
                      <rect x="22" y="68" width="84" height="54" rx="10" fill="#111827" stroke="#3B82F6" strokeOpacity="0.5" />
                      <text x="64" y="92" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        RAW DATA
                      </text>
                      <text x="64" y="108" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                        SQL &amp; Excel
                      </text>

                      <path d="M106 95 L138 95" stroke="url(#about-line)" strokeWidth="2" strokeDasharray="4 3" />

                      <rect x="138" y="68" width="84" height="54" rx="10" fill="#111827" stroke="#3B82F6" strokeOpacity="0.7" />
                      <text x="180" y="92" textAnchor="middle" fill="#60A5FA" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        ANALYSIS
                      </text>
                      <text x="180" y="108" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                        Python &amp; ML
                      </text>

                      <path d="M222 95 L254 95" stroke="url(#about-line)" strokeWidth="2" strokeDasharray="4 3" />

                      <rect x="254" y="68" width="84" height="54" rx="10" fill="#1E3A8A" fillOpacity="0.35" stroke="#60A5FA" strokeOpacity="0.85" />
                      <text x="296" y="92" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        OUTCOME
                      </text>
                      <text x="296" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                        Insights
                      </text>
                    </svg>
                  </div>
                )}

                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3 text-sm">
                    <GraduationCap className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Dhanalakshmi College of Engineering</p>
                      <p className="text-xs text-slate-400">B.Tech Artificial Intelligence &amp; Data Science</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>{PORTFOLIO_DATA.profile.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Description & Key Interests */}
            <div className="lg:col-span-7 space-y-6">
              <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {PORTFOLIO_DATA.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="space-y-3">
                <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-slate-400">
                  Key Interests &amp; Focus Areas
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {PORTFOLIO_DATA.about.keyInterests.map((interest, idx) => {
                    const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                    return (
                      <div
                        key={interest}
                        className="glass-surface rounded-xl px-4 py-3 flex items-center gap-3 hover:border-[#3B82F6]/45 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#3B82F6] shrink-0" />
                        <span className="text-xs sm:text-[13px] font-medium text-slate-200">
                          {interest}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
