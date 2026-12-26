import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import FacialDeck from '../components/FacialDeck';
import Material, { MaterialName } from '../components/Material';
import Mirror from '../components/Mirror';
import RiseText from '../components/RiseText';
import WhatsAppLink from '../components/WhatsAppLink';
import { BUTTON, HEADING } from '../styles';
import { Service, ServiceCategory } from '../types';
import { TREATMENT_DETAILS, TREATMENT_LOOK, formatPrice, servicesBySlug, treatmentPath } from '../treatments';

const FEATURED = servicesBySlug(['gold-facial', 'pearl-facial', 'silver-facial', 'hydra-facial']);
const FEATURED_LINES: Record<string, string> = {
  'gold-facial': 'Ninety slow minutes under a gold mask, before a wedding, Eid or any day that matters.',
  'pearl-facial': 'A pearl mask and a long massage, for a soft, luminous look.',
  'silver-facial': 'Cool, clean and calm. A silver mask for skin that feels hot or tired.',
  'hydra-facial': 'Two hours of cleaning, exfoliating and hydrating. Our most complete facial.',
};
const PRICE_LIST = servicesBySlug(Object.keys(TREATMENT_DETAILS));

const imageFor = (slug: string) => `/images/new_services/${slug}-lofty-beauty-parlor-akkaraipattu.webp`;
const OTHER_SERVICES = [
  { category: ServiceCategory.HAIR, text: 'Cuts, colouring, hair spa and straightening', image: imageFor('hair-spa') },
  { category: ServiceCategory.HAND_FOOT, text: 'Manicure and pedicure', image: imageFor('manicure') },
  { category: ServiceCategory.MAKEUP, text: 'Parties, Mehndi and weddings', image: imageFor('wedding-makeup') },
  { category: ServiceCategory.BRIDAL, text: 'Dress rental, saree draping and bouquets', image: imageFor('saree-wearing-7-methods') },
];

