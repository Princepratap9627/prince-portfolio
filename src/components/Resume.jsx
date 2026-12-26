import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText, GraduationCap, Code, Shield, Award, Briefcase, ExternalLink } from 'lucide-react';
import GlassCard from './GlassCard';

const Resume = () => {
  const resumeDetails = {
    name: 'PRINCE PRATAP SINGH',
    title: 'B.Tech CSE (Data Science) | Microsoft DP-700 Certified',
    email: 'princepratap9627@gmail.com',
    location: 'Uttar Pradesh, India',
    summary:
      'Third-year B.Tech CSE (Data Science) undergraduate at GLA University and Microsoft Certified: Fabric Data Engineer Associate (DP-700). Experienced in building data-driven full-stack applications (React, Supabase, Flask), end-to-end machine learning pipelines, Power BI dashboards, and cybersecurity monitoring tools.',
    education: {
      degree: 'GLA University, Mathura — B.Tech CSE (Data Science)',
      duration: 'Aug 2024 – Jun 2028',
      status: 'Class Representative (CR), B.Tech CSE (Data Science)',
      coursework: 'Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks',
    },
    skills: [
      { category: 'Languages', items: 'Python, Java, SQL, JavaScript (ES6+)' },
      { category: 'Data, BI & ML', items: 'Microsoft Fabric, Power BI, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, Recharts' },
      { category: 'Web & Backend', items: 'React.js, Vite, Tailwind CSS, Flask, Node.js, Express.js, HTML5, CSS3' },
      { category: 'DB & Security', items: 'Supabase (Auth & RLS), PostgreSQL, SQLite, MongoDB, Scapy, Packet Analysis, RBAC, Git' },
    ],
    projects: [
      {
        title: 'FINORA – Personal Budgeting & Reconciliation (Live App)',
        tech: 'React, Vite, Tailwind, Supabase',
        url: 'https://finora-personal-budgeting-dashboard.vercel.app/',
        points: [
          'Multi-user INR finance app backed by Supabase Auth and PostgreSQL Row Level Security (RLS).',
          'Rule-based merchant categorization, duplicate flagging, Tesseract.js receipt OCR, savings goals & Udhaar ledger.',
        ],
      },
      {
        title: 'Employee Attrition Risk Analysis (Live App)',
        tech: 'Python, Flask, Scikit-learn',
        url: 'https://employee-attrition-risk-analysis-edqv.onrender.com/',
        points: [
          'Analyzed IBM HR Analytics dataset (1,470 records) with EDA and salary-aware peer-benchmark feature engineering.',
          'Compared Logistic Regression (84.4% acc), Gradient Boosting (83.7%), and Random Forest via a Flask REST dashboard.',
        ],
      },
      {
        title: 'RAKSHAK-EDR – Enterprise Endpoint Detection & Response',
        tech: 'Python, Flask, Scapy, SQLite',
        url: 'https://github.com/Princepratap9627/RAKSHAK-EDR',
        points: [
          'SOC dashboard with multi-role RBAC (SOC Admin, Analyst, Cisco Engineer, Viewer), psutil host telemetry & CSV export.',
        ],
      },
      {
        title: 'Fabric Medallion Retail ETL & Power BI Analytics',
        tech: 'Python, SQL, PySpark, Power BI, DAX',
        url: 'https://github.com/Princepratap9627/fabric-medallion-retail-etl',
        points: [
          'Built Bronze-to-Silver quarantine/dedup & Gold Star Schema ETL (1,200 fact rows), T-SQL window analytics & DAX measures alongside 35 Java DSA solutions.',
        ],
      },
    ],
    certifications: [
      'Microsoft Certified: Fabric Data Engineer Associate (DP-700) — ID: 4C9895ECAE543B8C (Dec 2026)',
      'NPTEL ELITE — Management Information System (76%) — IIT KGP, ID: NPTEL26MG129S950301142 (Oct 2026)',
      'Cisco Networking Academy — Data Science Essentials with Python (Oct 2026) & Intro to Data Science (Jun 2026)',
      'Events & Bootcamps — Offline CTF @ IIT Jodhpur; HackIndia Spark 6 @ NIT Delhi; Power BI Bootcamp (GLA)',
    ],
  };

  const quickHighlights = [
    { label: 'Microsoft DP-700', value: 'Fabric Data Engineer' },
    { label: 'NPTEL ELITE (76%)', value: 'IIT Kharagpur · MIS' },
    { label: 'National Events', value: 'IIT Jodhpur · NIT Delhi' },
    { label: 'Format', value: '1-Page ATS PDF' },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="resume"
      className="py-20 px-6 md:px-12 w-full max-w-5xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-14">
        <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-900 dark:text-white">
          Resume
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-zinc-200 to-transparent dark:from-zinc-800" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Side: Summary, Quick Highlights & Actions */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6 text-left">
          <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 w-fit">
            <FileText className="text-primary" size={24} />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">
              Academic Profile &amp; Resume
            </h3>
            <p className="text-sm font-light text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
              Third-year B.Tech CSE (Data Science) undergraduate &amp; Microsoft DP-700 certified engineer. Open the live 1-page ATS resume or download a copy below.
            </p>
          </div>

          {/* Quick Snapshot Cards */}
          <div className="grid grid-cols-1 gap-2.5">
            {quickHighlights.map((item, idx) => (
              <div
                key={idx}
                className="px-3.5 py-2.5 rounded-xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200/40 dark:border-zinc-800/60 flex items-center justify-between gap-2"
              >
                <span className="text-[11px] font-semibold text-primary dark:text-secondary uppercase tracking-wider shrink-0">
                  {item.label}
                </span>
                <span className="text-[11px] text-zinc-600 dark:text-zinc-300 text-right truncate">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-1">
            {/* View Resume (opens in a new tab, pointing to public/resume.pdf) */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-900 dark:hover:bg-zinc-100 font-semibold text-sm tracking-wide shadow-md transition-all cursor-pointer"
            >
              <Eye size={15} />
              <span>View Resume PDF</span>
            </a>

            {/* Download Resume (triggers download, pointing to public/resume.pdf) */}
            <a
              href="/resume.pdf"
              download="Prince_Pratap_Singh_Resume.pdf"
              className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-white bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-900/50 font-semibold text-sm tracking-wide transition-all cursor-pointer"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right Side: High-fidelity 1-Page Resume Preview Card */}
        <div className="lg:col-span-8">
          <GlassCard className="p-1 md:p-1 border border-zinc-200/10 dark:border-zinc-800/40 relative shadow-2xl overflow-hidden rounded-2xl">
            {/* Window Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-100/50 dark:bg-zinc-900/50 border-b border-zinc-200/10 text-xs font-mono text-zinc-400">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
              </div>
              <span className="truncate max-w-[210px] md:max-w-none">Prince_Pratap_Singh_Resume.pdf</span>
              <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 px-1.5 py-0.5 rounded">1-PAGE ATS</span>
            </div>

            {/* Paper Document Content Area */}
            <div className="bg-white dark:bg-[#0B0B0C] p-6 md:p-8 text-left space-y-5 text-xs leading-relaxed overflow-x-auto no-scrollbar font-sans text-zinc-800 dark:text-zinc-300">
              
              {/* Document Header */}
              <div className="text-center pb-5 border-b border-zinc-200 dark:border-zinc-800">
                <h1 className="font-display font-bold text-lg md:text-xl text-zinc-950 dark:text-white tracking-widest uppercase">
                  {resumeDetails.name}
                </h1>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mt-1">
                  {resumeDetails.title}
                </p>
                <div className="flex flex-wrap justify-center items-center gap-x-2.5 gap-y-1 text-[10px] text-zinc-500 dark:text-zinc-400 mt-2.5 font-mono">
                  <a href={`mailto:${resumeDetails.email}`} className="hover:text-primary dark:hover:text-secondary transition-colors">
                    {resumeDetails.email}
                  </a>
                  <span className="opacity-40">|</span>
                  <a href="https://www.linkedin.com/in/princepratap9627" target="_blank" rel="noopener noreferrer" className="hover:text-primary dark:hover:text-secondary transition-colors">
                    in/princepratap9627
                  </a>
                  <span className="opacity-40">|</span>
                  <a href="https://github.com/Princepratap9627" target="_blank" rel="noopener noreferrer" className="hover:text-primary dark:hover:text-secondary transition-colors">
                    github.com/Princepratap9627
                  </a>
                  <span className="opacity-40">|</span>
                  <span>{resumeDetails.location}</span>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="space-y-1.5">
                <h3 className="text-[11px] font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center gap-2">
                  <Briefcase size={13} />
                  <span>Professional Summary</span>
                </h3>
                <p className="pl-4 border-l-2 border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-600 dark:text-zinc-400 font-light">
                  {resumeDetails.summary}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-2.5">
                <h3 className="text-[11px] font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center gap-2">
                  <Code size={13} />
                  <span>Technical Skills</span>
                </h3>
                <div className="pl-4 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-2">
                  {resumeDetails.skills.map((skill, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="font-semibold text-zinc-950 dark:text-white text-[11px] uppercase tracking-wider">{skill.category}</span>
                      <span className="sm:col-span-2 text-zinc-600 dark:text-zinc-400 font-light text-[11px]">{skill.items}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-2.5">
                <h3 className="text-[11px] font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center gap-2">
                  <Shield size={13} />
                  <span>Projects</span>
                </h3>
                <div className="pl-4 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-3">
                  {resumeDetails.projects.map((proj, idx) => (
                    <div key={idx}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-zinc-900 dark:text-white text-[11px] hover:text-primary dark:hover:text-secondary inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{proj.title}</span>
                          <ExternalLink size={10} className="opacity-60" />
                        </a>
                        <span className="text-[10px] font-mono text-zinc-400">{proj.tech}</span>
                      </div>
                      <ul className="mt-1 space-y-0.5 text-[11px] text-zinc-600 dark:text-zinc-400 font-light list-disc list-inside">
                        {proj.points.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-2">
                <h3 className="text-[11px] font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center gap-2">
                  <GraduationCap size={13} />
                  <span>Education</span>
                </h3>
                <div className="pl-4 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-1">
                  <div className="flex flex-wrap justify-between items-start gap-2 font-medium text-zinc-950 dark:text-white text-[11px]">
                    <span>{resumeDetails.education.degree}</span>
                    <span className="text-[10px] text-zinc-400 font-normal">{resumeDetails.education.duration}</span>
                  </div>
                  <div className="text-secondary text-[11px]">{resumeDetails.education.status}</div>
                  <div className="text-zinc-500 dark:text-zinc-400 text-[10px] font-light">
                    Coursework: {resumeDetails.education.coursework}
                  </div>
                </div>
              </div>

              {/* Certifications & Honors */}
              <div className="space-y-2">
                <h3 className="text-[11px] font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center gap-2">
                  <Award size={13} />
                  <span>Certifications &amp; Achievements</span>
                </h3>
                <ul className="pl-4 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-1 text-[11px] text-zinc-600 dark:text-zinc-400 font-light list-disc list-inside">
                  {resumeDetails.certifications.map((cert, idx) => (
                    <li key={idx}>{cert}</li>
                  ))}
                </ul>
              </div>

            </div>
          </GlassCard>
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
