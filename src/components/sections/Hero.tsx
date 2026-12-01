'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FileText, Github, Linkedin, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

const roles = ['Aspiring Data Analyst', 'B.Tech CSE (AI) Student'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const currentFullText = roles[roleIndex];

    const type = () => {
      if (!isDeleting) {
        setSubText((prev) => currentFullText.substring(0, prev.length + 1));

        if (subText === currentFullText) {
          timer = setTimeout(() => setIsDeleting(true), 2200);
          return;
        }

        timer = setTimeout(type, 80);
      } else {
        setSubText((prev) => currentFullText.substring(0, prev.length - 1));

        if (subText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }

        timer = setTimeout(type, 40);
      }
    };

    timer = setTimeout(type, isDeleting ? 40 : 80);

    return () => clearTimeout(timer);
  }, [subText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left: Introduction & Actions (Exact Original 7-Column Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-terminal-panel border border-terminal-border text-terminal-accent text-xs font-mono mb-6 w-fit select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-accent" />
            SYSTEM_ONLINE // PROTOCOL: PORTFOLIO
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-terminal-text leading-[1.15]">
            Hi, I&apos;m{' '}
            <span className="text-terminal-accent">{PROFILE.fullName}</span>
          </h1>

          <div className="h-8 mb-6">
            <p className="text-lg sm:text-xl font-mono text-terminal-muted">
              <span className="text-terminal-folder cursor-typing">
                {subText}
              </span>
            </p>
          </div>

          <h2 className="text-lg sm:text-2xl font-bold text-terminal-muted mb-8 max-w-xl leading-relaxed">
            &quot;Transforming Data into Insights and Building Intelligent AI Solutions.&quot;
          </h2>

          {/* Action buttons (Exact Original Button Row) */}
          <div className="flex flex-wrap gap-4 items-center">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-terminal-accent text-terminal-bg font-bold hover:opacity-90 transition-opacity duration-200 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-terminal-panel border border-terminal-border text-terminal-text hover:border-terminal-accent hover:text-terminal-accent font-bold transition-colors duration-200 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Contact Recruiter
            </a>

            <div className="flex gap-3 sm:ml-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-lg bg-terminal-panel border border-terminal-border text-terminal-muted hover:text-terminal-accent hover:border-terminal-accent transition-colors duration-200 cursor-pointer"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-lg bg-terminal-panel border border-terminal-border text-terminal-muted hover:text-terminal-folder hover:border-terminal-folder transition-colors duration-200 cursor-pointer"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Circular Profile Photo (No Focus or Location boxes) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-5 flex justify-center items-center"
        >
          <div className="profile-image-container w-[200px] h-[200px] md:w-[350px] md:h-[350px] shrink-0">
            <Image
              src={PROFILE.profileImagePath}
              alt={PROFILE.fullName}
              width={700}
              height={700}
              className="profile-image select-none"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
