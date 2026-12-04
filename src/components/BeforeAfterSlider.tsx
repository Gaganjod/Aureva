import { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectClass?: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before · Raw Spatial Shell',
  afterLabel = 'After · AUREVA Curated',
  aspectClass = 'aspect-[16/10] sm:aspect-[16/9]',
  initialPosition = 52,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  useEffect(() => {
    if (!dragging) return;

    const onPointerMove = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
    };
    const onPointerUp = () => {
      setDragging(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [dragging, updateFromClientX]);

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG"
      role="slider"
      tabIndex={0}
      aria-label="Compare before and after interior transformation"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(position)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 4));
        if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 4));
      }}
      onPointerDown={(e) => {
        setDragging(true);
        updateFromClientX(e.clientX);
      }}
      className={`relative w-full overflow-hidden select-none touch-none bg-[#E9E2D6] cursor-ew-resize focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A70] ${aspectClass}`}
    >
      {/* After Image (Full underlying canvas) */}
      <img
        src={afterImage}
        alt={afterLabel}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (Clipped smoothly via clip-path so proportions never shift) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Subtle top-corner editorial labels */}
      <div className="pointer-events-none absolute top-4 left-4 z-10">
        <span className="inline-block bg-[#242421]/78 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F7F5F0]">
          {beforeLabel}
        </span>
      </div>
      <div className="pointer-events-none absolute top-4 right-4 z-10">
        <span className="inline-block bg-[#F7F5F0]/88 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#242421]">
          {afterLabel}
        </span>
      </div>

      {/* Hairline Muted Gold Divider + Tactile Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[1px] bg-[#F7F5F0]/90 shadow-[0_0_12px_rgba(36,36,33,0.45)]"
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#B49A70] bg-[#F7F5F0]/95 text-[#242421] shadow-lg transition-transform duration-200 ${
            dragging ? 'scale-110 bg-[#242421] text-[#F7F5F0]' : ''
          }`}
        >
          <MoveHorizontal className="h-4 w-4 stroke-[1.4]" />
        </div>
      </div>
    </div>
  );
}
