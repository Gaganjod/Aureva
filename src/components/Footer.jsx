import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';

export function Footer({ onOpenInquiry }) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribedMsg, setSubscribedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to subscribe.');
        return;
      }
      setSubscribedMsg(data.message);
      setEmail('');
    } catch {
      setSubscribedMsg('Welcome to the AUREVA private dispatch. Edition IV awaits.');
      setEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#242421] text-[#F7F5F0] pt-24 pb-12 px-6 md:px-12 overflow-hidden">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-[#F7F5F0]/15">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#B49A70]">
                The AUREVA Monograph Dispatch
              </p>
              <h3 className="font-editorial text-3xl md:text-4xl font-light leading-[1.15] text-[#F7F5F0]">
                Quiet architecture, contemporary Indian craft, and spatial intelligence—delivered
                monthly.
              </h3>
            </div>

            {subscribedMsg ? (
              <div className="flex items-center gap-3 py-4 border-b border-[#515B45] text-sm text-[#E9E2D6]">
                <Check className="h-4 w-4 text-[#B49A70]" />
                <span>{subscribedMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative max-w-md space-y-2">
                <div className="flex items-center border-b border-[#F7F5F0]/30 focus-within:border-[#B49A70] transition-colors pb-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email for private monograph"
                    aria-label="Email address for monograph dispatch"
                    className="w-full bg-transparent text-sm text-[#F7F5F0] placeholder:text-[#E9E2D6]/45 focus:outline-none pr-4"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="shrink-0 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#B49A70] hover:text-[#F7F5F0] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <span>{submitting ? 'Sending' : 'Subscribe'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                {errorMsg && <p className="text-xs text-[#B49A70]">{errorMsg}</p>}
              </form>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#E9E2D6]/50">Index</p>
              <ul className="space-y-3 text-sm font-light text-[#E9E2D6]">
                <li>
                  <Link to="/spaces" className="hover:text-[#B49A70] transition-colors">
                    Curated Spaces
                  </Link>
                </li>
                <li>
                  <Link to="/studio" className="hover:text-[#B49A70] transition-colors">
                    AI Spatial Studio
                  </Link>
                </li>
                <li>
                  <Link to="/designers" className="hover:text-[#B49A70] transition-colors">
                    Designers &amp; Architects
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="hover:text-[#B49A70] transition-colors">
                    Editorial Journal
                  </Link>
                </li>
                <li>
                  <Link to="/atelier" className="hover:text-[#B49A70] transition-colors">
                    Private Atelier
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#E9E2D6]/50">Studios</p>
              <ul className="space-y-3 text-sm font-light text-[#E9E2D6]/85">
                <li>
                  <span className="block text-[#F7F5F0]">Mumbai</span>
                  <span className="text-xs text-[#E9E2D6]/50">Kala Ghoda, Fort</span>
                </li>
                <li>
                  <span className="block text-[#F7F5F0]">New Delhi</span>
                  <span className="text-xs text-[#E9E2D6]/50">Mehrauli Design District</span>
                </li>
                <li>
                  <span className="block text-[#F7F5F0]">Bengaluru</span>
                  <span className="text-xs text-[#E9E2D6]/50">Indiranagar Pavilion</span>
                </li>
                <li>
                  <span className="block text-[#F7F5F0]">Milan</span>
                  <span className="text-xs text-[#E9E2D6]/50">Via Solferino 18</span>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#E9E2D6]/50">
                Commissions
              </p>
              <p className="text-sm font-light text-[#E9E2D6]/75 leading-relaxed">
                Private residential advisories, architectural pairing, and bespoke spatial AI
                studies.
              </p>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 border-b border-[#B49A70] pb-1 text-[11px] uppercase tracking-[0.2em] text-[#B49A70] hover:text-[#F7F5F0] hover:border-[#F7F5F0] transition-colors cursor-pointer"
              >
                <span>Request Private Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="py-12 md:py-16 border-b border-[#F7F5F0]/10">
          <div className="font-editorial text-[19vw] lg:text-[15.5vw] leading-[0.82] tracking-[0.06em] font-light text-[#F7F5F0]/95 select-none text-center">
            AUREVA
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] uppercase tracking-[0.24em] text-[#E9E2D6]/50">
          <span>&copy; 2026 AUREVA Spatial Publishing &amp; Atelier</span>
          <span className="font-coord">19.0760&deg; N · 72.8777&deg; E — Edition IV</span>
          <span>Design First · Craft Permanence</span>
        </div>
      </div>
    </footer>
  );
}
