import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const WhatsAppLink: React.FC<{ message: string; className?: string; children: React.ReactNode }> = ({ message, className = '', children }) => (
  <a
    href={`https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#2d1b10] text-[#2d1b10] text-base font-semibold hover:bg-[#2d1b10] hover:text-white transition-colors ${className}`}
  >
    <MessageCircle size={18} /> {children}
  </a>
);

export default WhatsAppLink;
