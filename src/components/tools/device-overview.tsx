'use client';
import { useTranslations } from 'next-intl';
import { ChevronDown, Monitor, ShieldCheck } from 'lucide-react';
import { useDevice } from '@/hooks/use-device';
import { useState, useSyncExternalStore } from 'react';
import { sessionMeasurements } from '@/lib/storage/session-measurements';
import styles from './device-overview.module.css';
export function DeviceOverview() {
  const t = useTranslations(),
    device = useDevice();
  const [expanded, setExpanded] = useState(false);
  const refresh = useSyncExternalStore(
    sessionMeasurements.subscribe,
    sessionMeasurements.getRefresh,
    () => null,
  );
  const rows = [
    ['browser', device?.browser ?? '—'],
    ['homeDiscovery.deviceOs', device?.os ?? '—'],
    ['homeDiscovery.deviceScreen', device ? `${device.screenWidth} × ${device.screenHeight}` : '—'],
    ['viewportSize', device ? `${device.viewportWidth} × ${device.viewportHeight}` : '—'],
    ['dpr', device?.dpr ?? '—'],
    [
      'orientation',
      device ? t(device.orientation.includes('landscape') ? 'landscape' : 'portrait') : '—',
    ],
    ['refresh', refresh?.value ? `≈ ${refresh.value.toFixed(1)} Hz` : t('notTested')],
    [
      'capabilities',
      device
        ? [
            ...(device.capabilities.canvas ? ['Canvas'] : []),
            ...(device.capabilities.pointer ? ['PointerEvent'] : []),
            ...(device.capabilities.touch ? ['Touch'] : []),
          ].join(' · ') || '—'
        : '—',
    ],
  ] as const;
  const readings = rows.map(([key, value]) => (
    <div className={styles.reading} key={key}>
      <dt>{t(key)}</dt>
      <dd>{value}</dd>
    </div>
  ));
  return (
    <section className={styles.panel} aria-labelledby="home-device-title">
      <div className={styles.header}>
        <h2 id="home-device-title">
          <Monitor size={21} aria-hidden="true" />
          {t('overview')}
        </h2>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls="home-device-details"
          onClick={() => setExpanded((value) => !value)}
        >
          {t('homeDiscovery.deviceDetails')}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
      <dl className={styles.readings}>{readings.slice(0, 4)}</dl>
      <div id="home-device-details" className={styles.details} hidden={!expanded}>
        <dl className={styles.readings}>{readings.slice(4)}</dl>
        <p>{t('overviewNote')}</p>
        <p className={styles.localNote}>
          <ShieldCheck size={16} aria-hidden="true" />
          {t('localOnly')}
        </p>
      </div>
    </section>
  );
}
