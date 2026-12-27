'use client';

import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';

const transition = { type: 'spring', stiffness: 100, damping: 12, mass: 0.4 };

// Each line has fixed coordinates, and ones that move between two states
const lines = [
  { y1: 4, y2: 4, x1: 21, normal: { x2: 14 }, animate: { x2: 10 } },
  { y1: 4, y2: 4, x2: 3, normal: { x1: 10 }, animate: { x1: 5 } },
  { y1: 12, y2: 12, x1: 21, normal: { x2: 12 }, animate: { x2: 18 } },
  { y1: 12, y2: 12, x2: 3, normal: { x1: 8 }, animate: { x1: 13 } },
  { y1: 20, y2: 20, x1: 3, normal: { x2: 12 }, animate: { x2: 4 } },
  { y1: 20, y2: 20, x2: 21, normal: { x1: 16 }, animate: { x1: 8 } },
  // Handles
  { y1: 2, y2: 6, normal: { x1: 14, x2: 14 }, animate: { x1: 9, x2: 9 } },
  { y1: 10, y2: 14, normal: { x1: 8, x2: 8 }, animate: { x1: 14, x2: 14 } },
  { y1: 18, y2: 22, normal: { x1: 16, x2: 16 }, animate: { x1: 8, x2: 8 } },
];

const SlidersIcon = ({ controls }) => (
  <AnimatedIcon>
    {lines.map(({ normal, animate, ...fixed }, index) => (
      <motion.line
        key={index}
        {...fixed}
        initial="normal"
        animate={controls}
        variants={{ normal, animate }}
        transition={transition}
      />
    ))}
  </AnimatedIcon>
);

export default SlidersIcon;
