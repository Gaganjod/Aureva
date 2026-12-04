import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { SPACES } from '../data/spaces';
import { DESIGNERS } from '../data/designers';
import { AI_TRANSFORMATIONS } from '../data/transformations';
import { JOURNAL_ESSAYS } from '../data/journal';
import { DesignerItem, SpaceItem } from '../types';
import { RevealImage } from '../components/RevealImage';
import { MaskText } from '../components/MaskText';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onSelectSpace: (space: SpaceItem) => void;
  onSelectDesigner: (designer: DesignerItem) => void;
  onOpenInquiry: (context?: string) => void;
}

const EXHIBITION_SPACES = SPACES.filter((s) => s.featuredOnHome).slice(0, 6);

export function HomePage({ onSelectSpace, onSelectDesigner, onOpenInquiry }: HomePageProps) {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const exhibitionSectionRef = useRef<HTMLElement>(null);
  const exhibitionTrackRef = useRef<HTMLDivElement>(null);

  const [activePresetIdx, setActivePresetIdx] = useState(0);
  const activePreset = AI_TRANSFORMATIONS[activePresetIdx] ?? AI_TRANSFORMATIONS[0];

  // Parallax on Hero background
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '18%']);
  const heroImgScale = useTransform(heroProgress, [0, 1], [1, 1.07]);
  const heroContentOpacity = useTransform(heroProgress, [0, 0.75], [1, 0]);

  // GSAP Horizontal Exhibition Rail on Desktop (>= 1024px)
  useEffect(() => {
    const section = exhibitionSectionRef.current;
    const track = exhibitionTrackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
      });
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 650);

    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
    };
  }, []);

  return (
    <div className="bg-[#F7F5F0] text-[#242421]">
      {/* ============================================================
          SECTION 1: CINEMATIC FULL-SCREEN HERO
          ============================================================ */}
      <section
        ref={heroRef}
        className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#242421]"
      >
        <motion.div
          style={{ y: heroImgY, scale: heroImgScale }}
          initial={{ scale: 1.09, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-pavilion.jpg"
            alt="AUREVA sunlit limestone and Burma teak architectural living pavilion"
            className="h-full w-full object-cover object-[56%_center] md:object-center"
          />
          {/* Art-directed gradient scrims preserving architectural clarity */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#242421]/80 via-[#242421]/25 to-[#242421]/40" />
        </motion.div>

        {/* Hero Typography & CTAs */}
        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-12 sm:px-10 md:px-12 md:pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-[#E9E2D6]"
              >
                <span className="h-[1px] w-8 bg-[#B49A70]" />
                <span>Edition IV · Mumbai · New Delhi · Milan</span>
              </motion.div>

              <div className="space-y-1">
                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="font-editorial text-[2.95rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] font-light leading-[0.98] tracking-[-0.015em] text-[#F7F5F0]"
                  >
                    Spaces Shaped by Light,
                  </motion.h1>
                </div>
                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.0, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="font-editorial text-[2.95rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] font-light leading-[1.02] tracking-[-0.015em] text-[#F7F5F0]"
                  >
                    Material &amp; <em className="italic text-[#E9E2D6]">Quiet</em> Intelligence.
                  </motion.p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.65 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/spaces"
                  className="group inline-flex items-center gap-3 bg-[#F7F5F0] px-7 py-4 text-[10px] uppercase tracking-[0.24em] font-medium text-[#242421] transition-colors duration-400 hover:bg-[#E9E2D6]"
                >
                  <span>Explore Curated Spaces</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  to="/studio"
                  className="group inline-flex items-center gap-3 border border-[#F7F5F0]/45 bg-[#242421]/30 backdrop-blur-sm px-7 py-4 text-[10px] uppercase tracking-[0.24em] font-medium text-[#F7F5F0] transition-colors duration-400 hover:border-[#F7F5F0] hover:bg-[#F7F5F0]/12"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#B49A70]" />
                  <span>Enter AI Spatial Studio</span>
                </Link>
              </motion.div>
            </div>

            {/* Right Hero Caption & Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="lg:col-span-4 flex flex-row lg:flex-col items-end lg:items-end justify-between gap-6 border-t border-[#F7F5F0]/20 lg:border-t-0 pt-5 lg:pt-0"
            >
              <p className="max-w-xs text-xs leading-relaxed text-[#E9E2D6]/85 lg:text-right font-light">
                A digital architectural publication and intelligent interior studio pairing honest
                craft with spatial clarity.
              </p>

              <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-[#E9E2D6]/75 shrink-0">
                <span>Scroll</span>
                <div className="relative h-10 w-[1px] bg-[#F7F5F0]/25 overflow-hidden">
                  <motion.div
                    animate={{ y: ['-100%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
                    className="h-1/2 w-full bg-[#B49A70]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ============================================================
          SECTION 2: EDITORIAL MANIFESTO & ASYMMETRIC DIPTYCH
          ============================================================ */}
      <section className="py-24 sm:py-32 md:py-40 px-6 md:px-12">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Asymmetric Architectural Courtyard Plate */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#8A8377] pb-2 border-b border-[#242421]/12">
              <span>PLATE A · DECCAN COURTYARD</span>
              <span className="font-coord">18.64° N</span>
            </div>
            <RevealImage
              src="/images/manifesto-courtyard.jpg"
              alt="Contemporary Indian limestone archway framing sunlit water basin courtyard"
              aspectClass="aspect-[3/4]"
              cursorText="STORY"
              onClick={() => navigate('/journal')}
            />
            <p className="text-xs text-[#8A8377] leading-relaxed max-w-sm">
              Hand-dressed Kota stone, chuna limewash, and a quiet basalt water court calibrated for
              monsoon daylight.
            </p>
          </div>

          {/* Right Poetic Narrative + Offset Staircase Study */}
          <div className="lg:col-span-7 lg:pl-8 space-y-16 md:space-y-24">
            <div className="space-y-8">
              <span className="inline-block text-[10px] uppercase tracking-[0.28em] text-[#515B45]">
                01 · The AUREVA Thesis
              </span>

              <MaskText
                as="h2"
                className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] tracking-[-0.01em]"
              >
                Architecture remembers <em className="italic text-[#515B45]">how light falls</em>{' '}
                long after trends fade.
              </MaskText>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm leading-relaxed text-[#242421]/78 pt-2">
                <p>
                  AUREVA is conceived at the intersection of timeless spatial craft and measured
                  technological intelligence. From heritage-modern courtyard homes across India to
                  serene stone apartments in Milan, every curated project honors honest materials.
                </p>
                <p>
                  Whether exploring finished residential monographs, transforming an empty concrete
                  shell inside our Spatial AI Studio, or commissioning a vetted principal architect,
                  the experience begins with proportion and stillness.
                </p>
              </div>

              {/* Clean Typographic Index Metrics (Zero Boxy Cards) */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#242421]/14">
                <div>
                  <span className="font-editorial text-3xl sm:text-4xl font-light block">180+</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A8377] mt-1 block">
                    Curated Residences
                  </span>
                </div>
                <div>
                  <span className="font-editorial text-3xl sm:text-4xl font-light block">42</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A8377] mt-1 block">
                    Vetted Ateliers
                  </span>
                </div>
                <div>
                  <span className="font-editorial text-3xl sm:text-4xl font-light block">AI v2</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A8377] mt-1 block">
                    Spatial Light Engine
                  </span>
                </div>
              </div>
            </div>

            {/* Asymmetric Offset Secondary Plate */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-end">
              <div className="sm:col-span-7 sm:col-start-6 space-y-4">
                <RevealImage
                  src="/images/manifesto-staircase.jpg"
                  alt="Cantilevered travertine staircase in limewash atrium"
                  aspectClass="aspect-[3/4]"
                  cursorText="EXPLORE"
                  onClick={() => navigate('/spaces')}
                />
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#8A8377]">
                  <span>PLATE B · TRAVERTINE CANTILEVER</span>
                  <Link
                    to="/spaces"
                    className="text-[#242421] editorial-link hover:text-[#515B45]"
                  >
                    Archive Index &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: CURATED SPATIAL ANTHOLOGY (GSAP HORIZONTAL RAIL)
          ============================================================ */}
      <section
        ref={exhibitionSectionRef}
        className="bg-[#242421] text-[#F7F5F0] py-20 lg:py-0 lg:h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12 mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#B49A70] block">
              02 · Spatial Anthology
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-none">
              Six Typologies of <em className="italic text-[#E9E2D6]">Modern Living</em>
            </h2>
          </div>

          <Link
            to="/spaces"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#E9E2D6] hover:text-[#B49A70] border-b border-[#E9E2D6]/30 pb-1 self-start sm:self-auto"
          >
            <span>Open Complete Archive (12)</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Horizontal Exhibition Track on Desktop, Clean Editorial Stack on Mobile */}
        <div
          ref={exhibitionTrackRef}
          className="flex flex-col lg:flex-row gap-10 lg:gap-12 px-6 md:px-12 lg:pl-12 lg:w-max"
        >
          {EXHIBITION_SPACES.map((space, idx) => (
            <article
              key={space.id}
              onClick={() => onSelectSpace(space)}
              data-cursor="INSPECT"
              className="group w-full lg:w-[44vw] xl:w-[38vw] shrink-0 cursor-pointer space-y-4"
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#E9E2D6]/60 border-b border-[#F7F5F0]/15 pb-2.5">
                <span>
                  {String(idx + 1).padStart(2, '0')} · {space.category}
                </span>
                <span className="font-coord">{space.location}</span>
              </div>

              <div className="relative aspect-[16/11] sm:aspect-[4/3] overflow-hidden bg-[#2E2E2A]">
                <img
                  src={space.image}
                  alt={space.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
              </div>

              <div className="flex items-baseline justify-between gap-4 pt-1">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#F7F5F0] group-hover:italic transition-all">
                    {space.title}
                  </h3>
                  <p className="text-xs text-[#E9E2D6]/65 mt-0.5">{space.architectName}</p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#B49A70] shrink-0">
                  {space.areaSqFt}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 4: INTELLIGENT AI ROOM TRANSFORMATION SHOWCASE
          ============================================================ */}
      <section className="bg-[#E9E2D6] py-24 sm:py-32 md:py-40 px-6 md:px-12">
        <div className="mx-auto max-w-[1440px] space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#515B45]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>03 · AUREVA Spatial Intelligence</span>
              </span>
              <MaskText
                as="h2"
                className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-[1.06]"
              >
                From Raw Concrete Shell to <em className="italic">Inhabited Calm</em>
              </MaskText>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm leading-relaxed text-[#242421]/78">
                Drag across the structural boundary below. Unlike generic decor filters, AUREVA’s
                spatial model respects glazing mullions, ceiling proportions, and regional solar
                angles before specifying real stones and timbers.
              </p>
            </div>
          </div>

          {/* Preset Switcher Tabs (Minimal Hairline) */}
          <div className="flex flex-wrap gap-6 sm:gap-10 border-b border-[#242421]/16 pb-4">
            {AI_TRANSFORMATIONS.map((preset, idx) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActivePresetIdx(idx)}
                className={`relative pb-2 text-left transition-colors cursor-pointer ${
                  activePresetIdx === idx
                    ? 'text-[#242421]'
                    : 'text-[#242421]/50 hover:text-[#242421]/80'
                }`}
              >
                <span className="font-coord text-[10px] text-[#B49A70] mr-2">
                  {preset.indexNumber}
                </span>
                <span className="font-editorial text-xl sm:text-2xl">{preset.styleName}</span>
                {activePresetIdx === idx && (
                  <motion.div
                    layoutId="home-ai-tab"
                    className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#515B45]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Interactive Comparison Canvas + Architectural Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <BeforeAfterSlider
                beforeImage={activePreset.beforeImage}
                afterImage={activePreset.afterImage}
                beforeLabel={activePreset.beforeCaption}
                afterLabel={activePreset.afterCaption}
                aspectClass="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9]"
              />
            </div>

            <div className="lg:col-span-4 space-y-7">
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#8A8377]">
                  {activePreset.roomType}
                </span>
                <h3 className="font-editorial text-3xl font-light leading-tight">
                  {activePreset.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#242421]/80">
                {activePreset.architecturalNotes}
              </p>

              <div className="space-y-3 border-t border-[#242421]/14 pt-5">
                {activePreset.materialSpecs.map((spec) => (
                  <div
                    key={spec.element}
                    className="flex items-baseline justify-between gap-4 text-xs"
                  >
                    <span className="uppercase tracking-[0.16em] text-[10px] text-[#8A8377] shrink-0">
                      {spec.element}
                    </span>
                    <span className="text-right text-[#242421]/90 font-medium">
                      {spec.specification}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/studio"
                  className="inline-flex items-center gap-2.5 bg-[#242421] text-[#F7F5F0] px-7 py-4 text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-[#515B45] transition-colors"
                >
                  <span>Transform Your Space</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: DESIGNERS & ARCHITECTS SPOTLIGHT
          ============================================================ */}
      <section className="py-24 sm:py-32 md:py-40 px-6 md:px-12">
        <div className="mx-auto max-w-[1440px] space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#242421]/14 pb-8">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#515B45] block">
                04 · Vetted Architectural Voices
              </span>
              <MaskText
                as="h2"
                className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-[1.06]"
              >
                Studios Shaping <em className="italic">Contemporary Craft</em>
              </MaskText>
            </div>
            <Link
              to="/designers"
              className="editorial-link text-[11px] uppercase tracking-[0.22em] text-[#242421] pb-1 self-start md:self-auto"
            >
              Meet All Principal Architects &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
            {DESIGNERS.slice(0, 3).map((designer, idx) => (
              <motion.article
                key={designer.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-6% 0px' }}
                transition={{ duration: 0.75, delay: idx * 0.12 }}
                onClick={() => onSelectDesigner(designer)}
                className={`group cursor-pointer space-y-5 ${
                  idx === 1 ? 'md:mt-12' : ''
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#8A8377]">
                  <span>{designer.indexNumber}</span>
                  <span>
                    {designer.city}, {designer.country}
                  </span>
                </div>

                <RevealImage
                  src={designer.portrait}
                  alt={`${designer.name}, ${designer.studio}`}
                  aspectClass="aspect-[3/4]"
                  cursorText="DOSSIER"
                />

                <div className="space-y-2 pt-1">
                  <h3 className="font-editorial text-3xl font-light group-hover:italic transition-all">
                    {designer.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#515B45]">
                    {designer.studio}
                  </p>
                  <p className="text-sm text-[#242421]/72 leading-relaxed pt-1 line-clamp-2">
                    “{designer.ethos}”
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: EDITORIAL JOURNAL & PRIVATE COMMISSION INVITATION
          ============================================================ */}
      <section className="bg-[#E9E2D6]/55 py-24 sm:py-32 px-6 md:px-12 border-t border-[#242421]/10">
        <div className="mx-auto max-w-[1440px] space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#8A8377] block">
                05 · The AUREVA Publication
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light">
                Selected Architectural Essays
              </h2>
            </div>
            <Link
              to="/journal"
              className="editorial-link text-[11px] uppercase tracking-[0.22em] text-[#242421] pb-1 self-start sm:self-auto"
            >
              Read Full Journal &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <RevealImage
                src={JOURNAL_ESSAYS[0].coverImage}
                alt={JOURNAL_ESSAYS[0].title}
                aspectClass="aspect-[4/3]"
                cursorText="READ"
                onClick={() => navigate('/journal')}
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="font-coord text-[10px] uppercase tracking-[0.26em] text-[#B49A70] block">
                {JOURNAL_ESSAYS[0].issue} · {JOURNAL_ESSAYS[0].readTime}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl md:text-[2.75rem] font-light leading-[1.12]">
                {JOURNAL_ESSAYS[0].title}
              </h3>
              <p className="text-sm leading-relaxed text-[#242421]/78">
                {JOURNAL_ESSAYS[0].excerpt}
              </p>

              <div className="pt-4 border-t border-[#242421]/14 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/journal"
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] font-medium text-[#242421] hover:text-[#515B45]"
                >
                  <span>Read Monograph Essay</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => onOpenInquiry('Home Editorial Commission')}
                  className="inline-flex items-center gap-2 border border-[#242421]/30 px-6 py-3 text-[10px] uppercase tracking-[0.22em] hover:bg-[#242421] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  <span>Initiate Private Commission</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
