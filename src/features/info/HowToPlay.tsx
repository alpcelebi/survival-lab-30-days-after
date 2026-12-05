import { Backpack, CircleHelp, CloudRain, Flag, Hammer, HeartPulse, House, Save, Scale, Shield, Signpost, Sunrise, Users, Gauge } from 'lucide-react';
import { ScreenShell } from '../../components/ScreenShell';
import { useT, type TKey } from '../../locales/i18n';

const SECTIONS: { id: string; Icon: typeof Backpack }[] = [
  { id: 'stats', Icon: Gauge }, { id: 'zero', Icon: HeartPulse }, { id: 'cycle', Icon: Sunrise },
  { id: 'decisions', Icon: Signpost }, { id: 'camp', Icon: Hammer }, { id: 'inventory', Icon: Backpack },
  { id: 'equipment', Icon: Shield }, { id: 'relations', Icon: Users }, { id: 'weather', Icon: CloudRain },
  { id: 'shelter', Icon: House }, { id: 'difficulty', Icon: Scale }, { id: 'saving', Icon: Save }, { id: 'endings', Icon: Flag },
];

export default function HowToPlay() {
  const { t } = useT();
  return (
    <ScreenShell title={t('howto.title')} icon={<CircleHelp aria-hidden="true" />} wide>
      <p className="lead">{t('howto.intro')}</p>
      <div className="howto-grid">
        {SECTIONS.map(({ id, Icon }) => (
          <section key={id} className="card howto-card" aria-labelledby={`ht-${id}`}>
            <h2 id={`ht-${id}`} className="section-title"><Icon aria-hidden="true" />{t(`howto.${id}.title` as TKey)}</h2>
            <p>{t(`howto.${id}.body` as TKey)}</p>
          </section>
        ))}
      </div>
      <p className="notice notice--info disclaimer">{t('howto.disclaimer')}</p>
    </ScreenShell>
  );
}
