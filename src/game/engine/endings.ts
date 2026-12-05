import { ENDINGS } from '../endings/endings';
import { WEATHER } from '../balance/config';
import { LOCATIONS } from '../world/locations';
import type { EndingId, GameState, Loc } from '../models/types';
import { checkCondition } from './conditions';

/** Deterministic ending resolution: first ending (by priority) whose conditions hold. */
export function resolveEnding(s: GameState): EndingId {
  for (const e of ENDINGS) if (checkCondition(s, e.conditions)) return e.id;
  return 'lone';
}

const WEATHER_NAMES: Record<string, Loc> = {
  clear: { en: 'under a clear, indifferent sky', tr: 'açık ve kayıtsız bir gökyüzünün altında' },
  cloudy: { en: 'under a grey sky', tr: 'gri bir gökyüzünün altında' },
  rain: { en: 'in the steady rain', tr: 'durmayan yağmurun altında' },
  heavyRain: { en: 'while the rain hammered the streets', tr: 'yağmur sokakları döverken' },
  cold: { en: 'in the bitter cold', tr: 'iliklere işleyen soğukta' },
  fog: { en: 'somewhere in the fog', tr: 'sisin içinde bir yerde' },
  storm: { en: 'as the storm tore at the city', tr: 'fırtına şehri parçalarken' },
};

/** Contextual game-over narrative built from the player's actual final circumstances. */
export function gameOverText(s: GameState): Loc {
  const loc = LOCATIONS[s.location].name;
  const w = WEATHER_NAMES[s.weather] ?? WEATHER_NAMES.cloudy;
  let causeEn: string; let causeTr: string;
  if (s.stats.water <= 0) {
    causeEn = 'Thirst took the last of your strength. You had been rationing a few mouthfuls for days, and the city had nothing left to give.';
    causeTr = 'Susuzluk son gücünü de aldı. Günlerdir birkaç yudumu idareli kullanıyordun ve şehrin verecek hiçbir şeyi kalmamıştı.';
  } else if (s.stats.food <= 0) {
    causeEn = 'Hunger slowed you down step by step until your body simply stopped answering.';
    causeTr = 'Açlık seni adım adım yavaşlattı, sonunda bedenin artık cevap vermez oldu.';
  } else if (s.shelter.id === 'none' || (WEATHER[s.weather].severity >= 2 && s.shelter.condition < 20)) {
    causeEn = 'Without real shelter, exposure and exhaustion did what no single wound could.';
    causeTr = 'Gerçek bir sığınak olmadan, soğuk ve bitkinlik tek bir yaranın yapamayacağını yaptı.';
  } else if (s.stats.energy <= 5) {
    causeEn = 'Exhaustion made one mistake inevitable, and one mistake was all it took.';
    causeTr = 'Bitkinlik tek bir hatayı kaçınılmaz kıldı ve o tek hata yetti.';
  } else {
    causeEn = 'Your injuries were worse than you let yourself believe. You kept going until you couldn’t.';
    causeTr = 'Yaraların kendini inandırdığından daha kötüydü. Devam edebildiğin son ana kadar devam ettin.';
  }
  const helped = s.helped.length;
  const tailEn = helped > 0 ? ` ${helped} ${helped === 1 ? 'person remembers' : 'people remember'} that you helped them.` : ' No one was there to remember your name.';
  const tailTr = helped > 0 ? ` Yardım ettiğin ${helped} kişi seni hatırlayacak.` : ' Adını hatırlayacak kimse yoktu.';
  return {
    en: `Day ${s.day}, ${loc.en}, ${w.en}. ${causeEn}${tailEn}`,
    tr: `${s.day}. gün, ${loc.tr}, ${w.tr}. ${causeTr}${tailTr}`,
  };
}
