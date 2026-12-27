'use client';

import { motion } from 'motion/react';
import { pageVariants } from 'styles/animations/pageVariants';

// Remounts on every navigation, so each page fades in
const Template = ({ children }) => {
  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible">
      {children}
    </motion.div>
  );
};

export default Template;
