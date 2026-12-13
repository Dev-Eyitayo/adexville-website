export const BUSINESS = {
  name: 'Adexville Agricultural Services',
  instagramHandle: '@adexville_farm',
  instagramUrl: 'https://www.instagram.com/adexville_farm/',
  facebookUrl: 'https://web.facebook.com/profile.php?id=100063699963999',
  address: 'Obasanjo Farm, Oluyole Industrial Estate, Ring Road, Ibadan, Oyo State, Nigeria.',
  shortLocation: 'Obasanjo Farm, Oluyole Industrial Estate, Ring Road, Ibadan',
  phones: [
    { display: '+234 703 186 9101', raw: '2347031869101', tel: '+2347031869101' },
    { display: '+234 812 900 7420', raw: '2348129007420', tel: '+2348129007420' },
  ],
  email: 'adexville730@gmail.com',
  dispatchDays: 'MONDAY · THURSDAY · SATURDAY',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Obasanjo+Farm+Oluyole+Industrial+Estate+Ring+Road+Ibadan+Nigeria',
};

export function getWhatsAppUrl(message: string, phoneIndex: 0 | 1 = 0): string {
  const phone = BUSINESS.phones[phoneIndex].raw;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const DAY_OLD_BREEDS = [
  { name: 'Broilers', note: 'Fast-growing commercial meat birds' },
  { name: 'Layers', note: 'Commercial egg-laying stock' },
  { name: 'Noilers', note: 'Hardy dual-purpose meat & egg birds' },
  { name: 'Pullets', note: 'Young female layer stock' },
  { name: 'White Cockerels', note: 'Economical male birds for meat & market' },
  { name: 'Black Cockerels', note: 'Resilient cockerels for semi-intensive farms' },
];

export const SPECIALTY_POULTRY = [
  'Local Turkeys',
  'Imported Turkeys',
  'Brahma Chickens',
  'Ducklings',
  'Geese',
  'Quail',
  'Guinea Fowl',
];

export const FARM_INPUTS_LIST = [
  {
    icon: 'fa-solid fa-wheat-awn',
    name: 'Poultry Feeds',
    detail: 'Starter, grower, finisher and layer rations for commercial and smallholder flocks.',
  },
  {
    icon: 'fa-solid fa-boxes-stacked',
    name: 'Livestock Feeds',
    detail: 'Balanced feeds supporting broader livestock and aquaculture operations.',
  },
  {
    icon: 'fa-solid fa-temperature-high',
    name: 'Brooding Equipment',
    detail: 'Heat sources, brooding guards and early-stage chick care essentials.',
  },
  {
    icon: 'fa-solid fa-faucet-drip',
    name: 'Poultry Feeders & Drinkers',
    detail: 'Chick tray feeders, hanging tube feeders, fountain drinkers and bell drinkers.',
  },
  {
    icon: 'fa-solid fa-tractor',
    name: 'Other Agricultural Equipment',
    detail: 'Practical day-to-day poultry house tools and farm operational hardware.',
  },
];

export const FARM_PRODUCE_LIST = [
  {
    icon: 'fa-solid fa-kiwi-bird',
    name: 'Point-of-Lay Pullets',
    detail: 'Ready-to-lay pullets for farmers starting or expanding egg production.',
  },
  {
    icon: 'fa-solid fa-egg',
    name: 'Farm-Fresh Eggs',
    detail: 'Clean, graded table eggs in trays for households, vendors and wholesale buyers.',
  },
  {
    icon: 'fa-solid fa-drumstick-bite',
    name: 'Mature Chickens',
    detail: 'Well-finished live broilers, spent layers and cockerels ready for market.',
  },
  {
    icon: 'fa-solid fa-fish',
    name: 'Fisheries',
    detail: 'Fish stock and aquaculture support inputs for Nigerian pond operators.',
  },
  {
    icon: 'fa-solid fa-seedling',
    name: 'Crop Production Inputs',
    detail: 'Agricultural inputs supporting mixed crop-and-livestock farm operations.',
  },
];

import chiLogo from '../assets/logos/chi.webp';
import agritedLogo from '../assets/logos/agrited.webp';
import amoLogo from '../assets/logos/amo.webp';
import zartechLogo from '../assets/logos/zartech.webp';
import supremeLogo from '../assets/logos/supreme.webp';
import sayedLogo from '../assets/logos/sayed.webp';
import yammfyLogo from '../assets/logos/yammfy.webp';

export const HATCHERY_PARTNERS: { name: string; logo?: string; showName?: boolean }[] = [
  { name: 'CHI Farms', logo: chiLogo },
  { name: 'Agrited', logo: agritedLogo },
  { name: 'Amo Farm', logo: amoLogo, showName: true },
  { name: 'Zartech', logo: zartechLogo, showName: true },
  { name: 'Supreme', logo: supremeLogo, showName: true },
  { name: 'Sayed Farms', logo: sayedLogo },
  { name: 'Yammfy Farms', logo: yammfyLogo },
  { name: 'Findan' },
  { name: 'Nastech' },
];

export const CORE_SERVICES = [
  'Day-old bird sales',
  'Point-of-lay pullets supply',
  'Egg supply',
  'Poultry equipment sales',
  'Farm management',
  'Egg production',
  'Livestock supply',
  'Crop production',
  'Feeds',
  'Farm equipment',
];

export const ADVISORY_SERVICES = [
  {
    title: 'Farm Management',
    description:
      'Practical guidance on organising farm routines, feeding programmes, record keeping and flock performance.',
  },
  {
    title: 'Biosecurity Guidance',
    description:
      'Sanitation protocols, footbath routines and housing hygiene measures to reduce disease risks on your farm.',
  },
  {
    title: 'Poultry Farm Setup Advisory',
    description:
      'Advisory support for individuals and commercial operators establishing new poultry houses and stocking plans.',
  },
];

export const ORDERING_STEPS = [
  {
    num: '1',
    title: 'Confirm Available Hatchery Stock',
    desc: 'Contact Adexville to confirm available breeds, preferred hatcheries and upcoming delivery schedules.',
  },
  {
    num: '2',
    title: 'Pre-Book Your Preferred Birds',
    desc: 'Reserve your day-old chicks, point-of-lay pullets, feeds or equipment ahead of our scheduled dispatch days.',
  },
  {
    num: '3',
    title: 'Pickup or Nationwide Delivery',
    desc: 'Collect your order at Obasanjo Farm, Oluyole Industrial Estate, Ring Road, Ibadan, or arrange delivery anywhere in Nigeria.',
  },
];
