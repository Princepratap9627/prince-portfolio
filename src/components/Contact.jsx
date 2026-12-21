import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check, Send, Calendar, ArrowUpRight } from 'lucide-react';
import GlassCard from './GlassCard';

// Custom GitHub Icon with explicit width/height so it never collapses to 0px
const Github = ({ size = 22, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Custom LinkedIn Icon with explicit width/height so it never collapses to 0px
const Linkedin = ({ size = 22, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = ({ selectedService = 'Power BI Dashboard' }) => {
  const [copied, setCopied] = useState(false);
  const [inquiryCopied, setInquiryCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: selectedService,
    message: '',
  });

  useEffect(() => {
    if (selectedService) {
      setFormState((prev) => ({ ...prev, projectType: selectedService }));
    }
  }, [selectedService]);

  const emailAddress = 'princepratap9627@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildInquiryBody = () =>
    `Hi Prince,\n\nName: ${formState.name || 'N/A'}\nEmail: ${formState.email || 'N/A'}\nInquiry Type: ${formState.projectType}\n\nProject / Role Details:\n${formState.message || 'Interested in discussing a project or internship opportunity.'}`;

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formState.projectType} - ${formState.name || 'Client'}`);
    const body = encodeURIComponent(buildInquiryBody());
    window.open(`mailto:${emailAddress}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
  };

  const handleOpenGmail = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formState.projectType} - ${formState.name || 'Client'}`);
    const body = encodeURIComponent(buildInquiryBody());
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleCopyInquiry = () => {
    navigator.clipboard.writeText(`To: ${emailAddress}\nSubject: [Portfolio Inquiry] ${formState.projectType}\n\n${buildInquiryBody()}`);
    setInquiryCopied(true);
    setTimeout(() => setInquiryCopied(false), 2000);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github size={22} />,
      url: 'https://github.com/Princepratap9627',
      glow: 'purple',
      username: '@Princepratap9627',
      actionLabel: 'View Code',
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin size={22} />,
      url: 'https://www.linkedin.com/in/princepratap9627',
      glow: 'cyan',
      username: 'in/princepratap9627',
      actionLabel: 'Connect',
    },
    {
      name: 'Book Free Call / Inquiry',
      icon: <Calendar size={22} />,
      url: `mailto:${emailAddress}?subject=${encodeURIComponent('[Free Consultation] Project / Internship Inquiry')}`,
      glow: 'purple',
      username: '15-min Freelance / Scope Call',
      actionLabel: 'Book Now',
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-12 w-full max-w-5xl mx-auto pb-32"
    >
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-14">
        <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-900 dark:text-white">
          Get in Touch
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-zinc-200 to-transparent dark:from-zinc-800" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch text-left">
        {/* LEFT SIDE: Direct Contact + Compact Client Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7"
        >
          <GlassCard
            glowColor="purple"
            className="flex flex-col justify-between h-full p-8 md:p-9 border border-zinc-200/10 dark:border-zinc-800/40 relative overflow-hidden group"
          >
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-gradient-to-br from-secondary/35 via-primary/25 to-transparent rounded-full blur-[65px] pointer-events-none group-hover:scale-110 transition-transform duration-700" />

            <div className="space-y-5 relative z-10">
              <div className="flex items-center gap-4">
                <div className="relative p-3.5 rounded-2xl bg-zinc-100/70 dark:bg-zinc-800/50 border border-zinc-200/10 dark:border-zinc-700/40 w-fit text-primary dark:text-secondary shadow-lg shadow-primary/5 flex items-center justify-center">
                  <Mail size={26} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-900 dark:text-white tracking-tight leading-tight">
                    Let&apos;s Build Something Together
                  </h3>
                  <p className="text-xs sm:text-sm font-light text-zinc-500 dark:text-zinc-400 mt-1">
                    Open to Data Engineering, ML &amp; Full-Stack Internships as well as Freelance Dashboard &amp; MVP Projects.
                  </p>
                </div>
              </div>

              {/* Compact Client / Recruiter Inquiry Form */}
              <form onSubmit={handleInquirySubmit} className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/70 border border-zinc-200/40 dark:border-zinc-800 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-primary dark:focus:border-secondary"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/70 border border-zinc-200/40 dark:border-zinc-800 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-primary dark:focus:border-secondary"
                  />
                </div>

                <select
                  aria-label="Project Type"
                  value={formState.projectType}
                  onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/70 border border-zinc-200/40 dark:border-zinc-800 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-primary dark:focus:border-secondary"
                >
                  <option value="Power BI Dashboard">Power BI Dashboard &amp; Analytics</option>
                  <option value="Web App MVP">Full-Stack Web App / SaaS MVP</option>
                  <option value="ML / Python Automation">ML API / Python Automation</option>
                  <option value="Paid Internship">Paid Internship Opportunity</option>
                </select>

                <textarea
                  rows={3}
                  required
                  placeholder="Tell me briefly about your project, timeline, or role..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/70 border border-zinc-200/40 dark:border-zinc-800 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-primary dark:focus:border-secondary resize-none"
                />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-xs tracking-wider uppercase shadow-lg shadow-primary/20 hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <Send size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenGmail}
                    className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-zinc-200/50 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-primary/50 hover:text-primary dark:hover:border-secondary/50 dark:hover:text-secondary transition-colors cursor-pointer"
                  >
                    <Mail size={13} />
                    <span>Open Gmail</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-zinc-200/50 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    {inquiryCopied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    <span>{inquiryCopied ? 'Inquiry Copied' : 'Copy Message'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Direct Email Copy Bar */}
            <div className="mt-6 pt-5 border-t border-zinc-200/10 relative z-10">
              <label className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-2">
                Direct Email
              </label>

              <div className="flex items-center justify-between p-1.5 rounded-2xl bg-zinc-200/40 dark:bg-zinc-950/60 border border-zinc-200/10">
                <a
                  href={`mailto:${emailAddress}`}
                  className="text-xs md:text-sm font-medium font-mono text-zinc-800 dark:text-zinc-300 pl-3.5 truncate hover:text-primary dark:hover:text-secondary transition-colors"
                >
                  {emailAddress}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="relative flex items-center justify-center p-2.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90 transition-opacity cursor-pointer shadow-md select-none shrink-0"
                  aria-label="Copy email address"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div
                        key="copied"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center space-x-1 text-[11px] font-semibold tracking-wider uppercase px-1"
                      >
                        <Check size={14} />
                        <span className="hidden sm:inline">Copied</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center space-x-1 text-[11px] font-semibold tracking-wider uppercase px-1"
                      >
                        <Copy size={14} />
                        <span className="hidden sm:inline">Copy</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* RIGHT SIDE: GitHub, LinkedIn, Book Free Call cards */}
        <div className="md:col-span-5 flex flex-col justify-between space-y-5">
          {socialLinks.map((social, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="flex-1"
            >
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full cursor-pointer select-none group"
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -3 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className="h-full"
                >
                  <GlassCard
                    glowColor={social.glow}
                    className="h-full flex flex-col justify-between p-6 border border-zinc-200/10 dark:border-zinc-800/40 hover:border-primary/30 dark:hover:border-secondary/30 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 rounded-2xl bg-zinc-200/60 dark:bg-zinc-800/70 border border-zinc-300/40 dark:border-zinc-700/50 text-zinc-900 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors duration-300 flex items-center justify-center">
                        {social.icon}
                      </div>
                      <span className="text-[10px] font-mono font-semibold tracking-widest text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors uppercase inline-flex items-center gap-1">
                        <span>{social.actionLabel}</span>
                        <ArrowUpRight size={11} />
                      </span>
                    </div>

                    <div className="mt-5">
                      <h4 className="font-display font-bold text-base text-zinc-900 dark:text-white">
                        {social.name}
                      </h4>
                      <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                        {social.username}
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer copyright */}
      <div className="text-center mt-20 text-[10px] font-mono text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Prince Pratap Singh &bull; Created with React &amp; Tailwind
      </div>
    </section>
  );
};

export default Contact;
