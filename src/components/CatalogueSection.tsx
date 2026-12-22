import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import chicksDayOldImg from '../assets/images/chicks-day-old.webp';
import brahmaChickensImg from '../assets/images/brahma-chickens.webp';
import farmTurkeysImg from '../assets/images/farm-turkeys-livestock.webp';
import farmInputsImg from '../assets/images/farm-inputs-equipment.webp';
import farmEggsImg from '../assets/images/farm-produce-eggs.webp';
import {
  DAY_OLD_BREEDS,
  FARM_INPUTS_LIST,
  FARM_PRODUCE_LIST,
  HATCHERY_PARTNERS,
  SPECIALTY_POULTRY,
  getWhatsAppUrl,
} from '../data/adexvilleData';
import { CurtainImage, EXPO_EASE, Reveal } from './MotionPrimitives';

const SPECIALTY_SCENES = [
  {
    id: 'turkeys',
    label: 'Turkeys & Farmyard',
    src: farmTurkeysImg,
    alt: 'White broad-breasted imported turkeys and bronze local turkeys in a clean Nigerian farmyard pen',
  },
  {
    id: 'brahma',
    label: 'Brahma & Heritage',
    src: brahmaChickensImg,
    alt: 'Large Light Brahma chickens standing in a sunlit wooden poultry pen',
  },
];

