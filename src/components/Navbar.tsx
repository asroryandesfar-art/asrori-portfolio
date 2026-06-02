'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const headerBg = useTransform(
    scrollY,
    [0, 90],
    ['rgba(5, 5, 7, 0.54)', 'rgba(5, 5, 7, 0.88)']
  );
  const headerShadow = useTransform(
    scrollY,
    [0, 90],
    [
      '0 0 0 rgba(0, 212, 255, 0)',
      '0 12px 50px rgba(0, 212, 255, 0.16)',
    ]
  );
  const borderColor = useTransform(
    scrollY,
    [0, 90],
    ['rgba(255, 255, 255, 0.10)', 'rgba(0, 212, 255, 0.28)']
  );

  return (
    <motion.header
      style={{ backgroundColor: headerBg, boxShadow: headerShadow, borderColor }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl"
    >
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent via-white to-jade shadow-glow"
      />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="group inline-flex items-center gap-3"
          aria-label="ASRORI.DEV home"
        >
          <span className="animated-border flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-sm font-black text-accent shadow-glow transition group-hover:scale-105">
            A
          </span>
          <span className="text-sm font-bold tracking-[0.24em] text-white transition group-hover:text-accent">
            ASRORI.DEV
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-soft transition hover:text-white after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-accent after:shadow-glow after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
          <a
            href="mailto:asrory776@gmail.com"
            className="premium-button inline-flex items-center gap-2 rounded-lg border border-accent/50 bg-accent px-4 py-2 text-sm font-bold text-ink shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-white"
          >
            <span className="relative z-10">Hire Me</span>
            <ArrowUpRight className="relative z-10 h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="animated-border flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-white md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="border-t border-white/10 bg-ink/95 px-6 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-soft transition hover:bg-white/5 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="mailto:asrory776@gmail.com"
              className="premium-button rounded-lg bg-accent px-3 py-3 text-center text-sm font-bold text-ink"
              onClick={() => setIsOpen(false)}
            >
              <span className="relative z-10">Hire Me</span>
            </a>
          </div>
        </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
