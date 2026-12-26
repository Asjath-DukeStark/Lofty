import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const WhatsAppLink: React.FC<{ message: string; dark?: boolean; children: React.ReactNode }> = ({ message, dark = false, children }) => (
  <a
    href={`https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-4 rounded-full border text-base font-semibold transition-colors ${dark ? 'border-white/70 text-white hover:bg-white hover:text-[#2d1b10]' : 'border-[#2d1b10] text-[#2d1b10] hover:bg-[#2d1b10] hover:text-white'}`}
  >
    <MessageCircle size={18} /> {children}
  </a>
);

export default WhatsAppLink;
