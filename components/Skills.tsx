'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    skills: [
      { name: 'React',       level: 95 },
      { name: 'Next.js',     level: 92 },
      { name: 'TypeScript',  level: 88 },
      { name: 'Tailwind CSS',level: 90 },
      { name: 'Framer Motion',level: 80 },
      { name: 'JavaScript',      level: 82 },
      { name: 'Wordpress',      level: 82 },

    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    skills: [
      { name: 'Node.js',     level: 90 },
      { name: '.Net',     level: 88 },
      { name: 'Python',      level: 85 },
      { name: 'FastAPI',     level: 78 },
      { name: 'REST APIs',   level: 92 },
      { name: 'Java',     level: 70 },
      { name: 'Spring boot',      level: 72 },
    ],
  },
  {
    id: 'ai',
    label: 'AI & ML',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4"/><path d="M12 14a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4"/><path d="M2 9a4 4 0 0 1 4 4 4 4 0 0 1-4 4"/><path d="M22 9a4 4 0 0 0-4 4 4 4 0 0 0 4 4"/>
      </svg>
    ),
    skills: [
      { name: 'ARIMA/Prophet',  level: 75 },
      { name: 'TensorFlow',  level: 82 },
      { name: 'PyTorch',     level: 78 },
      { name: 'OpenAI API',  level: 90 },
      { name: 'LangChain',   level: 85 },
      { name: 'Scikit-learn',level: 80 },
      { name: 'NLP',         level: 75 },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    skills: [
      { name: 'PostgreSQL',  level: 85 },
      { name: 'MongoDB',     level: 88 },
      { name: 'MySQL',       level: 82 },
      { name: 'Oracle',       level: 75 },
      { name: 'Neon',      level: 80 },
      { name: 'Postgresql',    level: 78 },
      { name: 'Supabase',    level: 78 },

    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    skills: [
      { name: 'Git',         level: 94 },
      { name: 'Figma',       level: 78 },
      { name: 'VS Code',     level: 96 },
      { name: 'Postman',     level: 88 },
      { name: 'Jira',        level: 75 },
      { name: 'GitHub',      level: 92 },
      { name: 'Swagger',      level: 92 },
    ],
  },
];

/* ─── HELPERS ───────────────────────────────────────────────────────────────── */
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

function getLevelLabel(level: number) {
  if (level >= 90) return 'Expert';
  if (level >= 80) return 'Advanced';
  if (level >= 70) return 'Proficient';
  return 'Familiar';
}

/* ─── SKILL BAR ─────────────────────────────────────────────────────────────── */
function SkillBar({ name, level, index, animate }: { name: string; level: number; index: number; animate: boolean }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '.85rem', fontWeight: 600,
          color: 'var(--sk-text)',
          transition: 'color 0.3s',
        }}>
          {name}
        </span>
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '.7rem', fontWeight: 700,
          color: 'var(--sk-accent)',
          letterSpacing: '.04em',
          textTransform: 'uppercase' as const,
        }}>
          {getLevelLabel(level)}
        </span>
      </div>
      {/* track */}
      <div style={{
        height: 5, borderRadius: 99,
        background: 'var(--sk-track)',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animate ? `${level}%` : 0 }}
          transition={{ duration: 1, delay: 0.1 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%',
            borderRadius: 99,
            background: 'linear-gradient(90deg, #ff6b00, #ff9f43)',
            boxShadow: '0 0 8px rgba(255,107,0,.5)',
            position: 'relative',
          }}
        >
          {/* shimmer */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 99,
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,.35) 50%, transparent 100%)',
            backgroundSize: '200% 100%',
            animation: 'sk-shimmer 2s linear infinite',
          }} />
        </motion.div>
      </div>
    </div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────────── */
