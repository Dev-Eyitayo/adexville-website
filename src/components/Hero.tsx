import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroChicksImg from '../assets/images/hero-chicks-bg.webp';
import heroFarmHouseImg from '../assets/images/hero-farm-house.webp';
import { BUSINESS, getWhatsAppUrl } from '../data/adexvilleData';
import { EXPO_EASE } from './MotionPrimitives';

const HERO_SCENES = [
  {
    id: 'chicks',
    label: '01 / Day-Old Chicks',
    src: heroChicksImg,
    alt: 'Healthy day-old chicks on wood shavings inside a Nigerian commercial poultry brooding house with feeders and drinkers',
    width: 1600,
    height: 900,
  },
  {
    id: 'broiler-house',
    label: '02 / Commercial Broiler House',
    src: heroFarmHouseImg,
    alt: 'Spacious open-sided Nigerian commercial poultry house with healthy white broilers, hanging feeders and bell drinkers',
    width: 1344,
    height: 756,
  },
];

export const Hero: React.FC = () => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const chatUrl = getWhatsAppUrl(
    'Hello Adexville Agricultural Services, I would like to enquire about day-old chicks, poultry or farm supplies.'
  );

  return (
    <>
      <section
        ref={heroRef}
        id="home"
        className="relative flex min-h-[clamp(560px,78vh,710px)] items-center overflow-hidden bg-green-dark text-white"
      >
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute inset-0 scale-105"
          aria-hidden="true"
        >
          {HERO_SCENES.map((scene, idx) => {
            const isActive = idx === sceneIndex;
            return (
              <motion.img
                key={scene.id}
                src={scene.src}
                alt={scene.alt}
                width={scene.width}
                height={scene.height}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
                initial={false}
                animate={{
                  opacity: isActive ? 1 : idx === 0 ? 1 : 0,
                  scale: isActive ? 1.01 : 1.06,
                }}
                transition={{
                  opacity: { duration: 1.1, ease: 'easeInOut' },
                  scale: { duration: 6.5, ease: 'linear' },
                }}
                style={{ zIndex: isActive ? 2 : 1 }}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            );
          })}
        </motion.div>

        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,52,10,0.88)_0%,rgba(8,97,19,0.84)_65%,rgba(5,52,10,0.72)_100%)] md:bg-[linear-gradient(95deg,rgba(5,52,10,0.92)_0%,rgba(8,97,19,0.78)_48%,rgba(8,97,19,0.28)_100%)]"
          aria-hidden="true"
        />

        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="relative z-2 max-w-[740px] pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32">
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EXPO_EASE }}
              className="mb-5 text-[clamp(2.35rem,4.6vw,3.65rem)] leading-[1.1] font-bold text-white"
            >
              Day-Old Chicks, Poultry &amp; Farm Supplies
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EXPO_EASE }}
              className="mt-0 mb-8 max-w-[58ch] text-[clamp(1.08rem,1.4vw,1.22rem)] text-white/95"
            >
              Your source for quality poultry breeds, hatchery-sourced day-old birds, livestock
              feeds, farm equipment and agricultural supplies. Based in Ibadan, delivering across
              Nigeria.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EXPO_EASE }}
              className="mb-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded border-2 border-orange-brand bg-orange-brand px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:border-orange-hover hover:bg-orange-hover active:scale-[0.98]"
              >
                <span>Explore Our Products</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
              <a
                href={chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border-2 border-white bg-white/8 px-6 py-3.5 text-center font-heading text-[0.95rem] font-semibold text-white transition hover:bg-white hover:text-green-deep active:scale-[0.98]"
              >
                <i className="fa-solid fa-comments" aria-hidden="true" />
                <span>Speak With Us</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EXPO_EASE }}
              className="inline-flex items-center gap-2.5 border-t border-white/25 pt-5 text-[0.95rem] text-white/92"
            >
              <i className="fa-solid fa-location-dot text-orange-light" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </motion.div>
          </div>
        </div>

        <svg
          className="pointer-events-none absolute right-0 -bottom-[2px] left-0 z-3 block h-[clamp(32px,4.2vw,60px)] w-full"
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

      <div className="bg-green-deep text-white">
        <ul className="mx-auto my-0 grid w-full max-w-[1280px] list-none grid-cols-1 px-5 py-0 sm:px-8 lg:grid-cols-3 lg:px-10">
          <li className="flex items-center justify-start gap-3.5 border-b border-white/15 px-0 py-5 lg:justify-center lg:border-r lg:border-b-0 lg:px-6">
            <span
              className="inline-flex w-6 shrink-0 items-center justify-center text-xl text-orange-light"
              aria-hidden="true"
            >
              <i className="fa-solid fa-calendar-check" />
            </span>
            <div>
              <span className="block text-[0.82rem] text-white/82">
                Hatchery &amp; Delivery Days
              </span>
              <span className="font-heading text-[1.02rem] font-bold text-white">
                {BUSINESS.dispatchDays}
              </span>
            </div>
          </li>

          <li className="flex items-center justify-start gap-3.5 border-b border-white/15 px-0 py-5 lg:justify-center lg:border-r lg:border-b-0 lg:px-6">
            <span
              className="inline-flex w-6 shrink-0 items-center justify-center text-xl text-orange-light"
              aria-hidden="true"
            >
              <i className="fa-solid fa-kiwi-bird" />
            </span>
            <div>
              <span className="block text-[0.82rem] text-white/82">
                Multi-Hatchery Distribution
              </span>
              <span className="font-heading text-[1.02rem] font-bold text-white">
                9 Major Nigerian Hatcheries
              </span>
            </div>
          </li>

          <li className="flex items-center justify-start gap-3.5 px-0 py-5 lg:justify-center lg:px-6">
            <span
              className="inline-flex w-6 shrink-0 items-center justify-center text-xl text-orange-light"
              aria-hidden="true"
            >
              <i className="fa-solid fa-truck" />
            </span>
            <div>
              <span className="block text-[0.82rem] text-white/82">Order Fulfilment</span>
              <span className="font-heading text-[1.02rem] font-bold text-white">
                Ibadan Pickup &amp; Nationwide Delivery
              </span>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
};