export const CatalogueSection: React.FC = () => {
  const [selectedBreed, setSelectedBreed] = useState(DAY_OLD_BREEDS[0].name);
  const [specialtyScene, setSpecialtyScene] = useState<'turkeys' | 'brahma'>('turkeys');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSpecialtyScene((prev) => (prev === 'turkeys' ? 'brahma' : 'turkeys'));
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <section
        id="products"
        className="bg-white py-[clamp(3.75rem,6vw,5.5rem)]"
        aria-labelledby="products-heading"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <Reveal className="mb-11 flex flex-wrap items-end justify-between gap-8 border-b-2 border-neutral-200 pb-6">
            <div>
              <h2
                id="products-heading"
                className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-green-deep"
              >
                Products &amp; Farm Supplies
              </h2>
              <p className="mt-3 mb-0 max-w-[62ch] text-[1.08rem] text-ink-700">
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
              className="inline-flex items-center justify-center gap-2 rounded border-2 border-green-deep bg-green-deep px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:border-green-bright hover:bg-green-bright active:scale-[0.98]"
            >
              <i className="fa-solid fa-comments" aria-hidden="true" />
              <span>Request Current Stock</span>
            </a>
          </Reveal>

          {/* CATEGORY 1: DAY-OLD CHICKS */}
          <div className="mb-12 grid grid-cols-1 items-stretch gap-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
            <CurtainImage
              src={chicksDayOldImg}
              alt="Healthy yellow day-old broiler chicks in a ventilated hatchery delivery crate"
              width={1152}
              height={864}
              className="relative min-h-[360px]"
            />

            <Reveal className="flex flex-col justify-between gap-6 p-[clamp(1.75rem,3vw,2.5rem)]" delay={0.1}>
              <div>
                <h3 className="mb-2 text-[1.65rem] font-bold text-green-deep">Day-Old Chicks</h3>
                <p className="mt-0 mb-5 text-ink-700">
                  Sourced from major Nigerian hatcheries and pre-booked for Monday, Thursday and
                  Saturday delivery cycles. Select a breed to tailor your enquiry.
                </p>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2" role="radiogroup" aria-label="Select day-old chick breed">
                  {DAY_OLD_BREEDS.map((breed) => {
                    const isSelected = selectedBreed === breed.name;
                    return (
                      <button
                        key={breed.name}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedBreed(breed.name)}
                        className={`rounded border px-4 py-3.5 text-left transition ${
                          isSelected
                            ? 'border-green-deep bg-green-tint shadow-[0_2px_10px_rgba(8,97,19,0.08)]'
                            : 'border-neutral-200 bg-white hover:border-green-bright/50'
                        }`}
                      >
                        <div className="mb-0.5 flex items-center justify-between font-heading text-base font-bold text-ink-900">
                          <span>{breed.name}</span>
                          {isSelected && (
                            <i className="fa-solid fa-circle-check text-sm text-green-deep" aria-hidden="true" />
                          )}
                        </div>
                        <div className="text-[0.88rem] text-ink-500">{breed.note}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl(
                    `Hello Adexville, I would like to enquire for availability of day-old ${selectedBreed}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98]"
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  <span>Enquire for {selectedBreed}</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* CATEGORY 2: SPECIALTY POULTRY WITH CROSSFADE STAGE */}
          <div className="mb-12 grid grid-cols-1 items-center overflow-hidden rounded-lg bg-green-deep text-white lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
            <Reveal className="p-[clamp(1.75rem,3.5vw,2.75rem)]">
              <h3 className="mb-2 text-[1.65rem] font-bold text-white">Specialty Poultry</h3>
              <p className="mt-0 mb-6 text-white/90">
                Alongside commercial chickens, Adexville supplies turkeys, waterfowl, game birds and
                heritage-style poultry breeds for meat, egg and specialty farm production.
              </p>

              <ul className="m-0 mb-7 grid list-none grid-cols-1 gap-x-6 gap-y-3 p-0 md:grid-cols-2">
                {SPECIALTY_POULTRY.map((bird) => (
                  <li
                    key={bird}
                    onMouseEnter={() =>
                      setSpecialtyScene(bird === 'Brahma Chickens' ? 'brahma' : 'turkeys')
                    }
                    className="flex items-center gap-2.5 border-b border-white/15 pb-2 text-[0.98rem] font-semibold"
                  >
                    <i className="fa-solid fa-check text-[0.85rem] text-orange-light" aria-hidden="true" />
                    <span>{bird}</span>
                  </li>
                ))}
              </ul>

              <div>
                <a
                  href={getWhatsAppUrl(
                    'Hello Adexville, I would like to check availability for specialty poultry (Turkeys / Brahma / Ducklings / Geese / Quail / Guinea Fowl).'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98]"
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  <span>Enquire for Specialty Poultry</span>
                </a>
              </div>
            </Reveal>

            <div className="relative h-full min-h-[360px] overflow-hidden">
              {SPECIALTY_SCENES.map((scene, idx) => {
                const isActive = scene.id === specialtyScene;
                return (
                  <motion.img
                    key={scene.id}
                    src={scene.src}
                    alt={scene.alt}
                    width={1152}
                    height={864}
                    decoding="async"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : idx === 0 ? 1 : 0,
                      scale: isActive ? 1 : 1.03,
                    }}
                    transition={{ duration: 0.75, ease: EXPO_EASE }}
                    style={{ zIndex: isActive ? 2 : 1 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                );
              })}
            </div>
          </div>

          {/* CATEGORY 3 & 4: FARM INPUTS & PRODUCE WITH DEDICATED PHOTOGRAPHY */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="flex flex-col justify-between overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50">
              <CurtainImage
                src={farmInputsImg}
                alt="Poultry drinkers, hanging feeders, brooding heat equipment and stacked feed sacks in a Nigerian farm supply store"
                width={1152}
                height={864}
                className="h-[240px] border-b border-neutral-200"
              />

              <div className="flex flex-1 flex-col justify-between gap-6 p-[clamp(1.5rem,3vw,2.25rem)]">
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-green-deep">
                    Farm Inputs &amp; Equipment
                  </h3>
                  <p className="mt-0 mb-5 text-ink-700">
                    Commercial feeds and essential brooding equipment to prepare and run your poultry
                    or livestock house properly.
                  </p>

                  <ul className="m-0 list-none border-t border-neutral-200 p-0">
                    {FARM_INPUTS_LIST.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start gap-3.5 border-b border-neutral-200 py-3.5"
                      >
                        <span
                          className="mt-1 inline-flex w-6 shrink-0 items-center justify-center text-base text-green-deep"
                          aria-hidden="true"
                        >
                          <i className={item.icon} />
                        </span>
                        <div>
                          <span className="block font-heading font-bold text-ink-900">
                            {item.name}
                          </span>
                          <span className="text-[0.92rem] text-ink-500">{item.detail}</span>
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
                    className="inline-flex items-center justify-center gap-2 rounded border-2 border-green-deep bg-transparent px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-green-deep transition hover:bg-green-deep hover:text-white active:scale-[0.98]"
                  >
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    <span>Enquire About Feeds &amp; Equipment</span>
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.12}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50"
            >
              <CurtainImage
                src={farmEggsImg}
                alt="Farm-fresh brown table eggs arranged in stacked paper pulp trays inside a sunlit Nigerian poultry farm room"
                width={1152}
                height={864}
                delay={0.16}
                className="h-[240px] border-b border-neutral-200"
              />

              <div className="flex flex-1 flex-col justify-between gap-6 p-[clamp(1.5rem,3vw,2.25rem)]">
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-ink-900">
                    Farm Produce &amp; Livestock
                  </h3>
                  <p className="mt-0 mb-5 text-ink-700">
                    Point-of-lay birds, fresh table eggs, mature market-ready chickens, fisheries and
                    crop production inputs.
                  </p>

                  <ul className="m-0 list-none border-t border-neutral-200 p-0">
                    {FARM_PRODUCE_LIST.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start gap-3.5 border-b border-neutral-200 py-3.5"
                      >
                        <span
                          className="mt-1 inline-flex w-6 shrink-0 items-center justify-center text-base text-orange-text"
                          aria-hidden="true"
                        >
                          <i className={item.icon} />
                        </span>
                        <div>
                          <span className="block font-heading font-bold text-ink-900">
                            {item.name}
                          </span>
                          <span className="text-[0.92rem] text-ink-500">{item.detail}</span>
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
                    className="inline-flex items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98]"
                  >
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    <span>Enquire About Produce &amp; Livestock</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="hatcheries"
        className="border-y border-neutral-200 bg-neutral-100 py-[clamp(3.75rem,6vw,5.5rem)]"
        aria-labelledby="hatcheries-heading"
      >
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:px-10">
          <Reveal>
            <h2
              id="hatcheries-heading"
              className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-green-deep"
            >
              Hatchery Partners
            </h2>
            <p className="mt-3 mb-0 max-w-[62ch] text-[1.08rem] text-ink-700">
              Adexville distributes day-old chicks sourced from multiple established Nigerian
              hatcheries. Ordering through Adexville lets you request your preferred hatchery line
              and align with scheduled hatch days without relying on a single supplier.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-5">
            {HATCHERY_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex min-h-[92px] flex-col items-center justify-center gap-1.5 rounded border border-neutral-200 bg-white px-3.5 py-3 text-center font-heading text-[1.08rem] font-bold text-green-deep"
              >
                {partner.logo ? (
                  <>
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      decoding="async"
                      className={`w-auto object-contain ${
                        partner.showName ? 'max-h-[44px]' : 'max-h-[54px]'
                      }`}
                    />
                    {partner.showName && (
                      <span className="text-[0.82rem] leading-[1.1] font-bold text-ink-900">
                        {partner.name}
                      </span>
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
              className="flex min-h-[92px] flex-row items-center justify-center gap-1.5 rounded border border-green-deep bg-green-deep px-3.5 py-3 text-center font-heading text-[0.9rem] font-bold text-white transition-colors hover:border-orange-brand hover:bg-orange-brand"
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
