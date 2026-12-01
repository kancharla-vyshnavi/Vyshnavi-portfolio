'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Wrench, Layers, Brain } from 'lucide-react';
import { SKILL_GROUPS } from '@/data/portfolio';

export default function Skills() {
  const icons = [
    <Code2 key="prog" className="h-5 w-5 text-terminal-accent" />,
    <Database key="lang" className="h-5 w-5 text-terminal-folder" />,
    <Wrench key="tools" className="h-5 w-5 text-terminal-accent" />,
    <Layers key="domain" className="h-5 w-5 text-terminal-folder" />,
    <Brain key="aiml" className="h-5 w-5 text-terminal-accent" />,
  ];

  const categoryVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header (Exact Original Structure) */}
        <div className="space-y-2 mb-16 text-center">
          <span className="font-mono text-sm tracking-widest text-terminal-accent uppercase block">
            [02] // CORE COMPETENCIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-terminal-text">
            SKILLS &amp; TOOLKITS
          </h2>
          <div className="h-1 w-20 bg-terminal-accent rounded-full mx-auto" />
        </div>

        {/* Categories Grid (Exact Original 3-Column Card Pattern) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SKILL_GROUPS.map((cat, catIdx) => (
            <motion.div
              key={cat.folder}
              variants={categoryVariants}
              className="p-6 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-terminal-border">
                <div className="p-2 rounded-lg bg-terminal-bg border border-terminal-border">
                  {icons[catIdx % icons.length]}
                </div>
                <h3 className="font-bold text-base text-terminal-folder">
                  {cat.category}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md bg-terminal-bg border border-terminal-border text-xs font-mono text-terminal-text"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
