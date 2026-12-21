import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Terminal, Wallet, Shield, TrendingDown, BarChart3, Gamepad2, Code2, X, Eye, Database } from 'lucide-react';
import GlassCard from './GlassCard';

// Custom GitHub Icon compatible with Lucide specs
const Github = ({ size = 14, className = '' }) => (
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

// Interactive Tilt Container wrapper using React mouse listeners
const TiltCard = ({ children, className = '', glowColor = '' }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    const rotateX = -(mouseY / (height / 2)) * 10;
    const rotateY = (mouseX / (width / 2)) * 10;

    setCoords({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setCoords({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
        transition: 'transform 0.15s ease-out',
      }}
      className="h-full"
    >
      <GlassCard glowColor={glowColor} className={`h-full flex flex-col justify-between p-8 border border-zinc-200/10 dark:border-zinc-800/40 ${className}`}>
        {children}
      </GlassCard>
    </div>
  );
};

const Projects = () => {
  const [previewModal, setPreviewModal] = useState(null);

  const projectsData = [
    {
      title: 'Fabric Medallion Retail ETL & BI Lakehouse',
      status: 'DP-700',
      fullSpan: true,
      description: 'End-to-end Bronze → Silver (Quarantine & Dedup) → Gold Star Schema ETL pipeline in Python & SQL with a reference Microsoft Fabric PySpark notebook and Power BI DAX library.',
      tech: ['Microsoft Fabric', 'Python', 'SQL', 'PySpark', 'Star Schema', 'Power BI', 'DAX'],
      githubUrl: 'https://github.com/Princepratap9627/fabric-medallion-retail-etl',
      previewImage: '/previews/medallion-overview.png',
      previewLabel: 'Pipeline Chart',
      previewCaption: 'Medallion Retail Lakehouse: 1,220 Bronze rows -> 5 Quarantined + 15 Deduped -> 1,200 Gold Fact rows (INR 247.10L Revenue, 29.91% Margin).',
      glow: 'cyan',
      icon: <Database className="text-secondary" size={22} />,
      badgeColor: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
      visual: (
        <div className="w-full min-h-32 sm:h-32 bg-zinc-950/75 dark:bg-black/55 rounded-xl p-4 flex flex-col justify-between gap-2.5 sm:gap-0 border border-zinc-200/5 dark:border-zinc-800/30 overflow-hidden text-[10px] font-mono text-left select-none">
          <div className="flex flex-wrap justify-between items-center gap-1 border-b border-zinc-800 pb-1.5">
            <span className="text-secondary font-bold uppercase tracking-wider">MEDALLION ARCHITECTURE · STAR SCHEMA</span>
            <span className="text-emerald-400">0 ORPHAN FKs</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-1 text-center">
            <div className="rounded-lg bg-zinc-900/90 border border-zinc-800 px-2 py-1.5">
              <div className="text-[9px] text-zinc-400">BRONZE</div>
              <div className="text-xs font-bold text-violet-400">1,220</div>
            </div>
            <div className="rounded-lg bg-zinc-900/90 border border-zinc-800 px-2 py-1.5">
              <div className="text-[9px] text-zinc-400">QUARANTINED</div>
              <div className="text-xs font-bold text-rose-400">5 Dirty</div>
            </div>
            <div className="rounded-lg bg-zinc-900/90 border border-zinc-800 px-2 py-1.5">
              <div className="text-[9px] text-zinc-400">DEDUPED</div>
              <div className="text-xs font-bold text-amber-400">15 Dups</div>
            </div>
            <div className="rounded-lg bg-zinc-900/90 border border-zinc-800 px-2 py-1.5">
              <div className="text-[9px] text-zinc-400">GOLD FACT</div>
              <div className="text-xs font-bold text-emerald-400">1,200</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Employee Attrition Risk Analysis',
      status: 'LIVE',
      description: 'End-to-end ML pipeline and Flask REST dashboard trained on the IBM HR Analytics dataset (1,470 records) with salary-aware feature engineering and risk driver explanations.',
      tech: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'],
      liveUrl: 'https://employee-attrition-risk-analysis-edqv.onrender.com/',
      githubUrl: 'https://github.com/Princepratap9627/employee-attrition-risk-analysis',
      previewImage: '/previews/attrition-eda.png',
      previewCaption: 'IBM HR Analytics EDA: Attrition distribution across Job Roles (Render free-tier instances may take ~30s on cold start).',
      glow: 'purple',
      icon: <TrendingDown className="text-primary" size={22} />,
      badgeColor: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      visual: (
        <div className="w-full h-32 bg-zinc-950/70 dark:bg-black/50 rounded-xl p-3.5 flex flex-col justify-between border border-zinc-200/5 dark:border-zinc-800/30 overflow-hidden text-[10px] font-mono text-zinc-300">
          <div className="flex justify-between items-center pb-1.5 border-b border-zinc-800">
            <span className="text-zinc-400">MODEL METRICS</span>
            <span className="text-primary dark:text-secondary font-bold">ACCURACY: 84.4%</span>
          </div>
          <div className="flex items-end justify-between h-12 pt-1.5 gap-1">
            {[35, 48, 25, 62, 50, 75, 40, 85, 30, 45, 60, 52].map((val, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end">
                <div
                  className="w-full max-w-[10px] bg-gradient-to-t from-primary/60 to-secondary rounded-t-sm"
                  style={{ height: `${val}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[9px] text-zinc-400">
            <span>LOGISTIC REG</span>
            <span>GRAD BOOST</span>
            <span>RANDOM FOREST</span>
          </div>
        </div>
      ),
    },
    {
      title: 'RAKSHAK – Enterprise EDR Platform',
      status: 'COMPLETED',
      description: 'Enterprise Endpoint Detection and Response (EDR) platform designed as a SOC dashboard for threat logging, intrusion detection, and real-time host telemetry auditing.',
      tech: ['Python', 'Flask', 'SQLite', 'Scapy', 'JavaScript'],
      githubUrl: 'https://github.com/Princepratap9627/RAKSHAK-EDR',
      previewImage: '/previews/rakshak-soc.png',
      previewLabel: 'Preview SOC',
      previewCaption: 'RAKSHAK-EDR Security Operations Center HUD: Real-time Threat Log Database, RBAC access control, host telemetry, and AI risk assessment.',
      glow: 'cyan',
      icon: <Shield className="text-secondary" size={22} />,
      badgeColor: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      visual: (
        <div className="w-full h-32 bg-zinc-950/80 dark:bg-black/60 rounded-xl p-4 flex flex-col border border-zinc-200/5 dark:border-zinc-800/30 overflow-hidden text-[9px] font-mono text-left space-y-1 select-none">
          <div className="flex items-center space-x-1.5 text-zinc-400 border-b border-zinc-800 pb-1 mb-1">
            <Terminal size={10} />
            <span>RAKSHAK_SOC_AGENT - TELEMETRY</span>
          </div>
          <div className="text-emerald-400">[OK] Multi-role RBAC session initialized.</div>
          <div className="text-zinc-300">[INF] Scapy packet monitor active...</div>
          <div className="text-zinc-400">[INF] Host CPU / RAM / Disk telemetry synced</div>
          <div className="text-red-400">[WRN] Port scan &amp; ARP probe flagged.</div>
        </div>
      ),
    },
    {
      title: 'FINORA – Finance & Budgeting Dashboard',
      status: 'LIVE',
      description: 'Multi-user personal finance and reconciliation app (INR) with Supabase Auth, PostgreSQL RLS, budgets, goals, udhaar tracker, and receipt OCR.',
      tech: ['React', 'Vite', 'Tailwind', 'Supabase', 'Recharts', 'Tesseract.js'],
      liveUrl: 'https://finora-personal-budgeting-dashboard.vercel.app/',
      githubUrl: 'https://github.com/Princepratap9627/FINORA-Personal-Budgeting-Dashboard',
      previewImage: '/previews/finora-live.png',
      previewCaption: 'FINORA live Overview dashboard on Vercel with 1-click Live Demo, Supabase Auth, and PostgreSQL Row Level Security.',
      glow: 'purple',
      icon: <Wallet className="text-primary" size={22} />,
      badgeColor: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      visual: (
        <div className="w-full h-32 bg-zinc-950/75 dark:bg-black/50 rounded-xl p-4 flex flex-col justify-between border border-zinc-200/5 dark:border-zinc-800/30 overflow-hidden text-[9px] font-mono text-left select-none">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="text-secondary font-bold uppercase tracking-wider">FINORA · INR LEDGER</span>
            <span className="text-emerald-400">RLS ACTIVE</span>
          </div>
          <div className="flex flex-col space-y-2 py-1.5">
            <div className="flex justify-between bg-zinc-800/70 rounded-lg px-2.5 py-1.5 text-zinc-200">
              <span>Safe-to-Spend</span>
              <span className="text-emerald-400 font-bold">₹14,250</span>
            </div>
            <div className="flex justify-between bg-primary/20 rounded-lg px-2.5 py-1.5 text-zinc-200 border border-primary/25">
              <span>OCR Receipt Match</span>
              <span className="text-secondary">VERIFIED</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Power BI Sales & Superstore Analytics',
      status: 'SHOWCASE',
      description: 'Interactive Power BI dashboards built during GLA University Bootcamp analyzing profit margins, regional performance, and customer segments across Global Superstore datasets.',
      tech: ['Power BI', 'DAX', 'Data Modeling', 'Data Visualization'],
      showcaseUrl: 'https://github.com/Princepratap9627/fabric-medallion-retail-etl/tree/main/powerbi',
      showcaseLabel: 'DAX & Repo',
      previewImage: '/previews/powerbi-superstore.jpg',
      previewCaption: 'Global Superstore Power BI Dashboard — Market & Category Profit Breakdown (GLA University Bootcamp).',
      glow: 'cyan',
      icon: <BarChart3 className="text-secondary" size={22} />,
      badgeColor: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
      visual: (
        <div className="w-full h-32 bg-zinc-950/75 dark:bg-black/50 rounded-xl p-4 flex flex-col justify-between border border-zinc-200/5 dark:border-zinc-800/30 overflow-hidden text-[9px] font-mono text-left select-none">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
            <span className="text-secondary font-bold uppercase tracking-wider">GLOBAL SUPERSTORE BI</span>
            <span className="text-zinc-400">PROFIT BY MARKET</span>
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-2">
              <span className="w-16 text-zinc-300">Europe</span>
              <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-secondary w-[76%]" />
              </div>
              <span className="text-zinc-200">30.6%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-zinc-300">Asia Pac</span>
              <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-secondary w-[68%]" />
              </div>
              <span className="text-zinc-200">27.5%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-zinc-300">USCA</span>
              <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-secondary w-[52%]" />
              </div>
              <span className="text-zinc-200">20.7%</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardReveal = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-12 w-full max-w-5xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-14">
        <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-900 dark:text-white">
          Featured Projects
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-zinc-200 to-transparent dark:from-zinc-800" />
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
      >
        {projectsData.map((project, idx) => (
          <motion.div key={idx} variants={cardReveal} className={project.fullSpan ? 'md:col-span-2' : ''}>
            <TiltCard glowColor={project.glow}>
              <div>
                {/* Header Icon + Status */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200/10">
                    {project.icon}
                  </div>
                  <span className={`text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full border whitespace-nowrap ${project.badgeColor}`}>
                    {project.status}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-900 dark:text-white mb-3 tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm font-light text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed min-h-[72px]">
                  {project.description}
                </p>

                {/* Interactive visual module */}
                <div className="mb-6">
                  {project.visual}
                </div>
              </div>

              <div>
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/5 text-zinc-500 dark:text-zinc-400 uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-zinc-200/10">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-900 dark:text-white hover:text-primary dark:hover:text-secondary transition-colors group cursor-pointer whitespace-nowrap"
                    >
                      <ExternalLink size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.previewImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewModal(project)}
                      className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:text-primary dark:hover:text-secondary transition-colors group cursor-pointer whitespace-nowrap"
                    >
                      <Eye size={14} className="shrink-0" />
                      <span>{project.previewLabel || (project.showcaseUrl ? 'Preview Report' : project.title.startsWith('FINORA') ? 'Preview App' : 'EDA Chart')}</span>
                    </button>
                  )}

                  {project.showcaseUrl && (
                    <a
                      href={project.showcaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors group cursor-pointer ml-auto whitespace-nowrap"
                    >
                      <ExternalLink size={14} className="shrink-0" />
                      <span>{project.showcaseLabel || 'View Showcase'}</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors group cursor-pointer ml-auto whitespace-nowrap"
                    >
                      <Github size={14} className="group-hover:rotate-12 transition-transform shrink-0" />
                      <span>GitHub Code</span>
                    </a>
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Repositories Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-left">
        <a
          href="https://princepratap9627.github.io/2D-Car-Driving-Game/"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <GlassCard className="p-5 pr-8 border border-zinc-200/10 dark:border-zinc-800/40 flex items-center justify-between gap-4 hover:border-secondary/40 transition-colors">
            <div className="flex items-center space-x-3.5 min-w-0">
              <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/50 text-secondary shrink-0">
                <Gamepad2 size={18} />
              </div>
              <div className="min-w-0">
                <h4 className="font-display font-bold text-sm text-zinc-900 dark:text-white group-hover:text-secondary transition-colors">
                  2D Car Driving Game
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Browser arcade dodging game (HTML5, CSS3, JS) &bull; Live on GitHub Pages
                </p>
              </div>
            </div>
            <ExternalLink size={14} className="text-zinc-400 group-hover:text-secondary transition-colors shrink-0" />
          </GlassCard>
        </a>

        <a
          href="https://github.com/Princepratap9627/dsa-practice"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <GlassCard className="p-5 pr-8 border border-zinc-200/10 dark:border-zinc-800/40 flex items-center justify-between gap-4 hover:border-primary/40 transition-colors">
            <div className="flex items-center space-x-3.5 min-w-0">
              <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/50 text-primary shrink-0">
                <Code2 size={18} />
              </div>
              <div className="min-w-0">
                <h4 className="font-display font-bold text-sm text-zinc-900 dark:text-white group-hover:text-primary transition-colors">
                  DSA Practice (Java)
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  30 compiled solutions across Arrays, Searching, Sorting, Stacks, Strings &amp; Binary Trees
                </p>
              </div>
            </div>
            <ExternalLink size={14} className="text-zinc-400 group-hover:text-primary transition-colors shrink-0" />
          </GlassCard>
        </a>
      </div>

      {/* Preview Modal via Portal so Navbar never overlaps */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {previewModal && (
              <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setPreviewModal(null)}
                  className="absolute inset-0 bg-zinc-950/85 backdrop-blur-md cursor-zoom-out"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative w-full max-w-3xl bg-[#0F0F11] border border-zinc-800 rounded-3xl p-5 md:p-7 shadow-2xl z-10 text-left"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewModal(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close preview"
                  >
                    <X size={16} />
                  </button>
                  <h3 className="font-display font-bold text-lg md:text-xl text-white pr-10 mb-2">
                    {previewModal.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mb-4">{previewModal.previewCaption}</p>
                  <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-black">
                    <img
                      src={previewModal.previewImage}
                      alt={previewModal.title}
                      className="w-full max-h-[65vh] object-contain mx-auto"
                    />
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

export default Projects;
