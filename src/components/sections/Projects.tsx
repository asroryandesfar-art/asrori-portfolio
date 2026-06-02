'use client';

import type { MouseEvent } from 'react';
import { Bot, Coins, ExternalLink, Globe2, Rocket } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

const projects = [
  {
    title: 'Crypto Trading Bot Dashboard',
    description:
      'Dashboard AI multi-agent untuk analisis market crypto, sinyal trading, sentiment analysis, whale tracker, dan risk management.',
    tags: ['Python', 'Streamlit', 'Binance API', 'Groq', 'CCXT'],
    Icon: Bot,
    gradient: 'from-accent/25 via-cyan-400/10 to-jade/20',
  },
  {
    title: 'BotNesia AI Agent',
    description:
      'Sistem AI agent untuk customer service, sales, analytics, escalation, dan automation bisnis.',
    tags: ['FastAPI', 'PostgreSQL', 'AI Agent', 'Dashboard'],
    Icon: Rocket,
    gradient: 'from-jade/20 via-accent/10 to-white/5',
  },
  {
    title: 'Web3 Payment Volume System',
    description:
      'Prototype sistem Web3 untuk monitoring payment volume, autonomous workflow, dan integrasi transaksi.',
    tags: ['Web3', 'Blockchain', 'API', 'Automation'],
    Icon: Coins,
    gradient: 'from-ember/20 via-accent/10 to-white/5',
  },
  {
    title: 'Developer Portfolio Website',
    description:
      'Website portfolio cinematic modern untuk personal branding sebagai builder AI dan Web3.',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    Icon: Globe2,
    gradient: 'from-white/10 via-accent/10 to-jade/10',
  },
];

type Project = (typeof projects)[number];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 22 });
  const iconY = useTransform(smoothRotateX, [-8, 8], [8, -8]);
  const Icon = project.Icon;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(y * -10);
    rotateY.set(x * 12);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
      style={{ rotateX: smoothRotateX, rotateY: smoothRotateY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -10, scale: 1.015 }}
      className="animated-border light-sweep group rounded-xl border border-white/10 bg-panel/86 p-6 shadow-panel backdrop-blur-xl transition duration-300 hover:border-accent/50 hover:shadow-glow-strong [transform-style:preserve-3d]"
    >
      <div
        className={`mb-6 flex min-h-40 items-start justify-between rounded-xl bg-gradient-to-br ${project.gradient} p-5 shadow-inner-glow`}
      >
        <motion.span
          style={{ y: iconY }}
          className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/15 bg-ink/45 text-accent shadow-glow backdrop-blur-md"
        >
          <Icon className="h-8 w-8" aria-hidden="true" />
        </motion.span>
        <span className="rounded-lg border border-white/15 bg-ink/50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
          Build
        </span>
      </div>

      <div className="[transform:translateZ(22px)]">
        <h3 className="text-2xl font-black text-white transition group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-4 min-h-24 text-base leading-7 text-soft">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-soft transition group-hover:border-accent/30 group-hover:text-white"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-accent opacity-80 transition group-hover:opacity-100">
          Explore case
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-ink px-6 py-24">
      <div className="absolute inset-0 -z-10 animate-grid-drift bg-cinematic-grid bg-[length:88px_88px] opacity-[0.07]" />
      <div className="absolute right-[-12rem] top-20 -z-10 h-96 w-96 rounded-full bg-accent/12 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-accent">
            Selected Builds
          </p>
          <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            Projects built for automation, intelligence, and execution.
          </h2>
          <p className="mt-5 text-lg leading-8 text-soft">
            Setiap project dirancang untuk mengubah data menjadi keputusan,
            workflow menjadi sistem, dan ide menjadi produk yang bisa dijalankan.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 [perspective:1400px] md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
