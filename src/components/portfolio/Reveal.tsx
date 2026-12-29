import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  amount?: number;
};

export default function Reveal({ children, className, delay = 0, direction = 'up', amount = 0.15 }: RevealProps) {
  const reduce = useReducedMotion();
  const offset = direction === 'left' ? { x: -24, y: 0 } : direction === 'right' ? { x: 24, y: 0 } : { x: 0, y: 24 };

  return <motion.div
    className={className}
    initial={reduce ? false : { opacity: 0, ...offset }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, amount }}
    transition={{ duration: reduce ? 0 : 0.65, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>;
}
