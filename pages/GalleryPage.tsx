import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Material from '../components/Material';
import PageHero from '../components/PageHero';
import { PAGE } from '../styles';

const GALLERY_IMAGES = [
    {
        src: '/images/gallery/aesthetic-makeup-beauty-portfolio.webp',
        width: 736,
        height: 1104,
        alt: 'Professional Makeup & Beauty Portfolio - Lofty Beauty Parlor',
        title: 'Makeup Artistry',
        category: 'Makeup'
    },
    {
        src: '/images/gallery/eyebrow-threading-artist-studio.webp',
        width: 735,
        height: 1103,
        alt: 'Eyebrow Threading & Shaping - Precision Brow Art',
        title: 'Precision Brows',
        category: 'Threading'
    },
    {
        src: '/images/gallery/hair-salon-styling-session.webp',
        width: 736,
        height: 1102,
        alt: 'Advanced Hair Styling & Personal Branding',
        title: 'Hair Styling',
        category: 'Hair'
    },
    {
        src: '/images/gallery/professional-threading-service.webp',
        width: 736,
        height: 1102,
        alt: 'Expert Threading Techniques',
        title: 'Threading Expert',
        category: 'Threading'
    },
    {
        src: '/images/gallery/lofty-beauty-parlor-interior-1.webp',
        width: 736,
        height: 1104,
        alt: 'Lofty Beauty Parlor - Elegant Interior & Ambiance',
        title: 'Main Salon',
        category: 'Interior'
    },
    {
        src: '/images/gallery/lofty-beauty-parlor-interior-2.webp',
        width: 621,
        height: 1200,
        alt: 'Relaxing Facial Treatment Room',
        title: 'Treatment Room',
        category: 'Interior'
    },
    {
        src: '/images/gallery/lofty-beauty-facial-treatment.webp',
        width: 736,
        height: 1308,
        alt: 'Rejuvenating Facial Treatments',
        title: 'Facial Therapy',
        category: 'Skin Care'
    },
    {
        src: '/images/gallery/lofty-beauty-hair-treatment.webp',
        width: 736,
        height: 1106,
        alt: 'Keratin & Deep Conditioning Hair Treatments',
        title: 'Hair Care',
        category: 'Hair'
    },
];

/** Full-screen photos. Swipe or scroll sideways to move between them. */
const Viewer: React.FC<{ start: number; onClose: () => void }> = ({ start, onClose }) => {
  const track = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const el = track.current!;
    el.scrollLeft = el.clientWidth * start;
    closeButton.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') el.scrollBy({ left: el.clientWidth, behavior: 'smooth' });
      if (event.key === 'ArrowLeft') el.scrollBy({ left: -el.clientWidth, behavior: 'smooth' });
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, []);

  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Photos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-[200] bg-[#2a1505] text-white">
      <div className="absolute inset-0 opacity-60"><Material name="gold" /></div>
      <div ref={track} className="relative h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
        {GALLERY_IMAGES.map((image) => (
          <figure key={image.src} className="shrink-0 w-full h-full snap-center snap-always flex flex-col items-center justify-center gap-5 px-6 py-16">
            <img src={image.src} alt={image.alt} className="min-h-0 max-h-[74svh] max-w-full rounded-3xl object-contain" />
            <figcaption className="font-medium text-3xl">{image.title}</figcaption>
          </figure>
        ))}
      </div>
      <button ref={closeButton} onClick={onClose} aria-label="Close photos" className="absolute top-5 right-5 w-14 h-14 rounded-full bg-white text-[#2d1b10] flex items-center justify-center active:scale-90 transition-transform"><X size={24} /></button>
    </motion.div>
  );
};

const Gallery: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="bg-[#f6f3f1] text-[#2d1b10]">
      <PageHero material="clay" title={['Gallery']} intro="Tap a photo to see it larger, then swipe through." />
      <div className={`${PAGE} py-10 md:py-24 columns-2 lg:columns-3 gap-3 md:gap-8`}>
        {GALLERY_IMAGES.map((image, index) => (
          <motion.button
            key={image.src}
            onClick={() => setOpen(index)}
            aria-label={`Open photo: ${image.title}`}
            initial={{ opacity: 0, y: 50, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group block w-full mb-3 md:mb-8 break-inside-avoid rounded-2xl md:rounded-3xl overflow-hidden"
          >
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="w-full h-auto transition-transform duration-1000 group-hover:scale-105" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>{open !== null && <Viewer start={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
};

export default Gallery;
