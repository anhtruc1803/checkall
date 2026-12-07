'use client';

import { useState } from 'react';
import styles from './circuit-backdrop.module.css';

export function CircuitTrackMotion({
  tracks,
  lower,
}: {
  tracks: readonly string[];
  lower?: boolean;
}) {
  const [activeTrack, setActiveTrack] = useState(0);
  const path = tracks[activeTrack];

  function chooseNextTrack() {
    // A nonzero step chooses any other track while the spark has faded out.
    const step = 1 + Math.floor(Math.random() * (tracks.length - 1));
    setActiveTrack((previous) => (previous + step) % tracks.length);
  }

  return (
    <g className={lower ? styles.lower : undefined}>
      <path className={styles.trail} d={path} pathLength="100" data-circuit-trail />
      <path
        className={styles.spark}
        d={path}
        pathLength="100"
        data-circuit-spark
        onAnimationIteration={chooseNextTrack}
      />
    </g>
  );
}
