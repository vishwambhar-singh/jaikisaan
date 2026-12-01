import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { cn } from '../lib/cn';
import { asset } from '../lib/assets';
import { useCity } from '../context/CityContext';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

const parseRgba = (color: string): [number, number, number, number] | null => {
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return null;
  return [
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
    match[4] !== undefined ? Number(match[4]) : 1,
  ];
};

const isElementDark = (targetEl: HTMLElement): boolean => {
  const layers: Array<[number, number, number, number]> = [];
  let node: HTMLElement | null = targetEl;
  while (node && node !== document.documentElement) {
    const parsed = parseRgba(window.getComputedStyle(node).backgroundColor);
    if (parsed && parsed[3] > 0.01) {
      layers.push(parsed);
      if (parsed[3] >= 0.99) break;
    }
    node = node.parentElement;
  }

  let [r, g, b] = [249, 250, 244];
  for (let i = layers.length - 1; i >= 0; i--) {
    const [lr, lg, lb, la] = layers[i];
    r = lr * la + r * (1 - la);
    g = lg * la + g * (1 - la);
    b = lb * la + b * (1 - la);
  }
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
};

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { activeCity, setModalOpen } = useCity();
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  const detectSectionTheme = useCallback(() => {
    const headerEl = headerRef.current;
    const rect = headerEl?.getBoundingClientRect();
    const sampleY = rect && rect.height > 0 ? Math.round(rect.top + rect.height / 2) : 44;
    const sampleX = Math.min(16, Math.floor(window.innerWidth / 2));

    const stack = document.elementsFromPoint(sampleX, sampleY);
    const underlying = stack.find((el) => {
      if (!(el instanceof HTMLElement)) return false;
      if (headerEl && headerEl.contains(el)) return false;
      if (el.tagName === 'HTML' || el.tagName === 'BODY') return false;
      let curr: HTMLElement | null = el;
      while (curr && curr !== document.body) {
        if (window.getComputedStyle(curr).position === 'fixed') return false;
        curr = curr.parentElement;
      }
      return true;
    }) as HTMLElement | undefined;

    if (underlying) {
      const dark = isElementDark(underlying);
      setIsOverDark((prev) => (prev === dark ? prev : dark));
    }
  }, []);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScrollOrResize = () => {
      setScrolled(window.scrollY > 20);
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        detectSectionTheme();
      });
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });
    detectSectionTheme();

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [detectSectionTheme]);

  useEffect(() => {
    setMenuOpen(false);
    const rafId = requestAnimationFrame(() => detectSectionTheme());
    const timer = window.setTimeout(() => detectSectionTheme(), 80);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [location.pathname, location.hash, detectSectionTheme]);

  return (
    <header
      ref={headerRef}
      className="fixed top-2 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[1248px] px-3 sm:px-4 transition-all duration-300"
    >
      <nav
        className={cn(
          'flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl border transition-all duration-300',
          isOverDark
            ? scrolled
              ? 'bg-white/95 backdrop-blur-[16px] border-[#E2E3DD] shadow-elevated'
              : 'bg-white/95 backdrop-blur-[14px] border-[#E2E3DD] shadow-elevated'
            : scrolled
              ? 'bg-[#17231D]/95 backdrop-blur-[16px] border-[#2B4234] shadow-elevated'
              : 'bg-[#17231D]/90 backdrop-blur-[12px] border-[#2B4234]'
        )}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 group">
          <div
            className={cn(
              'w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center p-1 sm:p-1.5 shadow-sm flex-shrink-0 transition-colors',
              isOverDark ? 'bg-[#F3F4EE] border border-[#E2E3DD]' : 'bg-white'
            )}
          >
            <img src={asset('/logo.svg')} alt="JaiKisaan Solar" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                'font-heading font-extrabold text-xs sm:text-sm tracking-tight transition-colors',
                isOverDark
                  ? 'text-black group-hover:text-brand-forest'
                  : 'text-white group-hover:text-brand-lime'
              )}
            >
              JAI KISAAN{' '}
              <span className={cn('font-bold', isOverDark ? 'text-brand-forest' : 'text-brand-lime')}>
                SOLAR
              </span>
            </span>
            <span
              className={cn(
                'text-[8px] sm:text-[9px] font-mono tracking-widest uppercase mt-0.5 transition-colors',
                isOverDark ? 'text-black/70' : 'text-text-onDarkMuted'
              )}
            >
              SunScope Group
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm font-body font-medium transition-colors duration-200',
                    isOverDark
                      ? isActive
                        ? 'text-black font-semibold bg-black/8'
                        : 'text-black hover:text-black hover:bg-black/5'
                      : isActive
                        ? 'text-brand-lime bg-white/8'
                        : 'text-text-onDark hover:text-brand-lime hover:bg-white/8'
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right side: City selector + WhatsApp + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* City selector Trigger Pill — Opens Apple-Style Modal */}
          <button
            onClick={() => setModalOpen(true)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-body font-semibold transition-colors border group',
              isOverDark
                ? 'text-black hover:bg-black/5 border-black/15'
                : 'text-text-onDark hover:text-brand-lime hover:bg-white/8 border-border-darkSubtle'
            )}
            title="Click to change active region"
          >
            <span className={cn('animate-pulse', isOverDark ? 'text-brand-forest' : 'text-brand-lime')}>
              📍
            </span>
            <span>{activeCity}</span>
            <span
              className={cn(
                'text-[10px] font-normal ml-0.5 transition-colors',
                isOverDark ? 'text-black/60 group-hover:text-black' : 'text-text-onDarkMuted group-hover:text-brand-lime'
              )}
            >
              Change
            </span>
          </button>

          {/* WhatsApp */}
          <a
            href="https://wa.me/917239992778"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-center justify-center w-9 h-9 rounded-lg border transition-colors',
              isOverDark
                ? 'bg-black/5 hover:bg-black/10 border-black/15 text-black hover:text-brand-forest'
                : 'bg-white/8 hover:bg-brand-lime/20 border-border-darkSubtle text-text-onDarkMuted hover:text-brand-lime'
            )}
            aria-label="WhatsApp"
          >
            <MessageCircle size={16} />
          </a>

          {/* CTA */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-brand-forest text-white text-sm font-body font-semibold hover:bg-brand-forestLight transition-colors border border-brand-forest shadow-card"
          >
            Get Free Feasibility
          </Link>
        </div>

        {/* Mobile Right: Quick City Pill + Hamburger Button */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            onClick={() => setModalOpen(true)}
            className={cn(
              'flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition-colors',
              isOverDark
                ? 'text-black bg-black/5 border-black/15'
                : 'text-brand-lime bg-white/10 border-white/15'
            )}
            aria-label="Select City"
          >
            <span>📍</span>
            <span>{activeCity}</span>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              'flex items-center justify-center w-10 h-10 rounded-xl transition-colors',
              isOverDark
                ? 'text-black hover:bg-black/5 active:bg-black/10'
                : 'text-white hover:bg-white/10 active:bg-white/20'
            )}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div
          className={cn(
            'lg:hidden mt-2 border rounded-2xl shadow-2xl overflow-hidden animate-fade-in max-h-[82vh] overflow-y-auto transition-colors',
            isOverDark ? 'bg-white border-[#E2E3DD]' : 'bg-[#17231D] border-[#2B4234]'
          )}
        >
          <div className={cn('p-4 flex flex-col gap-1.5', isOverDark ? 'bg-white' : 'bg-[#17231D]')}>
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'px-4 py-3 rounded-xl text-sm font-heading font-semibold transition-colors flex items-center justify-between',
                    isOverDark
                      ? isActive
                        ? 'text-black bg-black/8 font-bold'
                        : 'text-black hover:bg-black/5 active:bg-black/10'
                      : isActive
                        ? 'text-[#C5F176] bg-white/10 font-bold'
                        : 'text-white hover:text-[#C5F176] hover:bg-white/5 active:bg-white/10'
                  )}
                >
                  <span>{link.label}</span>
                  <span className={cn('text-xs', isOverDark ? 'text-black/50' : 'text-[#A3B3AA]')}>➔</span>
                </Link>
              );
            })}

            <div
              className={cn(
                'mt-3 pt-3 border-t flex flex-col gap-2.5',
                isOverDark ? 'border-black/10' : 'border-white/10'
              )}
            >
              <button
                onClick={() => {
                  setModalOpen(true);
                  setMenuOpen(false);
                }}
                className={cn(
                  'flex items-center justify-between px-4 py-3 rounded-xl border text-xs font-mono transition-colors',
                  isOverDark
                    ? 'bg-[#F3F4EE] border-[#E2E3DD] text-black active:bg-black/10'
                    : 'bg-[#1E2D26] border-[#2B4234] text-white active:bg-white/10'
                )}
              >
                <span className="flex items-center gap-2">
                  <span>📍</span>
                  Operational Hub:{' '}
                  <strong className={isOverDark ? 'text-brand-forest' : 'text-brand-lime'}>
                    {activeCity}
                  </strong>
                </span>
                <span className={cn('font-bold', isOverDark ? 'text-brand-forest' : 'text-brand-lime')}>
                  Change →
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href="tel:+917239992778"
                  className={cn(
                    'flex items-center justify-center gap-1.5 h-11 rounded-xl text-xs font-heading font-bold transition-colors',
                    isOverDark
                      ? 'bg-[#F3F4EE] hover:bg-[#E8EAE3] text-black border border-[#E2E3DD]'
                      : 'bg-white/10 hover:bg-white/15 text-white'
                  )}
                >
                  📞 Call Support
                </a>
                <a
                  href="https://wa.me/917239992778"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 h-11 rounded-xl bg-[#005733] hover:bg-[#004729] text-white text-xs font-heading font-bold"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center h-12 rounded-xl bg-brand-lime hover:bg-[#d6f799] text-[#17231D] text-xs font-heading font-extrabold uppercase tracking-wider shadow-glow-lime mt-1 transition-colors"
              >
                Request Free Feasibility
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
