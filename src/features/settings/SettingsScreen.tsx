import { Settings } from 'lucide-react';
import { ScreenShell } from '../../components/ScreenShell';
import { useT } from '../../locales/i18n';
import { SettingsPanel } from './SettingsPanel';

export default function SettingsScreen() {
  const { t } = useT();
  return (
    <ScreenShell title={t('settings.title')} icon={<Settings aria-hidden="true" />}>
      <SettingsPanel />
    </ScreenShell>
  );
}
