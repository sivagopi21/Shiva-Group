import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { ServiceName } from '../data/siteData';

interface NavbarProps {
  onOpenInquiry: (service?: ServiceName) => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Verticals', to: '/#verticals' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (to: string) => {
    if (to === '/#verticals') {
      if (location.pathname === '/') {
        const el = document.getElementById('verticals');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          setMobileOpen(false);
          return;
        }
      }
      navigate('/#verticals');
      return;
    }
    navigate(to);
  };

  const isLinkActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && location.hash !== '#verticals';
    if (to === '/#verticals') return location.pathname === '/' && location.hash === '#verticals';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#164A9C]/10 bg-white/95 shadow-[0_10px_30px_-20px_rgba(11,31,70,0.22)]'
          : 'bg-white/75'
      }`}
    >
      {/* Top scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#164A9C] via-[#258BEE] to-[#16B9ED] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <Link
          to="/"
          aria-label="SHIVA GROUP Home"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#258BEE] rounded-md"
        >
          <BrandLogo variant="dark" size="md" />
        </Link>

        {/* Zone 2: 5 clean single-line text links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.to);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.to)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#258BEE] rounded ${
                  active ? 'text-[#164A9C]' : 'text-[#334155] hover:text-[#0B1F46]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#258BEE] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="shiva-gradient-btn hidden items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#258BEE] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#164A9C]/15 text-[#0B1F46] transition-colors hover:bg-[#EAF3FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#164A9C]/10 bg-white px-4 pb-6 pt-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.to)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-base font-medium transition-colors ${
                    isLinkActive(item.to)
                      ? 'bg-[#EAF3FF] text-[#164A9C]'
                      : 'text-[#0B1F46] hover:bg-[#EAF3FF]/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/blog"
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#0B1F46] hover:bg-[#EAF3FF]/60"
              >
                Insights
              </Link>
            </nav>

            <div className="mt-4 border-t border-[#164A9C]/10 pt-4">
              <p className="mb-2 px-3 text-xs font-semibold text-[#64748B]">Dedicated Verticals</p>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/design-marketing"
                  className="rounded-lg bg-[#EAF3FF]/70 px-3 py-2 text-xs font-medium text-[#0B1F46] hover:bg-[#EAF3FF]"
                >
                  Design &amp; Marketing
                </Link>
                <Link
                  to="/real-estate"
                  className="rounded-lg bg-[#EAF3FF]/70 px-3 py-2 text-xs font-medium text-[#0B1F46] hover:bg-[#EAF3FF]"
                >
                  Real Estate
                </Link>
                <Link
                  to="/study-abroad"
                  className="rounded-lg bg-[#EAF3FF]/70 px-3 py-2 text-xs font-medium text-[#0B1F46] hover:bg-[#EAF3FF]"
                >
                  Study Abroad
                </Link>
                <Link
                  to="/education-loans"
                  className="rounded-lg bg-[#EAF3FF]/70 px-3 py-2 text-xs font-medium text-[#0B1F46] hover:bg-[#EAF3FF]"
                >
                  Education Loans
                </Link>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="shiva-gradient-btn mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
