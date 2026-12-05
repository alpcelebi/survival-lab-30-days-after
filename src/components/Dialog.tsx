import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useT } from '../locales/i18n';

/** Stack of open dialogs, so Esc / focus trapping only applies to the topmost one. */
const stack: string[] = [];

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  icon?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Role alertdialog for confirmations. */
  alert?: boolean;
  className?: string;
}

/**
 * Accessible modal dialog: role=dialog, aria-modal, focus trap, Esc to close,
 * focus returns to the opener. Renders as a bottom sheet on small screens (CSS).
 */
export function Dialog({ open, onClose, title, icon, children, footer, size = 'md', alert, className }: DialogProps) {
  const { t } = useT();
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    stack.push(id);
    const root = ref.current;
    // Focus first meaningful element (not the close button if something else exists).
    const raf = requestAnimationFrame(() => {
      if (!root) return;
      const auto = root.querySelector<HTMLElement>('[data-autofocus]');
      const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE));
      (auto ?? items.find((el) => !el.classList.contains('dialog__close')) ?? items[0] ?? root).focus();
    });
    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== id) return;
      if (e.key === 'Escape') { e.stopPropagation(); closeRef.current(); return; }
      if (e.key === 'Tab' && root) {
        const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement);
        if (!items.length) { e.preventDefault(); return; }
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey, true);
    document.body.classList.add('has-dialog');
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey, true);
      const i = stack.indexOf(id);
      if (i >= 0) stack.splice(i, 1);
      if (!stack.length) document.body.classList.remove('has-dialog');
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [open, id]);

  if (!open) return null;
  return createPortal(
    <div className="dialog-layer" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div
        ref={ref}
        className={`dialog dialog--${size}${className ? ` ${className}` : ''}`}
        role={alert ? 'alertdialog' : 'dialog'}
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        tabIndex={-1}
      >
        <header className="dialog__header">
          <h2 className="dialog__title" id={`${id}-title`}>{icon}{title}</h2>
          <button type="button" className="icon-btn dialog__close" onClick={onClose} aria-label={t('a11y.closeDialog')}>
            <X aria-hidden="true" />
          </button>
        </header>
        <div className="dialog__body">{children}</div>
        {footer && <footer className="dialog__footer">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
