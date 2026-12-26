import { useEffect } from 'react';
import { TREATMENT_DETAILS, formatPrice, servicesBySlug, treatmentPath } from './treatments';

const BASE_URL = 'https://loftybeautyparlor.com';

const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Lofty Beauty Parlour | Facials & Beauty Care in Akkaraipattu',
    description: 'Facials, hair care, makeup and bridal services at Lofty Beauty Parlour in Akkaraipattu, Sri Lanka. See prices in LKR and book on WhatsApp.',
  },
  '/services': {
    title: 'Facials, Hair & Makeup Prices | Lofty Beauty Parlour Akkaraipattu',
    description: 'Full price list in LKR for facials, skin care, hair care, manicure, pedicure, makeup and bridal services at Lofty in Akkaraipattu.',
  },
  '/gallery': {
    title: 'Gallery | Lofty Beauty Parlour Akkaraipattu',
    description: 'Hair, makeup, threading and facial looks from Lofty Beauty Parlour in Akkaraipattu.',
  },
  '/about': {
    title: 'About Us | Lofty Beauty Parlour Akkaraipattu',
    description: 'Get to know Lofty, a friendly beauty parlour in Akkaraipattu, Sri Lanka.',
  },
  '/ai-consultant': {
    title: 'AI Skin Guide | Lofty Beauty Parlour',
    description: 'Ask a skincare question and get treatment suggestions from Lofty Beauty Parlour in Akkaraipattu.',
  },
  '/contact': {
    title: 'Contact & Opening Hours | Lofty Beauty Parlour Akkaraipattu',
    description: 'Call, WhatsApp or visit Lofty Beauty Parlour at 73/2 AVV Road, Akkaraipattu 19, Sri Lanka.',
  },
  '/booking': {
    title: 'Book an Appointment | Lofty Beauty Parlour Akkaraipattu',
    description: 'Choose your treatments, date and time, then send your booking to Lofty Beauty Parlour on WhatsApp.',
  },
};

servicesBySlug(Object.keys(TREATMENT_DETAILS)).forEach((service) => {
  PAGE_META[treatmentPath(service)] = {
    title: `${service.title} in Akkaraipattu | ${formatPrice(service.price)} | Lofty`,
    description: `${TREATMENT_DETAILS[service.slug!].intro} ${formatPrice(service.price)}, ${service.duration}.`,
  };
});

function headTag(selector: string, tag: 'meta' | 'link', attrs: Record<string, string>) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(tag);
    document.head.appendChild(element);
  }
  Object.entries(attrs).forEach(([name, value]) => element!.setAttribute(name, value));
}

// Gives each page its own title, description and canonical address for Google.
export function usePageMeta(pathname: string) {
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const meta = PAGE_META[path];
    if (!meta) return;
    document.title = meta.title;
    headTag('meta[name="description"]', 'meta', { name: 'description', content: meta.description });
    headTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: BASE_URL + path });
  }, [pathname]);
}
