import { ArrowDown, ArrowUp } from 'lucide-react';
import { useT } from '../../locales/i18n';
import { ITEMS } from '../../game/items/items';
import { STAT_KEYS, type ItemId, type Stats } from '../../game/models/types';
import { ItemIcon } from '../../assets/art';
import { statIcon } from '../../components/icons';

const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');

/** List of stat changes with +/− and icons. `invert` shows positive numbers as losses (consumption). */
export function StatDeltaList({ delta, invert }: { delta: Partial<Stats>; invert?: boolean }) {
  const { t, scenario } = useT();
  const rows = STAT_KEYS.filter((k) => (delta[k] ?? 0) !== 0);
  if (!rows.length) return null;
  return (
    <ul className="delta-list">
      {rows.map((k) => {
        const raw = Math.round(delta[k] ?? 0);
        const v = invert ? -raw : raw;
        const Icon = statIcon(k, scenario);
        return (
          <li key={k} className={`delta ${v > 0 ? 'delta--up' : 'delta--down'}`}>
            <Icon aria-hidden="true" className="delta__icon" />
            <span className="delta__label">{t(`stat.${k}`)}</span>
            <span className="delta__value">
              {v > 0 ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" />}{sign(v)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function ItemDeltaList({ delta }: { delta: Partial<Record<ItemId, number>> }) {
  const { L } = useT();
  const rows = (Object.keys(delta) as ItemId[]).filter((k) => (delta[k] ?? 0) !== 0 && ITEMS[k]);
  if (!rows.length) return null;
  return (
    <ul className="delta-list">
      {rows.map((k) => {
        const v = delta[k] ?? 0;
        return (
          <li key={k} className={`delta delta--item ${v > 0 ? 'delta--up' : 'delta--down'}`}>
            <ItemIcon id={k} className="delta__item-icon" />
            <span className="delta__label">{L(ITEMS[k].name)}</span>
            <span className="delta__value">{sign(v)}</span>
          </li>
        );
      })}
    </ul>
  );
}
