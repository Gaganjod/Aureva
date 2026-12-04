import { motion } from 'framer-motion';

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  cursorText?: string;
  delay?: number;
  priority?: boolean;
  onClick?: () => void;
}

export function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  cursorText = 'INSPECT',
  delay = 0,
  priority = false,
  onClick,
}: RevealImageProps) {
  return (
    <motion.div
      data-cursor={cursorText}
      onClick={onClick}
      initial={priority ? { opacity: 1 } : { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0 }}
      whileInView={priority ? undefined : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-[#E9E2D6] ${aspectClass} ${className} ${onClick ? 'cursor-pointer' : ''}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 1.35, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] ${imgClassName}`}
      />
      {/* Subtle architectural tone sheen on hover */}
      <div className="pointer-events-none absolute inset-0 bg-[#242421]/0 transition-colors duration-700 group-hover:bg-[#242421]/10" />
    </motion.div>
  );
}
