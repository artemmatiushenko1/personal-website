import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';

const doorVariants = {
  animate: {
    opacity: [0, 1],
    pathLength: [0, 1],
    transition: { duration: 0.6, opacity: { duration: 0.2 } },
  },
};

const HomeIcon = ({ controls }) => (
  <AnimatedIcon>
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <motion.path
      animate={controls}
      variants={doorVariants}
      d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"
    />
  </AnimatedIcon>
);

export default HomeIcon;
