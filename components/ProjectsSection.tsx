'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    title: 'Travel Buddies Adventure Website',
    desc: 'Official website for Travel Buddies Adventure.LK featuring Travel Gears, tour packages, travel blogs, booking inquiries, and location showcases promoting Sri Lankan tourism.',
    category: 'web',
    tags: ['Next.js', 'React', 'TailwindCSS', 'ShadCN UI', 'Neon'],
    demo: 'https://travelbuddiesadventure.lk',
    repo: 'https://github.com/Tharinduakash',
    featured: true,
    status: 'Live',
  },

  {
    id: 2,
    title: 'Travel Lunatics Agency Platform',
    desc: 'Modern travel agency website with tour listings, travel gallery, booking forms, and SEO optimization designed to attract international travelers.',
    category: 'web',
    tags: ['Next.js', 'React', 'TailwindCSS' , 'ShadCN UI', 'Neon'],
    demo: '#',
    repo: 'https://github.com/Tharinduakash/Travel-Lunatics-Web-Application',
    featured: true,
    status: 'Live',
  },

  {
    id: 3,
    title: 'Smart NFC Business Card Platform',
    desc: 'Web application that allows professionals to create digital business cards using NFC and QR codes. Includes profile management, sharing links, and analytics tracking.',
    category: 'web',
    tags: ['React', 'Node.js', 'MongoDB', 'QR Code', 'NFC'],
    demo: '#',
    repo: 'https://github.com/Tharinduakash/SMART-CARD-GENERATOR',
    featured: true,
    status: 'Live',
  },

  {
    id: 4,
    title: 'Hybrid AI Stock Market Prediction',
    desc: 'Final-year research project building a hybrid AI framework combining machine learning models with large language models to predict global stock market trends.',
    category: 'research',
    tags: ['Python', 'ARIMA', 'XGBoost', 'LLM', 'Time Series', 'Streamlit', 'transformer', 'NLP'],
    demo: '#',
    repo: 'https://github.com/Tharinduakash/Final-Year-Research-Project',
    featured: true,
    status: 'Research',
  },

  {
    id: 5,
    title: 'Medical Drug Sales Prediction | IEEE Research',
    desc: 'Research project accepted for the International Research Conference (SCSE) 2025 and published by IEEE. Developed a medical drug sales prediction system for specific regions in Sri Lanka using Python and time-series forecasting models (ARIMA, SARIMAX). Built and deployed a public web application to visualize predictions and insights.',
    category: 'Ai',
    tags: ['Python', 'ARIMA', 'Time Series', 'Machine Learning', 'FlaskAPI'],
    demo: '#',
    repo: 'https://github.com/Tharinduakash/Pharamsectual_sales_prediction',
    featured: true,
    status: 'Published',
  },
    {
      id: 6,
      title: 'Data Warehouse & Power BI Analytics Project',
      desc: 'Developed a predictive analytics solution using Snowflake for scalable data warehousing and machine learning-based sales forecasting. Built automated data pipelines for data processing and model training, with results visualized through an interactive Power BI dashboard to provide actionable insights from historical and predicted sales trends.',
      category: 'Data',
      tags: ['Snowflake', 'Power BI', 'Data Warehouse', 'Machine Learning', 'Data Mining'],
      demo: '#',
      repo: 'https://github.com/Tharinduakash/Snowflake-warehouse-Predictions',
      featured: false,
      status: 'Completed',
    }
];

const categories = [
  { id: 'all',      label: 'All',      count: projects.length },
  { id: 'Ai',       label: 'AI & ML',  count: projects.filter(p => p.category === 'Ai').length },
  { id: 'Web',      label: 'Web Dev',  count: projects.filter(p => p.category === 'web').length },
  { id: 'Data',     label: 'Data',     count: projects.filter(p => p.category === 'Data').length },
  { id: 'research', label: 'Research', count: projects.filter(p => p.category === 'research').length },
];

const statusColors: Record<string, string> = {
  Live:      '#22c55e',
  Beta:      '#ff9f43',
  Published: '#60a5fa',
};

const tagColors = [
  'rgba(255,107,0,.12)',
  'rgba(99,102,241,.12)',
  'rgba(20,184,166,.12)',
  'rgba(236,72,153,.12)',
];

