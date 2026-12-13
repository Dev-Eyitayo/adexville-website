import React, { useState } from 'react';
import { BUSINESS, ORDERING_STEPS, getWhatsAppUrl } from '../data/adexvilleData';

export const ContactAndFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Day-Old Chicks');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello Adexville Agricultural Services,',
      `Name: ${name || 'Not specified'}`,
      `Location: ${location || 'Not specified'}`,
      `Category: ${category}`,
      `Message: ${notes || 'Please confirm current hatchery availability and dispatch schedule.'}`,
    ];
    window.open(getWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section id="ordering" className="ordering-contact-section" aria-labelledby="ordering-heading">
        <div className="container">
          <div className="ordering-banner">
            <div className="ordering-banner__top">
              <div>
                <h2 id="ordering-heading" className="section-heading" style={{ marginBottom: '0.25rem' }}>
                  How Ordering Works
                </h2>
                <div className="ordering-banner__days">
                  Regular Hatch &amp; Delivery Days: {BUSINESS.dispatchDays}
                </div>
              </div>
              <a
                href={getWhatsAppUrl(
                  'Hello Adexville, I would like to pre-book an order for the next Monday / Thursday / Saturday dispatch.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--orange"
              >
                <i className="fa-solid fa-calendar-check" aria-hidden="true" />
                <span>Pre-Book Your Order</span>
              </a>
            </div>

            <div className="ordering-steps-row">
              {ORDERING_STEPS.map((step) => (
                <div key={step.num}>
                  <span className="order-step__num">STEP {step.num}</span>
                  <h3 className="order-step__title">{step.title}</h3>
                  <p className="order-step__desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="contact" className="contact-grid">
            <div>
              <h2 className="section-heading">Contact &amp; Ibadan Location</h2>
              <p className="section-lead">
                Reach out to confirm hatchery availability, pre-book day-old birds, or arrange
                pickup and nationwide delivery.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-row">
                  <span className="contact-info-row__icon" aria-hidden="true">
                    <i className="fa-solid fa-location-dot" />
                  </span>
                  <div>
                    <strong>Business Address</strong>
                    <div>{BUSINESS.address}</div>
                    <a
                      href={BUSINESS.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        marginTop: '0.35rem',
                        color: 'var(--orange-brand)',
                        fontWeight: 600,
                      }}
                    >
                      <span>Open Google Maps Directions</span>
                      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-row__icon" aria-hidden="true">
                    <i className="fa-solid fa-phone" />
                  </span>
                  <div>
                    <strong>Telephone &amp; WhatsApp</strong>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      {BUSINESS.phones.map((phone, idx) => (
                        <div
                          key={phone.raw}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}
                        >
                          <a href={`tel:${phone.tel}`} style={{ fontWeight: 600 }}>
                            {phone.display}
                          </a>
                          <a
                            href={getWhatsAppUrl(
                              'Hello Adexville Agricultural Services, I would like to make an enquiry.',
                              idx === 0 ? 0 : 1
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--green-deep)', fontWeight: 600, fontSize: '0.9rem' }}
                          >
                            <i className="fa-brands fa-whatsapp" aria-hidden="true" /> WhatsApp
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-row__icon" aria-hidden="true">
                    <i className="fa-solid fa-envelope" />
                  </span>
                  <div>
                    <strong>Email</strong>
                    <a href={`mailto:${BUSINESS.email}`} style={{ fontWeight: 600 }}>
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-row__icon" aria-hidden="true">
                    <i className="fa-brands fa-instagram" />
                  </span>
                  <div>
                    <strong>Instagram</strong>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 600 }}
                    >
                      {BUSINESS.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-row__icon" aria-hidden="true">
                    <i className="fa-brands fa-facebook-f" />
                  </span>
                  <div>
                    <strong>Facebook</strong>
                    <a
                      href={BUSINESS.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 600 }}
                    >
                      Adexville Agricultural Services
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-box">
              <h3>Quick Order Enquiry</h3>
              <p>
                Fill in your order details below and send your enquiry directly to our Ibadan sales
                desk.
              </p>

              <form onSubmit={handleSubmit} className="form-stack">
                <div className="form-group">
                  <label htmlFor="customer-name">Your Name / Farm Name</label>
                  <input
                    id="customer-name"
                    type="text"
                    placeholder="e.g. Ogunleye Poultry Farm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="customer-location">Pickup or Delivery Location</label>
                  <input
                    id="customer-location"
                    type="text"
                    placeholder="e.g. Ibadan Pickup, Abeokuta, Lagos, Osogbo..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="order-category">Product or Service</label>
                  <select
                    id="order-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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

                <div className="form-group">
                  <label htmlFor="order-notes">Preferred Breed, Hatchery or Notes</label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    placeholder="Specify preferred breed, hatchery, target dispatch day or enquiry..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn--green" style={{ width: '100%' }}>
                  <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                  <span>Send Enquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-lockup" style={{ marginBottom: '0.85rem' }}>
                <svg className="brand-lockup__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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
                <span className="brand-lockup__text">
                  <span className="brand-lockup__name" style={{ color: 'var(--white)' }}>
                    Adexville
                  </span>
                  <span className="brand-lockup__sub" style={{ color: '#ffb27a' }}>
                    Agricultural Services
                  </span>
                </span>
              </div>

              <p style={{ color: 'rgba(255,255,255,0.84)', margin: 0, maxWidth: '34ch', fontSize: '0.95rem' }}>
                Supplier of hatchery-sourced day-old chicks, specialty poultry, livestock feeds,
                farm equipment, produce and agricultural support services across Nigeria.
              </p>

              <div className="footer-socials">
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Adexville Agricultural Services on Instagram"
                >
                  <i className="fa-brands fa-instagram" aria-hidden="true" />
                  <span>{BUSINESS.instagramHandle}</span>
                </a>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Adexville Agricultural Services on Facebook"
                >
                  <i className="fa-brands fa-facebook-f" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
                <a
                  href={getWhatsAppUrl('Hello Adexville Agricultural Services, I would like to make an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Chat with Adexville on WhatsApp"
                >
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="footer-col__heading">Quick Links</h3>
              <ul className="footer-list">
                <li><a href="#home">Home</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#hatcheries">Hatchery Partners</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#ordering">How Ordering Works</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col__heading">Product Categories</h3>
              <ul className="footer-list">
                <li><a href="#products">Day-Old Chicks</a></li>
                <li><a href="#products">Specialty Poultry</a></li>
                <li><a href="#products">Feeds &amp; Brooding Equipment</a></li>
                <li><a href="#products">Point-of-Lay Pullets &amp; Eggs</a></li>
                <li><a href="#products">Fisheries &amp; Crop Inputs</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col__heading">Contact &amp; Location</h3>
              <ul className="footer-list">
                <li>{BUSINESS.address}</li>
                <li>
                  <a href={`tel:${BUSINESS.phones[0].tel}`}>
                    <i className="fa-solid fa-phone" aria-hidden="true" style={{ marginRight: '0.45rem' }} />
                    {BUSINESS.phones[0].display}
                  </a>
                </li>
                <li>
                  <a href={`tel:${BUSINESS.phones[1].tel}`}>
                    <i className="fa-solid fa-phone" aria-hidden="true" style={{ marginRight: '0.45rem' }} />
                    {BUSINESS.phones[1].display}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${BUSINESS.email}`}>
                    <i className="fa-solid fa-envelope" aria-hidden="true" style={{ marginRight: '0.45rem' }} />
                    {BUSINESS.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
            <span>Dispatch Days: {BUSINESS.dispatchDays}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
