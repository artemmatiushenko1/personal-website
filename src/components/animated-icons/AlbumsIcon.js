import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';

// The cards behind the front one, nearest first
const cards = ['M5 6h14', 'M7 2h10'];

// They rise from behind the front card
const cardVariants = {
  animate: (index) => ({
    opacity: [0, 1],
    y: [4, 0],
    transition: { delay: index * 0.1, duration: 0.25, ease: 'easeOut' },
  }),
};

const AlbumsIcon = ({ controls }) => (
  <AnimatedIcon>
    {cards.map((d, index) => (
      <motion.path
        key={d}
        animate={controls}
        custom={index}
        variants={cardVariants}
        d={d}
      />
    ))}
    <rect x="3" y="10" width="18" height="12" rx="2" />
  </AnimatedIcon>
);

export default AlbumsIcon;
