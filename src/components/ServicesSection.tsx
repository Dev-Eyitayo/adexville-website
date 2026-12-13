import React from 'react';
import { ADVISORY_SERVICES, CORE_SERVICES, getWhatsAppUrl } from '../data/adexvilleData';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="services-section" aria-labelledby="services-heading">
      <div className="container">
        <div className="services-header">
          <div>
            <h2 id="services-heading" className="section-heading section-heading--light">
              Agricultural Services &amp; Support
            </h2>
            <p className="section-lead section-lead--light">
              From day-old bird sales and poultry equipment supply to farm management and
              biosecurity advisory, Adexville supports practical agribusiness operations.
            </p>
          </div>

          <a
            href={getWhatsAppUrl(
              'Hello Adexville Agricultural Services, I would like to enquire about your farm services and consultancy.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--orange"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            <span>Speak With Our Team</span>
          </a>
        </div>

        <div className="services-groups">
          <div className="service-group-box">
            <h3 className="service-group-box__title">Supply &amp; Production Services</h3>
            <ul className="service-check-list">
              {CORE_SERVICES.map((service) => (
                <li key={service}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="service-group-box">
            <h3 className="service-group-box__title">Consultancy &amp; Farm Advisory</h3>
            <div className="advisory-list">
              {ADVISORY_SERVICES.map((item) => (
                <div key={item.title} className="advisory-item">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
