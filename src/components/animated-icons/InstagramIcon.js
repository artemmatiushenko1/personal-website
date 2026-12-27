'use client';

import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';
import { drawVariants } from './drawVariants';

const InstagramIcon = ({ controls }) => (
  <AnimatedIcon>
    <motion.rect
      initial="normal"
      animate={controls}
      variants={drawVariants}
      x="2"
      y="2"
      width="20"
      height="20"
      rx="5"
    />
    <motion.path
      initial="normal"
      animate={controls}
      variants={drawVariants}
      d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
    />
    <path d="M17.5 6.5h.01" />
  </AnimatedIcon>
);

export default InstagramIcon;
