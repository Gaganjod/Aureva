import { motion } from 'framer-motion';

export function MaskText({ children, className = '', delay = 0, as = 'div' }) {
  const MotionTag = motion[as] || motion.div;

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
