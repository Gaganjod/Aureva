import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, RotateCcw, Search } from 'lucide-react';
import { DESIGNERS } from '../data/designers';
import { DesignerItem } from '../types';
import { RevealImage } from '../components/RevealImage';
import { MaskText } from '../components/MaskText';

interface DesignersPageProps {
  onSelectDesigner: (designer: DesignerItem) => void;
  onRequestConsultation: (designer: DesignerItem) => void;
}

const SPECIALTIES = [
  'All',
  'Contemporary Indian',
  'Residential',
  'Minimalist Architecture',
  'Hospitality',
] as const;

export function DesignersPage({
  onSelectDesigner,
  onRequestConsultation,
}: DesignersPageProps) {
  const [specialty, setSpecialty] = useState<(typeof SPECIALTIES)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESIGNERS.filter((d) => {
      const specMatch = specialty === 'All' || d.specialty === specialty;
      const queryMatch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.studio.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.signatureMaterials.some((m) => m.toLowerCase().includes(q));
      return specMatch && queryMatch;
    });
  }, [specialty, searchQuery]);

  return (
    <div className="bg-[#F7F5F0] text-[#242421] pt-32 sm:pt-36 pb-28 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px] space-y-16">
        {/* Masthead */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#242421]/14 pb-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#515B45] block">
              03 · Vetted Architectural Roster
            </span>
            <MaskText
              as="h1"
              className="font-editorial text-5xl sm:text-6xl md:text-7xl font-light leading-[1.02] tracking-[-0.015em]"
            >
              Principals &amp; <em className="italic">Ateliers</em>
            </MaskText>
          </div>
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm text-[#242421]/78 leading-relaxed">
              An invitation-only collective of Indian and European architects dedicated to material
              honesty, microclimate design, and quiet spatial permanence.
            </p>
          </div>
        </header>

        {/* Filter & Search Bar */}
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#242421]/12 pb-6">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {SPECIALTIES.map((item) => {
              const active = specialty === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSpecialty(item)}
                  className={`relative shrink-0 pb-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active ? 'text-[#242421] font-medium' : 'text-[#8A8377] hover:text-[#242421]'
                  }`}
                >
                  {item}
                  {active && (
                    <motion.div
                      layoutId="designer-spec-line"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#515B45]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 border-b border-[#242421]/22 focus-within:border-[#515B45] pb-2 flex items-center gap-3">
            <Search className="h-4 w-4 text-[#8A8377] stroke-[1.5] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="City, principal, or material..."
              aria-label="Search architectural studios"
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>
        </section>

        {/* Directory List / Open Editorial Spreads */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center space-y-5">
            <span className="font-coord text-[11px] uppercase tracking-[0.26em] text-[#B49A70]">
              0 Ateliers Matched
            </span>
            <h2 className="font-editorial text-4xl font-light">
              No architectural studios match “{searchQuery}”.
            </h2>
            <button
              type="button"
              onClick={() => {
                setSpecialty('All');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-7 py-3.5 text-[10px] uppercase tracking-[0.22em] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>View All Principal Studios</span>
            </button>
          </div>
        ) : (
          <div className="space-y-24 lg:space-y-32">
            {filtered.map((designer, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={designer.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center border-b border-[#242421]/12 pb-20 lg:pb-24"
                >
                  {/* Portrait + Signature Residence Diptych */}
                  <div
                    className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="sm:col-span-5">
                      <RevealImage
                        src={designer.portrait}
                        alt={designer.name}
                        aspectClass="aspect-[3/4]"
                        cursorText="DOSSIER"
                        onClick={() => onSelectDesigner(designer)}
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-3">
                      <RevealImage
                        src={designer.signatureSpaceImage}
                        alt={designer.signatureProjectTitle}
                        aspectClass="aspect-[4/3]"
                        cursorText="WORK"
                        onClick={() => onSelectDesigner(designer)}
                      />
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#8A8377]">
                        <span>{designer.signatureProjectTitle}</span>
                        <span className="font-coord">{designer.completedWorks} WORKS</span>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Narrative Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      reversed ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#B49A70]">
                      <span>STUDIO {designer.indexNumber}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#515B45]">
                        <MapPin className="h-3 w-3" />
                        {designer.city}, {designer.country}
                      </span>
                    </div>

                    <div>
                      <h2
                        onClick={() => onSelectDesigner(designer)}
                        className="font-editorial text-4xl sm:text-5xl font-light leading-[1.04] cursor-pointer hover:italic transition-all"
                      >
                        {designer.name}
                      </h2>
                      <p className="font-editorial italic text-2xl text-[#515B45] mt-1">
                        {designer.studio}
                      </p>
                    </div>

                    <blockquote className="font-editorial italic text-xl leading-snug text-[#242421]/88 border-l border-[#B49A70] pl-4 py-1">
                      “{designer.ethos}”
                    </blockquote>

                    <p className="text-sm leading-relaxed text-[#242421]/78">
                      {designer.biography}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {designer.signatureMaterials.map((mat) => (
                        <span
                          key={mat}
                          className="border border-[#242421]/15 px-3 py-1 text-[11px] text-[#242421]/80"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectDesigner(designer)}
                        className="border border-[#242421]/30 px-6 py-3.5 text-[10px] uppercase tracking-[0.22em] hover:border-[#242421] hover:bg-[#E9E2D6] transition-colors cursor-pointer"
                      >
                        Read Full Monograph
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestConsultation(designer)}
                        className="inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-6 py-3.5 text-[10px] uppercase tracking-[0.22em] hover:bg-[#515B45] transition-colors cursor-pointer"
                      >
                        <span>Consult Studio</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
