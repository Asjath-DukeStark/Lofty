import { SERVICES } from './constants';
import type { MaterialName } from './components/Material';
import { Service } from './types';

export interface TreatmentDetails {
  intro: string;
  goodFor: string[];
  steps: string[];
  /** Shown under "Before you book". */
  note?: string;
}

const SENSITIVE_NOTE = 'Tell us about allergies, very sensitive skin, or any skin medicine or cream you are using.';
const ELECTRICAL_NOTE = 'This treatment uses a mild electrical current. It is not suitable if you are pregnant, have epilepsy or a heart condition, or have a pacemaker or metal implants.';

// Pages exist for these slugs only. When you add one, add it to vercel.json too,
// then run `node generate_sitemap.js`.
export const TREATMENT_DETAILS: Record<string, TreatmentDetails> = {
  'clean-up': {
    intro: 'A quick deep cleanse for days when your skin feels dull, oily or tired. A good first treatment if you have never had a facial.',
    goodFor: ['A quick refresh', 'Oily or congested skin', 'First-time visitors'],
    steps: ['Cleanse', 'Gentle scrub', 'Care for blocked pores', 'Mask and moisturiser'],
    note: SENSITIVE_NOTE,
  },
  'normal-facial': {
    intro: 'Our classic facial for regular skin care. It cleans, softens and relaxes, and leaves your skin looking fresh.',
    goodFor: ['Regular skin care', 'Most skin types', 'A relaxing break'],
    steps: ['Cleanse', 'Gentle scrub', 'Face massage', 'Mask and moisturiser'],
    note: SENSITIVE_NOTE,
  },
  'whitening-facial': {
    intro: 'A facial for skin that looks dull or tired, for a brighter, even-looking glow.',
    goodFor: ['Dull-looking skin', 'Uneven-looking tone', 'A fresh look before an event'],
    steps: ['Cleanse', 'Gentle scrub', 'Face massage', 'Brightening mask', 'Moisturiser'],
    note: SENSITIVE_NOTE,
  },
  'high-frequency-special-facial': {
    intro: 'A facial that adds a high-frequency device, which passes a mild current over the skin, to leave it feeling clean and refreshed.',
    goodFor: ['Oily or congested skin', 'Skin that needs a deeper clean', 'Tired-looking skin'],
    steps: ['Cleanse', 'Gentle scrub', 'High-frequency care', 'Mask and moisturiser'],
    note: ELECTRICAL_NOTE,
  },
  'gold-facial': {
    intro: 'A longer, more relaxing facial with a gold mask. A lovely choice before weddings, Eid and other special days.',
    goodFor: ['Special occasions', 'Dull or dry-looking skin', 'A full 90 minutes to relax'],
    steps: ['Cleanse', 'Gentle scrub', 'Gold cream massage', 'Gold mask', 'Moisturiser'],
    note: SENSITIVE_NOTE,
  },
  'pearl-facial': {
    intro: 'A relaxing 90-minute facial with a pearl mask, for a soft, luminous look.',
    goodFor: ['Special occasions', 'Dull-looking skin', 'A soft, glowing finish'],
    steps: ['Cleanse', 'Gentle scrub', 'Pearl cream massage', 'Pearl mask', 'Moisturiser'],
    note: SENSITIVE_NOTE,
  },
  'silver-facial': {
    intro: 'A cooling 90-minute facial with a silver mask that leaves skin feeling clean, calm and fresh.',
    goodFor: ['Oily or combination skin', 'Skin that feels hot or tired', 'A deep, relaxing clean'],
    steps: ['Cleanse', 'Gentle scrub', 'Silver cream massage', 'Silver mask', 'Moisturiser'],
    note: SENSITIVE_NOTE,
  },
  'hydra-facial': {
    intro: 'Our most complete facial. A machine cleans, exfoliates and hydrates the skin in one two-hour visit.',
    goodFor: ['Dry or dehydrated skin', 'Blocked pores', 'A full skin refresh'],
    steps: ['Cleanse', 'Machine exfoliation', 'Pore cleaning', 'Hydrating serum', 'Moisturiser'],
    note: SENSITIVE_NOTE,
  },
  'pimple-treatment': {
    intro: 'Gentle care for skin with pimples. It cleans the skin and helps it feel calmer. Results differ from person to person.',
    goodFor: ['Skin with pimples', 'Oily skin', 'Skin that feels irritated'],
    steps: ['Skin check', 'Gentle cleanse', 'Care for the affected areas', 'Calming mask'],
    note: 'For painful, severe or long-lasting acne, please see a doctor first. Tell us about any acne medicine or cream you are using.',
  },
  'acne-treatment-high-frequency': {
    intro: 'Care for acne-prone skin that adds a high-frequency device. Results differ from person to person, and we will talk through what is realistic for you.',
    goodFor: ['Acne-prone skin', 'Oily or congested skin'],
    steps: ['Skin check', 'Gentle cleanse', 'High-frequency care', 'Calming mask'],
    note: `${ELECTRICAL_NOTE} For painful or severe acne, please see a doctor first.`,
  },
  'pigmentation-treatment': {
    intro: 'Care for skin with uneven-looking colour, to help it look brighter and more even. Results differ from person to person.',
    goodFor: ['Uneven-looking tone', 'The look of dark patches'],
    steps: ['Skin check', 'Cleanse', 'Treatment for the areas you choose', 'Mask and moisturiser'],
    note: `${SENSITIVE_NOTE} If a patch is new or changing, please see a doctor first.`,
  },
  'dark-spot-removal': {
    intro: 'A short treatment that focuses on the look of dark spots. Results differ from person to person.',
    goodFor: ['The look of dark spots', 'Marks left after pimples', 'A short visit'],
    steps: ['Skin check', 'Cleanse', 'Care for the spots', 'Moisturiser'],
    note: `${SENSITIVE_NOTE} If a spot is new or changing, please see a doctor first.`,
  },
  'galvanic-treatment': {
    intro: 'A treatment that uses a mild galvanic current with skin products, to leave skin feeling soft and hydrated.',
    goodFor: ['Dry or tired-looking skin', 'Skin that needs extra moisture'],
    steps: ['Cleanse', 'Product applied', 'Galvanic care', 'Moisturiser'],
    note: ELECTRICAL_NOTE,
  },
};

