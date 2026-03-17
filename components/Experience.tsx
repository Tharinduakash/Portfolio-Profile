'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const experience = [
  {
    id: 1,
    role: 'Intern Software Engineer – Frontend',
    company: 'Un4cus (Pvt) Ltd',
    period: '2025',
    type: 'Internship',
    location: 'Sri Lanka',
    desc: 'Worked as a Frontend Software Engineer contributing to the development of an AI-Integrated POS System. Built responsive UI components and integrated APIs while collaborating with backend and product teams.',
    highlights: [
      'Developed modern frontend interfaces using React and Next.js',
      'Integrated REST APIs with scalable frontend architecture',
      'Contributed to an AI-powered POS system used for business operations',
    ],
    tags: ['React', 'Next.js', 'JavaScript', 'API Integration'],
    color: '#ff6b00',
  },

  {
    id: 2,
    role: 'AI & Data Science Researcher',
    company: 'University of Kelaniya',
    period: '2025',
    type: 'Research',
    location: 'Sri Lanka',
    desc: 'Conducting research on predictive analytics and time-series forecasting. Developed a Medical Drug Sales Prediction system using machine learning and statistical models.',
    highlights: [
      'Published research accepted for International Research Conference (SCSE) 2025',
      'Built predictive models using ARIMA and SARIMAX',
      'Developed a public web platform to visualize sales predictions',
    ],
    tags: ['Python', 'ARIMA', 'SARIMAX', 'Machine Learning'],
    color: '#ff9f43',
  },
  { 
    id: 3, 
    role: 'Freelance Developer', 
    company: 'Self-Employed', 
    period: '2024 — Present', 
    type: 'Freelance', 
    location: 'Remote / Sri Lanka', 
    desc: 'Delivering end-to-end web applications and AI-powered solutions to international clients. Specialising in React, Next.js, Node.js.', 
    highlights: [ 'Built 10+ production apps for clients', 'Integrated GPT-3.5 and LangChain into 5 enterprise workflows', 'Maintained 100% on-time delivery rate across all projects', 

    ], 
    tags: ['Next.js', 'OpenAI', 'Node.js', 'TypeScript'], 
    color: '#ff6b00', },

  {
    id: 4,
    role: 'Data Science & Analytics Developer',
    company: 'Academic Projects',
    period: '2024 — Present',
    type: 'Project Experience',
    location: 'Remote',
    desc: 'Developing machine learning and data analytics solutions including stock market analysis, data warehousing systems, and predictive dashboards.',
    highlights: [
      'Built Snowflake data warehouse for predictive sales analytics',
      'Created Power BI dashboards for business intelligence insights',
      'Implemented machine learning models for stock market forecasting',
    ],
    tags: ['Python', 'Snowflake', 'Power BI', 'Machine Learning'],
    color: '#e87020',
  },

  {
    id: 5,
    role: 'BSc (Hons) Computer Science – Data Science',
    company: 'University of Kelaniya',
    period: '2022 — 2026',
    type: 'Education',
    location: 'Sri Lanka',
    desc: 'Undergraduate specialising in Artificial Intelligence and Data Science with focus on machine learning, predictive analytics, and software engineering.',
    highlights: [
      'Specialization in Data Science',
      'Experience in ML models, predictive analytics and NLP',
      'Active member of FOSS Community and Computer Science Association',
    ],
    tags: ['Python', 'Machine Learning', 'Data Science', 'AI'],
    color: '#cc5500',
  },
];

const typeColors: Record<string, { bg: string; border: string; text: string }> = {
  Freelance:  { bg: 'rgba(34,197,94,.1)',   border: 'rgba(34,197,94,.3)',   text: '#22c55e' },
  'Full-time':{ bg: 'rgba(96,165,250,.1)',   border: 'rgba(96,165,250,.3)',  text: '#60a5fa' },
  Contract:   { bg: 'rgba(251,191,36,.1)',   border: 'rgba(251,191,36,.3)',  text: '#fbbf24' },
  Education:  { bg: 'rgba(167,139,250,.1)',  border: 'rgba(167,139,250,.3)', text: '#a78bfa' },
};

