import { TriangleAlert } from 'lucide-react';
import { CRITICAL_THRESHOLD, LOW_THRESHOLD } from '../game/balance/config';
import type { StatKey } from '../game/models/types';
import { useT } from '../locales/i18n';
import { statIcon } from './icons';

export type StatLevel = 'ok' | 'low' | 'critical';
export const statLevel = (v: number): StatLevel => (v <= CRITICAL_THRESHOLD ? 'critical' : v <= LOW_THRESHOLD ? 'low' : 'ok');

/** One resource meter: icon, label, animated bar, number; critical/low states use text + icon, not colour only. */
export function StatMeter({ stat, value }: { stat: StatKey; value: number }) {
  const { t, scenario } = useT();
  const Icon = statIcon(stat, scenario);
  const level = statLevel(value);
  const label = t(`stat.${stat}`);
  const stateText = level === 'critical' ? ` (${t('stat.critical')})` : level === 'low' ? ` (${t('stat.low')})` : '';
  return (
    <div className={`meter meter--${stat} meter--${level}`} role="group" aria-label={t('stat.aria', { stat: label, value, state: stateText })}>
      <div className="meter__top" aria-hidden="true">
        <Icon className="meter__icon" />
        <span className="meter__label">{label}</span>
        {level === 'critical' && <TriangleAlert className="meter__alert" />}
        <span className="meter__value">{value}</span>
      </div>
      <div className="meter__track" aria-hidden="true">
        <div className="meter__fill" style={{ transform: `scaleX(${Math.max(0, Math.min(100, value)) / 100})` }} />
      </div>
      {level !== 'ok' && (
        <span className="meter__state" aria-hidden="true">{level === 'critical' ? t('stat.critical') : t('stat.low')}</span>
      )}
    </div>
  );
}
