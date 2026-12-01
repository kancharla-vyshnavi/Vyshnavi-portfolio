'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Brain, Database } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

interface CounterProps {
  value: string | number;
  duration?: number;
  suffix?: string;
}

function Counter({ value, duration = 1.2, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(value.toString());
    if (isNaN(end)) {
      return;
    }

    const totalSteps = 36;
    const increment = (end - start) / totalSteps;
    const stepTime = (duration * 1000) / totalSteps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      start += increment;
      if (step >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  const displayVal = value.toString().includes('.')
    ? count.toFixed(1)
    : Math.round(count);

  return (
    <span ref={ref} className="font-mono">
      {displayVal}
      {suffix}
    </span>
  );
}

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const coreFocus = [
    {
      icon: <Database className="h-5 w-5 text-terminal-accent" />,
      title: 'Data Analytics',
      desc: 'Cleaning and profiling datasets, performing exploratory data analysis, and building visual insights using Python, SQL, Pandas, and Power BI.',
    },
    {
      icon: <Brain className="h-5 w-5 text-terminal-folder" />,
      title: 'AI & Machine Learning',
      desc: 'Developing predictive ML pipelines, NLP evaluation benchmarks like HinglishEval, and interactive Streamlit applications.',
    },
    {
      icon: <GraduationCap className="h-5 w-5 text-terminal-accent" />,
      title: 'B.Tech CSE (AI) Student',
      desc: 'Building strong fundamentals in Python, SQL, OOP, DSA, debugging, and SDLC at Narayana Engineering College (CGPA: 8.8).',
    },
  ];

  const stats = [
    {
      value: PROFILE.cgpa,
      label: 'B.Tech CGPA',
      suffix: '',
      desc: 'Narayana Engineering College',
      color: 'text-terminal-accent',
    },
    {
      value: '3',
      label: 'Internships',
      suffix: '',
      desc: 'Data Science & AI',
      color: 'text-terminal-folder',
    },
    {
      value: '3',
      label: 'Featured Projects',
      suffix: '',
      desc: 'AI, ML & Analytics',
      color: 'text-terminal-accent',
    },
    {
      value: PROFILE.graduationYear,
      label: 'Graduation',
      suffix: '',
      desc: 'B.Tech Artificial Intelligence',
      color: 'text-terminal-folder',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left: Header & Text Content (Exact Original 7-Column Layout) */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={cardVariants} className="space-y-2">
              <span className="font-mono text-sm tracking-widest text-terminal-folder uppercase block">
                [01] // INTRO
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-terminal-text">
                ABOUT ME
              </h2>
              <div className="h-1 w-20 bg-terminal-accent rounded-full" />
            </motion.div>

            <motion.p
              variants={cardVariants}
              className="text-terminal-muted leading-relaxed text-base sm:text-lg"
            >
              I am{' '}
              <strong className="text-terminal-text">{PROFILE.fullName}</strong>,
              a B.Tech student in Computer Science &amp; Engineering (Artificial
              Intelligence) at{' '}
              <strong className="text-terminal-text">
                {PROFILE.institution}
              </strong>{' '}
              (Graduation: {PROFILE.graduationDate}, CGPA: {PROFILE.cgpa}). I
              have a strong foundation in Python, SQL, and Artificial
              Intelligence, with knowledge of data analytics, machine learning,
              and problem-solving.
            </motion.p>

            <motion.p
              variants={cardVariants}
              className="text-terminal-muted leading-relaxed text-base sm:text-lg"
            >
              I am skilled in data preprocessing, exploratory data analysis, and
              developing AI/ML-based applications, with hands-on experience in
              academic and internship projects including HinglishEval, Smart
              Energy Forecasting and Analytics, and ShopSurvival.
            </motion.p>

            <motion.p
              variants={cardVariants}
              className="text-terminal-muted leading-relaxed text-base sm:text-lg"
            >
              Familiar with OOP, DSA fundamentals, debugging, and SDLC, I am
              focused on building a career in{' '}
              <strong className="text-terminal-text">
                Data Analytics, AI, and Machine Learning
              </strong>{' '}
              by turning data into practical insights and reliable solutions.
            </motion.p>

            {/* Sub-Focus Cards (Exact Original 3-Column Row) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {coreFocus.map((focus, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-lg bg-terminal-panel border border-terminal-border hover:border-terminal-accent transition-colors duration-200 flex flex-col justify-start"
                >
                  <div className="mb-3 p-2 rounded-md bg-terminal-bg border border-terminal-border w-fit">
                    {focus.icon}
                  </div>
                  <h3 className="font-bold text-sm mb-1 text-terminal-text">
                    {focus.title}
                  </h3>
                  <p className="text-xs text-terminal-muted leading-relaxed">
                    {focus.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: 2x2 Resume Highlights Grid (Exact Original 5-Column Layout) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 lg:pt-12">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -3 }}
                className="p-6 rounded-xl bg-terminal-panel border border-terminal-border hover:border-terminal-accent flex flex-col justify-center transition-colors duration-200"
              >
                <div
                  className={`text-3xl sm:text-4xl font-extrabold mb-1 ${stat.color}`}
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs font-bold text-terminal-text mb-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-terminal-muted">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
