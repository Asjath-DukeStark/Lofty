import React, { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Material from '../components/Material';
import Mirror from '../components/Mirror';
import RiseText from '../components/RiseText';
import TreatmentCard from '../components/TreatmentCard';
import WhatsAppLink from '../components/WhatsAppLink';
import { SERVICES } from '../constants';
import { TREATMENT_DETAILS, TREATMENT_LOOK, formatPrice, servicesBySlug } from '../treatments';

const Steps: React.FC<{ steps: string[] }> = ({ steps }) => {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  return (
    <ol ref={ref} className="relative mt-10 md:mt-14">
      <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-px bg-[#2d1b10]/15" />
      <motion.span aria-hidden="true" style={{ scaleY: scrollYProgress }} className="absolute left-0 top-0 bottom-0 w-[3px] -ml-px bg-[#b5792a] origin-top" />
      {steps.map((step) => (
        <motion.li
          key={step}
          initial={{ opacity: 0.2 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: '0px 0px -35% 0px' }}
          transition={{ duration: 0.5 }}
          className="pl-8 md:pl-12 py-4 md:py-5 font-serif text-3xl md:text-5xl leading-tight"
        >
          {step}
        </motion.li>
      ))}
    </ol>
  );
};

const Treatment: React.FC = () => {
  const { slug = '' } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const details = TREATMENT_DETAILS[slug];

  if (!service || !details) {
    return (
      <div className="max-w-2xl mx-auto px-6 pt-40 pb-32 text-center">
        <h1 className="text-4xl font-serif text-[#2d1b10] mb-6">We couldn't find that treatment</h1>
        <Link to="/services" className="text-lg underline underline-offset-4 text-[#2d1b10]">See all services and prices</Link>
      </div>
    );
  }

  const look = TREATMENT_LOOK[slug];
  const slugs = Object.keys(TREATMENT_DETAILS);
  const at = slugs.indexOf(slug);
  const others = servicesBySlug([1, 2, 3].map((n) => slugs[(at + n) % slugs.length]));

  return (
    <div className="text-[#2d1b10] bg-[#f6f3f1]">
      <section className="relative text-white bg-[#2a1505]">
        <div className="absolute inset-0"><Material name={look.material} /></div>
        <div className="relative min-h-[100svh] flex items-center bg-gradient-to-t from-black/75 via-black/30 to-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/25">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-28 lg:pt-32 lg:pb-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-16">
            <Mirror src={service.image} alt={service.altText || service.title} position={look.position} eager className="h-[32svh] md:h-[68svh] self-center shrink-0 md:order-2" />
            <div className="md:max-w-2xl">
              <Link to="/services" className="hidden md:inline-flex items-center gap-2 py-2 mb-4 text-base text-white/90 hover:text-white"><ArrowLeft size={18} /> All services</Link>
              <h1 className={`font-serif leading-[0.98] tracking-[-0.02em] ${service.title.length > 18 ? 'text-[clamp(2.6rem,5.5vw,5rem)]' : 'text-[clamp(3.2rem,8vw,7rem)]'}`}>
                <RiseText lines={service.title.split(' (')[0].split(' ')} delay={0.15} />
              </h1>
              <p className="mt-5 text-lg md:text-xl leading-relaxed text-white/90 max-w-lg">{details.intro}</p>
              <p className="mt-5 text-xl"><span className="font-semibold">{formatPrice(service.price)}</span><span className="text-white/85">, {service.duration}</span></p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/booking" state={{ serviceId: service.id }} className="inline-flex items-center justify-center px-7 md:px-9 py-4 rounded-full bg-white text-[#2d1b10] text-base font-semibold hover:bg-[#ffe7a8] transition-colors">Book this</Link>
                <WhatsAppLink dark message={`Hello Lofty, I'd like to ask about the ${service.title}.`}>Ask first</WhatsAppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-36 grid md:grid-cols-[3fr_2fr] gap-16 md:gap-24">
        <div>
          <h2 className="text-xl font-semibold">What to expect</h2>
          <Steps steps={details.steps} />
        </div>
        <div className="md:sticky md:top-36 self-start">
          <h2 className="text-xl font-semibold">Good for</h2>
          <ul className="mt-6 border-t border-[#2d1b10]/20">
            {details.goodFor.map((item) => <li key={item} className="py-4 border-b border-[#2d1b10]/20 text-lg">{item}</li>)}
          </ul>
          {details.note && (
            <p className="mt-10 text-base leading-relaxed text-[#5c4a3e]"><strong className="text-[#2d1b10]">Before you book:</strong> {details.note}</p>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-20 md:pb-36">
        <h2 className="font-serif text-4xl md:text-6xl">You may also like</h2>
        <div className="mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-10">
          {others.map((s, i) => <div key={s.id} className={i === 2 ? 'hidden md:block' : ''}><TreatmentCard service={s} /></div>)}
        </div>
      </section>
    </div>
  );
};

export default Treatment;
