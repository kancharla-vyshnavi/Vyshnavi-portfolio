'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  GraduationCap,
  Calendar,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { EDUCATION_LIST, CERTIFICATIONS, ACTIVITIES } from '@/data/portfolio';

export default function Achievements() {
  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Exact Original 12-Column Split: Education (Left 6) + Certifications (Right 6) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Education Timeline */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-2">
              <span className="font-mono text-sm tracking-widest text-terminal-accent uppercase block">
                [05] // ACADEMIC PATHWAYS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-terminal-text">
                EDUCATION
              </h2>
              <div className="h-1 w-20 bg-terminal-accent rounded-full" />
            </div>

            <div className="relative border-l-2 border-dashed border-terminal-border ml-4 pl-8 space-y-8">
              {EDUCATION_LIST.map((item, idx) => (
                <motion.div key={idx} variants={cardVariants} className="relative">
                  {/* Timeline icon */}
                  <div className="absolute -left-[49px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-terminal-bg border border-terminal-accent text-terminal-accent z-10">
                    <GraduationCap className="h-4 w-4" />
                  </div>

                  <div className="p-5 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200">
                    <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
                      <h4 className="font-extrabold text-base text-terminal-text">
                        {item.degree}
                      </h4>
                      <span className="text-xs font-mono text-terminal-muted bg-terminal-bg px-2.5 py-1 rounded border border-terminal-border flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-terminal-accent" />
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-terminal-muted mb-3">
                      {item.institution}
                    </p>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-terminal-bg border border-terminal-border rounded-md text-xs font-mono font-bold text-terminal-folder">
                      {item.score}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Certifications & Extra-Curricular Activities */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-2">
              <span className="font-mono text-sm tracking-widest text-terminal-folder uppercase block">
                [06] // VERIFIED CREDENTIALS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-terminal-text">
                CERTIFICATIONS
              </h2>
              <div className="h-1 w-20 bg-terminal-accent rounded-full" />
            </div>

            {/* Certifications List */}
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  className="p-5 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-terminal-bg border border-terminal-border text-terminal-folder shrink-0">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-terminal-text leading-tight">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-mono text-terminal-muted mt-1">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  {cert.badge && (
                    <span className="text-[11px] font-mono font-bold text-terminal-folder bg-terminal-bg border border-terminal-border px-2.5 py-1 rounded shrink-0">
                      {cert.badge}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Extra-Curricular Activities Box (Exact Original Bottom Card) */}
            <motion.div
              variants={cardVariants}
              className="p-6 rounded-xl bg-terminal-panel border border-terminal-border"
            >
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-terminal-folder" />
                <h4 className="font-extrabold text-base text-terminal-text">
                  Extra-Curricular Activities
                </h4>
              </div>
              <ul className="space-y-3">
                {ACTIVITIES.map((act, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-terminal-muted leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-terminal-accent shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-terminal-folder">
                        {act.role}:
                      </strong>{' '}
                      {act.description}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
