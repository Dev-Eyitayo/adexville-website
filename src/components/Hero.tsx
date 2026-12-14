import React from 'react';
import heroFarmImg from '../assets/images/hero-chicks-bg.webp';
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
          alt="Healthy day-old chicks on wood shavings inside a Nigerian commercial poultry brooding house with feeders and drinkers"
          className="hero__bg"
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__overlay" aria-hidden="true" />

        <div className="container">
          <div className="hero__content">
            <h1 className="hero__title">Day-Old Chicks, Poultry &amp; Farm Supplies</h1>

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
                <i className="fa-solid fa-comments" aria-hidden="true" />
                <span>Speak With Us</span>
              </a>
            </div>

            <div className="hero__location">
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </div>
          </div>
        </div>

        <svg
          className="hero__wave"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,42 C140,18 240,48 380,36 C500,26 580,10 700,26 C810,40 900,52 1030,30 C1140,12 1280,18 1440,38 L1440,64 L0,64 Z"
            fill="#086113"
          />
          <path
            d="M0,42 C140,18 240,48 380,36 C500,26 580,10 700,26 C810,40 900,52 1030,30 C1140,12 1280,18 1440,38"
            fill="none"
            stroke="#d85a00"
            strokeWidth="3"
          />
        </svg>
      </section>

      <div className="dispatch-strip">
        <ul className="container dispatch-strip__grid">
          <li className="dispatch-strip__item">
            <span className="dispatch-strip__icon" aria-hidden="true">
              <i className="fa-solid fa-calendar-check" />
            </span>
            <div>
              <span className="dispatch-strip__label">Hatchery &amp; Delivery Days</span>
              <span className="dispatch-strip__value">{BUSINESS.dispatchDays}</span>
            </div>
          </li>

          <li className="dispatch-strip__item">
            <span className="dispatch-strip__icon" aria-hidden="true">
              <i className="fa-solid fa-kiwi-bird" />
            </span>
            <div>
              <span className="dispatch-strip__label">Multi-Hatchery Distribution</span>
              <span className="dispatch-strip__value">9 Major Nigerian Hatcheries</span>
            </div>
          </li>

          <li className="dispatch-strip__item">
            <span className="dispatch-strip__icon" aria-hidden="true">
              <i className="fa-solid fa-truck" />
            </span>
            <div>
              <span className="dispatch-strip__label">Order Fulfilment</span>
              <span className="dispatch-strip__value">Ibadan Pickup &amp; Nationwide Delivery</span>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
};
