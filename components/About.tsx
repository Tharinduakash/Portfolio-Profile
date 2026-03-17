'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const stats = [
  { value: '3+',  label: 'Years Experience' },
  { value: '20+', label: 'Projects Completed' },
  { value: '10+', label: 'Happy Clients' },
  { value: '20+', label: 'Technologies' },
];
const timeline = [
  {
    year: '2026',
    title: 'AI & Data Science Researcher',
    place: 'University of Kelaniya',
    desc: 'Conducting research on a Hybrid AI Framework for Global Stock Market Prediction using Machine Learning and Large Language Models.',
  },
  {
    year: '2025',
    title: 'Full-Stack Developer',
    place: 'Freelance Projects',
    desc: 'Developing modern web applications using Next.js, React, and Python while building AI-powered data analysis and prediction systems.',
  },
  {
    year: '2024',
    title: 'Machine Learning & Data Science Projects',
    place: 'Academic & Personal Projects',
    desc: 'Built predictive models using ARIMA, XGBoost, and deep learning for financial data analysis and intelligent decision support systems.',
  },
  {
    year: '2023',
    title: 'BSc Computer Science (Hons) - Data Science Specialization',
    place: 'University of Kelaniya',
    desc: 'Studying Computer Science with a specialization in Data Science, focusing on machine learning, data mining, and data visualization.',
  },
];

