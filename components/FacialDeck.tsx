import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, MotionValue, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MATERIALS } from './Material';
import { Service } from '../types';
import { TREATMENT_LOOK, formatPrice, treatmentPath } from '../treatments';

const DeckPhoto: React.FC<{ service: Service; index: number; position: MotionValue<number> }> = ({ service, index, position }) => {
  const offset = useTransform(position, (p) => Math.max(-1, Math.min(1, index - p)));
  const scale = useTransform(offset, [-1, 0, 1], [0.72, 1, 0.72]);
  const rotate = useTransform(offset, [-1, 0, 1], [-14, 0, 14]);
  const slide = useTransform(offset, [-1, 0, 1], ['16%', '0%', '-16%']);
  return (
    <motion.div style={{ scale, rotate }} className="relative w-full aspect-[3/4] rounded-[50%] overflow-hidden">
      <motion.img
        src={service.image}
        alt={service.altText || service.title}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ x: slide, scale: 1.3, objectPosition: TREATMENT_LOOK[service.slug!].position }}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
};

interface FacialDeckProps {
  services: Service[];
  lines: Record<string, string>;
  onChange: (service: Service) => void;
}

/** Phones: swipe the photos, or tap a colour, to move between the facials. */
const FacialDeck: React.FC<FacialDeckProps> = ({ services, lines, onChange }) => {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollXProgress } = useScroll({ container: track });
  const position = useTransform(scrollXProgress, (p) => p * (services.length - 1));

  useMotionValueEvent(position, 'change', (p) => {
    const next = Math.round(p);
    if (next === index) return;
    setIndex(next);
    onChange(services[next]);
  });

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * i) / (services.length - 1), behavior: reduced ? 'auto' : 'smooth' });
  };

  const active = services[index];
  return (
    <motion.section
      aria-label="Featured facials"
      onViewportEnter={() => onChange(services[index])}
      viewport={{ amount: 0.5 }}
      className="md:hidden relative min-h-[100svh] flex flex-col justify-center pt-24 pb-28"
    >
      <div ref={track} className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar px-[22vw] py-3">
        {services.map((service, i) => (
          <div key={service.id} className="shrink-0 w-[56vw] max-w-[34svh] snap-center" style={{ marginInline: 'max(0px, calc((56vw - 34svh) / 2))' }}>
            <DeckPhoto service={service} index={i} position={position} />
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-1">
        {services.map((service, i) => {
          const { shadow, body, light } = MATERIALS[TREATMENT_LOOK[service.slug!].material];
          const rgb = (c: number[]) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`;
          return (
            <button key={service.id} onClick={() => goTo(i)} aria-label={`Show the ${service.title}`} aria-current={i === index} className="p-2">
              <span
                className={`block w-9 h-9 rounded-full transition duration-300 ${i === index ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent scale-110' : 'opacity-75 scale-90'}`}
                style={{ background: `radial-gradient(circle at 32% 28%, ${rgb(light)}, ${rgb(body)} 48%, ${rgb(shadow)})` }}
              />
            </button>
          );
        })}
      </div>

      <div className="px-6 mt-4 min-h-[15.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}>
            <h2 className="font-medium text-[clamp(2.4rem,11.5vw,3.2rem)] leading-none tracking-[-0.03em]">{active.title}</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/90">{lines[active.slug!]}</p>
            <div className="mt-5 flex items-center justify-between gap-6">
              <p className="text-lg"><span className="font-semibold">{formatPrice(active.price)}</span><span className="text-white/80">, {active.duration}</span></p>
              <Link to={treatmentPath(active)} aria-label={`See the ${active.title}`} className="inline-flex items-center gap-3 text-lg font-semibold active:scale-95 transition-transform">
                See it <span className="w-12 h-12 rounded-full bg-white text-[#2d1b10] flex items-center justify-center"><ArrowRight size={20} /></span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default FacialDeck;
