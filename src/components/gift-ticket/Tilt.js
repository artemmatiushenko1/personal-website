'use client';

import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import styles from './GiftTicket.module.css';

const MAX_TILT = 7;
const SPRING = { stiffness: 180, damping: 24 };

// The shine is three times the ticket's size, so this is half of the ticket
const MAX_SHINE_SHIFT = 100 / 6;

const clamp = (value) => Math.min(Math.max(value, -1), 1);

// The outer element stays still and tracks the cursor. If it tilted too, its
// edges could move away from under the cursor and make the ticket flicker.
const Tilt = ({ children }) => {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const shineOpacity = useSpring(0, SPRING);
  // Taken from the tilt, so the light and the ticket always move together
  const shineX = useTransform(
    rotateY,
    (angle) => `${(angle / MAX_TILT) * MAX_SHINE_SHIFT}%`,
  );
  const shineY = useTransform(
    rotateX,
    (angle) => `${(-angle / MAX_TILT) * MAX_SHINE_SHIFT}%`,
  );

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    // From -1 to 1, with 0 in the center
    const x = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1);
    const y = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1);

    // The side under the cursor goes down, as if it was pressed
    rotateX.set(-y * MAX_TILT);
    rotateY.set(x * MAX_TILT);
    shineOpacity.set(1);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    shineOpacity.set(0);
  };

  return (
    <div
      className={styles.wrapper}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <motion.div
        className={styles.tilt}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
      >
        {/* The shine is inside the ticket, so the ticket's shape clips it */}
        <article className={styles.ticket}>
          {children}
          <motion.div
            className={styles.shine}
            style={{ x: shineX, y: shineY, opacity: shineOpacity }}
            aria-hidden="true"
          />
        </article>
      </motion.div>
    </div>
  );
};

export default Tilt;
