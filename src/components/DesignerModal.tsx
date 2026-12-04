import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, MapPin, X } from 'lucide-react';
import { DesignerItem } from '../types';

interface DesignerModalProps {
  designer: DesignerItem | null;
  onClose: () => void;
  onRequestConsultation: (designer: DesignerItem) => void;
}

export function DesignerModal({
  designer,
  onClose,
  onRequestConsultation,
}: DesignerModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && designer) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [designer, onClose]);

  return (
    <AnimatePresence>
      {designer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#242421]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-[#F7F5F0] text-[#242421] shadow-2xl max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio monograph"
              className="sticky float-right top-4 right-4 z-30 m-4 flex h-10 w-10 items-center justify-center bg-[#F7F5F0] border border-[#242421]/15 text-[#242421] hover:bg-[#242421] hover:text-[#F7F5F0] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>

            <div className="p-6 sm:p-10 md:p-14 space-y-12">
              {/* Header Identity */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-b border-[#242421]/14 pb-10">
                <div className="md:col-span-4">
                  <div className="aspect-[3/4] overflow-hidden bg-[#E9E2D6]">
                    <img
                      src={designer.portrait}
                      alt={designer.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="md:col-span-8 space-y-5">
                  <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-[#B49A70]">
                    <span>STUDIO DOSSIER {designer.indexNumber}</span>
                    <span>·</span>
                    <span>{designer.specialty}</span>
                  </div>
                  <div>
                    <h2 className="font-editorial text-4xl sm:text-5xl font-light leading-[1.04]">
                      {designer.name}
                    </h2>
                    <p className="font-editorial italic text-2xl text-[#515B45] mt-1">
                      {designer.studio}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-6 text-xs text-[#242421]/75 pt-2">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#B49A70]" />
                      {designer.city}, {designer.country}
                    </span>
                    <span>{designer.yearsActive} Practice</span>
                    <span>{designer.completedWorks} Completed Commissions</span>
                  </div>
                  <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#242421]/90 border-l-2 border-[#B49A70] pl-5 py-1">
                    “{designer.ethos}”
                  </blockquote>
                </div>
              </div>

              {/* Biography & Signature Project */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#8A8377] mb-3">
                      Architectural Practice
                    </h3>
                    <p className="text-sm leading-relaxed text-[#242421]/80">
                      {designer.biography}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#8A8377] mb-3">
                      Signature Material Vocabulary
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {designer.signatureMaterials.map((mat) => (
                        <span
                          key={mat}
                          className="border border-[#242421]/18 px-3 py-1.5 text-xs text-[#242421]/85"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#8A8377] mb-3">
                      Selected Accolades
                    </h3>
                    <ul className="space-y-2 text-xs text-[#242421]/80">
                      {designer.accolades.map((acc) => (
                        <li key={acc} className="flex items-center gap-2.5">
                          <Award className="h-3.5 w-3.5 text-[#B49A70] shrink-0" />
                          <span>{acc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E9E2D6]">
                    <img
                      src={designer.signatureSpaceImage}
                      alt={designer.signatureProjectTitle}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-editorial text-lg">
                      {designer.signatureProjectTitle}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#8A8377]">
                      Monograph Plate
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="pt-8 border-t border-[#242421]/14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-[#8A8377]">
                  AUREVA coordinates direct private introductions and feasibility studies with{' '}
                  {designer.studio}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestConsultation(designer);
                  }}
                  className="inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-7 py-4 text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-[#515B45] transition-colors cursor-pointer shrink-0"
                >
                  <span>Request Private Consultation</span>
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
