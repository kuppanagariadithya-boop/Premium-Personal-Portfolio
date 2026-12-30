import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Info, Layers, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnail';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-[#111827]/65 border-y border-slate-800/70"
    >
      <div className="portfolio-container space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            03 / Featured Projects
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Selected Work &amp; Technical Builds
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Academic and applied projects spanning analytics dashboards, responsive web interfaces,
            star schema data warehousing, and Python NLP automation.
          </p>
        </div>

        {/* 2-Column Premium Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative overflow-hidden">
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProjectThumbnail type={project.thumbnailType} />
                  </div>
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono-code font-semibold bg-[#0B1120]/90 text-[#60A5FA] border border-[#3B82F6]/35 backdrop-blur-sm">
                      PROJECT {project.number}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#111827]/90 text-slate-300 border border-slate-700/80 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7 space-y-4">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

                  {/* Key Features */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-slate-400"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-800 text-xs font-mono-code text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-800/70 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-xs font-semibold text-white shadow-md shadow-[#3B82F6]/20 transition-all"
                >
                  <Layers className="w-3.5 h-3.5" />
                  View Details
                </button>

                {project.githubUrl && !project.isGithubPlaceholder ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub Repo
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    title="Editable placeholder — add repository URL in src/data/portfolioData.ts"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-[#60A5FA]" />
                    GitHub (Placeholder)
                  </button>
                )}

                {project.liveDemoUrl && !project.isDemoPlaceholder && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#60A5FA]" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Dedicated Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full glass-card rounded-2xl overflow-hidden my-8"
            >
              <div className="relative">
                <ProjectThumbnail type={selectedProject.thumbnailType} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project detail modal"
                  className="absolute top-4 right-4 p-2 rounded-xl bg-[#0B1120]/85 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono-code text-[#60A5FA]">
                    <span>PROJECT {selectedProject.number}</span>
                    <span className="text-slate-600">•</span>
                    <span>{selectedProject.category}</span>
                  </div>
                  <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-2.5">
                  <p className="font-mono-code text-xs uppercase tracking-wider text-slate-400">
                    Project Features
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-[#0B1120] border border-slate-800 text-xs font-mono-code text-[#93C5FD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(selectedProject.isGithubPlaceholder || selectedProject.isDemoPlaceholder) && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#0B1120] border border-slate-800 text-xs text-slate-400">
                    <Info className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <span>
                      Repository and live demo links for this project are editable placeholders. Add{' '}
                      <code className="text-[#60A5FA]">githubUrl</code> or{' '}
                      <code className="text-[#60A5FA]">liveDemoUrl</code> in{' '}
                      <code className="text-[#60A5FA]">src/data/portfolioData.ts</code> when
                      published.
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.githubUrl && !selectedProject.isGithubPlaceholder ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-xs font-semibold text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Open GitHub Repository
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1120] border border-dashed border-slate-700 text-xs font-medium text-slate-400">
                        <Github className="w-4 h-4 text-[#60A5FA]" />
                        GitHub Repository URL Placeholder
                      </span>
                    )}

                    {selectedProject.liveDemoUrl && !selectedProject.isDemoPlaceholder && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-semibold text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 text-[#60A5FA]" />
                        Live Demo
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
