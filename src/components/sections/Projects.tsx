'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Folder } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/data/portfolio';

export default function Projects() {
  const categories = ['NLP / Research', 'ML & Analytics', 'Internship Project'];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header (Exact Original Structure) */}
        <div className="space-y-2 mb-14 text-center">
          <span className="font-mono text-sm tracking-widest text-terminal-folder uppercase block">
            [04] // DEVELOPED APPLICATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-terminal-text">
            FEATURED PROJECTS
          </h2>
          <div className="h-1 w-20 bg-terminal-accent rounded-full mx-auto" />
        </div>

        {/* Projects Grid (Exact Original 3-Column Card Layout, Top 3 Projects Only) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((p, idx) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group relative rounded-xl bg-terminal-panel border border-terminal-border overflow-hidden hover:border-terminal-accent transition-colors duration-200 flex flex-col justify-between"
            >
              {/* Top Card Band matching original visual header area */}
              <div className="px-6 py-4 bg-terminal-bg border-b border-terminal-border flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-terminal-folder truncate">
                  <Folder className="h-4 w-4 shrink-0" />
                  {p.folder}
                </span>
                <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-1 bg-terminal-panel border border-terminal-border text-terminal-accent rounded shrink-0">
                  {categories[idx]}
                </span>
              </div>

              {/* Card Content (Exact Original Card Body Anatomy) */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-terminal-text group-hover:text-terminal-accent transition-colors duration-200 leading-snug">
                      {p.title}
                    </h3>
                    {p.context && (
                      <p className="text-[11px] font-mono text-terminal-folder mt-1">
                        {p.context}
                      </p>
                    )}
                  </div>

                  {/* Features list */}
                  <ul className="space-y-2 pt-1">
                    {p.highlights.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs text-terminal-muted leading-relaxed"
                      >
                        <span className="text-terminal-accent font-mono font-bold">
                          »
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack & Actions */}
                <div className="pt-6 mt-6 border-t border-terminal-border space-y-4">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono font-semibold text-terminal-text bg-terminal-bg px-2 py-0.5 rounded border border-terminal-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action button */}
                  <div className="flex items-center gap-3 pt-1">
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-grow flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-terminal-accent text-terminal-bg text-xs font-mono font-bold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {p.githubLabel}
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
