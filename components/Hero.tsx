'use client';

import Image from 'next/image';
import { Github, Linkedin, Mail, Youtube, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const socialLinks = [
  { icon: Github,        href: 'https://github.com/Tharinduakash',                     label: 'GitHub',    darkColor: '#e0e0e0',  lightColor: '#1a0a00' },
  { icon: Linkedin,      href: 'https://www.linkedin.com/in/tharinduakash/',            label: 'LinkedIn',  darkColor: '#0A66C2',  lightColor: '#0A66C2' },
  { icon: Mail,          href: 'mailto:akashperera820@gmail.com',                       label: 'Email',     darkColor: '#EA4335',  lightColor: '#c0291e' },
  {
    icon: ({ size }: { size: number }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-1.2c-.694 0-.96.486-.96 1.094v3.412h-1.874v-4.506h-.73c-.69 0-.963.486-.963 1.094v3.412h-1.875v-6.138h1.875v.79c.317-.557.733-.79 1.188-.79h1.38v.79c.317-.557.732-.79 1.188-.79h1.97v2.632zm-8.865-1.006c0-.88.713-1.358 1.596-1.358.669 0 1.29.316 1.577.893l-1.315.77c-.12-.234-.316-.352-.547-.352-.23 0-.42.14-.42.37.002.62 2.394.42 2.394 2.157 0 .99-.822 1.465-1.73 1.465-.766 0-1.52-.36-1.808-.99l1.334-.77c.142.28.37.42.64.42.234 0 .44-.12.44-.37-.002-.662-2.162-.452-2.162-2.235zm-2.43-3.175c0 .566-.454 1.018-1.02 1.018s-1.018-.452-1.018-1.018c0-.566.452-1.018 1.018-1.018.566 0 1.02.452 1.02 1.018zm-1.905 8.588V9.15h1.876v7.14h-1.876zm-1.784 0H4.89c-2.494 0-4.39-1.657-4.39-4.127 0-2.452 1.896-4.128 4.39-4.128h2.136v1.874H4.89c-1.327 0-2.412.895-2.412 2.254 0 1.36 1.085 2.254 2.412 2.254h.665V12.41h1.874v4.88z"/>
      </svg>
    ),
    href: 'https://www.fiverr.com/akashperera820/portfolio', label: 'Fiverr',     darkColor: '#1DBF73', lightColor: '#17a862',
  },
  { icon: Youtube,       href: 'https://www.youtube.com/@Tra_vel_Buddies_Adventure_LK', label: 'YouTube',   darkColor: '#FF0000',  lightColor: '#cc0000' },
  { icon: MessageCircle, href: 'https://wa.me/0717787530',                              label: 'WhatsApp',  darkColor: '#25D366',  lightColor: '#1aad50' },
];

const floatVariants = {
  animate: {
    x: [0, 18, 0, -18, 0],
    y: [0, -8, -14, -8, 0],
    transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
  },
};
const glowVariants = {
  animate: {
    opacity: [0.5, 0.85, 0.5],
    scale: [1, 1.06, 1],
    transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
  },
};

export function Hero() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '100px 64px 60px',
        position: 'relative', overflow: 'hidden',
        background: isDark ? '#0a0a0e' : '#fdf6ee',
        transition: 'background 0.3s ease',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        /* ── TAG ── */
        .hero-tag {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 14px; border-radius: 999px;
          border: 1px solid rgba(255,107,0,0.3);
          background: rgba(255,107,0,0.08);
          font-family: 'DM Sans', sans-serif;
          font-size: .78rem; font-weight: 600;
          color: #ff9f43;
          letter-spacing: .06em; text-transform: uppercase;
          margin-bottom: 20px;
          transition: all 0.3s ease;
        }
        html.light .hero-tag {
          border-color: rgba(180,70,0,.3);
          background: rgba(180,70,0,.07);
          color: #b84400;
        }
        .hero-tag .dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #ff6b00;
          animation: pulse-dot 1.8s ease-in-out infinite;
        }
        html.light .hero-tag .dot { background: #cc5500; }
        @keyframes pulse-dot {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.6); }
        }

        /* ── HEADING ── */
        .hero-name {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(1.9rem, 4.5vw, 3.2rem);
          line-height: 1.08;
          color: #ffffff;
          margin: 0 0 6px;
          transition: color 0.3s ease;
        }
        html.light .hero-name { color: #1a0a00 !important; }

        .hero-name .orange {
          background: linear-gradient(90deg,#ff6b00,#ff9f43);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        html.light .hero-name .orange {
          background: linear-gradient(90deg,#cc4400,#e87020);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── ROLE ── */
        .hero-role {
          font-family: 'Syne', sans-serif;
          font-size: clamp(.95rem, 2.2vw, 1.2rem);
          font-weight: 700;
          color: rgba(255,255,255,.45);
          margin: 0 0 18px;
          letter-spacing: .04em;
          text-transform: uppercase;
          transition: color 0.3s ease;
        }
        html.light .hero-role { color: #8a4a00 !important; }

        /* ── DESC ── */
        .hero-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(.85rem, 1.6vw, .97rem);
          color: rgba(255,255,255,.55);
          line-height: 1.75;
          max-width: 480px;
          margin: 0 0 32px;
          transition: color 0.3s ease;
        }
        html.light .hero-desc { color: #3d2000 !important; }

        /* ── BUTTONS ── */
        .btn-primary {
          padding: 12px 28px; border-radius: 999px;
          background: linear-gradient(135deg,#ff6b00,#ff9f43);
          color: #fff;
          font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: .88rem;
          text-decoration: none;
          box-shadow: 0 0 24px rgba(255,107,0,.35);
          transition: transform .2s, box-shadow .2s;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 0 38px rgba(255,107,0,.5); }
        html.light .btn-primary { box-shadow: 0 0 18px rgba(200,80,0,.22); }
        html.light .btn-primary:hover { box-shadow: 0 0 30px rgba(200,80,0,.38); }

        .btn-outline {
          padding: 12px 28px; border-radius: 999px;
          border: 1.5px solid rgba(255,107,0,.45);
          color: #ff9f43;
          font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: .88rem;
          text-decoration: none; background: transparent;
          transition: background .2s, transform .2s, color .2s, border-color .2s;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-outline:hover { background: rgba(255,107,0,.1); transform: translateY(-2px); }
        html.light .btn-outline { border-color: rgba(180,70,0,.5); color: #b84400; }
        html.light .btn-outline:hover { background: rgba(180,70,0,.08); }

        /* ── SOCIAL ── */
        .social-row { display: flex; flex-wrap: wrap; gap: 14px; }
        .social-chip {
          display: flex; align-items: center; justify-content: center;
          width: 40px; height: 40px;
          border-radius: 10px; border: none; background: transparent;
          text-decoration: none;
          transition: transform .2s, filter .2s, opacity .2s;
          opacity: 0.78;
        }
        .social-chip:hover {
          transform: translateY(-4px) scale(1.15);
          filter: brightness(1.3) drop-shadow(0 4px 8px currentColor);
          opacity: 1;
        }

        /* ── PHOTO FRAME ── */
        .photo-frame {
          position: relative;
          width: clamp(240px, 28vw, 360px);
          aspect-ratio: 3/4; flex-shrink: 0;
        }
        .photo-corner {
          position: absolute; width: 30px; height: 30px;
          border-style: solid; border-width: 0;
          transition: border-color 0.3s ease;
        }
        html:not(.light) .photo-corner { border-color: #ff6b00; }
        html.light      .photo-corner { border-color: #cc5500; }
        .photo-corner.tl { top:-4px;    left:-4px;  border-top-width:3px;    border-left-width:3px;   border-radius:4px 0 0 0; }
        .photo-corner.tr { top:-4px;    right:-4px; border-top-width:3px;    border-right-width:3px;  border-radius:0 4px 0 0; }
        .photo-corner.bl { bottom:-4px; left:-4px;  border-bottom-width:3px; border-left-width:3px;   border-radius:0 0 0 4px; }
        .photo-corner.br { bottom:-4px; right:-4px; border-bottom-width:3px; border-right-width:3px;  border-radius:0 0 4px 0; }
        .photo-inner {
          width: 100%; height: 100%;
          border-radius: 16px; overflow: hidden;
          border: 2px solid rgba(255,107,0,.4);
          position: relative;
          transition: border-color 0.3s ease;
        }
        html.light .photo-inner { border-color: rgba(180,70,0,.45); }

        /* ── BG GRID ── */
        .hero-grid {
          position: absolute; inset: 0; z-index: 0;
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%);
        }
        html:not(.light) .hero-grid {
          background-image:
            linear-gradient(rgba(255,107,0,.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,0,.04) 1px, transparent 1px);
        }
        html.light .hero-grid {
          background-image:
            linear-gradient(rgba(160,70,0,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(160,70,0,.07) 1px, transparent 1px);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) { #home { padding: 100px 32px 60px !important; } }
        @media (max-width: 768px) {
          .hero-inner    { flex-direction: column-reverse !important; align-items: center !important; text-align: center; }
          .hero-desc     { margin: 0 auto 32px !important; }
          .hero-btns     { justify-content: center !important; }
          .social-row    { justify-content: center !important; }
          .photo-frame   { width: clamp(180px, 55vw, 260px) !important; }
        }
        @media (max-width: 480px) { #home { padding: 90px 20px 60px !important; } }
      `}</style>

      {/* bg grid */}
      <div className="hero-grid" />

      {/* radial glow */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: isDark
          ? 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(255,107,0,.07) 0%, transparent 70%)'
          : 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(200,90,0,.10) 0%, transparent 70%)',
        pointerEvents: 'none', transition: 'background 0.3s ease',
      }} />

      {/* CONTENT */}
      <div
        className="hero-inner"
        style={{ position:'relative', zIndex:1, maxWidth:1200, width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', gap:48 }}
      >
        {/* LEFT */}
        <div style={{ flex:1, minWidth:0 }}>

          <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7 }}>
            <div className="hero-tag">
              <span className="dot" />
              Available for freelance work
            </div>
          </motion.div>

          <motion.h1
            className="hero-name"
            initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.1 }}
          >
            HELLO, I&apos;M <span className="orange">THARINDU AKASH</span>
          </motion.h1>

          <motion.p
            className="hero-role"
            initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.18 }}
          >
            Software Developer
          </motion.p>

          <motion.p
            className="hero-desc"
            initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.26 }}
          >
            A Freelance Software &amp; Web Developer crafting modern, scalable
            digital experiences from sleek frontends to powerful backends.
          </motion.p>

          <motion.div
            className="hero-btns"
            initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.34 }}
            style={{ display:'flex', gap:14, flexWrap:'wrap', marginBottom:40 }}
          >
            <a href="#portfolio" className="btn-primary">View My Works</a>
            <a href="/images/U.T.A Perera CV.pdf" download className="btn-outline">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download CV
            </a>
          </motion.div>

          <motion.div
            className="social-row"
            initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.42 }}
          >
            {socialLinks.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank" rel="noopener noreferrer"
                className="social-chip"
                aria-label={s.label}
                style={{ color: isDark ? s.darkColor : s.lightColor, transition:'color 0.3s ease' }}
                initial={{ opacity:0, scale:.85 }}
                animate={{ opacity:.78, scale:1 }}
                transition={{ duration:.4, delay:.45 + i * .05 }}
              >
                <s.icon size={24} />
              </motion.a>
            ))}
          </motion.div>

        </div>

        {/* RIGHT: floating photo */}
        <motion.div variants={floatVariants} animate="animate" style={{ flexShrink:0 }}>
          <div className="photo-frame">
            <motion.div
              variants={glowVariants} animate="animate"
              style={{
                position:'absolute', inset:-20, borderRadius:24,
                background: isDark
                  ? 'radial-gradient(ellipse at center, rgba(255,107,0,.35) 0%, transparent 70%)'
                  : 'radial-gradient(ellipse at center, rgba(200,90,0,.22) 0%, transparent 70%)',
                zIndex:0, filter:'blur(18px)', transition:'background 0.3s ease',
              }}
            />
            <div className="photo-inner" style={{ position:'relative', zIndex:1 }}>
              <Image
                src="/images/profile.png"
                alt="Tharindu Akash – Software Developer"
                fill
                style={{ objectFit:'cover', objectPosition:'top center' }}
              />
            </div>
            <div className="photo-corner tl" />
            <div className="photo-corner tr" />
            <div className="photo-corner bl" />
            <div className="photo-corner br" />
          </div>
        </motion.div>

      </div>


    </section>
  );
}