import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
  onOpenSearch: () => void;
  shortlistCount: number;
}

const NAV_LINKS = [
  { label: 'Spaces', path: '/spaces', index: '01' },
  { label: 'AI Studio', path: '/studio', index: '02' },
  { label: 'Designers', path: '/designers', index: '03' },
  { label: 'Journal', path: '/journal', index: '04' },
  { label: 'Atelier', path: '/atelier', index: '05' },
];

export function Navbar({ onOpenInquiry, onOpenSearch, shortlistCount }: NavbarProps) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';
  const useLightText = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          useLightText
            ? 'bg-gradient-to-b from-[#242421]/55 via-[#242421]/20 to-transparent text-[#F7F5F0] py-6'
            : 'bg-[#F7F5F0]/90 backdrop-blur-md text-[#242421] py-4 border-b border-[#242421]/10'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="group flex items-baseline gap-3 focus:outline-none"
            aria-label="AUREVA Home"
          >
            <span className="font-editorial text-2xl md:text-[28px] tracking-[0.22em] font-light uppercase">
              AUREVA
            </span>
            <span
              className={`hidden lg:inline-block text-[10px] tracking-[0.26em] uppercase transition-colors duration-500 ${
                useLightText ? 'text-[#E9E2D6]/80' : 'text-[#8A8377]'
              }`}
            >
              Atelier &amp; Spatial AI
            </span>
          </Link>

          {/* Center Editorial Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-11" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  data-active={active}
                  className="editorial-link text-[11px] uppercase tracking-[0.2em] font-medium py-1 transition-opacity duration-300 hover:opacity-75"
                >
                  <span
                    className={`font-coord text-[9px] mr-1.5 ${
                      useLightText ? 'text-[#B49A70]' : 'text-[#B49A70]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  {item.path === '/atelier' && shortlistCount > 0 ? (
                    <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#515B45] px-1 text-[9px] text-[#F7F5F0]">
                      {shortlistCount}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden sm:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] transition-opacity hover:opacity-70 cursor-pointer"
              aria-label="Search spaces and studios"
            >
              <Search className="h-3.5 w-3.5 stroke-[1.5]" />
              <span className="hidden lg:inline">Index</span>
            </button>

            <button
              type="button"
              onClick={onOpenInquiry}
              className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] font-medium transition-all duration-500 cursor-pointer ${
                useLightText
                  ? 'border border-[#F7F5F0]/45 text-[#F7F5F0] hover:bg-[#F7F5F0] hover:text-[#242421]'
                  : 'bg-[#242421] text-[#F7F5F0] hover:bg-[#515B45]'
              }`}
            >
              <span>Commission</span>
              <ArrowUpRight className="h-3 w-3 stroke-[1.6]" />
            </button>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] font-medium py-1 cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label="Toggle Menu"
            >
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
              <div className="flex flex-col gap-1.5 w-5">
                <span
                  className={`block h-[1px] w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? 'translate-y-[3.5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1px] w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Editorial Index Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-3%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-3%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#242421] text-[#F7F5F0] flex flex-col justify-between px-6 pt-28 pb-10 md:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#F7F5F0]/15 pb-4">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#B49A70]">
                Publication &amp; Platform Index
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#E9E2D6]"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-5">
              {[{ label: 'Editorial Home', path: '/', index: '00' }, ...NAV_LINKS].map(
                (item, idx) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.4 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline justify-between border-b border-[#F7F5F0]/10 pb-4 group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-coord text-xs text-[#B49A70]">{item.index}</span>
                        <span className="font-editorial text-4xl font-light tracking-wide group-hover:italic transition-all">
                          {item.label}
                        </span>
                      </div>
                      {item.path === '/atelier' && shortlistCount > 0 ? (
                        <span className="text-xs font-coord text-[#B49A70]">
                          [{shortlistCount}]
                        </span>
                      ) : (
                        <ArrowUpRight className="h-4 w-4 text-[#E9E2D6]/50" />
                      )}
                    </Link>
                  </motion.div>
                )
              )}
            </nav>

            <div className="space-y-5 pt-4 border-t border-[#F7F5F0]/15">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="w-full flex items-center justify-between bg-[#F7F5F0] text-[#242421] px-6 py-4 text-[11px] uppercase tracking-[0.24em] font-medium"
              >
                <span>Initiate Private Commission</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.22em] text-[#E9E2D6]/60">
                <span>Mumbai · New Delhi · Milan</span>
                <span>Edition IV · 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