/* ─── HELPERS ───────────────────────────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─── EXPERIENCE CARD ───────────────────────────────────────────────────────── */
function ExperienceCard({
  job,
  index,
  inView,
  isLast,
}: {
  job: typeof experience[0];
  index: number;
  inView: boolean;
  isLast: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const tc = typeColors[job.type] ?? typeColors['Freelance'];

  return (
    <motion.div
      initial={{ opacity: 0, x: -32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'flex', gap: 0, position: 'relative' }}
    >
      {/* ── LEFT: timeline column ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 48, flexShrink: 0 }}>
        {/* dot */}
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.12 + 0.2, type: 'spring', stiffness: 300 }}
          style={{
            width: 18, height: 18, borderRadius: '50%',
            background: `linear-gradient(135deg, ${job.color}, #ff9f43)`,
            boxShadow: `0 0 14px ${job.color}80`,
            border: '3px solid var(--ex-bg)',
            flexShrink: 0,
            zIndex: 1,
          }}
        />
        {/* line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.12 + 0.3, ease: 'easeOut' }}
            style={{
              flex: 1,
              width: 2,
              background: 'linear-gradient(180deg, rgba(255,107,0,.4) 0%, rgba(255,107,0,.08) 100%)',
              transformOrigin: 'top',
              marginTop: 4,
            }}
          />
        )}
      </div>

      {/* ── RIGHT: card ── */}
      <div style={{ flex: 1, paddingBottom: isLast ? 0 : 32, paddingLeft: 20 }}>
        <motion.div
          whileHover={{ x: 4 }}
          onClick={() => setExpanded(e => !e)}
          style={{
            background: 'var(--ex-card)',
            border: '1px solid var(--ex-border)',
            borderRadius: 18,
            padding: '24px 26px',
            cursor: 'pointer',
            transition: 'border-color .25s, background .25s, box-shadow .25s',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--ex-border-active)';
            (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(255,107,0,.1)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--ex-border)';
            (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
          }}
        >
          {/* accent left bar */}
          <div style={{
            position: 'absolute', left: 0, top: 16, bottom: 16,
            width: 3, borderRadius: '0 3px 3px 0',
            background: `linear-gradient(180deg, ${job.color}, ${job.color}40)`,
          }} />

          {/* top row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800, fontSize: '1.08rem',
                color: 'var(--ex-heading)',
                marginBottom: 3,
                transition: 'color .3s',
              }}>
                {job.role}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: '.82rem',
                  background: `linear-gradient(90deg, ${job.color}, #ff9f43)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  {job.company}
                </span>
                <span style={{ color: 'var(--ex-muted)', fontSize: '.75rem' }}>·</span>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '.75rem', color: 'var(--ex-muted)',
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  {job.location}
                </span>
              </div>
            </div>

            {/* right badges */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
              <span style={{
                padding: '3px 10px', borderRadius: 999,
                background: tc.bg, border: `1px solid ${tc.border}`,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.66rem', fontWeight: 700,
                color: tc.text,
                letterSpacing: '.05em', textTransform: 'uppercase',
              }}>
                {job.type}
              </span>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.73rem', fontWeight: 600,
                color: 'var(--ex-muted)',
                display: 'flex', alignItems: 'center', gap: 4,
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                {job.period}
              </span>
            </div>
          </div>

          {/* description */}
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.83rem', color: 'var(--ex-body)',
            lineHeight: 1.7, marginBottom: 16,
            transition: 'color .3s',
          }}>
            {job.desc}
          </p>

          {/* tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {job.tags.map(tag => (
              <span key={tag} style={{
                padding: '4px 10px', borderRadius: 999,
                background: 'var(--ex-tag-bg)',
                border: '1px solid var(--ex-border)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.72rem', fontWeight: 600,
                color: 'var(--ex-body)',
              }}>
                {tag}
              </span>
            ))}
          </div>

          {/* expand toggle */}
          <button
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.76rem', fontWeight: 600,
              color: 'var(--ex-accent)',
              padding: 0,
              transition: 'opacity .2s',
            }}
          >
            {expanded ? 'Hide highlights' : 'Show highlights'}
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex' }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </motion.span>
          </button>

          {/* expandable highlights */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{
                  marginTop: 16, paddingTop: 16,
                  borderTop: '1px solid var(--ex-border)',
                  display: 'flex', flexDirection: 'column', gap: 8,
                }}>
                  {job.highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.07 }}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}
                    >
                      <span style={{
                        width: 18, height: 18, borderRadius: '50%',
                        background: `${job.color}20`,
                        border: `1px solid ${job.color}50`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0, marginTop: 1,
                      }}>
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={job.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </span>
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '.8rem', color: 'var(--ex-body)',
                        lineHeight: 1.6,
                      }}>
                        {h}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────────── */
