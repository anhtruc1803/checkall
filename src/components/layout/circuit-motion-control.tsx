'use client';

import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import styles from './circuit-backdrop.module.css';

export function CircuitMotionControl({ pause, play }: { pause: string; play: string }) {
  const [running, setRunning] = useState(true);
  const Icon = running ? Pause : Play;

  return (
    <Button
      type="button"
      variant="outline"
      className={styles.motionControl}
      data-circuit-motion={running ? 'on' : 'off'}
      onClick={() => setRunning((value) => !value)}
    >
      <Icon aria-hidden="true" />
      {running ? pause : play}
    </Button>
  );
}
