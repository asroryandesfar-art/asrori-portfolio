'use client';

import Image from 'next/image';
import type { MouseEvent } from 'react';
import { useRef } from 'react';
import SplitText from '@/components/animations/SplitText';
import {
  ArrowUpRight,
  Bot,
  Cpu,
  Radio,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const roles = [
  'AI Agent Builder',
  'Web3 Developer',
  'Crypto Trading Bot Developer',
  'Backend & Automation Builder',
];

const stats = [
  { label: 'Focus', value: 'AI Agents', Icon: Bot },
  { label: 'Stack', value: 'Web3 + APIs', Icon: Cpu },
  { label: 'Mode', value: 'Fast Execution', Icon: Radio },
];

const particles = [
  { left: '8%', top: '24%', size: 5, delay: 0.2, duration: 5.8 },
  { left: '16%', top: '70%', size: 7, delay: 1.1, duration: 6.4 },
  { left: '28%', top: '14%', size: 4, delay: 0.7, duration: 5.4 },
  { left: '42%', top: '76%', size: 6, delay: 1.8, duration: 7.1 },
  { left: '55%', top: '22%', size: 8, delay: 0.5, duration: 6.8 },
  { left: '71%', top: '64%', size: 5, delay: 1.5, duration: 6.1 },
  { left: '82%', top: '18%', size: 6, delay: 2.2, duration: 7.4 },
  { left: '90%', top: '78%', size: 9, delay: 0.9, duration: 6.9 },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 22, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 22, mass: 0.35 });
  const backgroundX = useTransform(smoothX, [-1, 1], [-20, 20]);
  const backgroundMouseY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const panelX = useTransform(smoothX, [-1, 1], [10, -10]);
  const panelY = useTransform(smoothY, [-1, 1], [8, -8]);
  const profileX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const glowX = useTransform(smoothX, [-1, 1], ['22%', '78%']);
  const glowY = useTransform(smoothY, [-1, 1], ['18%', '72%']);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const profileY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
    >
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-30 scale-110"
      >
        <motion.div
          style={{ x: backgroundX, y: backgroundMouseY }}
          className="absolute inset-0"
        >
          <Image
            src="/images/asrori-hero.webp"
            alt="Asrori working on a laptop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[44%_34%] md:object-[50%_37%]"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(5,5,7,0.50),rgba(5,5,7,0.72)_42%,rgba(5,5,7,0.94)_74%),linear-gradient(180deg,rgba(5,5,7,0.16),rgba(5,5,7,0.92))]" />
      <div className="absolute inset-0 -z-20 animate-grid-drift bg-cinematic-grid bg-[length:72px_72px] opacity-25" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
      <motion.div
        style={{ left: glowX, top: glowY }}
        className="absolute -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
      />
      <div className="absolute inset-y-0 right-0 -z-10 w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.20),transparent_58%)] blur-3xl" />
      <div className="absolute inset-x-0 top-24 -z-10 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

      <div className="pointer-events-none absolute inset-0 -z-10">
        {particles.map((particle) => (
          <motion.span
            key={`${particle.left}-${particle.top}`}
            className="bokeh-dot"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.28, 0.82, 0.28],
              scale: [1, 1.35, 1],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: profileY }}
        initial={{ opacity: 0, x: -40, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.25 }}
        className="absolute bottom-8 left-6 hidden w-56 lg:block"
      >
        <motion.div
          style={{ x: profileX }}
          whileHover={{ y: -8, rotateY: -8, scale: 1.03 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className="animated-border light-sweep rounded-xl bg-white/10 p-3 shadow-glow backdrop-blur-xl [transform-style:preserve-3d]"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src="/images/asrori-profile.webp"
              alt="Portrait of Asrori Asrori"
              fill
              sizes="224px"
              className="object-cover transition duration-700 hover:scale-105"
            />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm font-bold text-white">Asrori Asrori</p>
            <span className="rounded-lg bg-accent px-2 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-ink">
              Builder
            </span>
          </div>
        </motion.div>
      </motion.div>

      <div className="mx-auto flex w-full max-w-7xl justify-end">
        <motion.div
          style={{ x: panelX, y: panelY }}
          initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="animated-border max-w-3xl rounded-xl bg-ink/58 p-5 shadow-panel shadow-glow backdrop-blur-2xl sm:p-8 lg:ml-auto lg:mr-0"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-accent shadow-glow">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Asrori Asrori
          </p>

          <h1 className="text-balance text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            <SplitText
              left="AI Agent"
              right="Builder"
              label="AI Agent Builder"
              className="block"
              leftClassName="text-white"
              rightClassName="text-accent"
            />
            <SplitText
              left="& Web3"
              right="Developer"
              label="and Web3 Developer"
              delay={0.16}
              className="mt-1 block"
              leftClassName="bg-gradient-to-r from-accent via-white to-jade bg-clip-text text-transparent"
              rightClassName="bg-gradient-to-r from-white via-accent to-jade bg-clip-text text-transparent"
            />
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-soft sm:text-xl">
            Saya membangun sistem AI multi-agent, crypto trading bot, dashboard
            modern, dan aplikasi Web3 yang fokus pada automation, analisis data,
            dan eksekusi cepat.
          </p>

          <p className="mt-5 font-mono text-sm uppercase tracking-[0.18em] text-white/75">
            now building:{' '}
            <span className="typing-text text-accent">
              autonomous AI workflows
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {roles.map((role, index) => (
              <motion.span
                key={role}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 + index * 0.06 }}
                className="light-sweep rounded-lg border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-1 hover:border-accent/60 hover:text-accent"
              >
                {role}
              </motion.span>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="premium-button inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-center text-sm font-black uppercase tracking-[0.18em] text-ink shadow-glow transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <span className="relative z-10">View Projects</span>
              <ArrowUpRight className="relative z-10 h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="mailto:asrory776@gmail.com"
              className="premium-button inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-center text-sm font-black uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              <span className="relative z-10">Contact Me</span>
            </a>
          </div>

          <div className="light-sweep mt-8 rounded-xl border border-white/10 bg-white/[0.06] p-4 shadow-inner-glow backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-soft">
                  <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
                  Builder Console
                </p>
                <p className="mt-1 text-lg font-bold text-white">ASRORI.DEV</p>
              </div>
              <span className="rounded-lg bg-jade/10 px-3 py-1 text-xs font-bold text-jade">
                Online
              </span>
            </div>

            <div className="space-y-3 font-mono text-sm">
              <p className="text-soft">
                <span className="text-accent">$</span> init ai-agent-workflow
              </p>
              <p className="text-soft">
                <span className="text-accent">$</span> connect crypto-market-data
              </p>
              <p className="text-soft">
                <span className="text-accent">$</span> deploy web3-automation
              </p>
              <div className="rounded-lg border border-accent/20 bg-accent/10 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-accent">
                  Mission
                </p>
                <p className="mt-2 text-base font-semibold leading-7 text-white">
                  Build intelligent systems that analyze, automate, and execute
                  with speed.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {stats.map((item) => {
                const Icon = item.Icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-lg border border-white/10 bg-white/[0.035] p-4 transition hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/10"
                  >
                    <Icon className="mb-3 h-5 w-5 text-accent" aria-hidden="true" />
                    <p className="text-xs uppercase tracking-[0.2em] text-soft">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm font-bold text-white">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
