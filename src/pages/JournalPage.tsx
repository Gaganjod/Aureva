import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { JOURNAL_ESSAYS } from '../data/journal';
import { JournalEssay } from '../types';
import { RevealImage } from '../components/RevealImage';
import { MaskText } from '../components/MaskText';

interface JournalPageProps {
  onOpenInquiry: (context?: string) => void;
}

export function JournalPage({ onOpenInquiry }: JournalPageProps) {
  const [activeEssay, setActiveEssay] = useState<JournalEssay | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeEssay) setActiveEssay(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEssay]);

  const featured = JOURNAL_ESSAYS[0];
  const rest = JOURNAL_ESSAYS.slice(1);

  return (
    <div className="bg-[#F7F5F0] text-[#242421] pt-32 sm:pt-36 pb-28 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px] space-y-20">
        {/* Masthead */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#242421]/14 pb-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#515B45] block">
              04 · The AUREVA Publication
            </span>
            <MaskText
              as="h1"
              className="font-editorial text-5xl sm:text-6xl md:text-7xl font-light leading-[1.02] tracking-[-0.015em]"
            >
              Essays on <em className="italic">Light, Craft &amp; Form</em>
            </MaskText>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-[#242421]/78 leading-relaxed">
              Long-form monographs exploring breathable lime masonry, salvaged regional timber,
              daylight proportion, and restrained spatial technology.
            </p>
          </div>
        </header>

        {/* Featured Cover Essay Spread */}
        <article
          onClick={() => setActiveEssay(featured)}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center cursor-pointer border-b border-[#242421]/14 pb-20"
        >
          <div className="lg:col-span-7">
            <RevealImage
              src={featured.coverImage}
              alt={featured.title}
              aspectClass="aspect-[16/10]"
              cursorText="READ ESSAY"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#B49A70]">
              <span>{featured.issue}</span>
              <span className="font-coord text-[#8A8377]">{featured.readTime}</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light leading-[1.08] group-hover:italic transition-all">
              {featured.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#242421]/78">{featured.excerpt}</p>
            <blockquote className="font-editorial italic text-xl text-[#515B45] border-l border-[#B49A70] pl-4">
              “{featured.pullQuote}”
            </blockquote>
            <div className="pt-2 flex items-center justify-between text-xs">
              <span className="text-[#8A8377]">By {featured.author}</span>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-medium">
                <span>Read Monograph</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </article>

        {/* Secondary Monographs Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
          {rest.map((essay, idx) => (
            <article
              key={essay.id}
              onClick={() => setActiveEssay(essay)}
              className={`group cursor-pointer space-y-5 ${idx === 1 ? 'md:mt-10' : ''}`}
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#8A8377] border-b border-[#242421]/12 pb-2">
                <span className="text-[#B49A70]">{essay.issue}</span>
                <span className="font-coord">{essay.readTime}</span>
              </div>

              <RevealImage
                src={essay.coverImage}
                alt={essay.title}
                aspectClass="aspect-[4/3]"
                cursorText="READ"
              />

              <div className="space-y-2.5">
                <h3 className="font-editorial text-2xl sm:text-3xl font-light leading-tight group-hover:italic transition-all">
                  {essay.title}
                </h3>
                <p className="text-sm text-[#242421]/75 leading-relaxed line-clamp-3">
                  {essay.excerpt}
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] text-[#8A8377]">
                  <span>{essay.author}</span>
                  <span>{essay.publishedDate}</span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>

      {/* Editorial Essay Reader Modal */}
      <AnimatePresence>
        {activeEssay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setActiveEssay(null)}
            className="fixed inset-0 z-[85] bg-[#242421]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto"
          >
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#F7F5F0] text-[#242421] shadow-2xl max-h-[92vh] overflow-y-auto"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between bg-[#F7F5F0]/95 backdrop-blur-sm px-6 sm:px-12 py-4 border-b border-[#242421]/12">
                <span className="inline-flex items-center gap-2 font-coord text-[10px] uppercase tracking-[0.24em] text-[#B49A70]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{activeEssay.issue}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveEssay(null)}
                  aria-label="Close essay reader"
                  className="p-2 hover:text-[#515B45] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5 stroke-[1.4]" />
                </button>
              </div>

              <div className="p-6 sm:p-12 md:p-16 space-y-10">
                <header className="space-y-4">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#515B45] block">
                    {activeEssay.category} · {activeEssay.publishedDate}
                  </span>
                  <h2 className="font-editorial text-4xl sm:text-5xl font-light leading-[1.08]">
                    {activeEssay.title}
                  </h2>
                  <p className="font-editorial italic text-2xl text-[#242421]/75">
                    {activeEssay.subtitle}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8A8377] pt-2">
                    Words by {activeEssay.author} · {activeEssay.readTime}
                  </p>
                </header>

                <div className="aspect-[16/9] overflow-hidden bg-[#E9E2D6]">
                  <img
                    src={activeEssay.coverImage}
                    alt={activeEssay.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-6 max-w-2xl mx-auto">
                  {activeEssay.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={`text-base leading-[1.82] text-[#242421]/85 ${
                        idx === 0
                          ? 'first-letter:float-left first-letter:font-editorial first-letter:text-6xl first-letter:leading-[0.8] first-letter:mr-3 first-letter:mt-1 first-letter:text-[#515B45]'
                          : ''
                      }`}
                    >
                      {para}
                    </p>
                  ))}

                  <blockquote className="my-8 border-y border-[#242421]/16 py-6 font-editorial italic text-2xl sm:text-3xl text-center text-[#515B45]">
                    “{activeEssay.pullQuote}”
                  </blockquote>
                </div>

                <div className="pt-8 border-t border-[#242421]/14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-xs text-[#8A8377]">
                    Explore residences crafted in this material language.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeEssay.title;
                      setActiveEssay(null);
                      onOpenInquiry(`Journal Essay: ${title}`);
                    }}
                    className="inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-6 py-3.5 text-[10px] uppercase tracking-[0.22em] hover:bg-[#515B45] transition-colors cursor-pointer"
                  >
                    <span>Discuss With An Atelier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
