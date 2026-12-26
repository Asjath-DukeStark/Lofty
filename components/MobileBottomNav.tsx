import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Home, Image, LayoutGrid, Phone, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Services', path: '/services', icon: LayoutGrid },
  { name: 'Book', path: '/booking', icon: Calendar },
  { name: 'Gallery', path: '/gallery', icon: Image },
  { name: 'AI guide', path: '/ai-consultant', icon: Sparkles },
  { name: 'Contact', path: '/contact', icon: Phone },
];

const MobileBottomNav: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <nav aria-label="Main" className="lg:hidden fixed bottom-3 left-3 right-3 z-[90] mx-auto max-w-lg rounded-[1.75rem] bg-[#1d1109]/90 backdrop-blur-xl text-white p-1.5 flex shadow-[0_12px_30px_-8px_rgba(0,0,0,0.5)]">
      {NAV_ITEMS.map(({ name, path, icon: Icon }) => {
        const isActive = pathname === path;
        return (
          <Link key={path} to={path} aria-current={isActive ? 'page' : undefined} className={`relative flex-1 flex flex-col items-center gap-1 py-2 text-[11px] font-medium whitespace-nowrap ${isActive ? 'text-[#2d1b10]' : 'text-white/85'}`}>
            {isActive && <motion.span layoutId="active-tab" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} className="absolute inset-0 rounded-[1.4rem] bg-[#ffe7a8]" />}
            <Icon size={20} strokeWidth={1.8} className="relative" />
            <span className="relative">{name}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default MobileBottomNav;
