import { Backpack, BookOpen, Map as MapIcon, Settings, Users } from 'lucide-react';
import { useT } from '../../locales/i18n';

export type PanelId = 'inventory' | 'map' | 'journal' | 'people' | 'settings';

const ITEMS: { id: PanelId; Icon: typeof Backpack }[] = [
  { id: 'inventory', Icon: Backpack },
  { id: 'map', Icon: MapIcon },
  { id: 'journal', Icon: BookOpen },
  { id: 'people', Icon: Users },
  { id: 'settings', Icon: Settings },
];

/** Side rail on desktop, bottom tab bar on mobile (one-handed reach). Opens accessible panels. */
export function GameNav({ active, onOpen }: { active: PanelId | null; onOpen: (p: PanelId) => void }) {
  const { t } = useT();
  return (
    <nav className="game-nav" aria-label={t('nav.label')}>
      <ul className="game-nav__list">
        {ITEMS.map(({ id, Icon }) => (
          <li key={id}>
            <button
              type="button"
              className="game-nav__btn"
              aria-haspopup="dialog"
              aria-expanded={active === id}
              onClick={() => onOpen(id)}
            >
              <Icon aria-hidden="true" className="game-nav__icon" />
              <span className="game-nav__label">{t(`nav.${id}`)}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
