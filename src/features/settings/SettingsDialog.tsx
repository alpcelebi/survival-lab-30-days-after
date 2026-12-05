import { Settings } from 'lucide-react';
import { Dialog } from '../../components/Dialog';
import { useT } from '../../locales/i18n';
import { SettingsPanel } from './SettingsPanel';

export default function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { t } = useT();
  return (
    <Dialog open onClose={onClose} title={t('settings.title')} icon={<Settings aria-hidden="true" className="dialog__icon" />} size="md">
      <SettingsPanel />
    </Dialog>
  );
}