const values = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'AI-Driven Solutions',
    desc: 'Building intelligent systems using machine learning, data science, and predictive analytics to solve real-world problems.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    title: 'Data-Driven Thinking',
    desc: 'Using data analysis, forecasting models, and visualization to uncover insights and guide smarter decisions.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Full-Stack Innovation',
    desc: 'Designing modern web applications with scalable backends and intuitive frontends using technologies like React, Next.js, and Python.',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function About() {
  const [isDark, setIsDark] = useState(true);
  const { ref, inView } = useInView();

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const c = {
    bg:          isDark ? '#0a0a0e'              : '#fdf6ee',
    bgCard:      isDark ? 'rgba(255,255,255,.03)': 'rgba(255,255,255,.75)',
    bgCardHover: isDark ? 'rgba(255,107,0,.06)'  : 'rgba(255,107,0,.05)',
    border:      isDark ? 'rgba(255,107,0,.14)'  : 'rgba(180,70,0,.18)',
    heading:     isDark ? '#ffffff'              : '#1a0a00',
    subheading:  isDark ? '#ff9f43'              : '#cc5500',
    body:        isDark ? 'rgba(255,255,255,.6)' : '#3d2000',
    label:       isDark ? 'rgba(255,255,255,.35)': 'rgba(100,40,0,.5)',
    statVal:     isDark ? '#ffffff'              : '#1a0a00',
    timelineLine:isDark ? 'rgba(255,107,0,.25)'  : 'rgba(180,70,0,.3)',
    timelineDot: '#ff6b00',
    tagBg:       isDark ? 'rgba(255,107,0,.08)'  : 'rgba(180,70,0,.08)',
    tagBorder:   isDark ? 'rgba(255,107,0,.25)'  : 'rgba(180,70,0,.25)',
    tagColor:    isDark ? '#ff9f43'              : '#b84400',
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        background: c.bg,
        padding: '110px 64px 100px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.3s ease',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .about-grid-bg {
          position: absolute; inset: 0; z-index: 0;
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%);
          pointer-events: none;
        }

        .about-stat-card {
          border-radius: 16px;
          padding: 24px 20px;
          text-align: center;
          border: 1px solid;
          transition: transform .25s, background .25s, box-shadow .25s;
          cursor: default;
        }
        .about-stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(255,107,0,.15);
        }

        .about-value-card {
          border-radius: 16px;
          padding: 28px 24px;
          border: 1px solid;
          transition: transform .25s, background .25s, box-shadow .25s;
        }
        .about-value-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(255,107,0,.12);
        }

        .about-tag {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 5px 14px; border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .76rem; font-weight: 600;
          letter-spacing: .07em; text-transform: uppercase;
          margin-bottom: 18px;
          transition: all 0.3s ease;
        }
        .about-tag .dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #ff6b00;
          animation: pulse-dot 1.8s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.6); }
        }

        .timeline-item {
          position: relative;
          padding-left: 32px;
          padding-bottom: 36px;
        }
        .timeline-item:last-child { padding-bottom: 0; }
        .timeline-item::before {
          content: '';
          position: absolute; left: 7px; top: 20px; bottom: 0;
          width: 1px;
        }
        .timeline-item:last-child::before { display: none; }
        .timeline-dot {
          position: absolute; left: 0; top: 6px;
          width: 16px; height: 16px; border-radius: 50%;
          background: linear-gradient(135deg,#ff6b00,#ff9f43);
          box-shadow: 0 0 12px rgba(255,107,0,.5);
          border: 2px solid;
        }

        @media (max-width: 900px) {
          #about { padding: 90px 32px 80px !important; }
          .about-layout { flex-direction: column !important; }
          .about-right { width: 100% !important; }
        }
        @media (max-width: 600px) {
          #about { padding: 80px 20px 70px !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .values-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* bg grid */}
      <div
        className="about-grid-bg"
        style={{
          backgroundImage: isDark
            ? `linear-gradient(rgba(255,107,0,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,.04) 1px, transparent 1px)`
            : `linear-gradient(rgba(160,70,0,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(160,70,0,.07) 1px, transparent 1px)`,
        }}
      />

      {/* ambient glow top-left */}
      <div style={{
        position: 'absolute', top: -100, left: -100,
        width: 500, height: 500, borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(255,107,0,.06) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(200,90,0,.08) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ── CONTENT ── */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto' }}>

        {/* Section header */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: 64 }}>
          <div className="about-tag" style={{ background: c.tagBg, border: `1px solid ${c.tagBorder}`, color: c.tagColor }}>
            <span className="dot" />
            Who I Am
          </div>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            lineHeight: 1.08,
            color: c.heading,
            margin: '0 0 6px',
            transition: 'color 0.3s ease',
          }}>
            About <span style={{
              background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Me</span>
          </h2>
          <div style={{
            width: 56, height: 3, borderRadius: 99,
            background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
            marginTop: 14,
          }} />
        </motion.div>

        {/* ── MAIN LAYOUT ── */}
        <div
          className="about-layout"
          style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }}
        >
          {/* LEFT — bio + timeline */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Bio block */}
            <motion.div {...fadeUp(0.1)}>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(.92rem, 1.5vw, 1.05rem)',
                color: c.body,
                lineHeight: 1.8,
                marginBottom: 16,
                transition: 'color 0.3s ease',
              }}>
                I&apos;m <strong style={{ color: c.heading, fontWeight: 600 }}>Tharindu Akash</strong>,  
                a full-stack developer and AI engineer based in Sri Lanka with over 3 years of experience delivering 
                intelligent, scalable digital solutions for clients worldwide.
              </p>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(.88rem, 1.4vw, .97rem)',
                color: c.body,
                lineHeight: 1.8,
                marginBottom: 36,
                transition: 'color 0.3s ease',
              }}>
                I specialize in building modern web applications using React, Next.js, Node.js, 
                while integrating AI, machine learning, and predictive analytics to solve real-world problems. 
                My focus is on turning complex challenges into elegant, user-friendly, and scalable solutions.
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div {...fadeUp(0.18)}>
              <div
                className="stats-grid"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 52 }}
              >
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    className="about-stat-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.22 + i * 0.07 }}
                    style={{
                      background: c.bgCard,
                      borderColor: c.border,
                    }}
                  >
                    <div style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                      background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1.1,
                      marginBottom: 6,
                    }}>
                      {s.value}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.73rem',
                      fontWeight: 600,
                      color: c.label,
                      textTransform: 'uppercase',
                      letterSpacing: '.05em',
                      transition: 'color 0.3s ease',
                    }}>
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Values */}
            <motion.div {...fadeUp(0.28)}>
              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: '1.1rem',
                color: c.heading,
                marginBottom: 18,
                letterSpacing: '.02em',
                transition: 'color 0.3s ease',
              }}>
                What I Stand For
              </h3>
              <div
                className="values-grid"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}
              >
                {values.map((v, i) => (
                  <motion.div
                    key={v.title}
                    className="about-value-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.32 + i * 0.08 }}
                    style={{ background: c.bgCard, borderColor: c.border }}
                  >
                    <div style={{
                      width: 42, height: 42, borderRadius: 12,
                      background: 'rgba(255,107,0,.1)',
                      border: '1px solid rgba(255,107,0,.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#ff7a20',
                      marginBottom: 14,
                    }}>
                      {v.icon}
                    </div>
                    <div style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: '.88rem',
                      color: c.heading,
                      marginBottom: 8,
                      transition: 'color 0.3s ease',
                    }}>
                      {v.title}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.8rem',
                      color: c.body,
                      lineHeight: 1.65,
                      transition: 'color 0.3s ease',
                    }}>
                      {v.desc}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* RIGHT — timeline */}
          <motion.div
            className="about-right"
            {...fadeUp(0.2)}
            style={{ width: 340, flexShrink: 0 }}
          >
            {/* Card wrapper */}
            <div style={{
              background: c.bgCard,
              border: `1px solid ${c.border}`,
              borderRadius: 20,
              padding: '32px 28px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* decorative corner glow */}
              <div style={{
                position: 'absolute', top: -40, right: -40,
                width: 160, height: 160, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,107,0,.1) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: '1rem',
                color: c.subheading,
                marginBottom: 28,
                letterSpacing: '.04em',
                textTransform: 'uppercase',
              }}>
                My Journey
              </h3>

              {/* Timeline */}
              <div>
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    className="timeline-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    style={{ position: 'relative', paddingLeft: 32, paddingBottom: i < timeline.length - 1 ? 32 : 0 }}
                  >
                    {/* line */}
                    {i < timeline.length - 1 && (
                      <div style={{
                        position: 'absolute', left: 7, top: 20, bottom: 0,
                        width: 1, background: c.timelineLine,
                      }} />
                    )}
                    {/* dot */}
                    <div style={{
                      position: 'absolute', left: 0, top: 5,
                      width: 16, height: 16, borderRadius: '50%',
                      background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
                      boxShadow: '0 0 10px rgba(255,107,0,.45)',
                      border: `2px solid ${c.bg}`,
                    }} />

                    {/* year badge */}
                    <div style={{
                      display: 'inline-block',
                      padding: '2px 10px',
                      borderRadius: 999,
                      background: c.tagBg,
                      border: `1px solid ${c.tagBorder}`,
                      color: c.tagColor,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.7rem',
                      fontWeight: 700,
                      letterSpacing: '.05em',
                      marginBottom: 6,
                    }}>
                      {item.year}
                    </div>

                    <div style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: '.92rem',
                      color: c.heading,
                      marginBottom: 2,
                      transition: 'color 0.3s ease',
                    }}>
                      {item.title}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.76rem',
                      fontWeight: 600,
                      color: c.subheading,
                      marginBottom: 6,
                    }}>
                      {item.place}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.78rem',
                      color: c.body,
                      lineHeight: 1.6,
                      transition: 'color 0.3s ease',
                    }}>
                      {item.desc}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.75 }}
                style={{ marginTop: 28, paddingTop: 24, borderTop: `1px solid ${c.border}` }}
              >
                <a
                  href="/images/U.T.A Perera CV.pdf"
                  download
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    padding: '11px 24px', borderRadius: 999,
                    background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
                    color: '#fff',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600, fontSize: '.85rem',
                    textDecoration: 'none',
                    boxShadow: '0 0 20px rgba(255,107,0,.3)',
                    transition: 'transform .2s, box-shadow .2s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 32px rgba(255,107,0,.5)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(255,107,0,.3)';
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
          </motion.div>

        </div>
      </div>
    </section>
  );
}