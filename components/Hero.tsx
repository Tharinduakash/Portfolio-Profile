'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { CV_URL, profile, socials } from '@/data/portfolio';
import { EASE } from '@/components/motion';

const heroSocials = [
  { href: socials.github, label: 'GitHub', Icon: Github },
  { href: socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: socials.email, label: 'Email', Icon: Mail },
];

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-gradient whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease: EASE },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Scroll-linked exit: content drifts up and fades as you leave the hero.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Pointer parallax for the background glows.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const glowAX = useTransform(sx, (v) => v * 40);
  const glowAY = useTransform(sy, (v) => v * 40);
  const glowBX = useTransform(sx, (v) => v * -30);
  const glowBY = useTransform(sy, (v) => v * -30);

  const onMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="bg-noise relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 md:px-8"
    >
      {/* Background */}
      <div aria-hidden className="bg-grid absolute inset-0" />
      <motion.div
        aria-hidden
        style={{ x: glowAX, y: glowAY }}
        className="pointer-events-none absolute -left-32 top-10 size-[520px] rounded-full bg-primary/25 blur-[120px]"
      />
      <motion.div
        aria-hidden
        style={{ x: glowBX, y: glowBY }}
        className="pointer-events-none absolute -right-20 bottom-0 size-[460px] rounded-full bg-accent/20 blur-[120px]"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]"
      >
        {/* Copy */}
        <div className="order-2 lg:order-1">
          {profile.available && (
            <motion.div {...fadeUp(0.2)}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-success" />
                </span>
                Available for full-time roles & freelance work
              </span>
            </motion.div>
          )}

          <motion.h1
            {...fadeUp(0.3)}
            className="mt-7 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="text-shimmer">{profile.name}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.42)}
            className="mt-5 font-display text-2xl font-bold tracking-tight text-muted-foreground sm:text-3xl"
          >
            <RotatingRole />
          </motion.p>

          <motion.p {...fadeUp(0.54)} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {profile.summary}
          </motion.p>

          <motion.div {...fadeUp(0.66)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/25"
            >
              View my work
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={CV_URL}
              download
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-2"
            >
              <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              Download resume
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.78)} className="mt-10 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              {heroSocials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-surface-2 hover:text-foreground"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
            <span className="h-4 w-px bg-border-strong" aria-hidden />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
          className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-2 lg:max-w-[400px]"
        >
          <div className="relative aspect-[4/5]">
            {/* rotating gradient ring */}
            <div className="absolute -inset-[2px] overflow-hidden rounded-[2rem]">
              <div
                className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin-slow_8s_linear_infinite] motion-reduce:animate-none"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, var(--primary) 70deg, var(--accent) 140deg, transparent 220deg)',
                }}
              />
            </div>
            <div className="relative size-full overflow-hidden rounded-[calc(2rem-2px)] bg-surface">
              <Image
                src="/images/profile.png"
                alt={`${profile.name} portrait`}
                fill
                priority
                sizes="(min-width: 1024px) 400px, 360px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/70 to-transparent" />
            </div>

            {/* floating badges */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
              transition={{
                opacity: { delay: 1, duration: 0.6 },
                x: { delay: 1, duration: 0.6, ease: EASE },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.6 },
              }}
              className="absolute -left-4 top-10 flex items-center gap-2.5 rounded-2xl border border-border bg-surface/85 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-left-10"
            >
              <span className="grid size-8 place-items-center rounded-xl bg-primary/15 text-primary">
                <Sparkles className="size-4" />
              </span>
              <span className="text-xs leading-tight">
                <span className="block font-semibold">IEEE Published</span>
                <span className="text-muted-foreground">SCSE 2025</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
              transition={{
                opacity: { delay: 1.2, duration: 0.6 },
                x: { delay: 1.2, duration: 0.6, ease: EASE },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.8 },
              }}
              className="absolute -right-3 bottom-12 rounded-2xl border border-border bg-surface/85 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-8"
            >
              <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Stack
              </span>
              <span className="mt-1 block text-xs font-semibold">Next.js · Python · ML</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <span className="font-mono uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
