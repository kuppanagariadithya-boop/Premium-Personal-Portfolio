import { motion } from 'framer-motion';
import {
  BarChart3,
  Code2,
  Database,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  Github,
  Globe,
  Laptop,
  Lightbulb,
  Palette,
  PieChart,
  SearchCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_DATA, type SkillGroupItem } from '../data/portfolioData';

const CATEGORY_ICONS: Record<SkillGroupItem['iconKey'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  chart: BarChart3,
  database: Database,
  wrench: Wrench,
};

function getSkillIcon(skill: string) {
  switch (skill) {
    case 'Python':
    case 'Java':
      return Terminal;
    case 'HTML':
    case 'CSS':
      return FileCode2;
    case 'Exploratory Data Analysis':
      return SearchCheck;
    case 'Data Visualization':
      return PieChart;
    case 'Business Insights':
      return Lightbulb;
    case 'SQL':
      return Database;
    case 'Git':
      return GitBranch;
    case 'GitHub':
      return Github;
    case 'Visual Studio Code':
      return Laptop;
    case 'Canva':
      return Palette;
    case 'MS Excel':
      return FileSpreadsheet;
    case 'Power BI':
      return BarChart3;
    default:
      return Code2;
  }
}

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 bg-[#0B1120]">
      <div className="portfolio-container space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            04 / Technical Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Technical Stack &amp; Analytical Capabilities
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Core programming languages, data analytics competencies, database skills, and tools
            used across internships and academic projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.skillGroups.map((group, idx) => {
            const CategoryIcon = CATEGORY_ICONS[group.iconKey];
            return (
              <motion.article
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.05 }}
                className={`glass-card rounded-2xl p-6 space-y-4 ${
                  group.category === 'Tools & Platforms' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#60A5FA] shrink-0">
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{group.category}</h3>
                    <p className="text-xs text-slate-400">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {group.skills.map((skill) => {
                    const SkillIcon = getSkillIcon(skill);
                    return (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1120] border border-slate-800 text-xs sm:text-[13px] font-medium text-slate-200 hover:border-[#3B82F6]/50 hover:text-white transition-colors"
                      >
                        <SkillIcon className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
