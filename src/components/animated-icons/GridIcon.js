import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';

// Clockwise from the top left
const cells = [
  { x: 3, y: 3 },
  { x: 14, y: 3 },
  { x: 14, y: 14 },
  { x: 3, y: 14 },
];

const cellVariants = {
  animate: (index) => ({
    opacity: [0, 1],
    transition: { delay: index * 0.08, duration: 0.2 },
  }),
};

const GridIcon = ({ controls }) => (
  <AnimatedIcon>
    {cells.map(({ x, y }, index) => (
      // In a group, because x and y on a motion element mean its transform
      <motion.g
        key={index}
        animate={controls}
        custom={index}
        variants={cellVariants}
      >
        <rect x={x} y={y} width="7" height="7" rx="1" />
      </motion.g>
    ))}
  </AnimatedIcon>
);

export default GridIcon;
