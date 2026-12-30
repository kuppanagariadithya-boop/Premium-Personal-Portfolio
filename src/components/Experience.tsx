import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-[#0B1120]">
      <div className="portfolio-container space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            02 / Work Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Internship Experience
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Practical experience applying Python, MS Excel, exploratory data analysis, and machine
            learning workflows to real-world datasets.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#3B82F6] before:via-[#3B82F6]/40 before:to-transparent">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.08 }}
              className="relative glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[35px] top-8 h-4 w-4 rounded-full bg-[#0B1120] border-2 border-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.75)]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-[#60A5FA] text-xs font-semibold">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{exp.position}</h3>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1120] border border-slate-700/80 text-xs font-mono-code text-slate-300 self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-800 text-xs font-mono-code text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