export function Skills() {
  const [isDark, setIsDark] = useState(true);
  const [active, setActive] = useState('frontend');
  const { ref, inView } = useInView(0.1);

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const activeCategory = skillCategories.find(c => c.id === active)!;

  return (
    <section
      id="skills"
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

        :root {
          --sk-accent: #ff9f43;
          --sk-accent2: #ff6b00;
        }
        html:not(.light) {
          --sk-bg: #0d0d12;
          --sk-card: rgba(255,255,255,.03);
          --sk-card-hover: rgba(255,107,0,.07);
          --sk-border: rgba(255,107,0,.15);
          --sk-border-active: rgba(255,107,0,.55);
          --sk-text: rgba(255,255,255,.85);
          --sk-muted: rgba(255,255,255,.45);
          --sk-track: rgba(255,255,255,.08);
          --sk-tag-bg: rgba(255,107,0,.1);
          --sk-tag-color: #ff9f43;
          --sk-heading: #ffffff;
          --sk-tab-text: rgba(255,255,255,.5);
          --sk-tab-active-bg: rgba(255,107,0,.12);
          --sk-tab-active-text: #ff9f43;
          --sk-grid: rgba(255,107,0,.04);
        }
        html.light {
          --sk-bg: #f7f0e8;
          --sk-card: rgba(255,255,255,.8);
          --sk-card-hover: rgba(255,107,0,.05);
          --sk-border: rgba(180,70,0,.18);
          --sk-border-active: rgba(200,80,0,.5);
          --sk-text: #3d2000;
          --sk-muted: rgba(100,40,0,.5);
          --sk-track: rgba(0,0,0,.08);
          --sk-tag-bg: rgba(180,70,0,.09);
          --sk-tag-color: #b84400;
          --sk-heading: #1a0a00;
          --sk-tab-text: rgba(80,30,0,.5);
          --sk-tab-active-bg: rgba(180,70,0,.1);
          --sk-tab-active-text: #cc5500;
          --sk-grid: rgba(160,70,0,.07);
        }

        @keyframes sk-shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }

        .sk-tab {
          display: flex; align-items: center; gap: 8px;
          padding: 9px 18px; border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .82rem; font-weight: 600;
          border: 1px solid transparent;
          cursor: pointer; white-space: nowrap;
          transition: all .22s ease;
          color: var(--sk-tab-text);
          background: transparent;
        }
        .sk-tab:hover {
          color: var(--sk-tab-active-text);
          background: var(--sk-tab-active-bg);
          border-color: var(--sk-border);
        }
        .sk-tab.active {
          color: var(--sk-tab-active-text);
          background: var(--sk-tab-active-bg);
          border-color: var(--sk-border-active);
          box-shadow: 0 0 16px rgba(255,107,0,.15);
        }

        .sk-chip {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .8rem; font-weight: 600;
          border: 1px solid var(--sk-border);
          background: var(--sk-card);
          color: var(--sk-text);
          transition: all .2s ease;
          cursor: default;
        }
        .sk-chip:hover {
          border-color: var(--sk-border-active);
          background: var(--sk-card-hover);
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(255,107,0,.1);
        }

        .sk-grid-bg {
          position: absolute; inset: 0; z-index: 0;
          background-size: 48px 48px;
          background-image:
            linear-gradient(var(--sk-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--sk-grid) 1px, transparent 1px);
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        .sk-panel {
          border-radius: 20px;
          background: var(--sk-card);
          border: 1px solid var(--sk-border);
          transition: background 0.3s, border-color 0.3s;
        }

        @media (max-width: 900px) {
          #skills { padding: 90px 32px 80px !important; }
          .sk-layout { flex-direction: column !important; }
          .sk-sidebar { width: 100% !important; flex-direction: row !important; flex-wrap: wrap !important; gap: 8px !important; }
          .sk-tab { padding: 8px 14px !important; font-size: .76rem !important; }
        }
        @media (max-width: 600px) {
          #skills { padding: 80px 20px 70px !important; }
        }
      `}</style>

      <div className="sk-grid-bg" />

      {/* ambient glow */}
      <div style={{
        position: 'absolute', top: '30%', right: -100, width: 500, height: 500,
        borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(255,107,0,.05) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(200,90,0,.07) 0%, transparent 70%)',
        filter: 'blur(50px)', pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto' }}>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 56 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 999,
            background: 'var(--sk-tag-bg)',
            border: '1px solid var(--sk-border)',
            color: 'var(--sk-tag-color)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.76rem', fontWeight: 600,
            letterSpacing: '.07em', textTransform: 'uppercase',
            marginBottom: 18,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#ff6b00',
              animation: 'sk-shimmer 1.8s ease-in-out infinite',
              boxShadow: '0 0 6px #ff6b00',
            }} />
            What I Work With
          </div>

          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            lineHeight: 1.08,
            color: 'var(--sk-heading)',
            margin: '0 0 6px',
            transition: 'color 0.3s ease',
          }}>
            Skills &{' '}
            <span style={{
              background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Expertise
            </span>
          </h2>
          <div style={{ width: 56, height: 3, borderRadius: 99, background: 'linear-gradient(90deg,#ff6b00,#ff9f43)', marginTop: 14 }} />

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(.88rem, 1.4vw, 1rem)',
            color: 'var(--sk-muted)',
            lineHeight: 1.7,
            maxWidth: 520,
            marginTop: 18,
            transition: 'color 0.3s',
          }}>
           An evolving skill set across Data Science, and modern web technologies designed to build scalable, intelligent systems that solve real world problems.
          </p>
        </motion.div>

        {/* ── LAYOUT: tabs left + panel right ── */}
        <div className="sk-layout" style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>

          {/* SIDEBAR TABS */}
          <motion.div
            className="sk-sidebar"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              display: 'flex', flexDirection: 'column', gap: 6,
              width: 200, flexShrink: 0,
            }}
          >
            {skillCategories.map(cat => (
              <button
                key={cat.id}
                className={`sk-tab${active === cat.id ? ' active' : ''}`}
                onClick={() => setActive(cat.id)}
              >
                <span style={{ opacity: active === cat.id ? 1 : 0.6 }}>{cat.icon}</span>
                {cat.label}
              </button>
            ))}

            {/* total skills count */}
            <div style={{
              marginTop: 16, padding: '14px 16px', borderRadius: 14,
              background: 'rgba(255,107,0,.06)',
              border: '1px solid rgba(255,107,0,.15)',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800, fontSize: '1.6rem',
                background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1.1,
              }}>
                {skillCategories.reduce((a, c) => a + c.skills.length, 0)}+
              </div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.7rem', fontWeight: 600,
                color: 'var(--sk-muted)',
                textTransform: 'uppercase', letterSpacing: '.06em',
                marginTop: 4,
              }}>
                Total Skills
              </div>
            </div>
          </motion.div>

          {/* MAIN PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ flex: 1, minWidth: 0 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="sk-panel"
                style={{ padding: '32px 36px' }}
              >
                {/* Panel header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 12,
                      background: 'rgba(255,107,0,.1)',
                      border: '1px solid rgba(255,107,0,.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#ff7a20',
                    }}>
                      {activeCategory.icon}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 800, fontSize: '1.15rem',
                        color: 'var(--sk-heading)',
                        transition: 'color 0.3s',
                      }}>
                        {activeCategory.label}
                      </div>
                      <div style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '.75rem', color: 'var(--sk-muted)',
                        marginTop: 1,
                      }}>
                        {activeCategory.skills.length} skills
                      </div>
                    </div>
                  </div>

                  {/* avg level badge */}
                  <div style={{
                    padding: '6px 14px', borderRadius: 999,
                    background: 'rgba(255,107,0,.1)',
                    border: '1px solid rgba(255,107,0,.25)',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '.75rem', fontWeight: 700,
                    color: '#ff9f43',
                  }}>
                    Avg {Math.round(activeCategory.skills.reduce((a, s) => a + s.level, 0) / activeCategory.skills.length)}%
                  </div>
                </div>

                {/* Skill bars */}
                <div style={{ marginBottom: 32 }}>
                  {activeCategory.skills.map((skill, i) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} index={i} animate={inView} />
                  ))}
                </div>

                {/* Chip row */}
                <div style={{ borderTop: '1px solid var(--sk-border)', paddingTop: 24 }}>
                  <div style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '.72rem', fontWeight: 600,
                    color: 'var(--sk-muted)',
                    textTransform: 'uppercase', letterSpacing: '.08em',
                    marginBottom: 12,
                  }}>
                    Quick View
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {activeCategory.skills.map((skill, i) => (
                      <motion.span
                        key={skill.name}
                        className="sk-chip"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.04 }}
                      >
                        <span style={{
                          width: 6, height: 6, borderRadius: '50%',
                          background: `hsl(${25 + (skill.level / 100) * 20}, 100%, ${50 + (skill.level / 100) * 10}%)`,
                          flexShrink: 0,
                        }} />
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ── ALL CHIPS (collapsed overview) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{ marginTop: 48 }}
        >
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700, fontSize: '.85rem',
            color: 'var(--sk-muted)',
            textTransform: 'uppercase', letterSpacing: '.08em',
            marginBottom: 16, textAlign: 'center',
          }}>
            All Technologies
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {skillCategories.flatMap(cat =>
              cat.skills.map((skill, i) => (
                <motion.span
                  key={`${cat.id}-${skill.name}`}
                  className="sk-chip"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.45 + i * 0.02 }}
                  onClick={() => setActive(cat.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {skill.name}
                </motion.span>
              ))
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}