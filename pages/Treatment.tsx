import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Info } from 'lucide-react';
import TreatmentCard from '../components/TreatmentCard';
import WhatsAppLink from '../components/WhatsAppLink';
import { SERVICES } from '../constants';
import { TREATMENT_DETAILS, formatPrice, servicesBySlug } from '../treatments';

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

  const slugs = Object.keys(TREATMENT_DETAILS);
  const at = slugs.indexOf(slug);
  const others = servicesBySlug([1, 2, 3].map((n) => slugs[(at + n) % slugs.length]));

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pt-28 md:pt-40 pb-16 md:pb-28 text-[#2d1b10]">
      <Link to="/services" className="inline-flex items-center gap-2 py-2 mb-4 text-base text-[#5c4a3e] hover:text-[#2d1b10]">
        <ArrowLeft size={18} /> All services
      </Link>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
        <img src={service.image} alt={service.altText || service.title} className="w-full aspect-[16/9] md:aspect-[4/5] object-cover rounded-3xl" />

        <div>
          <h1 className="text-4xl md:text-6xl font-serif leading-tight">{service.title}</h1>
          <p className="mt-2 text-base text-[#5c4a3e]">at Lofty Beauty Parlour, Akkaraipattu</p>
          <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="text-3xl font-serif">{formatPrice(service.price)}</span>
            <span className="inline-flex items-center gap-2 text-base text-[#5c4a3e]"><Clock size={16} /> {service.duration}</span>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-[#5c4a3e]">{details.intro}</p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/booking" state={{ serviceId: service.id }} className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#2d1b10] text-white text-base font-semibold hover:bg-[#3d2b1f] transition-colors">
              Book this treatment
            </Link>
            <WhatsAppLink message={`Hello Lofty, I'd like to ask about the ${service.title}.`}>Ask on WhatsApp</WhatsAppLink>
          </div>

          <h2 className="mt-12 text-2xl font-serif">Good for</h2>
          <ul className="mt-4 space-y-3">
            {details.goodFor.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-[#5c4a3e]"><Check size={18} className="mt-1 shrink-0 text-[#8a6f55]" /> {item}</li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-serif">What to expect</h2>
          <ol className="mt-4 space-y-3">
            {details.steps.map((step, i) => (
              <li key={step} className="flex items-center gap-4 text-base text-[#5c4a3e]">
                <span className="w-8 h-8 shrink-0 rounded-full bg-[#ede3da] text-[#2d1b10] text-sm font-semibold flex items-center justify-center">{i + 1}</span> {step}
              </li>
            ))}
          </ol>

          {details.note && (
            <div className="mt-10 p-5 rounded-2xl bg-[#f7f1eb] flex gap-3">
              <Info size={20} className="mt-0.5 shrink-0 text-[#8a6f55]" />
              <p className="text-base leading-relaxed text-[#5c4a3e]"><strong className="text-[#2d1b10]">Before you book:</strong> {details.note}</p>
            </div>
          )}
        </div>
      </div>

      <h2 className="mt-20 md:mt-28 mb-6 md:mb-8 text-3xl md:text-4xl font-serif">Other treatments</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
        {others.map((s, i) => <div key={s.id} className={i === 2 ? 'hidden md:block' : ''}><TreatmentCard service={s} /></div>)}
      </div>
    </div>
  );
};

export default Treatment;
