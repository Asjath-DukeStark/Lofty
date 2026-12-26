import React, { useState } from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import PageHero from '../components/PageHero';
import RiseText from '../components/RiseText';
import { whatsAppUrl } from '../components/WhatsAppLink';
import { CONTACT_INFO, CONTACT_LINKS } from '../constants';
import { openingStatus } from '../openingStatus';
import { BUTTON, FIELD, HEADING, PAGE } from '../styles';

const WAYS = [
  { icon: MessageCircle, label: 'WhatsApp', detail: 'Usually the easiest way', href: whatsAppUrl('Hello Lofty!') },
  { icon: Phone, label: 'Call', detail: CONTACT_INFO.phone, href: CONTACT_LINKS.phone },
  { icon: MapPin, label: 'Get directions', detail: CONTACT_INFO.address, href: CONTACT_LINKS.map },
  { icon: Instagram, label: 'Instagram', detail: '@loft_beauty_parlor', href: CONTACT_INFO.socials.instagram },
];

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsAppUrl(`Hello Lofty Beauty! I'd like to send a request.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Message:* ${message}`), '_blank');
    setOpened(true);
  };

  return (
    <div className="bg-[#f6f3f1] text-[#2d1b10]">
      <PageHero material="water" title={['Talk', 'to us']} intro={`${openingStatus()}. Ask about a treatment, a price or a time.`} />

      <section className={PAGE}>
        <ul className="py-6 md:py-16">
          {WAYS.map(({ icon: Icon, label, detail, href }) => (
            <li key={label} className="border-b border-[#2d1b10]/20">
              <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-5 md:gap-8 py-6 md:py-8 active:scale-[0.98] transition-transform">
                <span className="w-14 h-[4.6rem] shrink-0 rounded-[50%] bg-[#2d1b10] text-[#ffe7a8] flex items-center justify-center transition duration-500 group-hover:bg-[#ffe7a8] group-hover:text-[#2d1b10] group-active:bg-[#ffe7a8] group-active:text-[#2d1b10]"><Icon size={24} /></span>
                <span className="flex-1 min-w-0 md:flex md:items-baseline md:justify-between md:gap-8">
                  <span className="block font-serif text-3xl md:text-6xl leading-tight transition-transform duration-500 md:group-hover:translate-x-4">{label}</span>
                  <span className="block mt-1 text-base md:text-lg text-[#5c4a3e]">{detail}</span>
                </span>
                <ArrowUpRight size={24} className="shrink-0 transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#e9e1dc]">
        <div className={`${PAGE} py-20 md:py-36 grid md:grid-cols-2 gap-10 md:gap-24`}>
          <div>
            <h2 className={HEADING}><RiseText lines={['Send a', 'request']} /></h2>
            <p className="mt-6 text-lg md:text-xl leading-relaxed text-[#5c4a3e] max-w-md">Fill this in and we open WhatsApp with your message ready to send.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 text-base">
            <label className="block">Your name<input required type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={`mt-2 ${FIELD}`} /></label>
            <label className="block">Phone number<input required type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+94 7X XXX XXXX" className={`mt-2 ${FIELD}`} /></label>
            <label className="block">Message<textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={`mt-2 resize-none ${FIELD}`} /></label>
            <button type="submit" className={BUTTON.dark}>Open in WhatsApp <Send size={18} /></button>
            <p aria-live="polite">{opened && 'WhatsApp is open. Press send there and we will reply.'}</p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
