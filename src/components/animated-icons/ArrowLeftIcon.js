import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';

const transition = { duration: 0.4 };

const headVariants = { animate: { x: [0, 3, 0], transition } };

// Shortens together with the head, so the two never come apart
const shaftVariants = {
  animate: { d: ['M19 12H5', 'M19 12H8', 'M19 12H5'], transition },
};

const ArrowLeftIcon = ({ controls }) => (
  <AnimatedIcon>
    <motion.path
      animate={controls}
      variants={headVariants}
      d="m12 19-7-7 7-7"
    />
    <motion.path animate={controls} variants={shaftVariants} d="M19 12H5" />
  </AnimatedIcon>
);

export default ArrowLeftIcon;
