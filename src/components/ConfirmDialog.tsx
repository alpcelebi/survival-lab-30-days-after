import { TriangleAlert } from 'lucide-react';
import { Dialog } from './Dialog';
import { useT } from '../locales/i18n';

export interface ConfirmProps {
  open: boolean;
  title: string;
  text: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, text, confirmLabel, danger, onConfirm, onCancel }: ConfirmProps) {
  const { t } = useT();
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      alert
      size="sm"
      title={title}
      icon={danger ? <TriangleAlert className="dialog__icon dialog__icon--danger" aria-hidden="true" /> : undefined}
      footer={
        <>
          <button type="button" className="btn btn--ghost" onClick={onCancel} data-autofocus>{t('common.cancel')}</button>
          <button type="button" className={`btn ${danger ? 'btn--danger' : 'btn--primary'}`} onClick={onConfirm}>
            {confirmLabel ?? t('common.confirm')}
          </button>
        </>
      }
    >
      <p className="dialog__text">{text}</p>
    </Dialog>
  );
}
