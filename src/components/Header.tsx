import React, { useState } from 'react';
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

  const whatsappHref = getWhatsAppUrl(
    'Hello Adexville Agricultural Services, I would like to enquire about stock availability.'
  );

  return (
    <>
      <div className="topbar">
        <div className="topbar__inner">
          <div className="topbar__group">
            <span className="topbar__item">
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
              <span>{BUSINESS.shortLocation}</span>
            </span>
            <span className="topbar__item topbar__dispatch">
              <i className="fa-solid fa-truck" aria-hidden="true" />
              <span>
                Dispatch Days: <strong>{BUSINESS.dispatchDays}</strong>
              </span>
            </span>
          </div>
          <div className="topbar__group">
            <a href={`tel:${BUSINESS.phones[0].tel}`} className="topbar__item topbar__link">
              <i className="fa-solid fa-phone" aria-hidden="true" />
              <span>{BUSINESS.phones[0].display}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="topbar__item topbar__link"
            >
              <i className="fa-solid fa-comments" aria-hidden="true" />
              <span>Direct Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="site-header__inner">
          <a href="#home" className="brand-lockup" aria-label="Adexville Agricultural Services Home">
            <svg className="brand-lockup__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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
            <span className="brand-lockup__text">
              <span className="brand-lockup__name">Adexville</span>
              <span className="brand-lockup__sub">Agricultural Services</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary Navigation">
            <ul className="site-nav__links">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="site-nav__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--orange btn--sm site-header__cta"
            >
              <i className="fa-solid fa-comments" aria-hidden="true" />
              <span>Reserve Your Stock</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        <div
          id="mobile-nav-drawer"
          className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
          aria-hidden={!menuOpen}
        >
          <div className="mobile-drawer__top">
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem' }}>
              Adexville Agricultural Services
            </span>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={() => setMenuOpen(false)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <ul className="mobile-drawer__links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--orange"
            style={{ width: '100%' }}
            onClick={() => setMenuOpen(false)}
          >
            <i className="fa-solid fa-comments" aria-hidden="true" />
            <span>Reserve Your Stock</span>
          </a>
        </div>
      </header>
    </>
  );
};
