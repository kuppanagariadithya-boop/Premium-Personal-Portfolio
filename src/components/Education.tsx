import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, School } from 'lucide-react';
import { PORTFOLIO_DATA, type EducationItem } from '../data/portfolioData';

function getEducationIcon(type: EducationItem['type']) {
  switch (type) {
    case 'degree':
      return GraduationCap;
    case 'intermediate':
      return BookOpen;
    case 'school':
      return School;
  }
}

export function Education() {
  return (
    <section
      id="education"
      className="py-20 lg:py-28 bg-[#111827]/65 border-y border-slate-800/70"
    >
      <div className="portfolio-container space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            05 / Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Academic Background
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Academic progression in engineering, mathematics, and sciences.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-7 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-[#3B82F6] before:via-[#3B82F6]/35 before:to-transparent">
          {PORTFOLIO_DATA.education.map((edu, idx) => {
            const Icon = getEducationIcon(edu.type);
            return (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.07 }}
                className="relative glass-card rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[35px] top-8 h-4 w-4 rounded-full bg-[#0B1120] border-2 border-[#3B82F6] shadow-[0_0_10px_rgba(59,130,246,0.65)]"
                />

                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#60A5FA] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-slate-300">{edu.institution}</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1120] border border-slate-700/80 text-xs font-mono-code text-[#93C5FD] self-start sm:self-center shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span>{edu.duration}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
