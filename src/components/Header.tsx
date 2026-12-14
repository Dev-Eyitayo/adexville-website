import React, { useEffect, useRef, useState } from 'react';
import { BUSINESS, getWhatsAppUrl } from '../data/adexvilleData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Hatcheries', href: '#hatcheries' },
  { label: 'Services', href: '#services' },
  { label: 'Ordering', href: '#ordering' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  const whatsappHref = getWhatsAppUrl(
    'Hello Adexville Agricultural Services, I would like to enquire about stock availability.'
  );

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    media.addEventListener('change', handleViewportChange);
    return () => media.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        menuBtnRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="contents">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="border-b border-white/15 bg-green-dark text-[0.85rem] text-white">
        <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-4 px-5 py-2 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-5">
            <span className="hidden items-center gap-2 text-white/90 md:inline-flex">
              <i className="fa-solid fa-location-dot text-orange-light" aria-hidden="true" />
              <span>{BUSINESS.shortLocation}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-white/90">
              <i className="fa-solid fa-truck text-orange-light" aria-hidden="true" />
              <span>
                Dispatch Days:{' '}
                <strong className="font-semibold text-orange-light">{BUSINESS.dispatchDays}</strong>
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`tel:${BUSINESS.phones[0].tel}`}
              className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-orange-light"
            >
              <i className="fa-solid fa-phone text-orange-light" aria-hidden="true" />
              <span>{BUSINESS.phones[0].display}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-orange-light"
            >
              <i className="fa-solid fa-comments text-orange-light" aria-hidden="true" />
              <span>Direct Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-50 bg-white shadow-[0_2px_12px_rgba(8,97,19,0.08)]">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <a
            href="#home"
            className="inline-flex items-center gap-3 justify-self-start"
            aria-label="Adexville Agricultural Services Home"
          >
            <svg className="h-10 w-10 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="6" fill="#086113" />
              <path
                d="M16 48L32 14L48 48"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M22 38H42" stroke="#D85A00" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <span className="flex flex-col leading-[1.1]">
              <span className="font-heading text-[1.35rem] font-bold tracking-[-0.015em] text-green-deep">
                Adexville
              </span>
              <span className="font-heading text-[0.72rem] font-semibold tracking-[0.08em] text-orange-text uppercase">
                Agricultural Services
              </span>
            </span>
          </a>

          <nav className="hidden items-center lg:flex" aria-label="Primary Navigation">
            <ul className="m-0 flex list-none items-center gap-6 p-0">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="border-b-2 border-transparent py-1.5 font-heading text-[0.95rem] font-semibold text-ink-900 transition-colors hover:border-orange-brand hover:text-green-deep"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end justify-self-end">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-4 py-2 font-heading text-sm font-semibold whitespace-nowrap text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98] lg:inline-flex"
            >
              <i className="fa-solid fa-comments" aria-hidden="true" />
              <span>Reserve Your Stock</span>
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className="inline-flex items-center gap-2 rounded bg-green-deep px-3.5 py-2 font-heading text-sm font-semibold text-white lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        <div className="relative h-[3px] w-full overflow-hidden bg-neutral-200" aria-hidden="true">
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-green-deep via-green-bright to-orange-brand will-change-transform"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
        className={`mobile-drawer fixed inset-0 z-100 flex h-dvh flex-col justify-between bg-[#05340a]/92 px-5 pt-5 pb-10 text-white backdrop-blur-md lg:hidden ${
          menuOpen
            ? 'pointer-events-auto visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-5 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <span className="font-heading text-[1.1rem] font-bold">
            Adexville Agricultural Services
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="inline-flex items-center gap-2 rounded border border-white/25 bg-white/12 px-3.5 py-2 font-heading text-sm font-semibold text-white"
            onClick={() => setMenuOpen(false)}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <nav className="mt-6 mb-auto" aria-label="Mobile Navigation">
          <ul className="m-0 list-none p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block border-b border-white/15 py-3.5 font-heading text-[1.35rem] font-semibold transition hover:translate-x-1 hover:text-orange-light"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-6 py-3.5 font-heading text-[0.95rem] font-semibold text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98]"
          onClick={() => setMenuOpen(false)}
        >
          <i className="fa-solid fa-comments" aria-hidden="true" />
          <span>Reserve Your Stock</span>
        </a>
      </div>
    </header>
  );
};
