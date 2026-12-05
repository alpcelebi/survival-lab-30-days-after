import { useEffect, useMemo, useRef } from 'react';
import { Copy, Download, Link, Share2, Swords } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { useNotify } from '../../components/Notify';
import { ACHIEVEMENTS } from '../../game/achievements/achievements';
import { ENDING_MAP } from '../../game/endings/endings';
import { scoreBreakdown } from '../../game/engine/score';
import { drawResultCard } from '../../services/sharing/resultCard';
import { appUrl, canvasToBlob, copyText, downloadBlob, shareResult } from '../../services/sharing/share';

/** Achievements ranked from most to least notable (endings and long runs first). */
const NOTABLE = ['thirty_days', 'guardian', 'evacuation_complete', 'radio_restored', 'against_all_odds', 'never_give_up', 'community_member', 'independent', 'explorer', 'trusted_companion', 'storm_ready', 'collector', 'resourceful', 'helping_hand', 'five_days', 'first_night'];

export function SharePanel() {
  const { state } = useGame();
  const { t, L, lang } = useT();
  const notify = useNotify();
  const canvas = useRef<HTMLCanvasElement>(null);

  const info = useMemo(() => {
    if (!state) return null;
    const b = scoreBreakdown(state);
    const score = state.score ?? b.total;
    const difficulty = t(`difficulty.${state.difficulty}`);
    const ending = state.ending ? L(ENDING_MAP[state.ending].title) : t('ending.didNotSurvive');
    const ranked = [...state.runAchievements].sort((a, c) => (NOTABLE.indexOf(a) + 100) % 100 - (NOTABLE.indexOf(c) + 100) % 100);
    const ach = ranked.length ? ACHIEVEMENTS.find((a) => a.id === ranked[0]) : undefined;
    const summary = state.ending
      ? t('share.summarySurvived', { days: b.daysSurvived, ending, difficulty, score: score.toLocaleString(lang) })
      : t('share.summaryDied', { days: b.daysSurvived, difficulty, score: score.toLocaleString(lang) });
    return { b, score, difficulty, ending, ach, summary };
  }, [state, t, L, lang]);

  useEffect(() => {
    if (!canvas.current || !state || !info) return;
    drawResultCard(canvas.current, {
      appTitle: 'Survival Lab',
      scenario: t('app.scenario'),
      headline: info.ending,
      failed: !state.ending,
      rows: [
        { label: t('share.card.days'), value: `${info.b.daysSurvived} / 30` },
        { label: t('share.card.difficulty'), value: info.difficulty },
        { label: t('share.card.score'), value: info.score.toLocaleString(lang) },
      ],
      achievement: info.ach ? { label: t('share.card.achievement'), value: L(info.ach.name) } : undefined,
      url: appUrl().replace(/^https?:\/\//, ''),
      branding: t('app.branding'),
      seed: state.seed,
    });
  }, [state, info, t, L, lang]);

  if (!state || !info) return null;
  const url = appUrl();
  const fileName = `survival-lab-${state.ending ?? 'fallen'}-${info.score}.png`;

  const onDownload = async () => {
    const blob = canvas.current ? await canvasToBlob(canvas.current) : null;
    if (!blob) { notify(t('share.downloadFailed'), 'error'); return; }
    downloadBlob(blob, fileName);
    notify(t('share.downloaded'));
  };
  const onShare = async () => {
    const blob = canvas.current ? await canvasToBlob(canvas.current) : null;
    const r = await shareResult({ title: `Survival Lab — ${t('app.scenario')}`, text: info.summary, url, blob });
    if (r === 'shared') notify(t('share.shared'));
    else if (r === 'copied') notify(t('share.failed'), 'info');
    else if (r === 'failed') notify(t('share.copyFailed'), 'error');
  };
  const onCopy = async (text: string) => notify((await copyText(text)) ? t('share.copied') : t('share.copyFailed'), 'ok');

  return (
    <section className="card share" aria-labelledby="share-h">
      <h2 id="share-h" className="section-title"><Share2 aria-hidden="true" />{t('share.title')}</h2>
      <canvas ref={canvas} className="share__canvas" role="img" aria-label={t('share.cardAlt', { summary: info.summary })} />
      <div className="btn-row share__actions">
        <button type="button" className="btn btn--primary" onClick={onDownload}><Download aria-hidden="true" />{t('share.download')}</button>
        <button type="button" className="btn btn--ghost" onClick={onShare}><Share2 aria-hidden="true" />{t('share.share')}</button>
        <button type="button" className="btn btn--ghost" onClick={() => onCopy(`${info.summary} ${url}`)}><Copy aria-hidden="true" />{t('share.copyText')}</button>
        <button type="button" className="btn btn--ghost" onClick={() => onCopy(url)}><Link aria-hidden="true" />{t('share.copyUrl')}</button>
        <button type="button" className="btn btn--ghost" onClick={() => onCopy(`${t('share.challengeText', { score: info.score.toLocaleString(lang) })} ${url}`)}><Swords aria-hidden="true" />{t('share.challenge')}</button>
      </div>
    </section>
  );
}