/** Background material and photo crop for each treatment page. */
export const TREATMENT_LOOK: Record<string, { material: MaterialName; position: string }> = {
  'clean-up': { material: 'clay', position: '50% 45%' },
  'normal-facial': { material: 'gold', position: '60% 55%' },
  'whitening-facial': { material: 'pearl', position: '50% 55%' },
  'high-frequency-special-facial': { material: 'clay', position: '50% 40%' },
  'gold-facial': { material: 'gold', position: '42% 50%' },
  'pearl-facial': { material: 'pearl', position: '45% 50%' },
  'silver-facial': { material: 'silver', position: '58% 50%' },
  'hydra-facial': { material: 'water', position: '48% 60%' },
  'pimple-treatment': { material: 'clay', position: '30% 55%' },
  'acne-treatment-high-frequency': { material: 'clay', position: '60% 50%' },
  'pigmentation-treatment': { material: 'clay', position: '55% 50%' },
  'dark-spot-removal': { material: 'pearl', position: '70% 50%' },
  'galvanic-treatment': { material: 'water', position: '35% 50%' },
};

export const hasTreatmentPage = (service: Service) => !!service.slug && service.slug in TREATMENT_DETAILS;

export const treatmentPath = (service: Service) => `/treatments/${service.slug}`;

export const servicesBySlug = (slugs: string[]) =>
  slugs.map((slug) => SERVICES.find((s) => s.slug === slug)).filter((s): s is Service => !!s);

/** "LKR 14000" -> "LKR 14,000" */
export const formatPrice = (price: string) => price.replace(/\d{4,}/g, (n) => Number(n).toLocaleString('en-US'));
