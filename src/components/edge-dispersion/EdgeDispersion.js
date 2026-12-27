'use client';

import { useEffect, useState } from 'react';
import styles from './EdgeDispersion.module.css';

const FILTER_ID = 'edge-dispersion';

// Keeps one color channel, so each can be shifted on its own
const channels = [
  { name: 'red', dx: -7, matrix: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0' },
  { name: 'green', dx: 0, matrix: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0' },
  { name: 'blue', dx: 7, matrix: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0' },
];

// Blurs whatever is behind it toward the left and right edges of its parent.
// Chromium also splits the colors, like light through a prism.
const EdgeDispersion = () => {
  const [hasDispersion, setHasDispersion] = useState(false);

  useEffect(() => {
    // Only Chromium renders SVG filters in backdrop-filter. Others accept the
    // CSS but draw nothing, so @supports can't tell. userAgentData can.
    setHasDispersion('userAgentData' in navigator);
  }, []);

  const style = hasDispersion
    ? { backdropFilter: `blur(3px) url(#${FILTER_ID})` }
    : undefined;

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <svg className={styles.filter}>
        <filter
          id={FILTER_ID}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          {/* Shifting leaves gaps at the sides, so the original fills them */}
          {channels.map(({ name, dx, matrix }) => [
            <feOffset key={`${name}-offset`} in="SourceGraphic" dx={dx} result="offset" />,
            <feMerge key={`${name}-fill`}>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="offset" />
            </feMerge>,
            <feColorMatrix key={name} values={matrix} result={name} />,
          ])}
          <feBlend in="red" in2="green" mode="screen" />
          <feBlend in2="blue" mode="screen" />
        </filter>
      </svg>
      <div className={styles.left} style={style} />
      <div className={styles.right} style={style} />
    </div>
  );
};

export default EdgeDispersion;
