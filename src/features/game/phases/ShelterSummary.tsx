import { House } from 'lucide-react';
import { useGame } from '../../../hooks/useGame';
import { useT } from '../../../locales/i18n';

const KEYS = ['condition', 'safety', 'comfort', 'protection'] as const;

/** Shelter name + four small bars (condition, safety, comfort, protection). */
export function ShelterSummary({ detailed }: { detailed?: boolean }) {
  const { state } = useGame();
  const { t } = useT();
  if (!state) return null;
  const sh = state.shelter;
  const keys = detailed ? KEYS : (['condition'] as const);
  return (
    <div className="info-card">
      <span className="label">{t('shelter.label')}</span>
      <p className="info-card__value"><House aria-hidden="true" />{t(`shelter.${sh.id}`)}</p>
      {sh.id !== 'none' && (
        <dl className="mini-bars">
          {keys.map((k) => (
            <div key={k} className={`mini-bar${k === 'condition' && sh[k] < 30 ? ' is-low' : ''}`}>
              <dt>{t(`shelter.${k}`)}</dt>
              <dd>
                <span className="mini-bar__track" aria-hidden="true"><span className="mini-bar__fill" style={{ transform: `scaleX(${sh[k] / 100})` }} /></span>
                <span className="mini-bar__num">{sh[k]}%</span>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
