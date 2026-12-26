import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, X } from 'lucide-react';
import { MaterialName } from '../components/Material';
import PageHero from '../components/PageHero';
import { SERVICES } from '../constants';
import { BUTTON, PAGE } from '../styles';
import { formatPrice, hasTreatmentPage, treatmentPath } from '../treatments';
import { Service, ServiceCategory } from '../types';

const imageFor = (slug: string) => `/images/new_services/${slug}-lofty-beauty-parlor-akkaraipattu.webp`;
const CATEGORIES: { name: ServiceCategory; label: string; material: MaterialName; image: string }[] = [
  { name: ServiceCategory.SKIN, label: 'Skin care', material: 'gold', image: imageFor('gold-facial') },
  { name: ServiceCategory.HAIR, label: 'Hair', material: 'clay', image: imageFor('hair-coloring') },
  { name: ServiceCategory.HAND_FOOT, label: 'Hands, feet', material: 'pearl', image: imageFor('manicure') },
  { name: ServiceCategory.MAKEUP, label: 'Makeup', material: 'clay', image: imageFor('wedding-makeup') },
  { name: ServiceCategory.BRIDAL, label: 'Bridal', material: 'silver', image: imageFor('customised-bouquet') },
  { name: ServiceCategory.MARAVA, label: 'Marava', material: 'water', image: imageFor('marava-box-making') },
];

const ServiceRow: React.FC<{ service: Service; open: boolean; onToggle: () => void }> = ({ service, open, onToggle }) => (
  <li className="border-b border-[#2d1b10]/20">
    <button onClick={onToggle} aria-expanded={open} className="group w-full flex items-center gap-4 md:gap-7 py-4 md:py-5 text-left">
      <img src={service.image} alt="" loading="lazy" decoding="async" className={`w-14 h-[4.6rem] md:w-20 md:h-[6.6rem] rounded-[50%] object-cover shrink-0 transition duration-500 ${open ? 'scale-0 -mr-14 md:-mr-24' : 'group-hover:scale-110'}`} />
      <span className="flex-1 min-w-0 md:flex md:items-baseline md:justify-between md:gap-8">
        <span className="block font-serif text-[1.45rem] md:text-4xl leading-tight">{service.title}</span>
        <span className="block mt-1 md:mt-0 text-base md:text-xl shrink-0">
          <span className="font-semibold">{formatPrice(service.price)}</span>
          {service.duration !== '-' && <span className="text-[#5c4a3e]">, {service.duration}</span>}
        </span>
      </span>
      <Plus size={24} className={`shrink-0 transition-transform duration-500 ${open ? 'rotate-45' : ''}`} />
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
          <div className="pb-8 grid md:grid-cols-[18rem_1fr] gap-6 md:gap-12 md:items-center">
            <motion.img
              src={service.image}
              alt={service.altText || service.title}
              initial={{ clipPath: 'ellipse(10% 40% at 50% 50%)' }}
              animate={{ clipPath: 'ellipse(50% 50% at 50% 50%)' }}
              transition={{ duration: 0.8, ease: [0.7, 0, 0.15, 1] }}
              className="w-52 md:w-full mx-auto aspect-[3/4] object-cover"
            />
            <div>
              <p className="text-lg md:text-xl leading-relaxed text-[#5c4a3e] max-w-lg">{service.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/booking" state={{ serviceId: service.id }} className={BUTTON.dark}>Book this</Link>
                {hasTreatmentPage(service) && <Link to={treatmentPath(service)} className={BUTTON.outline}>What to expect</Link>}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </li>
);

const Services: React.FC = () => {
  const linked = (useLocation().state as { category?: ServiceCategory } | null)?.category;
  const [category, setCategory] = useState<ServiceCategory>(linked ?? ServiceCategory.SKIN);
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const term = search.trim().toLowerCase();
  const results = useMemo(
    () => SERVICES.filter((s) => (term ? `${s.title} ${s.description} ${s.category}`.toLowerCase().includes(term) : s.category === category)),
    [category, term]
  );
  const current = CATEGORIES.find((c) => c.name === category)!;

  return (
    <div className="bg-[#f6f3f1] text-[#2d1b10]">
      <PageHero material={current.material} title={['Services', 'and prices']}>
        <div className="mt-9 -mx-6 md:-mx-3 px-6 md:px-3 flex gap-4 md:gap-7 overflow-x-auto no-scrollbar snap-x scroll-px-6 py-2">
          {CATEGORIES.map((c) => {
            const active = !term && c.name === category;
            return (
              <button
                key={c.name}
                onClick={() => {
                  setCategory(c.name);
                  setSearch('');
                  setOpenId(null);
                }}
                aria-pressed={active}
                className="shrink-0 snap-start w-[5.4rem] md:w-28 text-center active:scale-95 transition-transform"
              >
                <span className={`block aspect-[3/4] rounded-[50%] overflow-hidden transition duration-500 ${active ? 'ring-2 ring-white ring-offset-4 ring-offset-black/40' : 'opacity-75 hover:opacity-100 scale-[0.94]'}`}>
                  <img src={c.image} alt="" className="w-full h-full object-cover" />
                </span>
                <span className={`block mt-4 text-base ${active ? 'font-semibold' : 'text-white/85'}`}>{c.label}</span>
              </button>
            );
          })}
        </div>
      </PageHero>

      <section className={`${PAGE} py-10 md:py-20`}>
        <div className="relative">
          <Search size={20} className="absolute left-0 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search all services"
            placeholder="Search all services"
            className="w-full bg-transparent border-b border-[#2d1b10] pl-9 pr-12 py-4 text-lg md:text-2xl outline-none placeholder:text-[#5c4a3e] [&::-webkit-search-cancel-button]:hidden"
          />
          {search && <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute right-0 top-1/2 -translate-y-1/2 p-3"><X size={20} /></button>}
        </div>

        {results.length > 0 ? (
          <motion.ul key={term ? 'search' : category} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="min-h-[60svh]">
            {results.map((service) => (
              <ServiceRow key={service.id} service={service} open={openId === service.id} onToggle={() => setOpenId(openId === service.id ? null : service.id)} />
            ))}
          </motion.ul>
        ) : (
          <div className="py-20 min-h-[60svh]">
            <p className="font-serif text-3xl md:text-5xl">Nothing matches "{search}"</p>
            <button onClick={() => setSearch('')} className={`mt-8 ${BUTTON.dark}`}>Show {current.label.toLowerCase()}</button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Services;
