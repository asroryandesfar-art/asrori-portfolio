'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type SplitTextProps = {
  left: ReactNode;
  right: ReactNode;
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  delay?: number;
  label?: string;
};

const splitTransition = {
  duration: 0.9,
  ease: 'easeOut',
} as const;

export default function SplitText({
  left,
  right,
  className = '',
  leftClassName = '',
  rightClassName = '',
  delay = 0,
  label,
}: SplitTextProps) {
  return (
    <span
      aria-label={label}
      className={`inline-flex flex-wrap items-baseline gap-x-3 overflow-visible ${className}`}
    >
      <motion.span
        aria-hidden={label ? true : undefined}
        initial={{ opacity: 0, x: -120, filter: 'blur(16px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ ...splitTransition, delay }}
        className={`drop-shadow-[0_0_18px_rgba(0,212,255,0.28)] ${leftClassName}`}
      >
        {left}
      </motion.span>
      <motion.span
        aria-hidden={label ? true : undefined}
        initial={{ opacity: 0, x: 120, filter: 'blur(16px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ ...splitTransition, delay: delay + 0.08 }}
        className={`drop-shadow-[0_0_22px_rgba(0,212,255,0.34)] ${rightClassName}`}
      >
        {right}
      </motion.span>
    </span>
  );
}
