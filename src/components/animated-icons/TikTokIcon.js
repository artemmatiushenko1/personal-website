'use client';

import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';
import { drawVariants } from './drawVariants';

// Not in the icon pack, so it is drawn to match the others
const TikTokIcon = ({ controls }) => (
  <AnimatedIcon>
    <motion.path
      initial="normal"
      animate={controls}
      variants={drawVariants}
      d="M9.5 11a5.5 5.5 0 1 0 5.5 5.5V2a6 6 0 0 0 6 6"
    />
  </AnimatedIcon>
);

export default TikTokIcon;
