import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { BUTTON } from '../styles';

export const whatsAppUrl = (message: string) =>
  `https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;

const WhatsAppLink: React.FC<{ message: string; dark?: boolean; children: React.ReactNode }> = ({ message, dark = false, children }) => (
  <a href={whatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className={dark ? BUTTON.outlineLight : BUTTON.outline}>
    <MessageCircle size={18} /> {children}
  </a>
);

export default WhatsAppLink;
