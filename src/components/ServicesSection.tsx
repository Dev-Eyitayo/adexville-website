import React from 'react';
import { ADVISORY_SERVICES, CORE_SERVICES, getWhatsAppUrl } from '../data/adexvilleData';
import { Reveal } from './MotionPrimitives';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-green-deep py-[clamp(3.75rem,6vw,5.5rem)] text-white"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-8 border-b border-white/18 pb-6">
          <div>
            <h2
              id="services-heading"
              className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-white"
            >
              Agricultural Services &amp; Support
            </h2>
            <p className="mt-3 mb-0 max-w-[62ch] text-[1.08rem] text-white/88">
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
            className="inline-flex items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98]"
          >
            <i className="fa-solid fa-comments" aria-hidden="true" />
            <span>Speak With Our Team</span>
          </a>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal className="rounded-lg border border-white/16 bg-[#05340a]/55 p-[clamp(1.5rem,3vw,2.25rem)]">
            <h3 className="mb-4 text-[1.35rem] font-bold text-orange-light">
              Supply &amp; Production Services
            </h3>
            <ul className="m-0 grid list-none grid-cols-1 gap-x-5 gap-y-3.5 p-0 md:grid-cols-2">
              {CORE_SERVICES.map((service) => (
                <li key={service} className="flex items-center gap-2.5 font-medium">
                  <i
                    className="fa-solid fa-circle-check text-[0.9rem] text-orange-light"
                    aria-hidden="true"
                  />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.12}
            className="rounded-lg border border-white/16 bg-[#05340a]/55 p-[clamp(1.5rem,3vw,2.25rem)]"
          >
            <h3 className="mb-4 text-[1.35rem] font-bold text-orange-light">
              Consultancy &amp; Farm Advisory
            </h3>
            <ul className="m-0 flex list-none flex-col gap-4.5 p-0">
              {ADVISORY_SERVICES.map((item) => (
                <li key={item.title}>
                  <h4 className="mb-1 text-[1.05rem] font-bold text-white">{item.title}</h4>
                  <p className="m-0 text-[0.94rem] text-white/88">{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
