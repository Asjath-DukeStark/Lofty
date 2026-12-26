import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import TreatmentCard from '../components/TreatmentCard';
import WhatsAppLink from '../components/WhatsAppLink';
import { CONTACT_INFO, CONTACT_LINKS } from '../constants';
import { ServiceCategory } from '../types';
import { formatPrice, servicesBySlug, treatmentPath } from '../treatments';

const FACIALS = servicesBySlug(['clean-up', 'normal-facial', 'gold-facial', 'pearl-facial', 'silver-facial', 'hydra-facial']);
const SKIN_CARE = servicesBySlug(['pimple-treatment', 'acne-treatment-high-frequency', 'pigmentation-treatment', 'dark-spot-removal', 'high-frequency-special-facial', 'galvanic-treatment']);

const OTHER_SERVICES = [
  { category: ServiceCategory.HAIR, text: 'Cuts, colouring, hair spa and straightening' },
  { category: ServiceCategory.HAND_FOOT, text: 'Manicure and pedicure' },
  { category: ServiceCategory.MAKEUP, text: 'Makeup for parties, Mehndi and weddings' },
  { category: ServiceCategory.BRIDAL, text: 'Dress rental, saree draping and bouquets' },
];

const STEPS = [
  { title: 'Choose', text: 'Pick a treatment. Prices and times are shown for each one.' },
  { title: 'Send', text: 'Add your name and a day, then send the booking on WhatsApp.' },
  { title: 'Visit', text: 'We reply on WhatsApp to agree your time.' },
];

const Home: React.FC = () => (
  <div className="text-[#2d1b10]">
    {/* Hero */}
    <section className="bg-[#f7f1eb] pt-28 md:pt-40 pb-12 md:pb-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div>
          <h1 className="text-[2.6rem] md:text-7xl font-serif leading-[1.1]">Facials in Akkaraipattu</h1>
          <p className="mt-5 md:mt-6 text-lg md:text-xl leading-relaxed text-[#5c4a3e] max-w-md">
            Relax, and leave with a brighter, even-looking glow. Facials start from {formatPrice(FACIALS[0].price)}.
          </p>
          <div className="mt-7 md:mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/booking" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#2d1b10] text-white text-base font-semibold hover:bg-[#3d2b1f] transition-colors">
              Book a facial
            </Link>
            <WhatsAppLink message="Hello Lofty, I'd like to ask about facials.">Ask on WhatsApp</WhatsAppLink>
          </div>
        </div>
        <img
          src="/images/new_services/normal-facial-lofty-beauty-parlor-akkaraipattu.webp"
          alt="A relaxing facial"
          fetchPriority="high"
          className="w-full aspect-[4/3] md:aspect-[4/5] object-cover object-[50%_60%] rounded-3xl"
        />
      </div>
    </section>

    {/* Facials */}
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-28">
      <h2 className="text-3xl md:text-5xl font-serif">Our facials</h2>
      <p className="mt-3 text-lg text-[#5c4a3e]">Tap one to see what it includes.</p>
      <div className="mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
        {FACIALS.map((s) => <TreatmentCard key={s.id} service={s} />)}
      </div>
    </section>

    {/* Skin care */}
    <section className="bg-[#2d1b10] text-[#fcfaf7]">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-24 grid md:grid-cols-[2fr_3fr] gap-8 md:gap-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-serif">Care for a skin concern</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#fcfaf7]/80">Not sure what suits your skin? Skin care advice is free, so ask us first.</p>
        </div>
        <ul>
          {SKIN_CARE.map((s) => (
            <li key={s.id} className="border-b border-white/15">
              <Link to={treatmentPath(s)} className="flex items-center justify-between gap-4 py-4 text-lg hover:text-[#d9c4ae] transition-colors">
                <span>{s.title}</span>
                <span className="flex items-center gap-3 shrink-0 text-base text-[#fcfaf7]/80">{formatPrice(s.price)} <ArrowRight size={16} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* How to book */}
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-28">
      <h2 className="text-3xl md:text-5xl font-serif">How to book</h2>
      <ol className="mt-8 md:mt-12 grid md:grid-cols-3 gap-7 md:gap-12">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex md:block gap-5">
            <span className="w-11 h-11 shrink-0 rounded-full bg-[#ede3da] font-serif text-xl flex items-center justify-center md:mb-5">{i + 1}</span>
            <div>
              <h3 className="text-2xl font-serif">{step.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-[#5c4a3e]">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    {/* Other services */}
    <section className="bg-[#f7f1eb]">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-24">
        <h2 className="text-3xl md:text-5xl font-serif">Also at Lofty</h2>
        <div className="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OTHER_SERVICES.map(({ category, text }) => (
            <Link key={category} to="/services" state={{ category }} className="block p-6 rounded-3xl bg-white border border-[#ede3da] hover:border-[#a89078] transition-colors">
              <h3 className="text-xl font-serif">{category}</h3>
              <p className="mt-2 text-base text-[#5c4a3e]">{text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Visit */}
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-28 grid md:grid-cols-2 gap-8 md:gap-16">
      <div>
        <h2 className="text-3xl md:text-5xl font-serif">Visit us</h2>
        <a href={CONTACT_LINKS.map} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-start gap-3 py-2 text-lg underline underline-offset-4 decoration-[#a89078]"><MapPin size={20} className="mt-1 shrink-0" /> {CONTACT_INFO.address}</a>
        <a href={CONTACT_LINKS.phone} className="flex items-center gap-3 py-2 text-lg underline underline-offset-4 decoration-[#a89078]"><Phone size={20} className="shrink-0" /> {CONTACT_INFO.phone}</a>
      </div>
      <dl className="text-lg">
        {CONTACT_INFO.hours.map((h) => (
          <div key={h.day} className="flex justify-between gap-4 py-4 border-b border-[#ede3da]">
            <dt className="flex items-center gap-3"><Clock size={18} className="text-[#8a6f55]" /> {h.day}</dt>
            <dd className="text-[#5c4a3e] text-right">{h.time}</dd>
          </div>
        ))}
      </dl>
    </section>
  </div>
);

export default Home;
