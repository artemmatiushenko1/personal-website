import { motion } from 'motion/react';
import AnimatedIcon from './AnimatedIcon';

const thumbnails = ['M4 21h1', 'M9 21h1', 'M14 21h1', 'M19 21h1'];

const thumbnailVariants = {
  animate: (index) => ({
    opacity: [0, 1],
    transition: { delay: index * 0.1, duration: 0.2 },
  }),
};

const GalleryIcon = ({ controls }) => (
  <AnimatedIcon>
    <rect x="3" y="3" width="18" height="14" rx="2" />
    {thumbnails.map((d, index) => (
      <motion.path
        key={d}
        animate={controls}
        custom={index}
        variants={thumbnailVariants}
        d={d}
      />
    ))}
  </AnimatedIcon>
);

export default GalleryIcon;
