import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Info, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { LeetCodeIcon } from './SocialIcons';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validatedReady, setValidatedReady] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const { profile, contact } = PORTFOLIO_DATA;

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setValidatedReady(false);
      return;
    }

    setErrors({});
    setValidatedReady(true);
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`)}`;

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#111827]/65 border-t border-slate-800/70"
    >
      <div className="portfolio-container space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl space-y-3"
        >
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            07 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {contact.heading}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">{contact.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-5">
              {/* Email */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#60A5FA] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-white hover:text-[#60A5FA] transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg glass-surface text-slate-300 hover:text-white shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#60A5FA] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-white hover:text-[#60A5FA] transition-colors"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg glass-surface text-slate-300 hover:text-white shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#60A5FA] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-semibold text-white">{profile.location}</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <p className="text-xs font-mono-code uppercase tracking-wider text-slate-400">
                  Profiles
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={profile.socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-medium text-slate-200 hover:text-white transition-all hover:-translate-y-0.5"
                  >
                    <Linkedin className="w-4 h-4 text-[#60A5FA]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={profile.socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-medium text-slate-200 hover:text-white transition-all hover:-translate-y-0.5"
                  >
                    <Github className="w-4 h-4 text-[#60A5FA]" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={profile.socials.leetcode.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={
                      profile.socials.leetcode.isPlaceholder
                        ? 'LeetCode Placeholder — add your handle in src/data/portfolioData.ts'
                        : 'LeetCode'
                    }
                    className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-medium text-slate-200 hover:text-white transition-all hover:-translate-y-0.5"
                  >
                    <LeetCodeIcon className="w-4 h-4 text-[#60A5FA]" />
                    <span>LeetCode</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8"
          >
            {validatedReady ? (
              <div className="py-6 space-y-5 text-center">
                <div className="mx-auto h-12 w-12 rounded-2xl bg-[#3B82F6]/15 border border-[#3B82F6]/40 flex items-center justify-center text-[#60A5FA]">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-bold text-white">
                    Message Validated &amp; Ready to Send
                  </h3>
                  <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                    Your inquiry has been validated. Because this site is a static portfolio without
                    a configured email backend, click below to open your email app pre-filled to{' '}
                    <strong className="text-white">{profile.email}</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-xs font-semibold text-white shadow-lg shadow-[#3B82F6]/20 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setValidatedReady(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="px-5 py-3 rounded-xl glass-surface hover:border-[#3B82F6]/50 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium text-slate-300">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Your full name"
                      className="w-full bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] transition-colors"
                    />
                    {errors.name && <p className="text-xs text-rose-400">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium text-slate-300">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="you@example.com"
                      className="w-full bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] transition-colors"
                    />
                    {errors.email && <p className="text-xs text-rose-400">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-medium text-slate-300">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: '' }));
                    }}
                    placeholder="Data Analyst / ML Internship Opportunity"
                    className="w-full bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] transition-colors"
                  />
                  {errors.subject && <p className="text-xs text-rose-400">{errors.subject}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-slate-300">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] transition-colors"
                  />
                  {errors.message && <p className="text-xs text-rose-400">{errors.message}</p>}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/20 transition-all hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Message
                  </button>

                  <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Info className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                    <span>Validates locally and opens your email client.</span>
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
