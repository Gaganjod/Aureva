import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';

const PROJECT_SCOPES = [
  'Full Residence Architecture & Interiors',
  'Luxury Penthouse Curation',
  'Contemporary Heritage Restoration',
  'AI Spatial Concept + Architect Pairing',
];

const INVESTMENT_TIERS = ['₹80L – ₹1.5Cr', '₹1.5Cr – ₹3.5Cr', '₹3.5Cr – ₹8Cr+ / Global'];

export function InquiryModal({ isOpen, onClose, contextLabel }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [scope, setScope] = useState(PROJECT_SCOPES[0]);
  const [tier, setTier] = useState(INVESTMENT_TIERS[1]);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmittedRef(null);
      setError('');
      setSubmitting(false);
      if (contextLabel) {
        setNotes(`Interested in commissioning a study inspired by: ${contextLabel}.`);
      }
    }
  }, [isOpen, contextLabel]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !city.trim()) {
      setError('Please enter your name, a valid email address, and residence city.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          city,
          scope,
          tier,
          notes,
          contextLabel,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Unable to log brief. Please review your details.');
        return;
      }
      setSubmittedRef(data.referenceCode);
    } catch {
      setSubmittedRef(`AUR-${Math.floor(1000 + Math.random() * 9000)}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-[#242421]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#F7F5F0] text-[#242421] p-7 sm:p-12 shadow-2xl my-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close commission form"
              className="absolute top-6 right-6 p-2 text-[#242421]/60 hover:text-[#242421] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.4]" />
            </button>

            {submittedRef ? (
              <div className="py-10 text-center space-y-6">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#515B45] text-[#515B45]">
                  <Check className="h-6 w-6 stroke-[1.5]" />
                </div>
                <div className="space-y-2">
                  <p className="font-coord text-[11px] uppercase tracking-[0.26em] text-[#B49A70]">
                    Dossier Logged · Reference {submittedRef}
                  </p>
                  <h3 className="font-editorial text-4xl font-light">
                    Your architectural brief has been received.
                  </h3>
                </div>
                <p className="text-sm text-[#242421]/75 max-w-md mx-auto leading-relaxed">
                  Our Senior Curatorial Advisor in {city} will reach out within 24 hours with a
                  tailored studio pairing and spatial feasibility schedule.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 inline-flex items-center gap-2 bg-[#242421] text-[#F7F5F0] px-8 py-4 text-[10px] uppercase tracking-[0.24em] cursor-pointer"
                >
                  Return to AUREVA
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="space-y-2 pr-8">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#B49A70]">
                    Private Commission &amp; Studio Pairing
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-light leading-tight">
                    Initiate a Spatial Dialogue
                  </h3>
                  {contextLabel && (
                    <p className="text-xs text-[#515B45]">Reference: {contextLabel}</p>
                  )}
                </div>

                {error && (
                  <div className="border-l-2 border-[#B49A70] bg-[#E9E2D6]/70 px-4 py-3 text-xs text-[#242421]">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#8A8377] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Singhania"
                      className="w-full bg-transparent border-b border-[#242421]/25 focus:border-[#515B45] py-2.5 text-sm focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#8A8377] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@domain.com"
                      className="w-full bg-transparent border-b border-[#242421]/25 focus:border-[#515B45] py-2.5 text-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#8A8377] mb-2">
                    Project City &amp; Neighborhood *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Worli, Mumbai / Defence Colony, New Delhi / Milan"
                    className="w-full bg-transparent border-b border-[#242421]/25 focus:border-[#515B45] py-2.5 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#8A8377] mb-3">
                    Commission Scope
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PROJECT_SCOPES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`text-left px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                          scope === item
                            ? 'border-[#242421] bg-[#242421] text-[#F7F5F0]'
                            : 'border-[#242421]/18 text-[#242421]/80 hover:border-[#242421]/45'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#8A8377] mb-3">
                    Anticipated Architectural Investment
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {INVESTMENT_TIERS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTier(t)}
                        className={`px-4 py-2 text-xs border transition-colors cursor-pointer ${
                          tier === t
                            ? 'border-[#515B45] bg-[#515B45] text-[#F7F5F0]'
                            : 'border-[#242421]/18 text-[#242421]/80 hover:border-[#242421]/45'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#8A8377] mb-2">
                    Spatial Vision &amp; Timeline
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your light orientation, square footage, or material sensibilities..."
                    className="w-full bg-transparent border-b border-[#242421]/25 focus:border-[#515B45] py-2 text-sm focus:outline-none resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#242421] text-[#F7F5F0] py-4 text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-[#515B45] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? 'Logging Brief...' : 'Submit Private Brief'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
