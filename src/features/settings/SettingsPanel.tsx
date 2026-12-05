import { useEffect, useRef, useState } from 'react';
import { Download, Expand, Shrink, TriangleAlert, Upload, Volume2, Monitor, Database, Languages } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useNotify } from '../../components/Notify';
import type { Settings } from '../../services/storage/storage';

const SIZES: Settings['textSize'][] = ['sm', 'md', 'lg', 'xl'];

function Toggle({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <label className="toggle">
      <span className="toggle__text">{label}{hint && <small>{hint}</small>}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="toggle__track" aria-hidden="true"><span className="toggle__thumb" /></span>
    </label>
  );
}

function Slider({ label, value, onChange, disabled }: { label: string; value: number; onChange: (v: number) => void; disabled?: boolean }) {
  return (
    <label className={`slider${disabled ? ' is-disabled' : ''}`}>
      <span className="slider__label">{label}<output>{Math.round(value * 100)}%</output></span>
      <input type="range" min={0} max={100} step={5} value={Math.round(value * 100)} disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value) / 100)} style={{ ['--val' as string]: `${value * 100}%` }} />
    </label>
  );
}

/** Settings content shared by the menu Settings screen and the in-game Settings panel. */
export function SettingsPanel() {
  const { settings, setSettings, exportSave, importSave, resetCurrent, resetAll, state } = useGame();
  const { t } = useT();
  const notify = useNotify();
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirm, setConfirm] = useState<'current' | 'all' | null>(null);
  const fsEnabled = typeof document !== 'undefined' && !!document.fullscreenEnabled;
  const [isFs, setIsFs] = useState(() => typeof document !== 'undefined' && !!document.fullscreenElement);
  useEffect(() => {
    const on = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  const toggleFs = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { notify(t('notice.fullscreenFailed'), 'error'); }
  };
  const doExport = () => {
    const data = exportSave();
    if (!data) { notify(t('notice.exportNone'), 'info'); return; }
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `survival-lab-day${state?.day ?? 0}-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    notify(t('notice.exportOk'));
  };
  const onFile = (f: File | undefined) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const ok = importSave(String(r.result ?? ''));
      notify(ok ? t('notice.importOk') : t('notice.importFailed'), ok ? 'ok' : 'error');
    };
    r.onerror = () => notify(t('notice.importReadError'), 'error');
    r.readAsText(f);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="settings">
      <section className="settings__group" aria-labelledby="set-lang">
        <h2 id="set-lang" className="section-title"><Languages aria-hidden="true" />{t('settings.language')}</h2>
        <div className="segmented" role="radiogroup" aria-labelledby="set-lang">
          {(['en', 'tr'] as const).map((l) => (
            <button key={l} type="button" role="radio" aria-checked={settings.lang === l} lang={l} className="segmented__btn" onClick={() => setSettings({ lang: l })}>
              {l === 'en' ? 'English' : 'Türkçe'}
            </button>
          ))}
        </div>
      </section>

      <section className="settings__group" aria-labelledby="set-audio">
        <h2 id="set-audio" className="section-title"><Volume2 aria-hidden="true" />{t('settings.audio')}</h2>
        <Slider label={t('settings.master')} value={settings.master} onChange={(v) => setSettings({ master: v })} />
        <Toggle label={t('settings.musicOn')} checked={settings.musicOn} onChange={(v) => setSettings({ musicOn: v })} />
        <Slider label={t('settings.music')} value={settings.music} onChange={(v) => setSettings({ music: v })} disabled={!settings.musicOn} />
        <Toggle label={t('settings.sfxOn')} checked={settings.sfxOn} onChange={(v) => setSettings({ sfxOn: v })} />
        <Slider label={t('settings.sfx')} value={settings.sfx} onChange={(v) => setSettings({ sfx: v })} disabled={!settings.sfxOn} />
      </section>

      <section className="settings__group" aria-labelledby="set-display">
        <h2 id="set-display" className="section-title"><Monitor aria-hidden="true" />{t('settings.display')}</h2>
        <Toggle label={t('settings.reducedMotion')} hint={t('settings.reducedMotionHint')} checked={settings.reducedMotion} onChange={(v) => setSettings({ reducedMotion: v })} />
        <div className="field">
          <span className="field__label" id="set-size">{t('settings.textSize')}</span>
          <div className="segmented" role="radiogroup" aria-labelledby="set-size">
            {SIZES.map((s) => (
              <button key={s} type="button" role="radio" aria-checked={settings.textSize === s} className={`segmented__btn size-${s}`} onClick={() => setSettings({ textSize: s })}>
                {t(`settings.text.${s}`)}
              </button>
            ))}
          </div>
        </div>
        {fsEnabled && (
          <div className="field field--row">
            <span className="field__label">{t('settings.fullscreen')}</span>
            <button type="button" className="btn btn--ghost btn--sm" onClick={toggleFs}>
              {isFs ? <Shrink aria-hidden="true" /> : <Expand aria-hidden="true" />}
              {isFs ? t('settings.exitFullscreen') : t('settings.enterFullscreen')}
            </button>
          </div>
        )}
      </section>

      <section className="settings__group" aria-labelledby="set-data">
        <h2 id="set-data" className="section-title"><Database aria-hidden="true" />{t('settings.data')}</h2>
        <p className="hint">{t('settings.storageNote')}</p>
        <div className="btn-row">
          <button type="button" className="btn btn--ghost" onClick={doExport}><Download aria-hidden="true" />{t('settings.export')}</button>
          <button type="button" className="btn btn--ghost" onClick={() => fileRef.current?.click()}><Upload aria-hidden="true" />{t('settings.import')}</button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
        <div className="danger-zone">
          <button type="button" className="btn btn--ghost btn--warn" disabled={!state} onClick={() => setConfirm('current')}>{t('settings.resetCurrent')}</button>
          <button type="button" className="btn btn--danger" onClick={() => setConfirm('all')}><TriangleAlert aria-hidden="true" />{t('settings.resetAll')}</button>
        </div>
      </section>

      <ConfirmDialog
        open={confirm === 'current'}
        title={t('settings.resetCurrentTitle')}
        text={t('settings.resetCurrentText')}
        confirmLabel={t('settings.resetCurrent')}
        danger
        onCancel={() => setConfirm(null)}
        onConfirm={() => { setConfirm(null); resetCurrent(); notify(t('notice.resetCurrentDone'), 'info'); }}
      />
      <ConfirmDialog
        open={confirm === 'all'}
        title={t('settings.resetAllTitle')}
        text={t('settings.resetAllText')}
        confirmLabel={t('settings.resetAllConfirm')}
        danger
        onCancel={() => setConfirm(null)}
        onConfirm={() => { setConfirm(null); resetAll(); notify(t('notice.resetAllDone'), 'info'); }}
      />
    </div>
  );
}
