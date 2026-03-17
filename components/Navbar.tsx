'use client';

import Link from 'next/link';
import { useScroll } from '@/hooks/use-scroll';
import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';

const navItems = [
  { name: 'Home',         href: '#'             },
  { name: 'About',        href: '#about'        },
  { name: 'Skills',       href: '#skills'       },
   { name: 'Projects',     href: '#projects'     },
  { name: 'Contact',      href: '#contact'      },
];

export function Navbar() {
  const [isOpen,  setIsOpen]  = useState(false);
  const [dark,    setDark]    = useState(true);
  const [active,  setActive]  = useState('home');
  const scrolled = useScroll();

  useEffect(() => {
    // set BOTH classes so Hero CSS selectors work reliably
    document.documentElement.classList.toggle('dark',  dark);
    document.documentElement.classList.toggle('light', !dark);
  }, [dark]);

  const handleNav = (id: string) => { setActive(id); setIsOpen(false); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');

        :root {
          --nav-accent-1: #ff6b00;
          --nav-accent-2: #ff9f43;
          --nav-glow: rgba(255,107,0,.35);
        }
        .nav-gradient-text {
          background: linear-gradient(90deg, var(--nav-accent-1), var(--nav-accent-2));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          letter-spacing: -.5px;
        }
        .nav-pill {
          position: relative;
          display: flex; align-items: center; gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .8rem; font-weight: 500;
          transition: color .2s, background .2s;
          white-space: nowrap;
          text-decoration: none;
        }
        .nav-pill.active, .nav-pill:hover {
          color: var(--nav-accent-1) !important;
          background: rgba(255,107,0,.1);
        }
        .nav-pill.active::after {
          content: '';
          position: absolute; bottom: 2px; left: 50%;
          transform: translateX(-50%);
          width: 4px; height: 4px; border-radius: 50%;
          background: var(--nav-accent-1);
        }
        .cv-btn {
          display: flex; align-items: center; gap: 6px;
          padding: 8px 18px; border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .8rem; font-weight: 600;
          background: linear-gradient(135deg, var(--nav-accent-1), var(--nav-accent-2));
          color: #fff;
          box-shadow: 0 0 18px var(--nav-glow);
          transition: transform .2s, box-shadow .2s;
          border: none; cursor: pointer; text-decoration: none;
        }
        .cv-btn:hover { transform: translateY(-2px); box-shadow: 0 0 28px var(--nav-glow); }
        .cv-btn:active { opacity: .9; }
        .theme-toggle {
          width: 36px; height: 36px; border-radius: 50%;
          border: 1.5px solid rgba(255,107,0,.4);
          background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background .2s, transform .2s;
        }
        .theme-toggle:hover { background: rgba(255,107,0,.12); transform: rotate(20deg); }
        .mobile-drawer {
          position: fixed; top: 0; right: 0;
          width: min(300px, 85vw); height: 100vh;
          z-index: 60; padding: 72px 24px 32px;
          display: flex; flex-direction: column; gap: 6px;
          transform: translateX(100%);
          transition: transform .32s cubic-bezier(.4,0,.2,1);
          overflow-y: auto;
        }
        .mobile-drawer.open { transform: translateX(0); }
        .drawer-item {
          display: flex; align-items: center; gap: 12px;
          padding: 12px 16px; border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: .9rem; font-weight: 500;
          transition: background .2s, color .2s;
          text-decoration: none;
        }
        .overlay {
          position: fixed; inset: 0; z-index: 50;
          background: rgba(0,0,0,.5);
          backdrop-filter: blur(2px);
          opacity: 0; pointer-events: none;
          transition: opacity .3s;
        }
        .overlay.show { opacity: 1; pointer-events: all; }
        @keyframes slideDown {
          from { opacity:0; transform:translateY(-10px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .nav-animate { animation: slideDown .4s ease both; }
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
          .desktop-cv  { display: flex !important; }
          .hamburger   { display: none !important; }
        }
      `}</style>

      <nav
        className="nav-animate"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 40,
          transition: 'all .35s ease',
          background: scrolled
            ? dark ? 'rgba(10,10,14,.92)' : 'rgba(253,246,238,.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(18px) saturate(1.6)' : 'none',
          borderBottom: scrolled
            ? `1px solid ${dark ? 'rgba(255,107,0,.18)' : 'rgba(180,80,0,.15)'}`
            : 'none',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,.12)' : 'none',
        }}
      >
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: 'linear-gradient(90deg, transparent, var(--nav-accent-1), var(--nav-accent-2), transparent)',
          opacity: scrolled ? 1 : 0,
          transition: 'opacity .35s',
        }} />

        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', height: 64, gap: 16 }}>

            <Link href="#" onClick={() => handleNav('home')} style={{ textDecoration: 'none', flexShrink: 0 }}>
              <span className="nav-gradient-text" style={{ fontSize: '1.35rem' }}>AKASH</span>
            </Link>

            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <div className="desktop-nav" style={{ display: 'none', alignItems: 'center', gap: 2, overflowX: 'auto', scrollbarWidth: 'none' }}>
                {navItems.map(({ name, href }) => {
                  const id = href.replace('#', '');
                  return (

                    <a
                    
                      key={name}
                      href={href}
                      onClick={() => handleNav(id)}
                      className={`nav-pill${active === id ? ' active' : ''}`}
                      style={{
                        color: dark ? 'rgba(255,255,255,.85)' : '#2a1200',
                      }}
                    >
                      <span>{name}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <button
                className="theme-toggle"
                onClick={() => setDark(d => !d)}
                aria-label="Toggle theme"
                style={{ color: dark ? '#ff9f43' : '#cc5500' }}
              >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <a
              
                href="/images/U.T.A Perera CV.pdf"
                download
                className="cv-btn desktop-cv"
                style={{ display: 'none' }}
              >
                <Download size={14} />
                Resume
              </a>

              <button
                className="hamburger"
                onClick={() => setIsOpen(o => !o)}
                style={{
                  background: 'transparent',
                  border: '1.5px solid rgba(255,107,0,.4)',
                  borderRadius: 8, padding: '6px 8px',
                  cursor: 'pointer', color: 'var(--nav-accent-1)',
                  display: 'flex', alignItems: 'center',
                }}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`overlay${isOpen ? ' show' : ''}`} onClick={() => setIsOpen(false)} />

      <div
        className={`mobile-drawer${isOpen ? ' open' : ''}`}
        style={{
          background: dark
            ? 'linear-gradient(160deg,#0d0d12 0%,#13100a 100%)'
            : 'linear-gradient(160deg,#fff 0%,#fff7f0 100%)',
          borderLeft: '1px solid rgba(255,107,0,.2)',
          boxShadow: '-8px 0 40px rgba(0,0,0,.3)',
        }}
      >
        <div style={{ marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(255,107,0,.15)' }}>
          <span className="nav-gradient-text" style={{ fontSize: '1.2rem' }}>Navigation</span>
        </div>

        {navItems.map(({ name, href }) => {
          const id = href.replace('#', '');
          const isActive = active === id;
          return (
            <a
              key={name}
              href={href}
              onClick={() => handleNav(id)}
              className="drawer-item"
              style={{
                color: isActive ? 'var(--nav-accent-1)' : dark ? 'rgba(255,255,255,.75)' : '#2a1200',
                background: isActive ? 'rgba(255,107,0,.1)' : 'transparent',
              }}
            >
              <span style={{
                width: 34, height: 34, borderRadius: 10,
                background: isActive ? 'rgba(255,107,0,.18)' : dark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                border: isActive ? '1px solid rgba(255,107,0,.35)' : '1px solid transparent',
              }} />
              {name}
            </a>
          );
        })}

        <div style={{ marginTop: 'auto', paddingTop: 24 }}>
          <a href="/images/U.T.A Perera CV.pdf" download className="cv-btn" style={{ width: '100%', justifyContent: 'center' }}>
            <Download size={15} />
            Download CV
          </a>
        </div>
      </div>
    </>
  );
}