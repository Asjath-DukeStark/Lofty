import React from 'react';
import { motion } from 'framer-motion';

/** Lines that rise into place one after the other. Each string is one line. */
const RiseText: React.FC<{ lines: string[]; delay?: number }> = ({ lines, delay = 0 }) => (
  <motion.span initial="down" whileInView="up" viewport={{ once: true, amount: 0.4 }} className="block">
    {lines.map((line, i) => (
      <React.Fragment key={line}>
        <span className="block overflow-hidden pb-[0.22em] -mb-[0.22em]">
          <motion.span
            className="block"
            variants={{ down: { y: '125%' }, up: { y: 0 } }}
            transition={{ duration: 1, delay: delay + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}
          </motion.span>
        </span>{' '}
      </React.Fragment>
    ))}
  </motion.span>
);

export default RiseText;
