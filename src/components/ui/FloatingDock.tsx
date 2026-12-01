'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, FileText } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export default function FloatingDock() {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github className="h-5 w-5" />,
      url: PROFILE.githubUrl,
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="h-5 w-5" />,
      url: PROFILE.linkedinUrl,
    },
    {
      name: 'Email',
      icon: <Mail className="h-5 w-5" />,
      url: `mailto:${PROFILE.email}`,
    },
    {
      name: 'Phone',
      icon: <Phone className="h-5 w-5" />,
      url: PROFILE.phoneHref,
    },
    {
      name: 'Resume',
      icon: <FileText className="h-5 w-5" />,
      url: PROFILE.resumePath,
      download: true,
    },
  ];

  return (
    <motion.div
      initial={{ y: 80, x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ delay: 0.4, type: 'spring', stiffness: 120, damping: 22 }}
      className="fixed bottom-6 left-1/2 z-40 flex items-center gap-3 px-4 py-3 rounded-xl bg-terminal-panel border border-terminal-border"
    >
      {socialLinks.map((item, idx) => (
        <motion.a
          key={idx}
          href={item.url}
          target={item.name === 'Email' || item.name === 'Phone' ? '_self' : '_blank'}
          rel="noopener noreferrer"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-terminal-bg border border-terminal-border text-terminal-muted hover:text-terminal-accent hover:border-terminal-accent transition-colors duration-200 cursor-pointer"
          title={item.name}
          aria-label={item.name}
          download={item.download ? PROFILE.resumeFilename : undefined}
        >
          {item.icon}
        </motion.a>
      ))}
    </motion.div>
  );
}
