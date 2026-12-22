import React, { useState } from 'react';
import { BUSINESS, ORDERING_STEPS, getWhatsAppUrl } from '../data/adexvilleData';
import { Reveal } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Day-Old Chicks');
  const [notes, setNotes] = useState('');
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello Adexville Agricultural Services,',
      `Name: ${name.trim()}`,
      `Location: ${location.trim()}`,
      `Category: ${category}`,
      `Message: ${notes.trim() || 'Please confirm current hatchery availability and dispatch schedule.'}`,
    ];
    const url = getWhatsAppUrl(lines.join('\n'));
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) {
      setFallbackUrl(url);
    } else {
      setFallbackUrl(null);
    }
  };

  return (
    <section
      id="ordering"
      className="bg-white py-[clamp(3.75rem,6vw,5.5rem)]"
      aria-labelledby="ordering-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 rounded-lg border border-neutral-200 bg-green-tint py-7 px-[clamp(1.5rem,3vw,2.5rem)]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2
                id="ordering-heading"
                className="mb-1 text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-green-deep"
              >
                How Ordering Works
              </h2>
              <div className="font-heading text-[clamp(1.25rem,2.2vw,1.65rem)] font-bold text-green-deep">
                Regular Hatch &amp; Delivery Days: {BUSINESS.dispatchDays}
              </div>
            </div>
            <a
              href={getWhatsAppUrl(
                'Hello Adexville, I would like to pre-book an order for the next Monday / Thursday / Saturday dispatch.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98]"
            >
              <i className="fa-solid fa-calendar-check" aria-hidden="true" />
              <span>Pre-Book Your Order</span>
            </a>
          </div>

          <ol className="m-0 grid list-none grid-cols-1 gap-6 border-t border-neutral-200 px-0 pt-5 pb-0 lg:grid-cols-3">
            {ORDERING_STEPS.map((step) => (
              <li key={step.num}>
                <span className="mb-1.5 inline-block font-heading text-[0.85rem] font-bold text-orange-text">
                  STEP {step.num}
                </span>
                <h3 className="mb-1 text-[1.12rem] font-bold text-green-deep">{step.title}</h3>
                <p className="m-0 text-[0.95rem] text-ink-700">{step.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <section
          id="contact"
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2"
          aria-labelledby="contact-heading"
        >
          <Reveal>
            <h2
              id="contact-heading"
              className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-green-deep"
            >
              Contact &amp; Location
            </h2>
            <p className="mt-3 mb-0 max-w-[62ch] text-[1.08rem] text-ink-700">
              Reach out to confirm hatchery availability, pre-book day-old birds, or arrange pickup
              and nationwide delivery.
            </p>

            <address className="mt-6 border-t border-neutral-200">
              <div className="flex items-start gap-4 border-b border-neutral-200 py-4.5">
                <span
                  className="mt-1 inline-flex w-6 shrink-0 items-center justify-center text-[1.05rem] text-green-deep"
                  aria-hidden="true"
                >
                  <i className="fa-solid fa-location-dot" />
                </span>
                <div>
                  <strong className="mb-0.5 block font-heading text-[0.9rem] text-ink-500">
                    Business Address
                  </strong>
                  <div>{BUSINESS.address}</div>
                  <a
                    href={BUSINESS.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-orange-text hover:underline"
                  >
                    <span>Open Google Maps Directions</span>
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-neutral-200 py-4.5">
                <span
                  className="mt-1 inline-flex w-6 shrink-0 items-center justify-center text-[1.05rem] text-green-deep"
                  aria-hidden="true"
                >
                  <i className="fa-solid fa-phone" />
                </span>
                <div>
                  <strong className="mb-0.5 block font-heading text-[0.9rem] text-ink-500">
                    Telephone &amp; WhatsApp
                  </strong>
                  <div className="flex flex-col gap-1.5">
                    {BUSINESS.phones.map((phone, idx) => (
                      <div key={phone.raw} className="flex flex-wrap items-center gap-3.5">
                        <a
                          href={`tel:${phone.tel}`}
                          className="font-semibold transition-colors hover:text-orange-text"
                        >
                          {phone.display}
                        </a>
                        <a
                          href={getWhatsAppUrl(
                            'Hello Adexville Agricultural Services, I would like to make an enquiry.',
                            idx === 0 ? 0 : 1
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Chat on WhatsApp (${phone.display})`}
                          className="text-[0.9rem] font-semibold text-green-deep transition-colors hover:text-orange-text"
                        >
                          <i className="fa-brands fa-whatsapp" aria-hidden="true" /> WhatsApp
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-neutral-200 py-4.5">
                <span
                  className="mt-1 inline-flex w-6 shrink-0 items-center justify-center text-[1.05rem] text-green-deep"
                  aria-hidden="true"
                >
                  <i className="fa-solid fa-envelope" />
                </span>
                <div>
                  <strong className="mb-0.5 block font-heading text-[0.9rem] text-ink-500">
                    Email
                  </strong>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="font-semibold transition-colors hover:text-orange-text"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-neutral-200 py-4.5">
                <span
                  className="mt-1 inline-flex w-6 shrink-0 items-center justify-center text-[1.05rem] text-green-deep"
                  aria-hidden="true"
                >
                  <i className="fa-brands fa-instagram" />
                </span>
                <div>
                  <strong className="mb-0.5 block font-heading text-[0.9rem] text-ink-500">
                    Instagram
                  </strong>
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold transition-colors hover:text-orange-text"
                  >
                    {BUSINESS.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-neutral-200 py-4.5">
                <span
                  className="mt-1 inline-flex w-6 shrink-0 items-center justify-center text-[1.05rem] text-green-deep"
                  aria-hidden="true"
                >
                  <i className="fa-brands fa-facebook-f" />
                </span>
                <div>
                  <strong className="mb-0.5 block font-heading text-[0.9rem] text-ink-500">
                    Facebook
                  </strong>
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold transition-colors hover:text-orange-text"
                  >
                    Adexville Agricultural Services
                  </a>
                </div>
              </div>
            </address>
          </Reveal>

          <Reveal
            delay={0.1}
            className="rounded-lg border border-neutral-200 bg-neutral-50 p-[clamp(1.5rem,3vw,2.25rem)]"
          >
            <h3 className="mb-1.5 text-[1.4rem] font-bold text-green-deep">Quick Order Enquiry</h3>
            <p className="mt-0 mb-5 text-[0.95rem] text-ink-700">
              Fill in your order details below and send your enquiry directly to our Ibadan sales
              desk.
            </p>

            <form onSubmit={handleSubmit} className="grid gap-3.5">
              <div>
                <label
                  htmlFor="customer-name"
                  className="mb-1 block font-heading text-[0.85rem] font-semibold text-ink-900"
                >
                  Your Name / Farm Name
                </label>
                <input
                  id="customer-name"
                  name="name"
                  type="text"
                  required
                  aria-required="true"
                  autoComplete="name"
                  placeholder="e.g. Ogunleye Poultry Farm"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded border border-neutral-200 bg-white px-3.5 py-2.5 font-body text-[0.98rem] text-ink-900"
                />
              </div>

              <div>
                <label
                  htmlFor="customer-location"
                  className="mb-1 block font-heading text-[0.85rem] font-semibold text-ink-900"
                >
                  Pickup or Delivery Location
                </label>
                <input
                  id="customer-location"
                  name="location"
                  type="text"
                  required
                  aria-required="true"
                  autoComplete="address-level2"
                  placeholder="e.g. Ibadan Pickup, Abeokuta, Lagos, Osogbo..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded border border-neutral-200 bg-white px-3.5 py-2.5 font-body text-[0.98rem] text-ink-900"
                />
              </div>

              <div>
                <label
                  htmlFor="order-category"
                  className="mb-1 block font-heading text-[0.85rem] font-semibold text-ink-900"
                >
                  Product or Service
                </label>
                <select
                  id="order-category"
                  name="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded border border-neutral-200 bg-white px-3.5 py-2.5 font-body text-[0.98rem] text-ink-900"
                >
                  <option>Day-Old Chicks</option>
                  <option>Specialty Poultry (Turkeys / Brahma / Waterfowl / Quail / Guinea Fowl)</option>
                  <option>Poultry &amp; Livestock Feeds</option>
                  <option>Brooding Equipment, Feeders &amp; Drinkers</option>
                  <option>Point-of-Lay Pullets, Eggs &amp; Mature Chickens</option>
                  <option>Fisheries &amp; Crop Production Inputs</option>
                  <option>Farm Management, Biosecurity &amp; Setup Advisory</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="mb-1 block font-heading text-[0.85rem] font-semibold text-ink-900"
                >
                  Preferred Breed, Hatchery or Notes
                </label>
                <textarea
                  id="order-notes"
                  name="notes"
                  rows={3}
                  placeholder="Specify preferred breed, hatchery, target dispatch day or enquiry..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded border border-neutral-200 bg-white px-3.5 py-2.5 font-body text-[0.98rem] text-ink-900"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded border-2 border-green-deep bg-green-deep px-6 py-3.5 font-heading text-[0.95rem] font-semibold text-white transition hover:border-green-bright hover:bg-green-bright active:scale-[0.98]"
              >
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                <span>Send Enquiry</span>
              </button>

              {fallbackUrl && (
                <p
                  className="mt-2 mb-0 rounded border border-neutral-200 bg-green-tint px-3.5 py-3 text-[0.92rem]"
                  aria-live="polite"
                >
                  Your browser blocked opening the chat window.{' '}
                  <a
                    href={fallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-green-deep underline"
                  >
                    Continue to send your enquiry
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>
        </section>
      </div>
    </section>
  );
};

const SOCIAL_BTN_CLASS =
  'inline-flex items-center gap-2 rounded bg-white/12 px-3.5 py-2 font-heading text-sm font-semibold text-white transition-colors hover:bg-orange-brand';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="relative bg-green-dark pt-18 pb-8 text-white">
      <svg
        className="pointer-events-none absolute top-[2px] right-0 left-0 block h-[clamp(32px,4.2vw,60px)] w-full -translate-y-full"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,42 C140,18 240,48 380,36 C500,26 580,10 700,26 C810,40 900,52 1030,30 C1140,12 1280,18 1440,38 L1440,64 L0,64 Z"
          fill="#05440c"
        />
        <path
          d="M0,42 C140,18 240,48 380,36 C500,26 580,10 700,26 C810,40 900,52 1030,30 C1140,12 1280,18 1440,38"
          fill="none"
          stroke="#d85a00"
          strokeWidth="3"
        />
      </svg>

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-9 pb-8 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.95fr_1.15fr]">
          <div>
            <div className="mb-3.5 inline-flex items-center gap-3">
              <svg className="h-10 w-10 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect
                  width="64"
                  height="64"
                  rx="6"
                  fill="#086113"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="2"
                />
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
                <span className="font-heading text-[1.35rem] font-bold tracking-[-0.015em] text-white">
                  Adexville
                </span>
                <span className="font-heading text-[0.72rem] font-semibold tracking-[0.08em] text-orange-light uppercase">
                  Agricultural Services
                </span>
              </span>
            </div>

            <p className="m-0 max-w-[34ch] text-[0.95rem] text-white/86">
              Supplier of hatchery-sourced day-old chicks, specialty poultry, livestock feeds, farm
              equipment, produce and agricultural support services across Nigeria.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={SOCIAL_BTN_CLASS}
                aria-label="Adexville Agricultural Services on Instagram"
              >
                <i className="fa-brands fa-instagram" aria-hidden="true" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={SOCIAL_BTN_CLASS}
                aria-label="Adexville Agricultural Services on Facebook"
              >
                <i className="fa-brands fa-facebook-f" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={getWhatsAppUrl('Hello Adexville Agricultural Services, I would like to make an enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className={SOCIAL_BTN_CLASS}
                aria-label="Chat with Adexville on WhatsApp"
              >
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-[0.95rem] font-bold text-orange-light">Quick Links</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.95rem] text-white/88">
              <li><a href="#home" className="hover:text-orange-light">Home</a></li>
              <li><a href="#products" className="hover:text-orange-light">Products</a></li>
              <li><a href="#hatcheries" className="hover:text-orange-light">Hatchery Partners</a></li>
              <li><a href="#services" className="hover:text-orange-light">Services</a></li>
              <li><a href="#ordering" className="hover:text-orange-light">How Ordering Works</a></li>
              <li><a href="#contact" className="hover:text-orange-light">Contact</a></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-[0.95rem] font-bold text-orange-light">Product Categories</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.95rem] text-white/88">
              <li><a href="#products" className="hover:text-orange-light">Day-Old Chicks</a></li>
              <li><a href="#products" className="hover:text-orange-light">Specialty Poultry</a></li>
              <li><a href="#products" className="hover:text-orange-light">Feeds &amp; Brooding Equipment</a></li>
              <li><a href="#products" className="hover:text-orange-light">Point-of-Lay Pullets &amp; Eggs</a></li>
              <li><a href="#products" className="hover:text-orange-light">Fisheries &amp; Crop Inputs</a></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-[0.95rem] font-bold text-orange-light">
              Contact &amp; Location
            </h2>
            <address>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.95rem] text-white/88">
                <li>{BUSINESS.address}</li>
                <li>
                  <a href={`tel:${BUSINESS.phones[0].tel}`} className="hover:text-orange-light">
                    <i className="fa-solid fa-phone mr-2" aria-hidden="true" />
                    {BUSINESS.phones[0].display}
                  </a>
                </li>
                <li>
                  <a href={`tel:${BUSINESS.phones[1].tel}`} className="hover:text-orange-light">
                    <i className="fa-solid fa-phone mr-2" aria-hidden="true" />
                    {BUSINESS.phones[1].display}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${BUSINESS.email}`} className="hover:text-orange-light">
                    <i className="fa-solid fa-envelope mr-2" aria-hidden="true" />
                    {BUSINESS.email}
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-[0.88rem] text-white/78">
          <span>&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
          <a
            href="https://eyitayo.online"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-orange-light transition-colors hover:text-white hover:underline"
          >
            Built by Dev Eyitayo
          </a>
        </div>
      </div>
    </footer>
  );
};
