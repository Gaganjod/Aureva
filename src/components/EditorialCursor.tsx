import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function EditorialCursor() {
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { damping: 28, stiffness: 380, mass: 0.35 });
  const smoothY = useSpring(cursorY, { damping: 28, stiffness: 380, mass: 0.35 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsPointerFine(mediaQuery.matches);
    const onChange = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    mediaQuery.addEventListener('change', onChange);

    if (!mediaQuery.matches) return () => mediaQuery.removeEventListener('change', onChange);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorZone) {
        setLabel(cursorZone.dataset.cursor || '');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const onLeave = () => {
      setActive(false);
      setLabel('');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      mediaQuery.removeEventListener('change', onChange);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!isPointerFine) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          width: active && label ? 92 : active ? 36 : 12,
          height: active && label ? 92 : active ? 36 : 12,
          backgroundColor: active && label ? 'rgba(36, 36, 33, 0.90)' : 'transparent',
          borderColor: active ? 'rgba(180, 154, 112, 0.7)' : 'rgba(36, 36, 33, 0.38)',
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-full border flex items-center justify-center backdrop-blur-[2px]"
      >
        {active && label ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-[10px] tracking-[0.2em] uppercase text-[#F7F5F0] font-medium px-2 text-center leading-tight"
          >
            {label}
          </motion.span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
