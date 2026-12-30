import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Eye, FileImage, Info, X } from 'lucide-react';
import { PORTFOLIO_DATA, type CertificationItem } from '../data/portfolioData';

export function Certifications() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section id="certifications" className="py-20 lg:py-28 bg-[#0B1120]">
      <div className="portfolio-container space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            06 / Certifications
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Certifications &amp; Training
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Completed certifications in databases, data analytics, and dimensional data modeling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: idx * 0.05 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              {/* Certificate Image Placeholder / Preview */}
              <div className="relative aspect-[16/9] bg-[#0B1120] border-b border-slate-800/80 overflow-hidden">
                {cert.certificateImageUrl ? (
                  <img
                    src={cert.certificateImageUrl}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative dot-grid">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#111827]/90" />
                    <div className="relative z-10 h-12 w-12 rounded-2xl bg-[#111827] border border-[#3B82F6]/40 flex items-center justify-center text-[#60A5FA] mb-3">
                      <FileImage className="w-5 h-5" />
                    </div>
                    <p className="relative z-10 text-xs font-mono-code uppercase tracking-wider text-slate-300">
                      Certificate Image Placeholder
                    </p>
                    <p className="relative z-10 text-[11px] text-slate-500 mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                    {cert.title}
                  </h3>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827] hover:bg-[#3B82F6] border border-slate-700/80 hover:border-[#3B82F6] text-xs font-semibold text-white transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Certificate
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full glass-card rounded-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                <div>
                  <p className="text-xs font-mono-code text-[#60A5FA]">{activeCert.issuer}</p>
                  <h3 id="cert-modal-title" className="font-display text-lg font-bold text-white">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate modal"
                  className="p-2 rounded-xl bg-[#0B1120] border border-slate-700 text-slate-300 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {activeCert.certificateImageUrl ? (
                  <img
                    src={activeCert.certificateImageUrl}
                    alt={`${activeCert.title} certificate`}
                    className="w-full rounded-xl border border-slate-800"
                  />
                ) : (
                  <div className="aspect-[16/10] rounded-xl bg-[#0B1120] border border-dashed border-slate-700 flex flex-col items-center justify-center p-6 text-center dot-grid">
                    <Award className="w-10 h-10 text-[#3B82F6] mb-3" />
                    <p className="font-display text-base font-bold text-white">
                      {activeCert.title}
                    </p>
                    <p className="text-xs text-[#60A5FA] mt-1">{activeCert.issuer}</p>
                    <span className="mt-4 px-3 py-1 rounded-full bg-[#111827] border border-slate-700 text-[11px] font-mono-code text-slate-400">
                      Certificate Image Placeholder
                    </span>
                  </div>
                )}

                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#0B1120] border border-slate-800 text-xs text-slate-400">
                  <Info className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <span>
                    To display the official certificate scan or credential link, set{' '}
                    <code className="text-[#60A5FA]">certificateImageUrl</code> or{' '}
                    <code className="text-[#60A5FA]">verificationUrl</code> in{' '}
                    <code className="text-[#60A5FA]">src/data/portfolioData.ts</code>.
                  </span>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  {activeCert.verificationUrl && (
                    <a
                      href={activeCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-xs font-semibold text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Verify Credential
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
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
