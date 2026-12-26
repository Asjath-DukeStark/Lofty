import React from 'react';
import { ArrowUpRight, Facebook, Instagram } from 'lucide-react';
import { CONTACT_INFO, CONTACT_LINKS } from '../constants';
import { openingStatus } from '../openingStatus';
import RiseText from './RiseText';

const Footer: React.FC = () => (
  <footer className="bg-[#2d1b10] text-[#f6f3f1] pt-20 md:pt-32 pb-32 lg:pb-12">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid md:grid-cols-[3fr_2fr] gap-14 md:gap-20">
        <div>
          <h2 className="font-serif text-[clamp(2.8rem,7vw,6rem)] leading-none tracking-[-0.02em]"><RiseText lines={['Come and', 'see us']} /></h2>
          <a href={CONTACT_LINKS.map} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-start gap-2 text-xl md:text-2xl leading-snug underline underline-offset-8 decoration-[#f6f3f1]/40 hover:decoration-[#f6f3f1]">
            {CONTACT_INFO.address} <ArrowUpRight size={22} className="mt-1 shrink-0" />
          </a>
          <div className="mt-8 flex flex-col items-start gap-1 text-lg">
            <a href={CONTACT_LINKS.phone} className="py-1.5 hover:underline underline-offset-4">{CONTACT_INFO.phone}</a>
            <a href={CONTACT_LINKS.email} className="py-1.5 hover:underline underline-offset-4 break-all">{CONTACT_INFO.email}</a>
          </div>
        </div>
        <div>
          <p className="text-xl font-semibold">{openingStatus()}</p>
          <dl className="mt-5 border-t border-white/20 text-lg">
            {CONTACT_INFO.hours.map((h) => (
              <div key={h.day} className="flex justify-between gap-4 py-4 border-b border-white/20">
                <dt>{h.day}</dt>
                <dd className="text-right text-white/80">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="mt-16 md:mt-24 flex items-center justify-between gap-6 text-base text-white/80">
        <span>&copy; {new Date().getFullYear()} Lofty Beauty Parlour</span>
        <div className="flex gap-2">
          <a href={CONTACT_INFO.socials.instagram} aria-label="Instagram" className="p-3 hover:text-white"><Instagram size={22} /></a>
          <a href={CONTACT_INFO.socials.facebook} aria-label="Facebook" className="p-3 hover:text-white"><Facebook size={22} /></a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
