import { useMemo, useState } from 'react';
import { ArrowUpDown, Backpack, Hand, Trash2 } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { Dialog } from '../../components/Dialog';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useNotify } from '../../components/Notify';
import { ItemIcon } from '../../assets/art';
import { ITEMS } from '../../game/items/items';
import { capacityOf, loadOf } from '../../game/engine/inventory';
import { checkCondition } from '../../game/engine/conditions';
import { audio } from '../../services/audio/audio';
import type { ItemCategory, ItemId, Rarity } from '../../game/models/types';
import { StatDeltaList } from '../game/Deltas';

type SortKey = 'name' | 'category' | 'weight' | 'rarity';
const RARITY_ORDER: Record<Rarity, number> = { unique: 0, rare: 1, uncommon: 2, common: 3 };
const CAT_ORDER: ItemCategory[] = ['food', 'water', 'medical', 'tool', 'clothing', 'equipment', 'navigation', 'communication', 'shelter', 'story'];

export default function InventoryDialog({ onClose }: { onClose: () => void }) {
  const { state, useItem, dropItem } = useGame();
  const { t, L, lang } = useT();
  const notify = useNotify();
  const [filter, setFilter] = useState<ItemCategory | 'all'>('all');
  const [sort, setSort] = useState<SortKey>('category');
  const [sel, setSel] = useState<ItemId | null>(null);
  const [confirmDrop, setConfirmDrop] = useState(false);

  const owned = useMemo(() => (state ? (Object.keys(state.inventory) as ItemId[]).filter((id) => (state.inventory[id] ?? 0) > 0 && ITEMS[id]) : []), [state]);
  const cats = CAT_ORDER.filter((c) => owned.some((id) => ITEMS[id].category === c));
  const list = useMemo(() => {
    const coll = new Intl.Collator(lang);
    const arr = owned.filter((id) => filter === 'all' || ITEMS[id].category === filter);
    const byName = (a: ItemId, b: ItemId) => coll.compare(L(ITEMS[a].name), L(ITEMS[b].name));
    return arr.sort((a, b) => {
      const A = ITEMS[a]; const B = ITEMS[b];
      if (sort === 'category') return CAT_ORDER.indexOf(A.category) - CAT_ORDER.indexOf(B.category) || byName(a, b);
      if (sort === 'weight') return B.weight - A.weight || byName(a, b);
      if (sort === 'rarity') return RARITY_ORDER[A.rarity] - RARITY_ORDER[B.rarity] || byName(a, b);
      return byName(a, b);
    });
  }, [owned, filter, sort, lang, L]);

  if (!state) return null;
  const load = loadOf(state.inventory);
  const cap = capacityOf(state);
  const current = sel && (state.inventory[sel] ?? 0) > 0 ? sel : null;
  const def = current ? ITEMS[current] : null;
  const canUse = !!def?.use && state.phase !== 'ended' && checkCondition(state, def.useRequires);

  const doUse = () => {
    if (!def || !canUse) return;
    useItem(def.id);
    audio.sfx(def.category === 'food' || def.category === 'water' || def.category === 'medical' ? 'gain' : 'pickup');
    notify(t('inv.used', { name: L(def.name) }));
  };
  const doDrop = () => {
    if (!def) return;
    setConfirmDrop(false);
    dropItem(def.id, 1);
    notify(t('inv.removed', { name: L(def.name) }), 'info');
  };

  return (
    <Dialog open onClose={onClose} title={t('inv.title')} icon={<Backpack aria-hidden="true" className="dialog__icon" />} size="xl">
      <div className="inv">
        <div className="inv__toolbar">
          <div className="capacity" aria-label={t('inv.capacityAria', { load, cap })} role="img">
            <span className="capacity__text" aria-hidden="true">{t('inv.capacity', { load, cap })}</span>
            <span className={`capacity__track${load / cap > 0.85 ? ' is-full' : ''}`} aria-hidden="true">
              <span className="capacity__fill" style={{ transform: `scaleX(${Math.min(1, load / cap)})` }} />
            </span>
          </div>
          <label className="select">
            <ArrowUpDown aria-hidden="true" />
            <span className="sr-only">{t('inv.sort')}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label={t('inv.sort')}>
              {(['name', 'category', 'weight', 'rarity'] as const).map((k) => <option key={k} value={k}>{t('inv.sort')}: {t(`inv.sort.${k}`)}</option>)}
            </select>
          </label>
        </div>
        {cats.length > 1 && (
          <div className="filter-row" role="group" aria-label={t('inv.filter')}>
            {(['all', ...cats] as const).map((c) => (
              <button key={c} type="button" className="filter-btn" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c === 'all' ? t('inv.all') : t(`cat.${c}`)}
              </button>
            ))}
          </div>
        )}

        <div className="inv__layout">
          {list.length ? (
            <ul className="inv__grid">
              {list.map((id) => {
                const d = ITEMS[id];
                return (
                  <li key={id}>
                    <button
                      type="button"
                      className={`item-tile rarity--${d.rarity}${current === id ? ' is-selected' : ''}`}
                      aria-pressed={current === id}
                      onClick={() => setSel(id)}
                    >
                      <ItemIcon id={id} className="item-tile__icon" />
                      <span className="item-tile__name">{L(d.name)}</span>
                      <span className="item-tile__qty">{t('inv.qty', { n: state.inventory[id] ?? 0 })}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="empty">{t('inv.empty')}</p>
          )}

          <aside className="inv__detail" aria-live="polite">
            {def ? (
              <>
                <div className="inv__detail-head">
                  <ItemIcon id={def.id} className="inv__detail-icon" />
                  <div>
                    <h3 className="inv__detail-name">{L(def.name)}</h3>
                    <span className={`tag rarity-tag rarity--${def.rarity}`}>{t(`rarity.${def.rarity}`)}</span>
                  </div>
                </div>
                <p className="inv__desc">{L(def.desc)}</p>
                <dl className="kv">
                  <div><dt>{t('inv.quantity')}</dt><dd>{state.inventory[def.id]}</dd></div>
                  <div><dt>{t('inv.category')}</dt><dd>{t(`cat.${def.category}`)}</dd></div>
                  <div><dt>{t('inv.weight')}</dt><dd>{def.weight}</dd></div>
                  <div><dt>{t('inv.type')}</dt><dd>{def.consumable ? t('inv.consumable') : t('inv.permanent')}</dd></div>
                </dl>
                {def.passive && (
                  <p className="passive"><span className="label">{t('inv.passive')}</span>{L(def.passive)}</p>
                )}
                {def.use?.stats && (
                  <div className="inv__effect"><span className="label">{t('inv.useEffect')}</span><StatDeltaList delta={def.use.stats} /></div>
                )}
                <div className="inv__actions">
                  {def.use && (
                    <button type="button" className="btn btn--primary" disabled={!canUse} onClick={doUse} data-sfx="none">
                      <Hand aria-hidden="true" />{t('inv.use')}
                    </button>
                  )}
                  {def.rarity !== 'unique' ? (
                    <button type="button" className="btn btn--ghost" onClick={() => setConfirmDrop(true)} disabled={state.phase === 'ended'}>
                      <Trash2 aria-hidden="true" />{t('inv.remove')}
                    </button>
                  ) : (
                    <p className="hint">{t('inv.unique')}</p>
                  )}
                </div>
                {def.use && !canUse && <p className="hint">{t('inv.cannotUse')}</p>}
              </>
            ) : (
              <p className="muted">{t('inv.select')}</p>
            )}
          </aside>
        </div>
      </div>
      {def && (
        <ConfirmDialog
          open={confirmDrop}
          title={t('inv.removeTitle', { name: L(def.name) })}
          text={t('inv.removeText')}
          confirmLabel={t('inv.remove')}
          danger
          onCancel={() => setConfirmDrop(false)}
          onConfirm={doDrop}
        />
      )}
    </Dialog>
  );
}
