import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import { useT } from '../locales/i18n';

type Kind = 'ok' | 'info' | 'error';
interface Note { id: number; text: string; kind: Kind }
const NotifyCtx = createContext<(text: string, kind?: Kind) => void>(() => {});

/** App-level status notifications (save import/export, sharing...). */
export function NotifyProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const seq = useRef(0);
  const notify = useCallback((text: string, kind: Kind = 'ok') => {
    const id = ++seq.current;
    setNotes((n) => [...n.slice(-2), { id, text, kind }]);
  }, []);
  const remove = (id: number) => setNotes((n) => n.filter((x) => x.id !== id));
  return (
    <NotifyCtx.Provider value={notify}>
      {children}
      <div className="notes" role="status" aria-live="polite">
        {notes.map((n) => <NoteItem key={n.id} note={n} onDone={() => remove(n.id)} />)}
      </div>
    </NotifyCtx.Provider>
  );
}

function NoteItem({ note, onDone }: { note: Note; onDone: () => void }) {
  const { t } = useT();
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => { const id = window.setTimeout(() => done.current(), note.kind === 'error' ? 6000 : 3800); return () => window.clearTimeout(id); }, [note.kind]);
  const Icon = note.kind === 'error' ? TriangleAlert : note.kind === 'info' ? Info : CircleCheck;
  return (
    <div className={`note note--${note.kind}`}>
      <Icon className="note__icon" aria-hidden="true" />
      <span className="note__text">{note.text}</span>
      <button type="button" className="icon-btn icon-btn--sm" onClick={onDone} aria-label={t('a11y.dismiss')}><X aria-hidden="true" /></button>
    </div>
  );
}

export const useNotify = () => useContext(NotifyCtx);
