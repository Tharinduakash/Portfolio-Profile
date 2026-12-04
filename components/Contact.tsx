'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, CircleCheck, Linkedin, LoaderCircle, Mail, MessageCircle, Send } from 'lucide-react';
import { profile, socials } from '@/data/portfolio';
import { EASE, Reveal, SectionHeader, trackSpotlight } from '@/components/motion';
import { cn } from '@/lib/utils';

const EMAILJS = {
  service: 'service_vrtddso',
  template: 'template_46y439d',
  publicKey: 'SER_r7XB7uoJoaa_Q',
};

const channels = [
  { Icon: Mail, label: 'Email', value: profile.email, href: socials.email },
  { Icon: MessageCircle, label: 'WhatsApp', value: profile.phone, href: socials.whatsapp },
  { Icon: Linkedin, label: 'LinkedIn', value: 'in/tharinduakash', href: socials.linkedin },
];

type Status = 'idle' | 'sending' | 'sent' | 'error';
const empty = { name: '', email: '', subject: '', message: '' };

function Field({
  label,
  name,
  type = 'text',
  value,
  onChange,
  textarea,
  required = true,
}: {
  label: string;
  name: keyof typeof empty;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  textarea?: boolean;
  required?: boolean;
}) {
  const base =
    'peer w-full rounded-xl border border-input bg-background/60 px-4 pb-2.5 pt-6 text-sm text-foreground outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-primary focus:shadow-[0_0_0_4px_var(--glow)]';
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} value={value} onChange={onChange} required={required} rows={5} placeholder={label} className={cn(base, 'resize-none')} />
      ) : (
        <input name={name} type={type} value={value} onChange={onChange} required={required} placeholder={label} className={base} />
      )}
      {/* floating label */}
      <span className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-muted-foreground transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-primary">
        {label}
      </span>
    </label>
  );
}

export function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<Status>('idle');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, form, EMAILJS.publicKey);
      setStatus('sent');
      setForm(empty);
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-28 md:px-8 md:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Contact"
              title="Let's build something"
              highlight="together."
              lede="Hiring for a graduate or junior role, need a website, or want to talk research? My inbox is open — I usually reply within a day."
            />

            <ul className="-mt-4 space-y-3">
              {channels.map(({ Icon, label, value, href }, i) => (
                <Reveal as="li" key={label} delay={0.1 + i * 0.07}>
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    onMouseMove={trackSpotlight}
                    className="spotlight group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors duration-300 hover:border-border-strong"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted-foreground">{label}</span>
                      <span className="block truncate text-sm font-medium">{value}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="ring-gradient relative rounded-3xl border border-border bg-surface p-6 md:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name" name="name" value={form.name} onChange={onChange} />
                <Field label="Email address" name="email" type="email" value={form.email} onChange={onChange} />
              </div>
              <div className="mt-4 space-y-4">
                <Field label="Subject" name="subject" value={form.subject} onChange={onChange} />
                <Field label="Your message" name="message" value={form.message} onChange={onChange} textarea />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={status}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="inline-flex items-center gap-2"
                  >
                    {status === 'sending' && (
                      <>
                        <LoaderCircle className="size-4 animate-spin" /> Sending…
                      </>
                    )}
                    {status === 'sent' && (
                      <>
                        <CircleCheck className="size-4" /> Message sent — thank you!
                      </>
                    )}
                    {(status === 'idle' || status === 'error') && (
                      <>
                        Send message
                        <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              <AnimatePresence>
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    role="alert"
                    className="mt-3 text-center text-sm text-destructive"
                  >
                    Something went wrong. Please email me directly at {profile.email}.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
