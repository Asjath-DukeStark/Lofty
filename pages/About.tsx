import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { MotionValue, motion, useScroll, useTransform } from 'framer-motion';
import Mirror from '../components/Mirror';
import PageHero from '../components/PageHero';
import RiseText from '../components/RiseText';
import WhatsAppLink from '../components/WhatsAppLink';
import { BUTTON, HEADING, PAGE } from '../styles';

const STORY = 'We started Lofty because we wanted to offer a friendly, warm place for beauty care. A calm place to relax, where you feel good every time you visit us.';

const Word: React.FC<{ children: string; progress: MotionValue<number>; from: number; to: number }> = ({ children, progress, from, to }) => {
  const opacity = useTransform(progress, [from, to], [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

const About: React.FC = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = STORY.split(' ');

  return (
    <div className="bg-[#f6f3f1] text-[#2d1b10]">
      <PageHero
        material="pearl"
        title={['Our', 'story']}
        intro="A beauty parlour in Akkaraipattu where you can slow down and be looked after."
        picture={<Mirror src="/images/new_services/normal-facial-lofty-beauty-parlor-akkaraipattu.webp" alt="A relaxing facial" position="60% 55%" eager className="h-[34svh] md:h-[min(58svh,42vw)]" />}
      />

      <section className={`${PAGE} py-24 md:py-44`}>
        <p ref={ref} className="font-medium text-[clamp(1.8rem,4.6vw,4.2rem)] leading-[1.22] tracking-[-0.025em] max-w-6xl">
          {words.map((word, i) => <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>{word}</Word>)}
        </p>
      </section>

      <section className="bg-[#e9e1dc]">
        <div className={`${PAGE} py-20 md:py-36 grid md:grid-cols-2 gap-12 md:gap-24 items-center`}>
          <Mirror src="/images/about_philosophy.webp" alt="Skin care products at Lofty" className="w-[62vw] md:w-[26rem] mx-auto" />
          <div>
            <h2 className={HEADING}><RiseText lines={['Simple,', 'natural,', 'personal']} /></h2>
            <p className="mt-7 text-lg md:text-xl leading-relaxed text-[#5c4a3e] max-w-md">We use natural products and take time to understand your skin, so each treatment is chosen for you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/booking" className={BUTTON.dark}>Book a visit</Link>
              <WhatsAppLink message="Hello Lofty, I'd like some free skin care advice.">Get free advice</WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
