import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, ShieldCheck, X, ExternalLink, Trophy } from 'lucide-react';
import GlassCard from './GlassCard';

const Certificates = () => {
  const [activeId, setActiveId] = useState(null);

  const certificatesData = [
    {
      id: 'cert-1',
      title: 'Fabric Data Engineer Associate (DP-700)',
      issuer: 'Microsoft Certified',
      date: 'Dec 2026',
      credId: '4C9895ECAE543B8C',
      verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/PrincePratapSIngh-6334/4C9895ECAE543B8C?sharingId',
      glow: 'purple',
      details:
        'Microsoft Certified Fabric Data Engineer Associate validating expertise in data engineering, data integration, data transformation, lakehouse architecture, and managing data solutions in Microsoft Fabric.',
    },
    {
      id: 'cert-2',
      title: 'Management Information System (ELITE — 76%)',
      issuer: 'NPTEL · IIT Kharagpur',
      date: 'Oct 2026',
      credId: 'NPTEL26MG129S950301142',
      verifyUrl: 'https://nptel.ac.in/verify/NOC-S5SM-TYD8-7HWQ7',
      glow: 'cyan',
      details:
        'Earned ELITE certification (76% consolidated score; 25/25 online assignments) in the 12-week Management Information System course offered by IIT Kharagpur via SWAYAM/NPTEL.',
    },
    {
      id: 'cert-3',
      title: 'Data Science Essentials with Python',
      issuer: 'Cisco Networking Academy',
      date: 'Oct 2026',
      credId: '85c61196-bd7a-4eb4-afd5-87db128a4529',
      verifyUrl: 'https://www.netacad.com/recognitions/verify/85c61196-bd7a-4eb4-afd5-87db128a4529',
      glow: 'purple',
      details:
        'Hands-on training in Python data analysis, data cleaning, exploratory data analysis, visualization, and core statistical workflows through Cisco Networking Academy.',
    },
    {
      id: 'cert-4',
      title: 'Introduction to Data Science',
      issuer: 'Cisco Networking Academy',
      date: 'Jun 2026',
      credId: '4055a15e-85c5-4124-a85f-eeec0eab1b76',
      verifyUrl: 'https://www.netacad.com/recognitions/verify/4055a15e-85c5-4124-a85f-eeec0eab1b76',
      glow: 'cyan',
      details:
        'Completed Cisco Networking Academy foundational program covering data analytics concepts, data lifecycle workflows, and data-driven decision making.',
    },
  ];

  const honorsData = [
    {
      title: 'Offline Round – Capture the Flag (CTF)',
      org: 'IIT Jodhpur',
      detail: 'Participated in the Offline Round of Capture the Flag (CTF) cybersecurity competition organized by IIT Jodhpur (via Unstop).',
    },
    {
      title: 'HackIndia Spark 6 @ Bellatrix 2026',
      org: 'NIT Delhi',
      detail: 'Participated in HackIndia Spark 6 hackathon hosted by National Institute of Technology (NIT), Delhi.',
    },
    {
      title: 'Power BI Bootcamp & Class Representative',
      org: 'GLA University · Apr 2026',
      detail: 'Built Sales & Global Superstore Power BI dashboards and served as Class Representative (CR) for B.Tech CSE (Data Science).',
    },
  ];

  const currentCert = certificatesData.find((c) => c.id === activeId);

  return (
    <section
      id="certificates"
      className="py-20 px-6 md:px-12 w-full max-w-5xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-14">
        <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-900 dark:text-white">
          Certifications
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-zinc-200 to-transparent dark:from-zinc-800" />
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {certificatesData.map((cert) => (
          <motion.div
            key={cert.id}
            layoutId={`card-container-${cert.id}`}
            onClick={() => setActiveId(cert.id)}
            className="cursor-pointer group h-full"
          >
            <GlassCard
              glowColor={cert.glow}
              className="h-full flex flex-col justify-between p-8 border border-zinc-200/10 dark:border-zinc-800/40 glass-card-hover"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200/10 text-primary dark:text-secondary">
                    <Award size={22} />
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                    <Calendar size={13} />
                    <span>{cert.date}</span>
                  </div>
                </div>

                <motion.h3
                  layoutId={`title-${cert.id}`}
                  className="font-display font-bold text-lg sm:text-xl text-zinc-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-secondary transition-colors duration-300"
                >
                  {cert.title}
                </motion.h3>
                <motion.p
                  layoutId={`issuer-${cert.id}`}
                  className="text-xs text-zinc-500 dark:text-zinc-400 font-medium tracking-wide uppercase"
                >
                  {cert.issuer}
                </motion.p>
              </div>

              {/* Footer with ID + Direct Verify link */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-6 mt-8 border-t border-zinc-200/10 text-[10px] text-zinc-400 dark:text-zinc-500 font-mono">
                <span className="truncate max-w-[140px]">ID: {cert.credId}</span>
                <div className="flex items-center gap-3">
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap font-semibold"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink size={10} />
                    </a>
                  )}
                  <span className="text-primary dark:text-secondary group-hover:underline inline-flex items-center gap-1 select-none whitespace-nowrap">
                    <span>Details</span>
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Hackathons & Achievements Strip */}
      <div className="mt-12 text-left">
        <div className="flex items-center space-x-3 mb-6">
          <Trophy size={18} className="text-secondary" />
          <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-white tracking-tight">
            Hackathons, Bootcamps &amp; Leadership
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {honorsData.map((honor, idx) => (
            <GlassCard
              key={idx}
              glowColor={idx % 2 === 0 ? 'purple' : 'cyan'}
              className="p-6 border border-zinc-200/10 dark:border-zinc-800/40 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary dark:text-secondary font-semibold">
                  {honor.org}
                </span>
                <h4 className="font-display font-bold text-base text-zinc-900 dark:text-white mt-1.5 mb-2">
                  {honor.title}
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                  {honor.detail}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal rendered via Portal so fixed Navbar never overlaps */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeId && currentCert && (
              <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActiveId(null)}
                  className="absolute inset-0 bg-zinc-950/85 backdrop-blur-md cursor-zoom-out"
                />

                <motion.div
                  layoutId={`card-container-${currentCert.id}`}
                  className="relative w-full max-w-2xl bg-[#0F0F11] border border-zinc-800/80 rounded-3xl p-6 md:p-10 shadow-2xl text-left overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(null)}
                    className="absolute top-6 right-6 p-2 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X size={16} />
                  </button>

                  <div className="space-y-6">
                    <div className="flex items-center space-x-2.5 text-xs text-secondary font-mono uppercase tracking-widest">
                      <ShieldCheck size={16} />
                      <span>Verified Credential</span>
                    </div>

                    <div>
                      <motion.h3
                        layoutId={`title-${currentCert.id}`}
                        className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight pr-8"
                      >
                        {currentCert.title}
                      </motion.h3>
                      <motion.p
                        layoutId={`issuer-${currentCert.id}`}
                        className="text-sm text-zinc-400 font-medium tracking-wide uppercase mt-1.5"
                      >
                        {currentCert.issuer}
                      </motion.p>
                    </div>

                    <div className="w-full bg-[#09090B] border border-zinc-900 rounded-2xl p-6 md:p-8 flex flex-col justify-between items-center text-center space-y-4 relative overflow-hidden select-none border-t-2 border-t-primary/30">
                      <div className="absolute right-[-20px] bottom-[-20px] opacity-5">
                        <Award size={180} className="text-white" />
                      </div>

                      <div className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase">
                        Certificate of Completion
                      </div>

                      <div className="space-y-1">
                        <div className="font-display text-white font-light text-base md:text-lg">
                          Prince Pratap Singh
                        </div>
                        <div className="text-[10px] font-light text-zinc-500">
                          has successfully fulfilled all requirements to be awarded the title of
                        </div>
                        <div className="text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary uppercase tracking-wider">
                          {currentCert.title}
                        </div>
                      </div>

                      <div className="flex justify-between items-end w-full pt-4 border-t border-zinc-900 text-[9px] font-mono text-zinc-500 gap-2">
                        <div className="flex flex-col items-start">
                          <span className="text-zinc-600">ISSUED</span>
                          <span className="text-zinc-400 uppercase">{currentCert.date}</span>
                        </div>

                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500/25 to-yellow-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 shrink-0">
                          <Award size={16} />
                        </div>

                        <div className="flex flex-col items-end max-w-[45%]">
                          <span className="text-zinc-600">CREDENTIAL ID</span>
                          <span className="text-zinc-400 truncate max-w-full">{currentCert.credId}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm font-light text-zinc-400 leading-relaxed pt-1">
                      {currentCert.details}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                      {currentCert.verifyUrl && (
                        <a
                          href={currentCert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveId(null)}
                        className="flex-1 py-3 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-semibold text-xs tracking-wider uppercase hover:bg-zinc-800 transition-colors cursor-pointer"
                      >
                        Close Preview
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Certificates;