export function Experience() {
  const [isDark, setIsDark] = useState(true);
  const { ref, inView } = useInView();

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const totalYears = 1;

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        background: isDark ? '#0d0d12' : '#f7f0e8',
        padding: '110px 64px 100px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.3s ease',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        html:not(.light) {
          --ex-bg:           #0d0d12;
          --ex-card:         rgba(255,255,255,.03);
          --ex-border:       rgba(255,107,0,.14);
          --ex-border-active:rgba(255,107,0,.45);
          --ex-heading:      #ffffff;
          --ex-body:         rgba(255,255,255,.58);
          --ex-muted:        rgba(255,255,255,.32);
          --ex-accent:       #ff9f43;
          --ex-tag-bg:       rgba(255,107,0,.08);
          --ex-grid:         rgba(255,107,0,.04);
        }
        html.light {
          --ex-bg:           #f7f0e8;
          --ex-card:         rgba(255,255,255,.85);
          --ex-border:       rgba(180,70,0,.16);
          --ex-border-active:rgba(200,80,0,.45);
          --ex-heading:      #1a0a00;
          --ex-body:         #4a2e12;
          --ex-muted:        rgba(100,40,0,.5);
          --ex-accent:       #cc5500;
          --ex-tag-bg:       rgba(180,70,0,.08);
          --ex-grid:         rgba(160,70,0,.07);
        }

        @keyframes ex-pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.6); }
        }

        .ex-grid-bg {
          position: absolute; inset: 0; z-index: 0;
          background-size: 48px 48px;
          background-image:
            linear-gradient(var(--ex-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--ex-grid) 1px, transparent 1px);
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        @media (max-width: 900px) {
          #experience { padding: 90px 32px 80px !important; }
        }
        @media (max-width: 600px) {
          #experience { padding: 80px 20px 70px !important; }
          .ex-stats-row { flex-direction: column !important; }
        }
      `}</style>

      <div className="ex-grid-bg" />

      {/* ambient glow */}
      <div style={{
        position: 'absolute', top: '20%', left: -80,
        width: 450, height: 450, borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(255,107,0,.05) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(200,90,0,.07) 0%, transparent 70%)',
        filter: 'blur(50px)', pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto' }}>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 20 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 999,
            background: 'var(--ex-tag-bg)',
            border: '1px solid var(--ex-border)',
            color: 'var(--ex-accent)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.76rem', fontWeight: 600,
            letterSpacing: '.07em', textTransform: 'uppercase',
            marginBottom: 18,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#ff6b00', boxShadow: '0 0 6px #ff6b00',
              animation: 'ex-pulse 1.8s ease-in-out infinite',
            }} />
            Career Timeline
          </div>

          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            lineHeight: 1.08,
            color: 'var(--ex-heading)',
            margin: '0 0 6px',
            transition: 'color 0.3s ease',
          }}>
            My{' '}
            <span style={{
              background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Experience
            </span>
          </h2>
          <div style={{ width: 56, height: 3, borderRadius: 99, background: 'linear-gradient(90deg,#ff6b00,#ff9f43)', marginTop: 14 }} />

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(.88rem, 1.4vw, 1rem)',
            color: 'var(--ex-muted)',
            lineHeight: 1.7,
            maxWidth: 500,
            marginTop: 18,
            marginBottom: 0,
            transition: 'color 0.3s',
          }}>
            From academic foundations to real-world products — my professional journey in software and AI.
          </p>
        </motion.div>

        {/* ── STATS ROW ── */}
        <motion.div
          className="ex-stats-row"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            display: 'flex', gap: 14,
            marginBottom: 52, marginTop: 36,
          }}
        >
          {[
            { value: `${totalYears}+`, label: 'Years Experience' },
            { value: '10+',  label: 'Projects Delivered' },
            { value: '100%', label: 'On-time Delivery' },
            { value: '1',    label: 'Roles Held' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              style={{
                flex: 1, borderRadius: 14,
                background: 'var(--ex-card)',
                border: '1px solid var(--ex-border)',
                padding: '16px 14px',
                textAlign: 'center',
                transition: 'border-color .25s',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--ex-border-active)')}
              onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--ex-border)')}
            >
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800, fontSize: '1.5rem',
                background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1.1, marginBottom: 5,
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.68rem', fontWeight: 600,
                color: 'var(--ex-muted)',
                textTransform: 'uppercase', letterSpacing: '.05em',
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── TIMELINE ── */}
        <div>
          {experience.map((job, i) => (
            <ExperienceCard
              key={job.id}
              job={job}
              index={i}
              inView={inView}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>

        {/* ── FOOTER CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{ marginTop: 52, textAlign: 'center' }}
        >
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.88rem', color: 'var(--ex-muted)',
            marginBottom: 18,
          }}>
            Want the full picture?
          </p>
          <a
            href="/images/U.T.A Perera CV.pdf"
            download
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 30px', borderRadius: 999,
              background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
              color: '#fff',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600, fontSize: '.88rem',
              textDecoration: 'none',
              boxShadow: '0 0 24px rgba(255,107,0,.3)',
              transition: 'transform .2s, box-shadow .2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.transform = 'translateY(-2px)';
              el.style.boxShadow = '0 0 36px rgba(255,107,0,.5)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.transform = 'translateY(0)';
              el.style.boxShadow = '0 0 24px rgba(255,107,0,.3)';
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Full CV
          </a>
        </motion.div>

      </div>
    </section>
  );
}