'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  CheckCircle,
  Copy,
  Check,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>(
    'idle'
  );

  const copyToClipboard = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tempErrors: Record<string, string> = {};

    if (!formState.name.trim()) tempErrors.name = 'Name is required';
    if (!formState.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      tempErrors.email = 'Please provide a valid email address';
    }
    if (!formState.message.trim()) tempErrors.message = 'Message is required';

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header (Exact Original Structure) */}
        <div className="space-y-2 mb-16 text-center">
          <span className="font-mono text-sm tracking-widest text-terminal-folder uppercase block">
            [07] // SECURE CONNECTION
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-terminal-text">
            GET IN TOUCH
          </h2>
          <div className="h-1 w-20 bg-terminal-accent rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info (Exact Original 5-Column Layout) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-extrabold text-terminal-text">
              Contact Registry
            </h3>
            <p className="text-sm text-terminal-muted leading-relaxed max-w-sm">
              Please feel free to connect with me. Whether you have an
              internship opening, a project idea, or just want to talk about
              Data Analytics and AI, I will get back to you.
            </p>

            {/* Email Card (Clickable + Copyable) */}
            <div className="p-4 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200 flex items-center justify-between gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <div className="p-2.5 rounded-lg bg-terminal-bg border border-terminal-border text-terminal-accent shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-terminal-muted uppercase">
                    EMAIL
                  </div>
                  <div className="text-sm font-semibold text-terminal-text group-hover:text-terminal-accent transition-colors break-all">
                    {PROFILE.email}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={copyToClipboard}
                className="p-2 rounded-lg bg-terminal-bg border border-terminal-border text-terminal-muted hover:text-terminal-accent hover:border-terminal-accent transition-colors duration-200 cursor-pointer shrink-0"
                title="Copy email to clipboard"
                aria-label="Copy email to clipboard"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-terminal-accent" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card (Clickable) */}
            <a
              href={PROFILE.phoneHref}
              className="p-4 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200 flex items-center gap-3 group"
            >
              <div className="p-2.5 rounded-lg bg-terminal-bg border border-terminal-border text-terminal-folder">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-terminal-muted uppercase">
                  PHONE
                </div>
                <div className="text-sm font-semibold text-terminal-text group-hover:text-terminal-accent transition-colors">
                  {PROFILE.phoneDisplay}
                </div>
              </div>
            </a>

            {/* Socials Card */}
            <div className="p-4 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200">
              <div className="text-[10px] font-mono text-terminal-muted uppercase mb-3">
                NETWORKS
              </div>
              <div className="flex gap-5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-terminal-muted hover:text-terminal-accent transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-terminal-folder" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-terminal-muted hover:text-terminal-accent transition-colors"
                >
                  <Github className="h-4 w-4 text-terminal-accent" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form (Exact Original 7-Column Layout) */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-xl bg-terminal-panel border border-terminal-border">
              <AnimatePresence mode="wait">
                {status !== 'success' ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="text-xs font-mono font-bold text-terminal-muted uppercase"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleInputChange}
                          className={`w-full bg-terminal-bg border rounded-lg px-4 py-3 text-sm text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-accent transition-colors ${
                            errors.name
                              ? 'border-terminal-folder'
                              : 'border-terminal-border'
                          }`}
                          placeholder="Your name..."
                        />
                        {errors.name && (
                          <span className="text-[11px] font-mono text-terminal-folder block">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="text-xs font-mono font-bold text-terminal-muted uppercase"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleInputChange}
                          className={`w-full bg-terminal-bg border rounded-lg px-4 py-3 text-sm text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-accent transition-colors ${
                            errors.email
                              ? 'border-terminal-folder'
                              : 'border-terminal-border'
                          }`}
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <span className="text-[11px] font-mono text-terminal-folder block">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="text-xs font-mono font-bold text-terminal-muted uppercase"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formState.subject}
                        onChange={handleInputChange}
                        className="w-full bg-terminal-bg border border-terminal-border rounded-lg px-4 py-3 text-sm text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-accent transition-colors"
                        placeholder="Collaboration Opportunities"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="text-xs font-mono font-bold text-terminal-muted uppercase"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formState.message}
                        onChange={handleInputChange}
                        rows={4}
                        className={`w-full bg-terminal-bg border rounded-lg px-4 py-3 text-sm text-terminal-text placeholder:text-terminal-muted/60 focus:outline-none focus:border-terminal-accent transition-colors resize-none ${
                          errors.message
                            ? 'border-terminal-folder'
                            : 'border-terminal-border'
                        }`}
                        placeholder="Write your message here..."
                      />
                      {errors.message && (
                        <span className="text-[11px] font-mono text-terminal-folder block">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-terminal-accent text-terminal-bg font-bold hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 cursor-pointer"
                    >
                      {status === 'submitting' ? (
                        <span className="h-5 w-5 border-2 border-terminal-bg border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Transmit Message
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-10 space-y-4"
                  >
                    <div className="p-3 rounded-full bg-terminal-bg border border-terminal-accent text-terminal-accent">
                      <CheckCircle className="h-10 w-10" />
                    </div>
                    <h4 className="text-xl font-extrabold text-terminal-text">
                      Message Received
                    </h4>
                    <p className="text-sm text-terminal-muted max-w-xs leading-relaxed">
                      Thank you for reaching out. You can also email me directly
                      at {PROFILE.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="px-5 py-2.5 rounded-lg bg-terminal-bg border border-terminal-border text-xs font-mono text-terminal-text hover:border-terminal-accent hover:text-terminal-accent transition-colors mt-4 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
