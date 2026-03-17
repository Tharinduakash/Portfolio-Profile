'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);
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

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Tharinduakash',
    color: '#e0e0e0',
    lightColor: '#1a0a00',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/tharinduakash/',
    color: '#0A66C2',
    lightColor: '#0A66C2',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:akashperera820@gmail.com',
    color: '#EA4335',
    lightColor: '#c0291e',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@Tra_vel_Buddies_Adventure_LK',
    color: '#FF0000',
    lightColor: '#cc0000',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/0717787530',
    color: '#25D366',
    lightColor: '#1aad50',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    label: 'Fiverr',
    href: 'https://www.fiverr.com/akashperera820/portfolio',
    color: '#1DBF73',
    lightColor: '#17a862',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-1.2c-.694 0-.96.486-.96 1.094v3.412h-1.874v-4.506h-.73c-.69 0-.963.486-.963 1.094v3.412h-1.875v-6.138h1.875v.79c.317-.557.733-.79 1.188-.79h1.38v.79c.317-.557.732-.79 1.188-.79h1.97v2.632zm-8.865-1.006c0-.88.713-1.358 1.596-1.358.669 0 1.29.316 1.577.893l-1.315.77c-.12-.234-.316-.352-.547-.352-.23 0-.42.14-.42.37.002.62 2.394.42 2.394 2.157 0 .99-.822 1.465-1.73 1.465-.766 0-1.52-.36-1.808-.99l1.334-.77c.142.28.37.42.64.42.234 0 .44-.12.44-.37-.002-.662-2.162-.452-2.162-2.235zm-2.43-3.175c0 .566-.454 1.018-1.02 1.018s-1.018-.452-1.018-1.018c0-.566.452-1.018 1.018-1.018.566 0 1.02.452 1.02 1.018zm-1.905 8.588V9.15h1.876v7.14h-1.876zm-1.784 0H4.89c-2.494 0-4.39-1.657-4.39-4.127 0-2.452 1.896-4.128 4.39-4.128h2.136v1.874H4.89c-1.327 0-2.412.895-2.412 2.254 0 1.36 1.085 2.254 2.412 2.254h.665V12.41h1.874v4.88z"/>
      </svg>
    ),
  },
];

const quickLinks = [
  { name: 'Home',         href: '#' },
  { name: 'About',        href: '#about' },
  { name: 'Skills',       href: '#skills' },
  { name: 'Projects',     href: '#projects' },
  { name: 'Experience',   href: '#experience' },
  { name: 'Contact',      href: '#contact' },
];

const services = [
  'Web Development',
  'Data Visualization',
  'UI/UX Design',
  'Data Analysis',
];

