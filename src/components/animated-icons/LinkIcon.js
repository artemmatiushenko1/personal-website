import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';

// Each swing is smaller than the last, so the wiggle settles
const wiggleVariants = {
  animate: {
    rotate: [0, -12, 8, -4, 0],
    transition: { duration: 0.7, ease: 'easeInOut' },
  },
};

const LinkIcon = ({ controls }) => (
  <AnimatedIcon>
    <motion.g animate={controls} variants={wiggleVariants}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </motion.g>
  </AnimatedIcon>
);

export default LinkIcon;
