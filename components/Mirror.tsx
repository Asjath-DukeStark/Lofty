import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface MirrorProps {
  src: string;
  alt: string;
  position?: string;
  eager?: boolean;
  className?: string;
}

/** An oval photo that opens like a hand mirror, with a line drawn around it. */
const Mirror: React.FC<MirrorProps> = ({ src, alt, position = 'center', eager = false, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <motion.div
      ref={ref}
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.3 }}
      className={`relative aspect-[3/4] ${className}`}
    >
      <motion.div
        variants={{ closed: { clipPath: 'ellipse(0% 42% at 50% 50%)' }, open: { clipPath: 'ellipse(50% 50% at 50% 50%)' } }}
        transition={{ duration: 1.3, ease: [0.7, 0, 0.15, 1] }}
        className="absolute inset-0"
      >
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          style={{ y: drift, scale: 1.12, objectPosition: position }}
          className="w-full h-full object-cover"
        />
      </motion.div>
      <svg viewBox="0 0 300 400" fill="none" aria-hidden="true" className="absolute -inset-[4.5%] w-[109%] h-[109%] overflow-visible">
        <motion.ellipse
          cx="150"
          cy="200"
          rx="149"
          ry="199"
          stroke="white"
          strokeOpacity="0.7"
          vectorEffect="non-scaling-stroke"
          variants={{ closed: { pathLength: 0 }, open: { pathLength: 0.86 } }}
          transition={{ duration: 2, delay: 0.5, ease: [0.4, 0, 0.1, 1] }}
        />
      </svg>
    </motion.div>
  );
};

export default Mirror;
