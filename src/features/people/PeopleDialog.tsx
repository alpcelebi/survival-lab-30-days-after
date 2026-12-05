import { Users } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { relWord } from './relations';
import { Dialog } from '../../components/Dialog';
import { Portrait } from '../../assets/art';
import { CHARACTERS, CHARACTER_IDS } from '../../game/characters/characters';

const relTone = (rel: number) => (rel <= -10 ? 'bad' : rel < 15 ? 'neutral' : 'good');

export default function PeopleDialog({ onClose }: { onClose: () => void }) {
  const { state } = useGame();
  const { t, L } = useT();
  if (!state) return null;
  const met = CHARACTER_IDS.filter((id) => state.characters[id]?.state !== 'unknown');
  return (
    <Dialog open onClose={onClose} title={t('people.title')} icon={<Users aria-hidden="true" className="dialog__icon" />} size="lg">
      {met.length ? (
        <ul className="people">
          {met.map((id) => {
            const def = CHARACTERS[id];
            const rt = state.characters[id];
            return (
              <li key={id} className="person">
                <Portrait id={id} className="person__portrait" />
                <div className="person__body">
                  <h3 className="person__name">{L(def.name)}</h3>
                  <p className="person__role">{L(def.role)}</p>
                  <div className="person__tags">
                    <span className={`tag tag--rel-${relTone(rt.rel)}`}><span className="sr-only">{t('people.relation')}: </span>{t(relWord(rt.rel))}</span>
                    {rt.state !== 'met' && <span className={`tag tag--state tag--state-${rt.state}`}>{t(`cstate.${rt.state}`)}</span>}
                  </div>
                  <p className="person__bio">{L(def.bio)}</p>
                  {rt.known.length > 0 && (
                    <div className="person__known">
                      <span className="label">{t('people.known')}</span>
                      <ul>{rt.known.map((k, i) => <li key={i}>{L(k)}</li>)}</ul>
                    </div>
                  )}
                  <p className="person__seen">{rt.lastSeenDay ? t('people.lastSeen', { n: rt.lastSeenDay }) : t('people.neverSeen')}</p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : <p className="empty">{t('people.empty')}</p>}
    </Dialog>
  );
}
