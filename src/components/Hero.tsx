import React from 'react';
import heroFarmImg from '../assets/images/hero-farmer-portrait.jpg';
import { BUSINESS, getWhatsAppUrl } from '../data/adexvilleData';

export const Hero: React.FC = () => {
  const chatUrl = getWhatsAppUrl(
    'Hello Adexville Agricultural Services, I would like to enquire about day-old chicks, poultry or farm supplies.'
  );

  return (
    <>
      <section id="home" className="hero">
        <img
          src={heroFarmImg}
          alt="Nigerian commercial poultry farm interior with healthy broilers, feeders, drinkers and farmer inspecting stock"
          className="hero__bg"
        />
        <div className="hero__overlay" aria-hidden="true" />

        <div className="container">
          <div className="hero__content">
            <h1 className="hero__title">Day-Old Chicks, Poultry &amp; Farm Supplies.</h1>

            <p className="hero__lead">
              Your source for quality poultry breeds, hatchery-sourced day-old birds, livestock
              feeds, farm equipment and agricultural supplies. Based in Ibadan, delivering across
              Nigeria.
            </p>

            <div className="hero__actions">
              <a href="#products" className="btn btn--orange">
                <span>Explore Our Products</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
              <a
                href={chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-white"
              >
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="hero__location">
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="dispatch-strip">
        <div className="container dispatch-strip__grid">
          <div className="dispatch-strip__item">
            <span className="dispatch-strip__icon" aria-hidden="true">
              <i className="fa-solid fa-calendar-check" />
            </span>
            <div>
              <span className="dispatch-strip__label">Hatchery &amp; Delivery Days</span>
              <span className="dispatch-strip__value">{BUSINESS.dispatchDays}</span>
            </div>
          </div>

          <div className="dispatch-strip__item">
            <span className="dispatch-strip__icon" aria-hidden="true">
              <i className="fa-solid fa-kiwi-bird" />
            </span>
            <div>
              <span className="dispatch-strip__label">Multi-Hatchery Distribution</span>
              <span className="dispatch-strip__value">7+ Major Nigerian Hatcheries</span>
            </div>
          </div>

          <div className="dispatch-strip__item">
            <span className="dispatch-strip__icon" aria-hidden="true">
              <i className="fa-solid fa-truck" />
            </span>
            <div>
              <span className="dispatch-strip__label">Order Fulfilment</span>
              <span className="dispatch-strip__value">Ibadan Pickup &amp; Nationwide Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