const FeaturedPanel: React.FC<{ service: Service; flipped: boolean; onEnter: () => void }> = ({ service, flipped, onEnter }) => {
  const look = TREATMENT_LOOK[service.slug!];
  const [first, ...rest] = service.title.split(' ');
  return (
    <motion.section
      onViewportEnter={onEnter}
      viewport={{ amount: 0.5 }}
      className="hidden md:flex relative min-h-[100svh] items-center"
    >
      <div className={`w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-28 lg:pt-28 lg:pb-12 flex flex-col items-center gap-7 md:gap-16 md:justify-between ${flipped ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
        <Mirror src={service.image} alt={service.altText || service.title} position={look.position} shape="oval" className="h-[36svh] [@media(max-height:700px)]:max-md:h-[25svh] md:h-[70svh] md:order-2 shrink-0" />
        <div className="w-full md:max-w-xl">
          <h2 className="font-medium text-[clamp(3rem,7.6vw,6.8rem)] leading-none tracking-[-0.035em]">
            <RiseText lines={[first, rest.join(' ')]} />
          </h2>
          <p className="mt-5 text-lg md:text-xl leading-relaxed text-white/90 max-w-md">{FEATURED_LINES[service.slug!]}</p>
          <div className="mt-6 flex items-center justify-between md:justify-start gap-8">
            <p className="text-lg">
              <span className="font-semibold">{formatPrice(service.price)}</span>
              <span className="text-white/80">, {service.duration}</span>
            </p>
            <Link to={treatmentPath(service)} aria-label={`See the ${service.title}`} className="group inline-flex items-center gap-3 text-lg font-semibold">
              See it
              <span className="w-12 h-12 rounded-full bg-white text-[#2d1b10] flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1.5"><ArrowRight size={20} /></span>
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const PriceList: React.FC = () => {
  const [active, setActive] = useState<Service | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 });

  return (
    <section className="bg-[#f6f3f1] text-[#2d1b10] py-20 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className={HEADING}><RiseText lines={['Every facial,', 'every price']} /></h2>
        <ul
          className="mt-10 md:mt-16 border-t border-[#2d1b10]/20"
          onPointerMove={(event) => {
            x.set(event.clientX);
            y.set(event.clientY);
          }}
          onPointerLeave={() => setActive(null)}
        >
          {PRICE_LIST.map((service) => (
            <motion.li key={service.id} initial="rest" whileInView="near" viewport={{ margin: '-42% 0px -42% 0px' }} className="border-b border-[#2d1b10]/20">
              <Link
                to={treatmentPath(service)}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(service)}
                className="group flex items-center gap-4 py-4 md:py-6 active:scale-[0.98] transition-transform"
              >
                <motion.span variants={{ rest: { width: 56, height: 74 }, near: { width: 96, height: 126 } }} transition={{ type: 'spring', stiffness: 220, damping: 24 }} className="md:hidden shrink-0 rounded-[50%] overflow-hidden">
                  <img src={service.image} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </motion.span>
                <span className="flex-1 min-w-0 md:flex md:items-baseline md:justify-between md:gap-8">
                  <span className="block font-medium text-[1.3rem] md:text-4xl leading-tight transition-transform duration-500 ease-out md:group-hover:translate-x-5">{service.title}</span>
                  <span className="block mt-1 md:mt-0 text-base md:text-xl shrink-0">
                    <span className="font-semibold">{formatPrice(service.price)}</span>
                    <span className="text-[#5c4a3e]">, {service.duration}</span>
                  </span>
                </span>
                <ArrowUpRight size={22} className="shrink-0 transition-transform duration-500 md:group-hover:rotate-45" />
              </Link>
            </motion.li>
          ))}
        </ul>
        <p className="mt-8 text-lg text-[#5c4a3e]">Not sure what suits your skin? Skin care advice is free, so ask us first.</p>
      </div>
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:block fixed left-0 top-0 z-30 w-56 h-72 -ml-28 -mt-36 pointer-events-none"
      >
        {active && <img src={active.image} alt="" className="w-full h-full object-cover rounded-[50%] shadow-2xl" />}
      </motion.div>
    </section>
  );
};

const bubble = {
  hidden: { opacity: 0, y: 24, scale: 0.9 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 260, damping: 22 } },
};

const BookingChat: React.FC = () => (
  <section className="bg-[#e9e1dc] text-[#2d1b10] py-20 md:py-36 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
      <div>
        <h2 className={HEADING}><RiseText lines={['Booked in', 'one message']} /></h2>
        <p className="mt-6 text-lg md:text-xl leading-relaxed text-[#5c4a3e] max-w-md">
          Choose your treatment, day and name. We write the WhatsApp message for you, and you press send.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link to="/booking" className={BUTTON.dark}>Book a facial</Link>
          <WhatsAppLink message="Hello Lofty, I'd like to ask about facials.">Ask on WhatsApp</WhatsAppLink>
        </div>
      </div>
      <figure>
        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ staggerChildren: 0.9, delayChildren: 0.2 }}
          className="flex flex-col gap-3 text-lg leading-snug"
        >
          <motion.p variants={bubble} style={{ originX: 1, originY: 1 }} className="self-end max-w-[85%] bg-[#d5f5cf] rounded-[1.6rem] rounded-br-md px-6 py-4">
            Hello Lofty Beauty! I'd like to book a Gold Facial.
          </motion.p>
          <motion.p variants={bubble} style={{ originX: 1, originY: 1 }} className="self-end max-w-[85%] bg-[#d5f5cf] rounded-[1.6rem] rounded-br-md px-6 py-4">
            Saturday morning, please.
          </motion.p>
          <motion.p variants={bubble} style={{ originX: 0, originY: 1 }} className="self-start max-w-[85%] bg-white rounded-[1.6rem] rounded-bl-md px-6 py-4">
            Thank you! Is 10:30 good for you?
          </motion.p>
        </motion.div>
        <figcaption className="mt-5 text-sm text-[#5c4a3e]">Example chat</figcaption>
      </figure>
    </div>
  </section>
);

const Home: React.FC = () => {
  const [scene, setScene] = useState<{ material: MaterialName; textRight: boolean }>({ material: 'gold', textRight: false });

  return (
    <div>
      {/* The material stays in place while the panels scroll over it, and changes with each facial. */}
      <div className="relative bg-[#2a1505] text-white">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-[100svh]">
            <Material name={scene.material} />
            {/* Shade behind the text, on the side where it sits. */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent md:hidden" />
            <div className={`absolute inset-0 hidden md:block bg-gradient-to-r from-black/75 via-black/25 to-transparent transition-opacity duration-1000 ${scene.textRight ? 'opacity-0' : ''}`} />
            <div className={`absolute inset-0 hidden md:block bg-gradient-to-l from-black/75 via-black/25 to-transparent transition-opacity duration-1000 ${scene.textRight ? '' : 'opacity-0'}`} />
          </div>
        </div>

        <motion.section
          onViewportEnter={() => setScene({ material: 'gold', textRight: false })}
          viewport={{ amount: 0.5 }}
          className="relative min-h-[100svh] flex items-end md:items-center"
        >
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-28 lg:pt-28 lg:pb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <Mirror
              src={FEATURED[0].image}
              alt="A gold facial mask"
              position="42% 50%"
              shape="oval"
              eager
              className="h-[38svh] [@media(max-height:700px)]:max-md:h-[25svh] md:h-[72svh] self-center shrink-0 md:order-2"
            />
            <div className="relative z-10 md:-mr-[16vw]">
              <h1 className="font-medium text-[clamp(3.3rem,10.5vw,10rem)] leading-[0.96] tracking-[-0.04em]"><RiseText lines={['Glow like', 'gold']} delay={0.25} /></h1>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7 }}>
                <p className="mt-7 md:mt-12 text-lg md:text-xl leading-relaxed max-w-md">
                  Facials in Akkaraipattu for a brighter, even-looking glow. From {formatPrice(PRICE_LIST[0].price)}.
                </p>
                <div className="mt-6 md:mt-8 flex gap-3">
                  <Link to="/booking" className={BUTTON.light}>Book a facial</Link>
                  <WhatsAppLink dark message="Hello Lofty, I'd like to ask about facials.">WhatsApp</WhatsAppLink>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <FacialDeck
          services={FEATURED}
          lines={FEATURED_LINES}
          onChange={(service) => setScene({ material: TREATMENT_LOOK[service.slug!].material, textRight: false })}
        />
        {FEATURED.map((service, i) => {
          const flipped = i % 2 === 0;
          return (
            <FeaturedPanel
              key={service.id}
              service={service}
              flipped={flipped}
              onEnter={() => setScene({ material: TREATMENT_LOOK[service.slug!].material, textRight: flipped })}
            />
          );
        })}
      </div>

      <PriceList />
      <BookingChat />

      <section className="bg-[#f6f3f1] text-[#2d1b10] py-20 md:py-36">
        <h2 className={`max-w-7xl mx-auto px-6 md:px-12 ${HEADING}`}><RiseText lines={['Hair, hands,', 'big days']} /></h2>
        <div className="mt-10 md:mt-16 md:max-w-7xl md:mx-auto px-6 md:px-12 flex gap-3 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-6 no-scrollbar">
          {OTHER_SERVICES.map(({ category, text, image }) => (
            <Link
              key={category}
              to="/services"
              state={{ category }}
              className="group relative shrink-0 md:shrink w-[74vw] sm:w-[44vw] md:w-0 md:flex-1 md:hover:flex-[2.2] md:focus-visible:flex-[2.2] h-[26rem] md:h-[34rem] rounded-[2rem] overflow-hidden snap-start text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <span className="absolute left-6 right-6 bottom-6">
                <span className="block font-medium text-3xl leading-tight">{category}</span>
                <span className="block mt-2 text-base text-white/90">{text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
