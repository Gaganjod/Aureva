import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SmoothScroll } from './components/SmoothScroll';
import { EditorialCursor } from './components/EditorialCursor';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SpaceDetailModal } from './components/SpaceDetailModal';
import { DesignerModal } from './components/DesignerModal';
import { InquiryModal } from './components/InquiryModal';
import { PageTransition } from './components/PageTransition';
import { HomePage } from './pages/HomePage';
import { SpacesPage } from './pages/SpacesPage';
import { StudioPage } from './pages/StudioPage';
import { DesignersPage } from './pages/DesignersPage';
import { JournalPage } from './pages/JournalPage';
import { AtelierPage } from './pages/AtelierPage';
import { DesignerItem, SavedAIConcept, SpaceItem } from './types';

const DEFAULT_SAVED_SPACES = ['sahyadri-courtyard-pavilion', 'udaipur-sandstone-veranda'];

const DEFAULT_AI_CONCEPTS: SavedAIConcept[] = [
  {
    id: 'concept-seed-1',
    title: 'Worli Horizon Shell · Deccan Warm Minimalism',
    styleName: 'Deccan Warm Minimalism',
    beforeImage: '/images/ai-before-1.jpg',
    afterImage: '/images/ai-after-1.jpg',
    daylightWarmth: 78,
    materialDensity: 'Balanced',
    notes: 'Reclaimed Burma teak boards paired with hand-troweled Jodhpur chuna plaster.',
    createdAt: 'Edition IV Seed',
  },
];

function AurevaAppShell() {
  const location = useLocation();

  const [savedSpaceIds, setSavedSpaceIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('aureva_saved_spaces_v1');
      return raw ? JSON.parse(raw) : DEFAULT_SAVED_SPACES;
    } catch {
      return DEFAULT_SAVED_SPACES;
    }
  });

  const [savedConcepts, setSavedConcepts] = useState<SavedAIConcept[]>(() => {
    try {
      const raw = localStorage.getItem('aureva_saved_concepts_v1');
      return raw ? JSON.parse(raw) : DEFAULT_AI_CONCEPTS;
    } catch {
      return DEFAULT_AI_CONCEPTS;
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState<SpaceItem | null>(null);
  const [selectedDesigner, setSelectedDesigner] = useState<DesignerItem | null>(null);
  const [inquiryState, setInquiryState] = useState<{ open: boolean; context?: string }>({
    open: false,
  });

  useEffect(() => {
    try {
      localStorage.setItem('aureva_saved_spaces_v1', JSON.stringify(savedSpaceIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedSpaceIds]);

  useEffect(() => {
    try {
      localStorage.setItem('aureva_saved_concepts_v1', JSON.stringify(savedConcepts));
    } catch {
      // ignore storage quota errors
    }
  }, [savedConcepts]);

  useEffect(() => {
    const win = window as unknown as { __aurevaLenis?: { scrollTo: (pos: number, opts?: { immediate?: boolean }) => void } };
    if (win.__aurevaLenis) {
      win.__aurevaLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    const timer = setTimeout(() => {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.refresh();
    }, 600);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Global keyboard shortcut `/` or Cmd/Ctrl+K to open search index
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleSaveSpace = (id: string) => {
    setSavedSpaceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const handleSaveConcept = (concept: SavedAIConcept) => {
    setSavedConcepts((prev) => [concept, ...prev]);
  };

  const handleRemoveConcept = (id: string) => {
    setSavedConcepts((prev) => prev.filter((c) => c.id !== id));
  };

  const openInquiry = (context?: string) => {
    setInquiryState({ open: true, context });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F7F5F0] text-[#242421]">
      <SmoothScroll />
      <EditorialCursor />
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        onOpenInquiry={() => openInquiry()}
        onOpenSearch={() => setSearchOpen(true)}
        shortlistCount={savedSpaceIds.length + savedConcepts.length}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage
                    onSelectSpace={setSelectedSpace}
                    onSelectDesigner={setSelectedDesigner}
                    onOpenInquiry={openInquiry}
                  />
                </PageTransition>
              }
            />
            <Route
              path="/spaces"
              element={
                <PageTransition>
                  <SpacesPage
                    onSelectSpace={setSelectedSpace}
                    savedSpaceIds={savedSpaceIds}
                    onToggleSave={toggleSaveSpace}
                  />
                </PageTransition>
              }
            />
            <Route
              path="/studio"
              element={
                <PageTransition>
                  <StudioPage
                    onSaveConcept={handleSaveConcept}
                    onOpenInquiry={openInquiry}
                  />
                </PageTransition>
              }
            />
            <Route
              path="/designers"
              element={
                <PageTransition>
                  <DesignersPage
                    onSelectDesigner={setSelectedDesigner}
                    onRequestConsultation={(d) => openInquiry(`${d.name} · ${d.studio}`)}
                  />
                </PageTransition>
              }
            />
            <Route
              path="/journal"
              element={
                <PageTransition>
                  <JournalPage onOpenInquiry={openInquiry} />
                </PageTransition>
              }
            />
            <Route
              path="/atelier"
              element={
                <PageTransition>
                  <AtelierPage
                    savedSpaceIds={savedSpaceIds}
                    onToggleSaveSpace={toggleSaveSpace}
                    onSelectSpace={setSelectedSpace}
                    savedConcepts={savedConcepts}
                    onRemoveConcept={handleRemoveConcept}
                    onOpenInquiry={openInquiry}
                  />
                </PageTransition>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer onOpenInquiry={() => openInquiry('Footer Private Consultation')} />

      {/* Global Interactive Modals */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSpace={setSelectedSpace}
        onSelectDesigner={setSelectedDesigner}
      />

      <SpaceDetailModal
        space={selectedSpace}
        onClose={() => setSelectedSpace(null)}
        isSaved={selectedSpace ? savedSpaceIds.includes(selectedSpace.id) : false}
        onToggleSave={toggleSaveSpace}
        onCommissionSpace={(space) =>
          openInquiry(`${space.title} (${space.architectName})`)
        }
      />

      <DesignerModal
        designer={selectedDesigner}
        onClose={() => setSelectedDesigner(null)}
        onRequestConsultation={(designer) =>
          openInquiry(`${designer.name} · ${designer.studio}`)
        }
      />

      <InquiryModal
        isOpen={inquiryState.open}
        onClose={() => setInquiryState({ open: false })}
        contextLabel={inquiryState.context}
      />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AurevaAppShell />
    </BrowserRouter>
  );
}

export default App;