/* ─── HELPERS ───────────────────────────────────────────────────────────────── */
function useInView(threshold = 0.1) {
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

/* ─── PROJECT CARD ──────────────────────────────────────────────────────────── */
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--pj-card-hover)' : 'var(--pj-card)',
        border: `1px solid ${hovered ? 'var(--pj-border-active)' : 'var(--pj-border)'}`,
        borderRadius: 20,
        padding: '28px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        transition: 'all .25s ease',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 16px 48px rgba(255,107,0,.12)' : '0 2px 12px rgba(0,0,0,.06)',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* corner glow on hover */}
      <div style={{
        position: 'absolute', top: -40, right: -40,
        width: 140, height: 140, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,107,0,.12) 0%, transparent 70%)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity .3s',
        pointerEvents: 'none',
      }} />

      {/* top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 13,
          background: hovered ? 'rgba(255,107,0,.16)' : 'rgba(255,107,0,.1)',
          border: '1px solid rgba(255,107,0,.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#ff7a20',
          transition: 'background .25s',
          flexShrink: 0,
        }}>
       
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {project.featured && (
            <span style={{
              padding: '3px 10px', borderRadius: 999,
              background: 'rgba(255,107,0,.1)',
              border: '1px solid rgba(255,107,0,.3)',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.65rem', fontWeight: 700,
              color: '#ff9f43',
              letterSpacing: '.05em', textTransform: 'uppercase',
            }}>
              Featured
            </span>
          )}
          <span style={{
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '3px 10px', borderRadius: 999,
            background: `${statusColors[project.status]}18`,
            border: `1px solid ${statusColors[project.status]}40`,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.65rem', fontWeight: 700,
            color: statusColors[project.status],
            letterSpacing: '.05em', textTransform: 'uppercase',
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: '50%',
              background: statusColors[project.status],
              animation: project.status === 'Live' ? 'pj-pulse 2s ease-in-out infinite' : 'none',
            }} />
            {project.status}
          </span>
        </div>
      </div>

      {/* title */}
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700, fontSize: '1.05rem',
        color: 'var(--pj-heading)',
        marginBottom: 10,
        transition: 'color .3s',
      }}>
        {project.title}
      </div>

      {/* desc */}
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '.82rem',
        color: 'var(--pj-body)',
        lineHeight: 1.7,
        marginBottom: 20,
        flex: 1,
        transition: 'color .3s',
      }}>
        {project.desc}
      </div>

      {/* tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
        {project.tags.map((tag, i) => (
          <span key={tag} style={{
            padding: '4px 10px', borderRadius: 999,
            background: tagColors[i % tagColors.length],
            border: '1px solid var(--pj-border)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.72rem', fontWeight: 600,
            color: 'var(--pj-body)',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* action links */}
      <div style={{
        display: 'flex', gap: 10,
        borderTop: '1px solid var(--pj-border)',
        paddingTop: 18,
      }}>
        <a
          href={project.demo}
          style={{
            flex: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '9px 16px', borderRadius: 999,
            background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
            color: '#fff',
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600, fontSize: '.78rem',
            textDecoration: 'none',
            transition: 'opacity .2s, transform .2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '.88')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          Live Demo
        </a>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '9px 16px', borderRadius: 999,
            border: '1px solid var(--pj-border-active)',
            color: 'var(--pj-accent)',
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600, fontSize: '.78rem',
            textDecoration: 'none',
            background: 'transparent',
            transition: 'background .2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,107,0,.08)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
          Code
        </a>
      </div>
    </motion.div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────────── */
export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showFeatured, setShowFeatured] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const { ref, inView } = useInView();

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const filtered = projects
    .filter(p => activeCategory === 'all' || p.category === activeCategory)
    .filter(p => !showFeatured || p.featured);

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        background: isDark ? '#0a0a0e' : '#fdf6ee',
        padding: '110px 64px 100px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.3s ease',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        html:not(.light) {
          --pj-card:         rgba(255,255,255,.03);
          --pj-card-hover:   rgba(255,107,0,.05);
          --pj-border:       rgba(255,107,0,.14);
          --pj-border-active:rgba(255,107,0,.45);
          --pj-heading:      #ffffff;
          --pj-body:         rgba(255,255,255,.58);
          --pj-muted:        rgba(255,255,255,.35);
          --pj-accent:       #ff9f43;
          --pj-tag-bg:       rgba(255,107,0,.08);
          --pj-tag-color:    #ff9f43;
          --pj-grid:         rgba(255,107,0,.04);
          --pj-tab-text:     rgba(255,255,255,.45);
          --pj-tab-active:   #ff9f43;
          --pj-tab-active-bg:rgba(255,107,0,.12);
        }
        html.light {
          --pj-card:         rgba(255,255,255,.85);
          --pj-card-hover:   rgba(255,255,255,1);
          --pj-border:       rgba(180,70,0,.16);
          --pj-border-active:rgba(200,80,0,.45);
          --pj-heading:      #1a0a00;
          --pj-body:         #4a2e12;
          --pj-muted:        rgba(100,40,0,.5);
          --pj-accent:       #cc5500;
          --pj-tag-bg:       rgba(180,70,0,.08);
          --pj-tag-color:    #b84400;
          --pj-grid:         rgba(160,70,0,.07);
          --pj-tab-text:     rgba(80,30,0,.45);
          --pj-tab-active:   #cc5500;
          --pj-tab-active-bg:rgba(180,70,0,.1);
        }

        @keyframes pj-pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.6); }
        }

        .pj-grid-bg {
          position: absolute; inset: 0; z-index: 0;
          background-size: 48px 48px;
          background-image:
            linear-gradient(var(--pj-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--pj-grid) 1px, transparent 1px);
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        .pj-filter-btn {
          display: flex; align-items: center; gap: 6px;
          padding: 8px 18px; border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .8rem; font-weight: 600;
          border: 1px solid transparent;
          cursor: pointer; white-space: nowrap;
          transition: all .22s ease;
          color: var(--pj-tab-text);
          background: transparent;
        }
        .pj-filter-btn:hover {
          color: var(--pj-tab-active);
          background: var(--pj-tab-active-bg);
          border-color: var(--pj-border);
        }
        .pj-filter-btn.active {
          color: var(--pj-tab-active);
          background: var(--pj-tab-active-bg);
          border-color: var(--pj-border-active);
          box-shadow: 0 0 16px rgba(255,107,0,.15);
        }

        .pj-toggle {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 16px; border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .8rem; font-weight: 600;
          border: 1px solid var(--pj-border);
          cursor: pointer;
          transition: all .22s ease;
          color: var(--pj-tab-text);
          background: transparent;
        }
        .pj-toggle.on {
          color: var(--pj-tab-active);
          background: var(--pj-tab-active-bg);
          border-color: var(--pj-border-active);
        }

        .pj-empty {
          grid-column: 1/-1;
          display: flex; flex-direction: column; align-items: center;
          gap: 12px; padding: 60px 20px;
          color: var(--pj-muted);
          font-family: 'DM Sans', sans-serif;
        }

        @media (max-width: 900px) {
          #projects { padding: 90px 32px 80px !important; }
        }
        @media (max-width: 600px) {
          #projects { padding: 80px 20px 70px !important; }
          .pj-filter-row { gap: 6px !important; }
          .pj-filter-btn { padding: 7px 12px !important; font-size: .74rem !important; }
        }
      `}</style>

      <div className="pj-grid-bg" />

      {/* ambient glow */}
      <div style={{
        position: 'absolute', bottom: -80, left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 400, borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(255,107,0,.05) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(200,90,0,.07) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto' }}>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 52 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 999,
            background: 'var(--pj-tag-bg)',
            border: '1px solid var(--pj-border)',
            color: 'var(--pj-tag-color)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.76rem', fontWeight: 600,
            letterSpacing: '.07em', textTransform: 'uppercase',
            marginBottom: 18,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#ff6b00',
              boxShadow: '0 0 6px #ff6b00',
              animation: 'pj-pulse 1.8s ease-in-out infinite',
            }} />
            My Work
          </div>

          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            lineHeight: 1.08,
            color: 'var(--pj-heading)',
            margin: '0 0 6px',
            transition: 'color 0.3s ease',
          }}>
            Featured{' '}
            <span style={{
              background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Projects
            </span>
          </h2>
          <div style={{ width: 56, height: 3, borderRadius: 99, background: 'linear-gradient(90deg,#ff6b00,#ff9f43)', marginTop: 14 }} />

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(.88rem, 1.4vw, 1rem)',
            color: 'var(--pj-muted)',
            lineHeight: 1.7,
            maxWidth: 520,
            marginTop: 18,
            transition: 'color 0.3s',
          }}>
            A selection of real world projects spanning AI engineering, full-stack web development, data pipelines, and research.
          </p>
        </motion.div>

        {/* ── FILTER BAR ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="pj-filter-row"
          style={{
            display: 'flex', flexWrap: 'wrap', alignItems: 'center',
            gap: 8, marginBottom: 40,
          }}
        >
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`pj-filter-btn${activeCategory === cat.id ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
              <span style={{
                padding: '1px 7px', borderRadius: 999,
                background: activeCategory === cat.id ? 'rgba(255,107,0,.2)' : 'rgba(128,128,128,.12)',
                fontSize: '.68rem', fontWeight: 700,
                color: activeCategory === cat.id ? '#ff9f43' : 'var(--pj-muted)',
                transition: 'all .22s',
              }}>
                {cat.count}
              </span>
            </button>
          ))}

          {/* divider */}
          <div style={{ flex: 1 }} />

          {/* featured toggle */}
          <button
            className={`pj-toggle${showFeatured ? ' on' : ''}`}
            onClick={() => setShowFeatured(f => !f)}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill={showFeatured ? '#ff9f43' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Featured only
          </button>
        </motion.div>

        {/* ── GRID ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${showFeatured}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 24,
            }}
          >
            {filtered.length > 0 ? (
              filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))
            ) : (
              <div className="pj-empty">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem' }}>
                  No projects match this filter
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── FOOTER CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: 60 }}
        >
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.9rem',
            color: 'var(--pj-muted)',
            marginBottom: 18,
          }}>
            Want to see more? All projects are on GitHub.
          </p>
          <a
            href="https://github.com/Tharinduakash"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '13px 32px', borderRadius: 999,
              border: '1.5px solid rgba(255,107,0,.45)',
              color: isDark ? '#ff9f43' : '#b84400',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600, fontSize: '.88rem',
              textDecoration: 'none',
              background: 'transparent',
              transition: 'background .2s, transform .2s, box-shadow .2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = 'rgba(255,107,0,.08)';
              el.style.transform = 'translateY(-2px)';
              el.style.boxShadow = '0 8px 28px rgba(255,107,0,.15)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = 'transparent';
              el.style.transform = 'translateY(0)';
              el.style.boxShadow = 'none';
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            View All on GitHub
          </a>
        </motion.div>

      </div>
    </section>
  );
}