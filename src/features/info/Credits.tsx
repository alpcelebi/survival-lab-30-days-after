import { FlaskConical, Info, Scale, ShieldAlert } from 'lucide-react';
import { ScreenShell } from '../../components/ScreenShell';
import { Logo } from '../../assets/art';
import { useT } from '../../locales/i18n';

const VERSION = '1.0.0';

export default function Credits() {
  const { t } = useT();
  return (
    <ScreenShell title={t('credits.title')} icon={<Info aria-hidden="true" />}>
      <div className="credits">
        <Logo className="credits__logo" />
        <p className="credits__lab"><FlaskConical aria-hidden="true" />{t('credits.lab')}</p>
        <p className="lead">{t('credits.built')}</p>
        <p>{t('credits.art')}</p>
        <section className="card" aria-labelledby="cr-lic">
          <h2 id="cr-lic" className="section-title"><Scale aria-hidden="true" />{t('credits.licensesTitle')}</h2>
          <ul className="plain-list licences">
            <li>{t('credits.react')}</li>
            <li>{t('credits.lucide')}</li>
            <li>{t('credits.vite')}</li>
          </ul>
        </section>
        <section className="card card--warn" aria-labelledby="cr-disc">
          <h2 id="cr-disc" className="section-title"><ShieldAlert aria-hidden="true" />{t('credits.disclaimerTitle')}</h2>
          <p>{t('credits.disclaimer')}</p>
        </section>
        <p className="muted credits__version">{t('credits.version', { v: VERSION })}</p>
      </div>
    </ScreenShell>
  );
}
