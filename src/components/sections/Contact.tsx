'use client';

import { ArrowUpRight, Mail, MapPin, Phone, Radar, Send } from 'lucide-react';
import { motion } from 'framer-motion';

type ContactItem = {
  label: string;
  value: string;
  href?: string;
  Icon: typeof Mail;
};

const email = 'asrory776@gmail.com';
const phone = '';

const contactItems: ContactItem[] = [
  {
    label: 'Email',
    value: email,
    href: `mailto:${email}`,
    Icon: Mail,
  },
  ...(phone
    ? [
        {
          label: 'Phone',
          value: phone,
          href: `tel:${phone}`,
          Icon: Phone,
        },
      ]
    : []),
  {
    label: 'Location',
    value: 'Indonesia',
    Icon: MapPin,
  },
];

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
      className="relative overflow-hidden bg-surface px-6 py-24"
    >
      <div className="absolute inset-0 -z-10 animate-grid-drift bg-cinematic-grid bg-[length:100px_100px] opacity-[0.06]" />
      <div className="absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/14 blur-3xl" />
      <motion.span
        className="bokeh-dot left-[12%] top-[22%] h-2 w-2"
        animate={{ y: [0, -20, 0], opacity: [0.25, 0.75, 0.25] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="bokeh-dot right-[14%] top-[68%] h-3 w-3"
        animate={{ y: [0, 18, 0], opacity: [0.2, 0.72, 0.2] }}
        transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.28em] text-accent">
            <Radar className="h-4 w-4" aria-hidden="true" />
            Contact
          </p>
          <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            Let us build systems that move fast.
          </h2>
          <p className="mt-5 text-lg leading-8 text-soft">
            Terbuka untuk kolaborasi seputar AI agent, Web3 prototype, crypto
            dashboard, backend automation, dan sistem data-driven untuk bisnis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="animated-border rounded-xl bg-ink/90 p-6 shadow-panel backdrop-blur-xl"
        >
          <div className="grid gap-4">
            {contactItems.map((item, index) => {
              const Icon = item.Icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ x: 6, scale: 1.01 }}
                  className="light-sweep rounded-xl border border-white/10 bg-white/[0.035] p-5 shadow-inner-glow"
                >
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-soft">
                    <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white transition hover:text-accent"
                    >
                      {item.value}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-2 text-lg font-bold text-white">
                      {item.value}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="light-sweep mt-6 rounded-xl border border-accent/25 bg-accent/10 p-5 shadow-inner-glow">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Current Focus
            </p>
            <p className="mt-3 text-base leading-7 text-white">
              Designing multi-agent workflows, market intelligence systems, and
              Web3 automation flows with practical execution layers.
            </p>
          </div>

          <a
            href={`mailto:${email}?subject=Project%20Inquiry%20for%20ASRORI.DEV`}
            className="premium-button mt-6 flex items-center justify-center gap-3 rounded-lg bg-accent px-6 py-4 text-center text-sm font-black uppercase tracking-[0.18em] text-ink shadow-glow transition duration-300 hover:-translate-y-1 hover:bg-white"
          >
            <span className="relative z-10">Email Asrori</span>
            <Send className="relative z-10 h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}
