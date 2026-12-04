import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, Check, Plus, Sparkles, Trash2 } from 'lucide-react';
import { SPACES } from '../data/spaces';
import { MATERIAL_PALETTE_BOARD } from '../data/materials';
import { SavedAIConcept, SpaceItem } from '../types';
import { MaskText } from '../components/MaskText';

interface AtelierPageProps {
  savedSpaceIds: string[];
  onToggleSaveSpace: (id: string) => void;
  onSelectSpace: (space: SpaceItem) => void;
  savedConcepts: SavedAIConcept[];
  onRemoveConcept: (id: string) => void;
  onOpenInquiry: (context?: string) => void;
}

const PHASES = [
  { step: '01', label: 'Spatial Brief', status: 'Complete' },
  { step: '02', label: 'AI Light Studies', status: 'Complete' },
  { step: '03', label: 'Material Curation', status: 'Active' },
  { step: '04', label: 'Studio Execution', status: 'Upcoming' },
];

export function AtelierPage({
  savedSpaceIds,
  onToggleSaveSpace,
  onSelectSpace,
  savedConcepts,
  onRemoveConcept,
  onOpenInquiry,
}: AtelierPageProps) {
  const [activeTab, setActiveTab] = useState<'spaces' | 'concepts' | 'materials'>('spaces');
  const [selectedSwatchId, setSelectedSwatchId] = useState(MATERIAL_PALETTE_BOARD[0].id);
  const [clientNote, setClientNote] = useState('');
  const [notesList, setNotesList] = useState<string[]>([
    'Prioritize breathable Jodhpur chuna limewash in west-facing living salon.',
    'Coordinate Burma teak louver sample inspection with Studio Sahyadri next Thursday.',
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const savedSpaces = useMemo(
    () => SPACES.filter((s) => savedSpaceIds.includes(s.id)),
    [savedSpaceIds]
  );

  const selectedSwatch =
    MATERIAL_PALETTE_BOARD.find((m) => m.id === selectedSwatchId) ?? MATERIAL_PALETTE_BOARD[0];

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    if (!clientNote.trim()) return;
    setNotesList((prev) => [clientNote.trim(), ...prev]);
    setClientNote('');
  };

  return (
    <div className="bg-[#F7F5F0] text-[#242421] pt-32 sm:pt-36 pb-28 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px] space-y-16">
        {/* Masthead & Active Commission Dossier Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-[#242421]/14 pb-12">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#515B45] block">
              05 · Private Client Dossier
            </span>
            <MaskText
              as="h1"
              className="font-editorial text-5xl sm:text-6xl md:text-7xl font-light leading-[1.02] tracking-[-0.015em]"
            >
              Worli Sea-Facing <em className="italic">Atelier</em>
            </MaskText>
            <p className="text-sm text-[#242421]/75 max-w-xl leading-relaxed">
              Your private spatial workspace uniting saved architectural monographs, synthesized AI
              concept iterations, and quarry-sourced material specifications.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#E9E2D6]/65 p-6 border border-[#242421]/10 space-y-4">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em]">
              <span className="text-[#8A8377]">Assigned Principal</span>
              <span className="font-coord text-[#515B45]">DOSSIER #AUR-2026-04</span>
            </div>
            <div className="flex items-baseline justify-between">
              <div>
                <p className="font-editorial text-2xl font-light">Studio Sahyadri</p>
                <p className="text-xs text-[#8A8377]">Meera Deshmukh · Mumbai, 4,400 SQ.FT</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry('Worli Residence Atelier Review')}
                className="inline-flex items-center gap-1.5 border-b border-[#242421] pb-0.5 text-[10px] uppercase tracking-[0.2em] cursor-pointer hover:text-[#515B45] hover:border-[#515B45]"
              >
                <span>Schedule Review</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </header>

        {/* Architectural Phase Progress Strip (Clean Editorial Stepper, Zero SaaS Boxes) */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-b border-[#242421]/12 pb-10">
          {PHASES.map((phase) => (
            <div key={phase.step} className="space-y-2.5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em]">
                <span className="font-coord text-[#B49A70]">{phase.step}</span>
                <span
                  className={
                    phase.status === 'Complete'
                      ? 'text-[#515B45] font-medium'
                      : phase.status === 'Active'
                        ? 'text-[#242421] font-medium'
                        : 'text-[#8A8377]'
                  }
                >
                  {phase.status}
                </span>
              </div>
              <div className="h-[2px] w-full bg-[#242421]/12 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    phase.status === 'Complete'
                      ? 'w-full bg-[#515B45]'
                      : phase.status === 'Active'
                        ? 'w-2/3 bg-[#B49A70]'
                        : 'w-0'
                  }`}
                />
              </div>
              <p className="font-editorial text-xl font-light">{phase.label}</p>
            </div>
          ))}
        </section>

        {/* Workspace Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242421]/14 pb-3">
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
            {[
              { id: 'spaces', label: `Saved Spaces (${savedSpaces.length})` },
              { id: 'concepts', label: `AI Studio Iterations (${savedConcepts.length})` },
              { id: 'materials', label: `Material Spec Board (${MATERIAL_PALETTE_BOARD.length})` },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as 'spaces' | 'concepts' | 'materials')}
                  className={`pb-2 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer shrink-0 border-b-2 ${
                    active
                      ? 'border-[#515B45] text-[#242421] font-medium'
                      : 'border-transparent text-[#8A8377] hover:text-[#242421]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Workspace Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 8 Columns: Active Tab Content */}
          <div className="lg:col-span-8">
            {activeTab === 'spaces' && (
              <div>
                {savedSpaces.length === 0 ? (
                  /* Curated Atelier Empty State */
                  <div className="border border-dashed border-[#242421]/25 bg-[#E9E2D6]/35 p-12 sm:p-16 text-center space-y-5">
                    <Bookmark className="h-6 w-6 mx-auto text-[#B49A70] stroke-[1.4]" />
                    <h2 className="font-editorial text-3xl sm:text-4xl font-light">
                      Your spatial shortlist is currently open.
                    </h2>
                    <p className="text-sm text-[#8A8377] max-w-md mx-auto leading-relaxed">
                      Browse the AUREVA archive and bookmark residences, kitchens, or contemporary
                      Indian courtyards to build your aesthetic brief.
                    </p>
                    <Link
                      to="/spaces"
                      className="inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] hover:bg-[#515B45] transition-colors"
                    >
                      <span>Explore Curated Spaces</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    {savedSpaces.map((space) => (
                      <article key={space.id} className="group space-y-3">
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E2D6]">
                          <img
                            src={space.image}
                            alt={space.title}
                            onClick={() => onSelectSpace(space)}
                            className="h-full w-full object-cover cursor-pointer transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                          <button
                            type="button"
                            onClick={() => onToggleSaveSpace(space.id)}
                            aria-label="Remove from shortlist"
                            className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center bg-[#F7F5F0]/90 text-[#242421] hover:bg-[#242421] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div
                          onClick={() => onSelectSpace(space)}
                          className="cursor-pointer space-y-1"
                        >
                          <span className="font-coord text-[10px] text-[#B49A70] uppercase tracking-[0.2em]">
                            {space.category} · {space.location}
                          </span>
                          <h3 className="font-editorial text-2xl font-light group-hover:italic">
                            {space.title}
                          </h3>
                          <p className="text-xs text-[#8A8377]">{space.architectName}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'concepts' && (
              <div>
                {savedConcepts.length === 0 ? (
                  <div className="border border-dashed border-[#242421]/25 bg-[#E9E2D6]/35 p-12 sm:p-16 text-center space-y-5">
                    <Sparkles className="h-6 w-6 mx-auto text-[#B49A70] stroke-[1.4]" />
                    <h2 className="font-editorial text-3xl font-light">
                      No AI Spatial Concepts saved yet.
                    </h2>
                    <p className="text-sm text-[#8A8377] max-w-md mx-auto">
                      Launch the AI Spatial Studio to synthesize and archive limestone, teak, or
                      Kyoto-Nordic transformations directly into your dossier.
                    </p>
                    <Link
                      to="/studio"
                      className="inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-7 py-3.5 text-[10px] uppercase tracking-[0.24em]"
                    >
                      <span>Open AI Spatial Studio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {savedConcepts.map((concept) => (
                      <article
                        key={concept.id}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-6 border-b border-[#242421]/14 pb-8 items-center"
                      >
                        <div className="sm:col-span-5 aspect-[16/10] overflow-hidden bg-[#E9E2D6]">
                          <img
                            src={concept.afterImage}
                            alt={concept.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="sm:col-span-7 space-y-2.5">
                          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#B49A70]">
                            <span>{concept.styleName}</span>
                            <span className="font-coord text-[#8A8377]">{concept.createdAt}</span>
                          </div>
                          <h3 className="font-editorial text-2xl sm:text-3xl font-light">
                            {concept.title}
                          </h3>
                          <p className="text-xs text-[#242421]/75 leading-relaxed">
                            {concept.notes}
                          </p>
                          <div className="pt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#8A8377]">
                            <span>
                              Warmth: {concept.daylightWarmth}% · Density: {concept.materialDensity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveConcept(concept.id)}
                              className="text-[#242421]/60 hover:text-[#242421] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'materials' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {MATERIAL_PALETTE_BOARD.map((swatch) => {
                    const selected = swatch.id === selectedSwatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setSelectedSwatchId(swatch.id)}
                        className={`text-left space-y-3 p-4 border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#242421] bg-[#E9E2D6]/65'
                            : 'border-[#242421]/14 hover:border-[#242421]/45'
                        }`}
                      >
                        <div
                          className="h-24 w-full border border-[#242421]/10 flex items-end justify-end p-2"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          {selected && (
                            <span className="flex h-6 w-6 items-center justify-center bg-[#F7F5F0] text-[#242421]">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-editorial text-xl font-light">{swatch.name}</p>
                          <p className="text-[11px] text-[#8A8377]">{swatch.origin}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Material Specification Sheet */}
                <div className="bg-[#E9E2D6]/55 p-6 sm:p-8 border-t-2 border-[#515B45] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-1.5">
                    <span className="font-coord text-[10px] uppercase tracking-[0.24em] text-[#515B45]">
                      Active Sample Specification · {selectedSwatch.hex}
                    </span>
                    <h3 className="font-editorial text-3xl font-light">{selectedSwatch.name}</h3>
                    <p className="text-xs text-[#242421]/78">
                      Origin: {selectedSwatch.origin} · Finish: {selectedSwatch.finish} ·
                      Application: {selectedSwatch.application}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Physical Swatch Box: ${selectedSwatch.name}`)}
                    className="shrink-0 bg-[#242421] text-[#F7F5F0] px-6 py-3.5 text-[10px] uppercase tracking-[0.22em] hover:bg-[#515B45] transition-colors cursor-pointer"
                  >
                    Order Sample Box
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right 4 Columns: Client Architectural Notes & Live Consultation Log */}
          <aside className="lg:col-span-4 space-y-8 border-t lg:border-t-0 lg:border-l border-[#242421]/14 pt-8 lg:pt-0 lg:pl-8">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A8377] block">
                Spatial Journal &amp; Directives
              </span>

              <form onSubmit={handleAddNote} className="flex items-end gap-3 border-b border-[#242421]/25 pb-2">
                <input
                  type="text"
                  value={clientNote}
                  onChange={(e) => setClientNote(e.target.value)}
                  placeholder="Add directive for Studio Sahyadri..."
                  aria-label="Add architectural note"
                  className="w-full bg-transparent text-xs py-1.5 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Add note"
                  className="p-1.5 text-[#242421] hover:text-[#515B45] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </form>

              <ul className="space-y-3 pt-2">
                {notesList.map((note, idx) => (
                  <li
                    key={idx}
                    className="border-l border-[#B49A70] pl-3.5 py-1 text-xs leading-relaxed text-[#242421]/82"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#242421] text-[#F7F5F0] p-6 space-y-4">
              <span className="font-coord text-[10px] uppercase tracking-[0.24em] text-[#B49A70] block">
                Next Milestone · Dec 18
              </span>
              <h3 className="font-editorial text-2xl font-light leading-snug">
                Physical Stone &amp; Timber Review at Kala Ghoda Studio
              </h3>
              <p className="text-xs text-[#E9E2D6]/75 leading-relaxed">
                Review honed Roman travertine slabs, aged brass patina finishes, and acoustic teak
                sections alongside Meera Deshmukh.
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry('Kala Ghoda Studio Material Review')}
                className="inline-flex items-center gap-2 border-b border-[#B49A70] pb-1 text-[10px] uppercase tracking-[0.22em] text-[#B49A70] hover:text-[#F7F5F0] hover:border-[#F7F5F0] transition-colors cursor-pointer"
              >
                <span>Modify Appointment</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
