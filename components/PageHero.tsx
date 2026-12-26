import React from 'react';
import { motion } from 'framer-motion';
import Material, { MaterialName } from './Material';
import RiseText from './RiseText';
import { PAGE } from '../styles';

interface PageHeroProps {
  material: MaterialName;
  title: string[];
  intro?: string;
  /** Shown beside the title on wide screens and above it on phones. */
  picture?: React.ReactNode;
  children?: React.ReactNode;
}

/** The liquid metal opening used at the top of every page. */
const PageHero: React.FC<PageHeroProps> = ({ material, title, intro, picture, children }) => (
  <section className="relative overflow-hidden bg-[#2a1505] text-white">
    <div className="absolute inset-0"><Material name={material} /></div>
    <div className="relative bg-gradient-to-t from-black/75 via-black/40 to-black/10 md:bg-gradient-to-r md:from-black/75 md:via-black/35 md:to-transparent">
      <div className={`${PAGE} pt-32 md:pt-48 pb-12 md:pb-20`}>
        <div className={picture ? 'flex flex-col md:flex-row md:items-center md:justify-between gap-9 md:gap-16' : ''}>
          {picture && <div className="self-center shrink-0 md:order-2">{picture}</div>}
          <div>
            <h1 className="font-serif text-[clamp(3.4rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.025em]"><RiseText key={title.join()} lines={title} delay={0.1} /></h1>
            {intro && (
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }} className="mt-7 md:mt-10 text-lg md:text-xl leading-relaxed max-w-lg">
                {intro}
              </motion.p>
            )}
          </div>
        </div>
        {children}
      </div>
    </div>
  </section>
);

export default PageHero;
