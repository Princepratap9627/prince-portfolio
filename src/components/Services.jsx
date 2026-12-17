import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Layers, Cpu, ArrowRight } from 'lucide-react';
import GlassCard from './GlassCard';

const Services = ({ onSelectService }) => {
  const servicesData = [
    {
      key: 'Power BI Dashboard',
      title: 'Power BI Dashboards & Data Analytics',
      badge: 'Microsoft DP-700',
      description:
        'Automated KPI dashboards, messy Excel/CSV/SQL cleanup, Power Query transformations, Star Schema modeling, and DAX measures tailored for decision-makers.',
      cta: 'Request Dashboard Quote',
      icon: <BarChart3 className="text-secondary" size={22} />,
      glow: 'cyan',
      highlights: ['Star Schema & DAX', 'Power Query ETL', 'Executive KPI Views'],
    },
    {
      key: 'Web App MVP',
      title: 'Full-Stack Web Apps & SaaS MVPs',
      badge: 'Production Stack',
      description:
        'End-to-end responsive web applications built with React, Vite, Tailwind CSS, Node.js/Flask, and Supabase (Auth, PostgreSQL, Row Level Security).',
      cta: 'Build Your MVP',
      icon: <Layers className="text-primary" size={22} />,
      glow: 'purple',
      highlights: ['React & Tailwind UI', 'Supabase Auth & RLS', 'Fast Vite Delivery'],
    },
    {
      key: 'ML / Python Automation',
      title: 'ML APIs & Python Data Automation',
      badge: 'Applied ML',
      description:
        'Deploying trained Scikit-learn predictive models as live Flask REST APIs with interactive dashboards, plus custom Python scripts for data processing and OCR.',
      cta: 'Discuss Automation',
      icon: <Cpu className="text-secondary" size={22} />,
      glow: 'cyan',
      highlights: ['Flask REST APIs', 'Scikit-learn Pipelines', 'OCR & Data Scripts'],
    },
  ];

  const handleServiceClick = (serviceKey) => {
    if (onSelectService) {
      onSelectService(serviceKey);
    }
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({
        top: elementRect - bodyRect - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="services"
      className="py-20 px-6 md:px-12 w-full max-w-5xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex items-center space-x-4 mb-6">
        <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-900 dark:text-white">
          Services
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-zinc-200 to-transparent dark:from-zinc-800" />
      </div>

      <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 font-light max-w-2xl mb-12 text-left leading-relaxed">
        Partnering with founders, small businesses, and teams on analytics dashboards, modern web MVPs, and Python automation.
      </p>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {servicesData.map((service, idx) => (
          <motion.div
            key={service.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="h-full"
          >
            <GlassCard
              glowColor={service.glow}
              className="h-full flex flex-col justify-between p-7 border border-zinc-200/10 dark:border-zinc-800/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200/10">
                    {service.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary dark:text-secondary border border-primary/20 whitespace-nowrap">
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-white mb-2.5 leading-snug">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm font-light text-zinc-500 dark:text-zinc-400 leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {service.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200/10 text-zinc-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleServiceClick(service.key)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90 font-semibold text-xs tracking-wide transition-opacity cursor-pointer group"
              >
                <span className="whitespace-nowrap">{service.cta}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
