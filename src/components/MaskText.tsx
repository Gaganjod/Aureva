import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface MaskTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
}

export function MaskText({ children, className = '', delay = 0, as = 'div' }: MaskTextProps) {
  const MotionTag = motion[as];

  return (
    <div className="overflow-hidden">
      <MotionTag
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-5% 0px' }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </MotionTag>
    </div>
  );
}
