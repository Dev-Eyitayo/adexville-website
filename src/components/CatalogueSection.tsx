import React from 'react';
import chicksDayOldImg from '../assets/images/chicks-day-old.webp';
import brahmaChickensImg from '../assets/images/brahma-chickens.webp';
import {
  DAY_OLD_BREEDS,
  FARM_INPUTS_LIST,
  FARM_PRODUCE_LIST,
  HATCHERY_PARTNERS,
  SPECIALTY_POULTRY,
  getWhatsAppUrl,
} from '../data/adexvilleData';

export const CatalogueSection: React.FC = () => {
  return (
    <>
      <section id="products" className="products-section" aria-labelledby="products-heading">
        <div className="container">
          <div className="products-header">
            <div>
              <h2 id="products-heading" className="section-heading">
                Products &amp; Farm Supplies
              </h2>
              <p className="section-lead">
                Adexville supplies day-old chicks, specialty poultry, commercial feeds, brooding
                hardware and farm produce for commercial farms and smallholder operators.
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                'Hello Adexville, I would like to enquire about current stock and product availability.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--green"
            >
              <i className="fa-solid fa-comments" aria-hidden="true" />
              <span>Request Current Stock</span>
            </a>
          </div>

          <div className="chicks-feature">
            <div className="chicks-feature__photo">
              <img
                src={chicksDayOldImg}
                alt="Healthy yellow day-old broiler chicks in a ventilated hatchery delivery crate"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="chicks-feature__body">
              <div>
                <h3 className="chicks-feature__title">Day-Old Chicks</h3>
                <p className="chicks-feature__intro">
                  Sourced from major Nigerian hatcheries and pre-booked for Monday, Thursday and
                  Saturday delivery cycles.
                </p>

                <div className="breed-pills-grid">
                  {DAY_OLD_BREEDS.map((breed) => (
                    <div key={breed.name} className="breed-item">
                      <div className="breed-item__name">{breed.name}</div>
                      <div className="breed-item__note">{breed.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl(
                    'Hello Adexville, I would like to enquire for availability of day-old chicks (Broilers / Layers / Noilers / Pullets / Cockerels).'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--orange"
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  <span>Enquire for Day-Old Chicks</span>
                </a>
              </div>
            </div>
          </div>

          <div className="specialty-band">
            <div className="specialty-band__content">
              <h3 className="specialty-band__title">Specialty Poultry</h3>
              <p className="specialty-band__desc">
                Alongside commercial chickens, Adexville supplies turkeys, waterfowl, game birds and
                heritage-style poultry breeds for meat, egg and specialty farm production.
              </p>

              <ul className="specialty-list">
                {SPECIALTY_POULTRY.map((bird) => (
                  <li key={bird}>
                    <i className="fa-solid fa-check" aria-hidden="true" />
                    <span>{bird}</span>
                  </li>
                ))}
              </ul>

              <a
                href={getWhatsAppUrl(
                  'Hello Adexville, I would like to check availability for specialty poultry (Turkeys / Brahma / Ducklings / Geese / Quail / Guinea Fowl).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--orange"
              >
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                <span>Enquire for Specialty Poultry</span>
              </a>
            </div>

            <div className="specialty-band__photo">
              <img
                src={brahmaChickensImg}
                alt="Large Light Brahma chickens standing in a sunlit wooden poultry pen"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="catalogue-two-col">
            <div className="catalogue-panel">
              <div>
                <h3 className="catalogue-panel__title">Farm Inputs &amp; Equipment</h3>
                <p className="catalogue-panel__intro">
                  Commercial feeds and essential brooding equipment to prepare and run your poultry
                  or livestock house properly.
                </p>

                <ul className="catalogue-rows">
                  {FARM_INPUTS_LIST.map((item) => (
                    <li key={item.name}>
                      <span className="catalogue-rows__icon" aria-hidden="true">
                        <i className={item.icon} />
                      </span>
                      <div>
                        <span className="catalogue-rows__name">{item.name}</span>
                        <span className="catalogue-rows__sub">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl(
                    'Hello Adexville, I would like to enquire about feeds, brooding equipment, feeders or drinkers.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-green"
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  <span>Enquire About Feeds &amp; Equipment</span>
                </a>
              </div>
            </div>

            <div className="catalogue-panel catalogue-panel--orange">
              <div>
                <h3 className="catalogue-panel__title">Farm Produce &amp; Livestock</h3>
                <p className="catalogue-panel__intro">
                  Point-of-lay birds, fresh table eggs, mature market-ready chickens, fisheries and
                  crop production inputs.
                </p>

                <ul className="catalogue-rows">
                  {FARM_PRODUCE_LIST.map((item) => (
                    <li key={item.name}>
                      <span className="catalogue-rows__icon" aria-hidden="true">
                        <i className={item.icon} />
                      </span>
                      <div>
                        <span className="catalogue-rows__name">{item.name}</span>
                        <span className="catalogue-rows__sub">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl(
                    'Hello Adexville, I would like to enquire about point-of-lay pullets, table eggs, mature chickens, fisheries or crop inputs.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--orange"
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  <span>Enquire About Produce &amp; Livestock</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="hatcheries" className="hatcheries-section" aria-labelledby="hatcheries-heading">
        <div className="container hatcheries-wrap">
          <div>
            <h2 id="hatcheries-heading" className="section-heading">
              Hatchery Partners
            </h2>
            <p className="section-lead">
              Adexville distributes day-old chicks sourced from multiple established Nigerian
              hatcheries. Ordering through Adexville lets you request your preferred hatchery line
              and align with scheduled hatch days without relying on a single supplier.
            </p>
          </div>

          <div className="hatcheries-grid">
            {HATCHERY_PARTNERS.map((partner) => (
              <div key={partner.name} className="hatchery-badge">
                {partner.logo ? (
                  <>
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className={`hatchery-badge__logo ${
                        partner.showName ? 'hatchery-badge__logo--with-label' : ''
                      }`}
                    />
                    {partner.showName && (
                      <span className="hatchery-badge__label">{partner.name}</span>
                    )}
                  </>
                ) : (
                  <span>{partner.name}</span>
                )}
              </div>
            ))}
            <a
              href={getWhatsAppUrl(
                'Hello Adexville, please let me know which hatchery lines are available for the next dispatch day.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Check hatchery stock availability (opens in a new tab)"
              className="hatchery-badge hatchery-badge--cta"
            >
              <span>Check Stock</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
