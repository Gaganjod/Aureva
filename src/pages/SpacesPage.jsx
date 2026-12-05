import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Check, Grid, List, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { SPACES } from '../data/spaces.js';
import { RevealImage } from '../components/RevealImage.jsx';
import { MaskText } from '../components/MaskText.jsx';

const CATEGORIES = [
  'All',
  'Living Rooms',
  'Bedrooms',
  'Kitchens',
  'Luxury Apartments',
  'Contemporary Indian',
  'Minimalist Architecture',
];

const MATERIALS = [
  'Travertine',
  'Limewash',
  'Burma Teak',
  'Aged Brass',
  'Belgian Linen',
  'Basalt & Concrete',
];

export function SpacesPage({
  onSelectSpace,
  savedSpaceIds,
  onToggleSave,
}) {
  const [category, setCategory] = useState('All');
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('editorial');
  const [showMaterialDrawer, setShowMaterialDrawer] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);
  const [spaces, setSpaces] = useState(SPACES);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Query Node.js /api/spaces when filters or search update, keeping local fallback instant
  useEffect(() => {
    const controller = new AbortController();
    const q = searchQuery.trim();

    const applyLocalFilter = () => {
      const low = q.toLowerCase();
      setSpaces(
        SPACES.filter((space) => {
          const catMatch = category === 'All' || space.category === category;
          const matMatch =
            selectedMaterials.length === 0 ||
            selectedMaterials.every((m) => space.materials.includes(m));
          const queryMatch =
            !low ||
            space.title.toLowerCase().includes(low) ||
            space.location.toLowerCase().includes(low) ||
            space.architectName.toLowerCase().includes(low) ||
            space.category.toLowerCase().includes(low) ||
            space.materials.some((m) => m.toLowerCase().includes(low));
          return catMatch && matMatch && queryMatch;
        })
      );
    };

    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (selectedMaterials.length > 0) params.set('materials', selectedMaterials.join(','));
    if (q) params.set('q', q);

    fetch(`/api/spaces?${params.toString()}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('API error'))))
      .then((data) => {
        if (Array.isArray(data?.spaces)) {
          setSpaces(data.spaces);
        } else {
          applyLocalFilter();
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          applyLocalFilter();
        }
      });

    return () => controller.abort();
  }, [category, selectedMaterials, searchQuery]);

  const triggerSubtleTransition = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 220);
  };

  const toggleMaterial = (mat) => {
    triggerSubtleTransition();
    setSelectedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat]
    );
  };

  const resetAll = () => {
    triggerSubtleTransition();
    setCategory('All');
    setSelectedMaterials([]);
    setSearchQuery('');
  };

  const hasActiveFilters =
    category !== 'All' || selectedMaterials.length > 0 || searchQuery.trim().length > 0;

  return (
    <div className="bg-[#F7F5F0] text-[#242421] pt-32 sm:pt-36 pb-28 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px] space-y-14">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#242421]/14 pb-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#515B45] block">
              01 · Curated Archive
            </span>
            <MaskText
              as="h1"
              className="font-editorial text-5xl sm:text-6xl md:text-7xl font-light leading-[1.02] tracking-[-0.015em]"
            >
              Spaces of <em className="italic">Quiet Permanence</em>
            </MaskText>
          </div>
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm text-[#242421]/75 leading-relaxed">
              Twelve monographs spanning contemporary Indian courtyards, limestone sanctuaries, and
              sculpted urban apartments—documented with palette telemetry and daylight studies.
            </p>
            <div className="flex items-center justify-between text-[10px] font-coord uppercase tracking-[0.22em] text-[#8A8377] pt-1">
              <span>Showing {spaces.length} of {SPACES.length} Plates</span>
              <span>Edition IV</span>
            </div>
          </div>
        </header>

        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="relative flex-1 max-w-xl border-b border-[#242421]/22 focus-within:border-[#515B45] transition-colors pb-2.5 flex items-center gap-3">
              <Search className="h-4 w-4 text-[#8A8377] stroke-[1.5] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by room, city, architect, travertine, Burma teak..."
                aria-label="Filter curated spaces"
                className="w-full bg-transparent text-sm text-[#242421] placeholder:text-[#8A8377]/75 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] uppercase tracking-[0.2em] text-[#8A8377] hover:text-[#242421] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowMaterialDrawer((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.22em] border transition-colors cursor-pointer ${
                  showMaterialDrawer || selectedMaterials.length > 0
                    ? 'border-[#515B45] bg-[#515B45] text-[#F7F5F0]'
                    : 'border-[#242421]/20 text-[#242421] hover:border-[#242421]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>
                  Materials {selectedMaterials.length > 0 ? `(${selectedMaterials.length})` : ''}
                </span>
              </button>

              <div className="flex items-center border border-[#242421]/20">
                <button
                  type="button"
                  onClick={() => setViewMode('editorial')}
                  aria-label="Editorial masonry view"
                  className={`p-2.5 transition-colors cursor-pointer ${
                    viewMode === 'editorial'
                      ? 'bg-[#242421] text-[#F7F5F0]'
                      : 'text-[#242421]/60 hover:text-[#242421]'
                  }`}
                >
                  <Grid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  aria-label="Structured index view"
                  className={`p-2.5 transition-colors cursor-pointer ${
                    viewMode === 'index'
                      ? 'bg-[#242421] text-[#F7F5F0]'
                      : 'text-[#242421]/60 hover:text-[#242421]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[#242421]/12 pb-3">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    triggerSubtleTransition();
                    setCategory(cat);
                  }}
                  className={`relative shrink-0 pb-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? 'text-[#242421] font-medium'
                      : 'text-[#8A8377] hover:text-[#242421]'
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.div
                      layoutId="spaces-cat-underline"
                      className="absolute left-0 right-0 -bottom-[13px] h-[2px] bg-[#515B45]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {showMaterialDrawer && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#E9E2D6]/65 px-5 py-4 flex flex-wrap items-center gap-3"
            >
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#8A8377] mr-2">
                Filter by Noble Material:
              </span>
              {MATERIALS.map((mat) => {
                const active = selectedMaterials.includes(mat);
                return (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => toggleMaterial(mat)}
                    className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#242421] bg-[#242421] text-[#F7F5F0]'
                        : 'border-[#242421]/20 bg-[#F7F5F0]/70 text-[#242421] hover:border-[#242421]'
                    }`}
                  >
                    {mat}
                  </button>
                );
              })}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="ml-auto inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#515B45] hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset All</span>
                </button>
              )}
            </motion.div>
          )}
        </section>

        {isFiltering ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 pt-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="space-y-4 animate-pulse">
                <div className="h-[1px] w-full bg-[#B49A70]/40" />
                <div className="aspect-[4/3] bg-[#E9E2D6]" />
                <div className="h-5 w-2/3 bg-[#E9E2D6]" />
                <div className="h-3 w-1/3 bg-[#E9E2D6]/70" />
              </div>
            ))}
          </div>
        ) : spaces.length === 0 ? (
          <div className="py-24 text-center space-y-6 border-y border-[#242421]/12">
            <div className="mx-auto flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#B49A70]" />
              <span className="font-coord text-[11px] uppercase tracking-[0.26em] text-[#B49A70]">
                0 Plates Found
              </span>
              <span className="h-[1px] w-10 bg-[#B49A70]" />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light">
              No archived spaces align with these exact parameters.
            </h2>
            <p className="text-sm text-[#8A8377] max-w-md mx-auto leading-relaxed">
              Broaden your material selections or explore across all six architectural typologies.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] hover:bg-[#515B45] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restore Complete Archive</span>
            </button>
          </div>
        ) : viewMode === 'editorial' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 lg:gap-y-24 pt-2">
            {spaces.map((space, idx) => {
              const saved = savedSpaceIds.includes(space.id);
              const aspectClass =
                space.aspect === 'portrait'
                  ? 'aspect-[3/4]'
                  : idx % 5 === 0
                    ? 'aspect-[16/11]'
                    : 'aspect-[4/3]';
              return (
                <motion.article
                  key={space.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: Math.min(idx * 0.05, 0.3) }}
                  className={`group space-y-4 ${idx % 3 === 1 ? 'lg:mt-14' : ''}`}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#8A8377] border-b border-[#242421]/12 pb-2">
                    <span className="font-coord text-[#B49A70]">
                      {space.indexNumber} · {space.category}
                    </span>
                    <span>{space.areaSqFt}</span>
                  </div>

                  <div className="relative">
                    <RevealImage
                      src={space.image}
                      alt={space.title}
                      aspectClass={aspectClass}
                      cursorText="INSPECT"
                      onClick={() => onSelectSpace(space)}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(space.id);
                      }}
                      aria-label={saved ? 'Remove from Atelier shortlist' : 'Save to Atelier shortlist'}
                      className={`absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center backdrop-blur-md transition-all cursor-pointer ${
                        saved
                          ? 'bg-[#515B45] text-[#F7F5F0]'
                          : 'bg-[#F7F5F0]/85 text-[#242421] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#242421] hover:text-[#F7F5F0]'
                      }`}
                    >
                      {saved ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div
                    onClick={() => onSelectSpace(space)}
                    className="cursor-pointer space-y-2 pt-1"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-editorial text-2xl sm:text-[1.75rem] font-light leading-tight group-hover:italic transition-all">
                        {space.title}
                      </h2>
                    </div>
                    <p className="text-xs text-[#8A8377]">
                      {space.architectName} · {space.location}
                    </p>

                    <div className="flex items-center gap-2 pt-1">
                      {space.palette.map((p) => (
                        <span
                          key={p.name}
                          title={p.name}
                          className="h-2.5 w-2.5 border border-[#242421]/15"
                          style={{ backgroundColor: p.hex }}
                        />
                      ))}
                      <span className="ml-2 text-[10px] uppercase tracking-[0.18em] text-[#8A8377]">
                        {space.materials.slice(0, 2).join(' · ')}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="border-t border-[#242421]/14 divide-y divide-[#242421]/12">
            {spaces.map((space) => {
              const saved = savedSpaceIds.includes(space.id);
              return (
                <div
                  key={space.id}
                  onClick={() => onSelectSpace(space)}
                  className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center cursor-pointer hover:bg-[#E9E2D6]/40 px-2 transition-colors"
                >
                  <div className="md:col-span-1 font-coord text-xs text-[#B49A70]">
                    {space.indexNumber}
                  </div>
                  <div className="md:col-span-2">
                    <img
                      src={space.image}
                      alt={space.title}
                      className="h-20 w-28 object-cover bg-[#E9E2D6]"
                    />
                  </div>
                  <div className="md:col-span-4 space-y-1">
                    <h2 className="font-editorial text-2xl font-light group-hover:italic">
                      {space.title}
                    </h2>
                    <p className="text-xs text-[#8A8377]">{space.subtitle}</p>
                  </div>
                  <div className="md:col-span-2 text-xs text-[#242421]/80">{space.location}</div>
                  <div className="md:col-span-2 text-xs text-[#515B45]">{space.architectName}</div>
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(space.id);
                      }}
                      className="text-[10px] uppercase tracking-[0.2em] border border-[#242421]/20 px-3 py-1.5 hover:bg-[#242421] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                    >
                      {saved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