export function Footer() {
  const [isDark, setIsDark] = useState(true);
  const { ref, inView } = useInView(0.05);

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer
      ref={ref}
      style={{
        background: isDark ? '#080810' : '#f0e8dc',
        borderTop: `1px solid ${isDark ? 'rgba(255,107,0,.14)' : 'rgba(180,70,0,.15)'}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.3s ease',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes ft-pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.6); }
        }

        .ft-grid-bg {
          position: absolute; inset: 0; z-index: 0;
          background-size: 48px 48px;
          pointer-events: none;
          mask-image: radial-gradient(ellipse 100% 100% at 50% 100%, black 30%, transparent 100%);
        }

        .ft-quick-link {
          font-family: 'DM Sans', sans-serif;
          font-size: .82rem; font-weight: 500;
          text-decoration: none;
          display: flex; align-items: center; gap: 7px;
          transition: color .2s, transform .2s;
          padding: 3px 0;
        }
        .ft-quick-link:hover { transform: translateX(4px); }

        .ft-social-btn {
          width: 38px; height: 38px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid;
          text-decoration: none;
          transition: transform .2s, box-shadow .2s, background .2s, border-color .2s;
          opacity: 0.8;
        }
        .ft-social-btn:hover {
          transform: translateY(-3px);
          opacity: 1;
        }

        .ft-bottom-link {
          font-family: 'DM Sans', sans-serif;
          font-size: .76rem; font-weight: 500;
          text-decoration: none;
          transition: color .2s;
        }

        @media (max-width: 768px) {
          .ft-grid { grid-template-columns: 1fr 1fr !important; }
          .ft-brand-col { grid-column: 1 / -1 !important; }
        }
        @media (max-width: 480px) {
          .ft-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* bg grid */}
      <div
        className="ft-grid-bg"
        style={{
          backgroundImage: isDark
            ? `linear-gradient(rgba(255,107,0,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,.04) 1px, transparent 1px)`
            : `linear-gradient(rgba(160,70,0,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(160,70,0,.07) 1px, transparent 1px)`,
        }}
      />

      {/* top glow */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 700, height: 2,
        background: 'linear-gradient(90deg, transparent, #ff6b00, #ff9f43, transparent)',
        opacity: 0.6,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', padding: '64px 64px 0' }}>

        {/* ── MAIN GRID ── */}
        <div
          className="ft-grid"
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.4fr', gap: 48, marginBottom: 52 }}
        >

          {/* BRAND COL */}
          <motion.div
            className="ft-brand-col"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* logo */}
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800, fontSize: '1.6rem',
              background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: 14,
              letterSpacing: '-.5px',
            }}>
              AKASH
            </div>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.84rem',
              color: isDark ? 'rgba(255,255,255,.5)' : 'rgba(60,30,5,.6)',
              lineHeight: 1.75,
              maxWidth: 280,
              marginBottom: 24,
              transition: 'color .3s',
            }}>
              Full stack developer & Data Science crafting modern, scalable digital experiences. Available for freelance work worldwide.
            </p>

            {/* availability */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '7px 14px', borderRadius: 999,
              background: 'rgba(34,197,94,.08)',
              border: '1px solid rgba(34,197,94,.2)',
              marginBottom: 28,
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#22c55e', boxShadow: '0 0 6px #22c55e',
                animation: 'ft-pulse 2s ease-in-out infinite',
              }} />
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.74rem', fontWeight: 700,
                color: '#22c55e',
              }}>
                Available for freelance
              </span>
            </div>

            {/* social icons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {socialLinks.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="ft-social-btn"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 0.8, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  style={{
                    color: isDark ? s.color : s.lightColor,
                    borderColor: isDark ? `${s.color}25` : `${s.lightColor}30`,
                    background: isDark ? `${s.color}0d` : `${s.lightColor}0d`,
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.boxShadow = `0 6px 20px ${isDark ? s.color : s.lightColor}30`;
                    el.style.borderColor = isDark ? `${s.color}55` : `${s.lightColor}55`;
                    el.style.background = isDark ? `${s.color}1a` : `${s.lightColor}1a`;
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.boxShadow = 'none';
                    el.style.borderColor = isDark ? `${s.color}25` : `${s.lightColor}30`;
                    el.style.background = isDark ? `${s.color}0d` : `${s.lightColor}0d`;
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700, fontSize: '.82rem',
              color: isDark ? 'rgba(255,255,255,.35)' : 'rgba(100,40,0,.4)',
              textTransform: 'uppercase', letterSpacing: '.08em',
              marginBottom: 18,
            }}>
              Navigation
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {quickLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="ft-quick-link"
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
                  style={{ color: isDark ? 'rgba(255,255,255,.55)' : 'rgba(60,30,5,.6)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#ff9f43')}
                  onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = isDark ? 'rgba(255,255,255,.55)' : 'rgba(60,30,5,.6)')}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ff6b00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* SERVICES */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700, fontSize: '.82rem',
              color: isDark ? 'rgba(255,255,255,.35)' : 'rgba(100,40,0,.4)',
              textTransform: 'uppercase', letterSpacing: '.08em',
              marginBottom: 18,
            }}>
              Services
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {services.map((s, i) => (
                <motion.div
                  key={s}
                  className="ft-quick-link"
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
                  style={{
                    color: isDark ? 'rgba(255,255,255,.55)' : 'rgba(60,30,5,.6)',
                    cursor: 'default',
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ff6b00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                  {s}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CONTACT SNIPPET */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700, fontSize: '.82rem',
              color: isDark ? 'rgba(255,255,255,.35)' : 'rgba(100,40,0,.4)',
              textTransform: 'uppercase', letterSpacing: '.08em',
              marginBottom: 18,
            }}>
              Contact
            </div>

            {[
              {
                icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                label: 'akashperera820@gmail.com',
                href: 'mailto:akashperera820@gmail.com',
              },
              {
                icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
                label: 'Colombo, Sri Lanka',
                href: '#',
              },
              {
                icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
                label: 'Open to collaboration',
                href: '#contact',
              },
            ].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: 10,
                  marginBottom: 14, textDecoration: 'none',
                  color: isDark ? 'rgba(255,255,255,.5)' : 'rgba(60,30,5,.6)',
                  transition: 'color .2s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#ff9f43')}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = isDark ? 'rgba(255,255,255,.5)' : 'rgba(60,30,5,.6)')}
              >
                <span style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: 'rgba(255,107,0,.08)',
                  border: '1px solid rgba(255,107,0,.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#ff7a20', flexShrink: 0,
                }}>
                  {item.icon}
                </span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.78rem', lineHeight: 1.5, paddingTop: 4 }}>
                  {item.label}
                </span>
              </motion.a>
            ))}

            {/* CTA button */}
            <motion.a
              href="#contact"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '10px 20px', borderRadius: 999,
                background: 'linear-gradient(135deg,#ff6b00,#ff9f43)',
                color: '#fff',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600, fontSize: '.8rem',
                textDecoration: 'none',
                boxShadow: '0 0 18px rgba(255,107,0,.28)',
                transition: 'transform .2s, box-shadow .2s',
                marginTop: 4,
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.transform = 'translateY(-2px)';
                el.style.boxShadow = '0 0 28px rgba(255,107,0,.45)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = '0 0 18px rgba(255,107,0,.28)';
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              Hire Me
            </motion.a>
          </motion.div>

        </div>

        {/* ── DIVIDER ── */}
        <div style={{
          height: 1,
          background: isDark
            ? 'linear-gradient(90deg, transparent, rgba(255,107,0,.2), rgba(255,159,67,.2), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(180,70,0,.2), transparent)',
        }} />

        {/* ── BOTTOM BAR ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: 'flex', flexWrap: 'wrap',
            alignItems: 'center', justifyContent: 'space-between',
            gap: 14, padding: '22px 0 28px',
          }}
        >
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.74rem',
            color: isDark ? 'rgba(255,255,255,.28)' : 'rgba(60,30,5,.4)',
            margin: 0,
            transition: 'color .3s',
          }}>
            © {year}{' '}
            <span style={{
              background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 700,
            }}>
              Tharindu Akash
            </span>
            {' '}— Built with Next.js 
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {['Privacy', 'Terms', 'Sitemap'].map(item => (
              <a
                key={item}
                href="#"
                className="ft-bottom-link"
                style={{ color: isDark ? 'rgba(255,255,255,.28)' : 'rgba(60,30,5,.4)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#ff9f43')}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = isDark ? 'rgba(255,255,255,.28)' : 'rgba(60,30,5,.4)')}
              >
                {item}
              </a>
            ))}
          </div>

          {/* back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'rgba(255,107,0,.08)',
              border: '1px solid rgba(255,107,0,.2)',
              borderRadius: 999,
              padding: '6px 14px',
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.74rem', fontWeight: 600,
              color: '#ff9f43',
              transition: 'background .2s, transform .2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'rgba(255,107,0,.15)';
              el.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'rgba(255,107,0,.08)';
              el.style.transform = 'translateY(0)';
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
            Back to top
          </button>
        </motion.div>

      </div>
    </footer>
  );
}