'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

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

/* ─── CONTACT METHODS ───────────────────────────────────────────────────────── */
const contactMethods = [ 

  {
    label: 'Email',
    value: 'akashperera820@gmail.com',
    href: 'mailto:akashperera820@gmail.com',
    sub: 'Typically replies within 24 hours',
    color: '#EA4335',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    value: '+94 717787530',
    href: 'https://wa.me/94717787530',
    sub: 'Available Mon – Fri, 9am – 6pm',
    color: '#25D366',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/tharinduakash',
    href: 'https://www.linkedin.com/in/tharinduakash/',
    sub: 'Connect for professional enquiries',
    color: '#0A66C2',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Fiverr',
    value: 'fiverr.com/akashperera820',
    href: 'https://www.fiverr.com/akashperera820/portfolio',
    sub: 'Hire me for freelance projects',
    color: '#1DBF73',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-1.2c-.694 0-.96.486-.96 1.094v3.412h-1.874v-4.506h-.73c-.69 0-.963.486-.963 1.094v3.412h-1.875v-6.138h1.875v.79c.317-.557.733-.79 1.188-.79h1.38v.79c.317-.557.732-.79 1.188-.79h1.97v2.632zm-8.865-1.006c0-.88.713-1.358 1.596-1.358.669 0 1.29.316 1.577.893l-1.315.77c-.12-.234-.316-.352-.547-.352-.23 0-.42.14-.42.37.002.62 2.394.42 2.394 2.157 0 .99-.822 1.465-1.73 1.465-.766 0-1.52-.36-1.808-.99l1.334-.77c.142.28.37.42.64.42.234 0 .44-.12.44-.37-.002-.662-2.162-.452-2.162-2.235zm-2.43-3.175c0 .566-.454 1.018-1.02 1.018s-1.018-.452-1.018-1.018c0-.566.452-1.018 1.018-1.018.566 0 1.02.452 1.02 1.018zm-1.905 8.588V9.15h1.876v7.14h-1.876zm-1.784 0H4.89c-2.494 0-4.39-1.657-4.39-4.127 0-2.452 1.896-4.128 4.39-4.128h2.136v1.874H4.89c-1.327 0-2.412.895-2.412 2.254 0 1.36 1.085 2.254 2.412 2.254h.665V12.41h1.874v4.88z"/>
      </svg>
    ),
  },
];

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────────── */
export function Contact() {
  const [isDark, setIsDark] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const { ref, inView } = useInView();

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus('sending');

  try {
    await emailjs.send(
      'service_vrtddso',   
      'template_46y439d',  
      {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
      'SER_r7XB7uoJoaa_Q'   
    );

    setStatus('sent');

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

    setTimeout(() => {
      setStatus('idle');
    }, 3500);

  } catch (error) {
    console.error(error);
    setStatus('error');
  }
};

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    padding: '13px 16px',
    borderRadius: 12,
    background: 'var(--ct-input-bg)',
    border: `1.5px solid ${focused === field ? 'var(--ct-border-active)' : 'var(--ct-border)'}`,
    color: 'var(--ct-heading)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '.88rem',
    outline: 'none',
    transition: 'border-color .2s, background .2s',
    boxSizing: 'border-box' as const,
    boxShadow: focused === field ? '0 0 0 3px rgba(255,107,0,.08)' : 'none',
  });

  return (
    <section
      id="contact"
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
          --ct-bg:           #0a0a0e;
          --ct-card:         rgba(255,255,255,.03);
          --ct-input-bg:     rgba(255,255,255,.04);
          --ct-border:       rgba(255,107,0,.14);
          --ct-border-active:rgba(255,107,0,.55);
          --ct-heading:      #ffffff;
          --ct-body:         rgba(255,255,255,.58);
          --ct-muted:        rgba(255,255,255,.32);
          --ct-accent:       #ff9f43;
          --ct-tag-bg:       rgba(255,107,0,.08);
          --ct-grid:         rgba(255,107,0,.04);
          --ct-placeholder:  rgba(255,255,255,.25);
        }
        html.light {
          --ct-bg:           #fdf6ee;
          --ct-card:         rgba(255,255,255,.85);
          --ct-input-bg:     rgba(255,255,255,.9);
          --ct-border:       rgba(180,70,0,.18);
          --ct-border-active:rgba(200,80,0,.55);
          --ct-heading:      #1a0a00;
          --ct-body:         #4a2e12;
          --ct-muted:        rgba(100,40,0,.5);
          --ct-accent:       #cc5500;
          --ct-tag-bg:       rgba(180,70,0,.08);
          --ct-grid:         rgba(160,70,0,.07);
          --ct-placeholder:  rgba(80,40,0,.3);
        }

        @keyframes ct-pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.6); }
        }
        @keyframes ct-spin {
          to { transform: rotate(360deg); }
        }

        .ct-grid-bg {
          position: absolute; inset: 0; z-index: 0;
          background-size: 48px 48px;
          background-image:
            linear-gradient(var(--ct-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--ct-grid) 1px, transparent 1px);
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        .ct-method-card {
          display: flex; align-items: center; gap: 16px;
          padding: 18px 20px; border-radius: 16px;
          background: var(--ct-card);
          border: 1px solid var(--ct-border);
          text-decoration: none;
          transition: transform .22s, border-color .22s, box-shadow .22s, background .22s;
        }
        .ct-method-card:hover {
          transform: translateX(6px);
          border-color: var(--ct-border-active);
          box-shadow: 0 8px 32px rgba(255,107,0,.1);
          background: var(--ct-input-bg);
        }

        .ct-label {
          display: block;
          font-family: 'DM Sans', sans-serif;
          font-size: .78rem; font-weight: 600;
          color: var(--ct-muted);
          letter-spacing: .04em; text-transform: uppercase;
          margin-bottom: 7px;
          transition: color .3s;
        }

        input::placeholder, textarea::placeholder {
          color: var(--ct-placeholder) !important;
        }

        textarea { resize: none; }

        .ct-submit-btn {
          width: 100%;
          padding: 14px 28px; border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 700; font-size: .9rem;
          border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: transform .2s, box-shadow .2s, background .3s;
        }

        @media (max-width: 900px) {
          #contact { padding: 90px 32px 80px !important; }
          .ct-layout { flex-direction: column !important; }
          .ct-left, .ct-right { width: 100% !important; }
        }
        @media (max-width: 600px) {
          #contact { padding: 80px 20px 70px !important; }
        }
      `}</style>

      <div className="ct-grid-bg" />

      {/* ambient glow */}
      <div style={{
        position: 'absolute', bottom: -60, right: -60,
        width: 500, height: 500, borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(255,107,0,.06) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(200,90,0,.08) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto' }}>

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
            background: 'var(--ct-tag-bg)',
            border: '1px solid var(--ct-border)',
            color: 'var(--ct-accent)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.76rem', fontWeight: 600,
            letterSpacing: '.07em', textTransform: 'uppercase',
            marginBottom: 18,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#ff6b00', boxShadow: '0 0 6px #ff6b00',
              animation: 'ct-pulse 1.8s ease-in-out infinite',
            }} />
            Get In Touch
          </div>

          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            lineHeight: 1.08,
            color: 'var(--ct-heading)',
            margin: '0 0 6px',
            transition: 'color 0.3s',
          }}>
            Let&apos;s Build{' '}
            <span style={{
              background: 'linear-gradient(90deg,#ff6b00,#ff9f43)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Something
            </span>
          </h2>
          <div style={{ width: 56, height: 3, borderRadius: 99, background: 'linear-gradient(90deg,#ff6b00,#ff9f43)', marginTop: 14 }} />

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(.88rem, 1.4vw, 1rem)',
            color: 'var(--ct-muted)',
            lineHeight: 1.7,
            maxWidth: 500,
            marginTop: 18,
            transition: 'color 0.3s',
          }}>
            Have a project in mind or just want to say hello? I&apos;m always open to new ideas, collaborations, and opportunities.
          </p>
        </motion.div>

        {/* ── MAIN LAYOUT ── */}
        <div
          className="ct-layout"
          style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}
        >

          {/* LEFT — contact methods */}
          <motion.div
            className="ct-left"
            initial={{ opacity: 0, x: -28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{ width: 340, flexShrink: 0 }}
          >
            {/* availability badge */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '16px 20px', borderRadius: 14,
              background: 'rgba(34,197,94,.08)',
              border: '1px solid rgba(34,197,94,.2)',
              marginBottom: 24,
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 8px #22c55e',
                flexShrink: 0,
                animation: 'ct-pulse 2s ease-in-out infinite',
              }} />
              <div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: '.82rem',
                  color: '#22c55e',
                }}>
                  Available for work
                </div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '.72rem', color: 'var(--ct-muted)',
                  marginTop: 1,
                }}>
                  Open to freelance & full-time roles
                </div>
              </div>
            </div>

            {/* contact method cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {contactMethods.map((m, i) => (
                <motion.a
                  key={m.label}
                  href={m.href}
                  target={m.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="ct-method-card"
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: `${m.color}18`,
                    border: `1px solid ${m.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: m.color, flexShrink: 0,
                  }}>
                    {m.icon}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700, fontSize: '.85rem',
                      color: 'var(--ct-heading)',
                      marginBottom: 2,
                      transition: 'color .3s',
                    }}>
                      {m.label}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.77rem', color: m.color,
                      fontWeight: 600,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {m.value}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.72rem', color: 'var(--ct-muted)',
                      marginTop: 1,
                    }}>
                      {m.sub}
                    </div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ct-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginLeft: 'auto' }}>
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </motion.a>
              ))}
            </div>

            {/* response time */}
            <div style={{
              padding: '16px 20px', borderRadius: 14,
              background: 'var(--ct-card)',
              border: '1px solid var(--ct-border)',
            }}>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700, fontSize: '.82rem',
                color: 'var(--ct-heading)',
                marginBottom: 10,
              }}>
                Response Time
              </div>
              {[
                { label: 'Email',    time: '< 24 hours', width: '80%' },
                { label: 'WhatsApp', time: '< 2 hours',  width: '95%' },
                { label: 'LinkedIn', time: '< 48 hours', width: '65%' },
              ].map(item => (
                <div key={item.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.74rem', color: 'var(--ct-muted)' }}>{item.label}</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.74rem', fontWeight: 600, color: 'var(--ct-accent)' }}>{item.time}</span>
                  </div>
                  <div style={{ height: 4, borderRadius: 99, background: 'var(--ct-border)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: item.width } : {}}
                      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg,#ff6b00,#ff9f43)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — contact form */}
          <motion.div
            className="ct-right"
            initial={{ opacity: 0, x: 28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ flex: 1, minWidth: 0 }}
          >
            <div style={{
              background: 'var(--ct-card)',
              border: '1px solid var(--ct-border)',
              borderRadius: 20,
              padding: '36px 36px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* corner glow */}
              <div style={{
                position: 'absolute', top: -50, right: -50,
                width: 200, height: 200, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,107,0,.08) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800, fontSize: '1.1rem',
                color: 'var(--ct-heading)',
                marginBottom: 6,
              }}>
                Send a Message
              </div>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.8rem', color: 'var(--ct-muted)',
                marginBottom: 28,
              }}>
                Fill out the form and I&apos;ll get back to you as soon as possible.
              </p>

              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center',
                      gap: 16, padding: '48px 20px', textAlign: 'center',
                    }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      style={{
                        width: 64, height: 64, borderRadius: '50%',
                        background: 'rgba(34,197,94,.15)',
                        border: '2px solid rgba(34,197,94,.4)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#22c55e',
                      }}
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </motion.div>
                    <div style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800, fontSize: '1.2rem',
                      color: 'var(--ct-heading)',
                    }}>
                      Message Sent!
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.85rem', color: 'var(--ct-muted)',
                      maxWidth: 280,
                    }}>
                      Thanks for reaching out. I&apos;ll reply within 24 hours.
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                  >
                    {/* name + email row */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <div>
                        <label className="ct-label">Name</label>
                        <input
                          type="text" name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setFocused('name')}
                          onBlur={() => setFocused(null)}
                          placeholder="Tharindu Akash"
                          required
                          style={inputStyle('name')}
                        />
                      </div>
                      <div>
                        <label className="ct-label">Email</label>
                        <input
                          type="email" name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocused('email')}
                          onBlur={() => setFocused(null)}
                          placeholder="you@email.com"
                          required
                          style={inputStyle('email')}
                        />
                      </div>
                    </div>

                    {/* subject */}
                    <div>
                      <label className="ct-label">Subject</label>
                      <input
                        type="text" name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => setFocused('subject')}
                        onBlur={() => setFocused(null)}
                        placeholder="Project inquiry / Collaboration / Hello"
                        required
                        style={inputStyle('subject')}
                      />
                    </div>

                    {/* message */}
                    <div>
                      <label className="ct-label">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        placeholder="Tell me about your project, idea, or just say hi..."
                        required
                        rows={5}
                        style={inputStyle('message')}
                      />
                      <div style={{
                        textAlign: 'right', marginTop: 5,
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '.7rem', color: 'var(--ct-muted)',
                      }}>
                        {formData.message.length} / 1000
                      </div>
                    </div>

                    {/* submit */}
                    <motion.button
                      type="submit"
                      className="ct-submit-btn"
                      disabled={status === 'sending'}
                      whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                      whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                      style={{
                        background: status === 'sending'
                          ? 'rgba(255,107,0,.3)'
                          : 'linear-gradient(135deg,#ff6b00,#ff9f43)',
                        color: '#fff',
                        boxShadow: status === 'sending' ? 'none' : '0 0 24px rgba(255,107,0,.35)',
                        cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {status === 'sending' ? (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'ct-spin 1s linear infinite' }}>
                            <path d="M21 12a9 9 0 11-6.219-8.56"/>
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                          </svg>
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}