'use client';

import Image from 'next/image';
import { BarChart3, Blocks, Bot, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const highlights = [
  {
    text: 'AI multi-agent systems for business automation',
    Icon: Bot,
  },
  {
    text: 'Crypto market analytics, signals, and risk workflows',
    Icon: BarChart3,
  },
  {
    text: 'Web3 prototypes with API-driven execution layers',
    Icon: Blocks,
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const glowY = useTransform(scrollYProgress, [0, 1], ['12%', '72%']);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-ink px-6 py-24"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <motion.div
        style={{ top: glowY }}
        className="absolute left-0 -z-10 h-80 w-80 -translate-x-1/3 rounded-full bg-accent/14 blur-3xl"
      />
      <div className="absolute inset-0 -z-10 animate-grid-drift bg-cinematic-grid bg-[length:96px_96px] opacity-[0.08]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -34, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="relative [perspective:1200px]"
        >
          <motion.div
            whileHover={{ rotateX: 4, rotateY: -7, y: -8 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            className="animated-border light-sweep relative overflow-hidden rounded-xl bg-white/10 p-3 shadow-glow-strong backdrop-blur-xl [transform-style:preserve-3d]"
          >
            <motion.div
              style={{ y: imageY }}
              className="relative aspect-[4/5] overflow-hidden rounded-xl"
            >
              <Image
                src="/images/asrori-card.webp"
                alt="Asrori building AI and Web3 systems"
                fill
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover object-[48%_34%] transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/58 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/15 bg-ink/58 p-4 shadow-inner-glow backdrop-blur-xl"
            >
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-accent">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                AI + Web3 Builder
              </p>
              <p className="mt-2 text-sm leading-6 text-white">
                Focused on automation, analytics, and fast product execution.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-accent">
            About Asrori
          </p>
          <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            Building cinematic interfaces for serious automation systems.
          </h2>
          <p className="mt-6 text-lg leading-8 text-soft">
            Saya Asrori Asrori, developer yang membangun AI agent, dashboard
            crypto, backend automation, dan prototype Web3. Fokus saya adalah
            membuat sistem yang terlihat modern, mudah dipakai, dan siap
            mengeksekusi workflow dengan cepat.
          </p>

          <div className="mt-8 grid gap-3">
            {highlights.map((highlight, index) => {
              const Icon = highlight.Icon;

              return (
                <motion.div
                  key={highlight.text}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ x: 8, scale: 1.01 }}
                  className="light-sweep rounded-xl border border-white/10 bg-white/[0.04] p-4 shadow-inner-glow backdrop-blur-md transition hover:border-accent/50 hover:bg-accent/10"
                >
                  <p className="flex items-center gap-3 text-base font-semibold text-white">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent shadow-glow">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {highlight.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
