import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SPACES } from '../data/spaces';
import { DESIGNERS } from '../data/designers';
import { JOURNAL_ESSAYS } from '../data/journal';
import { SpaceItem, DesignerItem } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSpace: (space: SpaceItem) => void;
  onSelectDesigner: (designer: DesignerItem) => void;
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  onSelectSpace,
  onSelectDesigner,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === '/' || (e.metaKey && e.key.toLowerCase() === 'k')) && !isOpen) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          // handled at parent if needed
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) {
      return {
        spaces: SPACES.slice(0, 4),
        designers: DESIGNERS.slice(0, 3),
        essays: JOURNAL_ESSAYS.slice(0, 2),
      };
    }

    return {
      spaces: SPACES.filter(
        (s) =>
          s.title.toLowerCase().includes(normalized) ||
          s.category.toLowerCase().includes(normalized) ||
          s.location.toLowerCase().includes(normalized) ||
          s.architectName.toLowerCase().includes(normalized) ||
          s.materials.some((m) => m.toLowerCase().includes(normalized))
      ),
      designers: DESIGNERS.filter(
        (d) =>
          d.name.toLowerCase().includes(normalized) ||
          d.studio.toLowerCase().includes(normalized) ||
          d.city.toLowerCase().includes(normalized) ||
          d.specialty.toLowerCase().includes(normalized)
      ),
      essays: JOURNAL_ESSAYS.filter(
        (e) =>
          e.title.toLowerCase().includes(normalized) ||
          e.category.toLowerCase().includes(normalized) ||
          e.excerpt.toLowerCase().includes(normalized)
      ),
    };
  }, [normalized]);

  const totalMatches =
    results.spaces.length + results.designers.length + results.essays.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[70] bg-[#242421]/65 backdrop-blur-md flex items-start justify-center pt-16 md:pt-24 px-4 sm:px-8 overflow-y-auto pb-12"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#F7F5F0] text-[#242421] p-6 sm:p-10 md:p-12 shadow-2xl"
          >
            {/* Header + Underline Search Input */}
            <div className="flex items-center justify-between mb-8">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#8A8377]">
                AUREVA Global Index · Press ESC to close
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#242421]/60 hover:text-[#242421] transition-colors cursor-pointer"
                aria-label="Close search"
              >
                <X className="h-5 w-5 stroke-[1.4]" />
              </button>
            </div>

            <div className="relative border-b border-[#242421]/25 focus-within:border-[#515B45] transition-colors pb-4 mb-10 flex items-center gap-4">
              <Search className="h-5 w-5 text-[#8A8377] stroke-[1.4] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search residences, cities, travertine, Burma teak, architects..."
                className="w-full bg-transparent font-editorial text-2xl sm:text-3xl font-light text-[#242421] placeholder:text-[#8A8377]/65 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[10px] uppercase tracking-[0.22em] text-[#8A8377] hover:text-[#242421] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Suggestion Chips */}
            {!normalized && (
              <div className="flex flex-wrap items-center gap-2.5 mb-10 pb-8 border-b border-[#242421]/10">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#8A8377] mr-2">
                  Curated Queries:
                </span>
                {['Contemporary Indian', 'Travertine', 'Mumbai', 'Kitchens', 'Minimalist'].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="text-xs px-3.5 py-1.5 border border-[#242421]/15 hover:border-[#515B45] hover:bg-[#E9E2D6]/50 transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            )}

            {/* Empty State */}
            {totalMatches === 0 ? (
              <div className="py-14 text-center space-y-4">
                <div className="mx-auto w-12 h-[1px] bg-[#B49A70]" />
                <p className="font-editorial text-3xl font-light text-[#242421]">
                  No residences or monographs match “{query}”
                </p>
                <p className="text-sm text-[#8A8377] max-w-md mx-auto">
                  Try searching by room typology, material such as Limewash or Burma Teak, or
                  architectural studio location.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-2 inline-flex items-center gap-2 border-b border-[#242421] pb-1 text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Reset Index Query
                </button>
              </div>
            ) : (
              <div className="space-y-10">
                {results.spaces.length > 0 && (
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-[10px] uppercase tracking-[0.26em] text-[#8A8377]">
                        Curated Spaces ({results.spaces.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          navigate('/spaces');
                        }}
                        className="text-[10px] uppercase tracking-[0.2em] text-[#515B45] hover:underline cursor-pointer"
                      >
                        View All Archive
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {results.spaces.map((space) => (
                        <button
                          key={space.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectSpace(space);
                          }}
                          className="group flex items-center gap-4 p-2.5 hover:bg-[#E9E2D6]/60 transition-colors text-left cursor-pointer"
                        >
                          <img
                            src={space.image}
                            alt={space.title}
                            className="h-16 w-20 object-cover bg-[#E9E2D6] shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-editorial text-lg leading-tight text-[#242421] truncate group-hover:italic">
                              {space.title}
                            </p>
                            <p className="text-[11px] text-[#8A8377] mt-1">
                              {space.category} · {space.location}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#8A8377] group-hover:text-[#242421] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {results.designers.length > 0 && (
                  <section className="pt-6 border-t border-[#242421]/10">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-[10px] uppercase tracking-[0.26em] text-[#8A8377]">
                        Architectural Studios ({results.designers.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          navigate('/designers');
                        }}
                        className="text-[10px] uppercase tracking-[0.2em] text-[#515B45] hover:underline cursor-pointer"
                      >
                        Explore Directory
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {results.designers.map((designer) => (
                        <button
                          key={designer.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectDesigner(designer);
                          }}
                          className="group flex items-center gap-3.5 p-2.5 hover:bg-[#E9E2D6]/60 transition-colors text-left cursor-pointer"
                        >
                          <img
                            src={designer.portrait}
                            alt={designer.name}
                            className="h-14 w-12 object-cover bg-[#E9E2D6] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-editorial text-lg leading-tight truncate">
                              {designer.name}
                            </p>
                            <p className="text-[11px] text-[#8A8377] truncate">
                              {designer.studio} · {designer.city}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {results.essays.length > 0 && (
                  <section className="pt-6 border-t border-[#242421]/10">
                    <h4 className="text-[10px] uppercase tracking-[0.26em] text-[#8A8377] mb-3">
                      Journal Monographs ({results.essays.length})
                    </h4>
                    <div className="space-y-2">
                      {results.essays.map((essay) => (
                        <button
                          key={essay.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            navigate('/journal');
                          }}
                          className="w-full flex items-center justify-between py-2.5 px-3 hover:bg-[#E9E2D6]/50 transition-colors text-left cursor-pointer"
                        >
                          <div>
                            <span className="font-coord text-[10px] text-[#B49A70] mr-3">
                              {essay.issue}
                            </span>
                            <span className="font-editorial text-xl">{essay.title}</span>
                          </div>
                          <span className="text-[11px] text-[#8A8377] hidden sm:inline">
                            {essay.readTime}
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
