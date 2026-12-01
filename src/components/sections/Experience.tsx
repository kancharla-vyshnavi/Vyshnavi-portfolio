'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, Cpu, BarChart3, Database } from 'lucide-react';
import { INTERNSHIPS } from '@/data/portfolio';

export default function Experience() {
  const icons = [
    <Cpu key="dv" className="h-4 w-4 text-terminal-accent" />,
    <BarChart3 key="sn" className="h-4 w-4 text-terminal-folder" />,
    <Database key="ik" className="h-4 w-4 text-terminal-accent" />,
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header (Exact Original Structure) */}
        <div className="space-y-2 mb-16 text-center">
          <span className="font-mono text-sm tracking-widest text-terminal-folder uppercase block">
            [03] // INDUSTRY EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-terminal-text">
            WORK HISTORY
          </h2>
          <div className="h-1 w-20 bg-terminal-accent rounded-full mx-auto" />
        </div>

        {/* Timeline Line & Cards (Exact Original Vertical Dashed Timeline) */}
        <div className="relative border-l-2 border-dashed border-terminal-border ml-4 md:ml-8 pl-6 md:pl-10 space-y-10">
          {INTERNSHIPS.map((item, idx) => (
            <motion.div
              key={`${item.company}-${item.project}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[35px] md:-left-[51px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-terminal-bg border border-terminal-border text-terminal-accent z-10">
                {icons[idx % icons.length]}
              </div>

              {/* Card Body */}
              <div className="p-6 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-4 border-b border-terminal-border">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-terminal-bg border border-terminal-border text-terminal-accent shrink-0">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-terminal-text">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-terminal-folder">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-terminal-muted bg-terminal-bg px-3 py-1.5 rounded-md border border-terminal-border">
                    <Calendar className="h-3.5 w-3.5 text-terminal-accent" />
                    <span>{item.period}</span>
                    {item.workMode && (
                      <span className="text-terminal-folder">
                        {'//'} {item.workMode}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-3">
                  <span className="font-mono text-xs font-bold text-terminal-folder bg-terminal-bg border border-terminal-border px-2.5 py-1 rounded inline-block">
                    Project: {item.project}
                  </span>
                </div>

                <ul className="space-y-2 text-sm text-terminal-muted leading-relaxed">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="text-terminal-accent font-mono font-bold mt-0.5">
                        »
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
