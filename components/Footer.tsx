'use client';

import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, MessageCircle, Youtube } from 'lucide-react';
import { profile, socials } from '@/data/portfolio';
import { Reveal } from '@/components/motion';

const links = [
  { href: socials.github, label: 'GitHub', Icon: Github },
  { href: socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: socials.email, label: 'Email', Icon: Mail },
  { href: socials.whatsapp, label: 'WhatsApp', Icon: MessageCircle },
  { href: socials.youtube, label: 'YouTube', Icon: Youtube },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border px-5 pb-10 pt-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="select-none font-display text-[16vw] font-bold leading-[0.85] tracking-tighter text-foreground/[0.06] md:text-[11rem]">
            {profile.shortName.toLowerCase()}.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display font-bold">{profile.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">Software Engineer · Data Scientist · {profile.location}</p>
          </div>

          <div className="flex items-center gap-1">
            {links.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-surface-2 hover:text-foreground"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js & Framer Motion.</p>
          <motion.a
            href="#home"
            whileHover={{ y: -3 }}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            Back to top <ArrowUp className="size-3.5" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
