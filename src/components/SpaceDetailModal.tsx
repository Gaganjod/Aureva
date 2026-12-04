import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Check, Maximize2, Minimize2, Sparkles, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SpaceItem } from '../types';

interface SpaceDetailModalProps {
  space: SpaceItem | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onCommissionSpace: (space: SpaceItem) => void;
}

export function SpaceDetailModal({
  space,
  onClose,
  isSaved,
  onToggleSave,
  onCommissionSpace,
}: SpaceDetailModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setZoomed(false);
  }, [space]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && space) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [space, onClose]);

  return (
    <AnimatePresence>
      {space && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#242421]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl bg-[#F7F5F0] text-[#242421] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close space dossier"
              className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center bg-[#F7F5F0]/90 text-[#242421] hover:bg-[#242421] hover:text-[#F7F5F0] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>

            {/* Left Visual Study */}
            <div className="relative lg:w-[58%] bg-[#E9E2D6] overflow-hidden min-h-[280px] sm:min-h-[380px] lg:min-h-[580px]">
              <img
                src={space.image}
                alt={space.title}
                onClick={() => setZoomed((z) => !z)}
                className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-zoom-in ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                }`}
              />
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="absolute bottom-4 left-4 flex items-center gap-2 bg-[#242421]/80 backdrop-blur-sm px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-[#F7F5F0] cursor-pointer"
              >
                {zoomed ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Reset Frame</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Inspect Detail</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Architectural Dossier */}
            <div className="lg:w-[42%] p-6 sm:p-10 overflow-y-auto flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between pr-10">
                  <span className="font-coord text-[11px] uppercase tracking-[0.22em] text-[#B49A70]">
                    PLATE {space.indexNumber} · {space.category}
                  </span>
                  <span className="font-coord text-[10px] text-[#8A8377]">{space.year}</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-editorial text-3xl sm:text-4xl font-light leading-[1.08]">
                    {space.title}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#515B45]">
                    {space.architectName} · {space.location}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#242421]/80">{space.narrative}</p>

                {/* Architectural Metadata Grid */}
                <div className="grid grid-cols-2 gap-4 py-5 border-y border-[#242421]/12 text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8A8377] mb-1">
                      Footprint
                    </span>
                    <span className="font-medium">{space.areaSqFt}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8A8377] mb-1">
                      Coordinates
                    </span>
                    <span className="font-coord text-[11px]">{space.coordinates}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8A8377] mb-1">
                      Daylight &amp; Atmosphere Note
                    </span>
                    <span className="text-[#242421]/85">{space.lightingNote}</span>
                  </div>
                </div>

                {/* Material Swatches */}
                <div className="space-y-3">
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#8A8377]">
                    Material Palette &amp; Finishes
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {space.palette.map((swatch) => (
                      <div key={swatch.name} className="flex items-center gap-2 pr-2">
                        <span
                          className="h-4 w-4 border border-[#242421]/15 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-xs text-[#242421]/85">{swatch.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Controls */}
              <div className="space-y-3 pt-4 border-t border-[#242421]/12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleSave(space.id)}
                    className={`flex items-center justify-center gap-2 px-4 py-3.5 text-[10px] uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-[#515B45] text-[#F7F5F0]'
                        : 'border border-[#242421]/25 text-[#242421] hover:border-[#242421]'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Saved in Atelier</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" />
                        <span>Save to Atelier</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate('/studio');
                    }}
                    className="flex items-center justify-center gap-2 border border-[#242421]/25 px-4 py-3.5 text-[10px] uppercase tracking-[0.22em] font-medium text-[#242421] hover:bg-[#E9E2D6] transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#515B45]" />
                    <span>Open in AI Studio</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCommissionSpace(space);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#242421] text-[#F7F5F0] px-5 py-4 text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-[#515B45] transition-colors cursor-pointer"
                >
                  <span>Inquire About This Studio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
