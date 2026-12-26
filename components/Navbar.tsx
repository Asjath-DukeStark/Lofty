
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Material from './Material';
import { BUTTON } from '../styles';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'AI Guide', path: '/ai-consultant' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-[100] px-4 md:px-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`mx-auto transition-all duration-700 ease-[0.16,1,0.3,1] backdrop-blur-[20px] backdrop-saturate-150 rounded-full flex items-center justify-between border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ${scrolled ? 'bg-white/90 max-w-[1000px] py-1.5 md:py-2 px-5 md:px-8' : 'bg-white/85 max-w-[1200px] py-1.5 md:py-4 px-5 md:px-12'
            }`}
        >
          {/* Logo Branding */}
          <Link to="/" className="flex items-center gap-3 md:gap-4 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <img
                src="/images/logo.webp"
                alt="Lofty Logo"
                className={`${scrolled ? 'w-8 h-8 md:w-14 md:h-14' : 'w-9 h-9 md:w-18 md:h-18'} rounded-full object-cover transition-all duration-700 shadow-md border-2 border-[#2d1b10]`}
              />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="text-sm md:text-lg font-serif font-bold tracking-[0.15em] text-[#2d1b10]">LOFTY</span>
              <span className="text-[8px] md:text-[10px] font-serif italic font-light opacity-50 text-[#2d1b10] tracking-widest mt-1">BEAUTY</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-base font-medium transition-colors text-[#2d1b10] hover:text-[#8a5a1c] ${isActive ? 'font-semibold' : ''
                    }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="active-dot"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#2d1b10] rounded-full"
                    />
                  )}
                </Link>
              );
            })}

            <Link
              to="/booking"
              className="ml-4 px-8 py-3.5 bg-[#2d1b10] text-white rounded-full text-base font-semibold hover:bg-[#4a2f1e] transition-colors"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="p-1 lg:hidden text-[#2d1b10] hover:opacity-50 transition-opacity"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </motion.div>
      </nav>

      {/* Full screen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'ellipse(0% 0% at 90% 6%)' }}
            animate={{ clipPath: 'ellipse(170% 130% at 90% 6%)' }}
            exit={{ clipPath: 'ellipse(0% 0% at 90% 6%)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.15, 1] }}
            className="lg:hidden fixed inset-0 z-[110] bg-[#2a1505] text-white overflow-hidden"
          >
            <div className="absolute inset-0"><Material name="gold" /></div>
            <div className="relative h-full bg-black/45 flex flex-col px-6 pt-8 pb-10 overflow-y-auto">
              <button autoFocus onClick={() => setIsOpen(false)} aria-label="Close menu" className="self-end w-14 h-14 shrink-0 rounded-full bg-white text-[#2d1b10] flex items-center justify-center active:scale-90 transition-transform">
                <X size={24} />
              </button>
              <ul className="my-auto py-4">
                {[{ name: 'Home', path: '/' }, ...navLinks].map((link, i) => (
                  <li key={link.path} className="overflow-hidden">
                    <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.2 + i * 0.05, ease: [0.16, 1, 0.3, 1] }} className="block">
                      <Link to={link.path} aria-current={location.pathname === link.path ? 'page' : undefined} className={`block py-1.5 font-serif text-[clamp(2.4rem,7.2svh,3.8rem)] leading-[1.15] active:text-[#ffe7a8] ${location.pathname === link.path ? 'text-[#ffe7a8]' : ''}`}>
                        {link.name}
                      </Link>
                    </motion.span>
                  </li>
                ))}
              </ul>
              <Link to="/booking" className={BUTTON.light}>Book a visit</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
