import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function Card({ children, className = '', hover = true, glow = false }: CardProps) {
  return (
    <motion.div
      className={`
        bg-surface rounded-xl border border-border p-6
        ${hover ? 'hover:border-accent-primary/50 hover:bg-surface-hover transition-all duration-300' : ''}
        ${glow ? 'hover:shadow-lg hover:shadow-accent-primary/10' : ''}
        ${className}
      `}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
