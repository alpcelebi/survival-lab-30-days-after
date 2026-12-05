import type { GameEvent } from '../../models/types';

/** Repeatable safety-net event (never an empty day). Written by Agent 01-B. */
export const FALLBACK: GameEvent[] = [
  {
    id: 'fb_quiet_blocks', category: 'exploration', repeatable: true, chapters: [1, 2, 3, 4, 5], minDay: 1, maxDay: 30, weight: 0.3,
    scene: 'street_residential',
    title: { en: 'A Quiet Day', tr: 'Sessiz Bir Gün' },
    text: {
      en: 'Nothing happens today, which in this city is its own kind of event. The streets are empty except for pigeons and a dog that follows you for a block and then loses interest. Wind moves litter in slow circles. You could spend the hours searching the blocks you have not checked yet, mending what needs mending at your shelter, or simply resting while the quiet lasts. Tomorrow will not be this kind.',
      tr: 'Bugün hiçbir şey olmuyor; bu şehirde bu da başlı başına bir olay. Sokaklar güvercinler ve bir sokak boyunca peşinden gelip sonra ilgisini kaybeden bir köpek dışında boş. Rüzgâr çöpleri yavaş daireler hâlinde döndürüyor. Saatleri henüz bakmadığın blokları arayarak, sığınağında onarılması gerekenleri onararak ya da sessizlik sürerken sadece dinlenerek geçirebilirsin. Yarın böyle olmayacak.',
    },
    choices: [
      {
        id: 'search', tags: ['explore', 'risky'],
        text: { en: 'Search a few blocks you haven’t checked', tr: 'Henüz bakmadığın birkaç bloğu ara' },
        outcome: { en: 'Behind a jammed kitchen door you find a tin and a bottle of water that nobody else wanted to work for. It is not much, but the walk home feels lighter with something in your bag.', tr: 'Sıkışmış bir mutfak kapısının ardında, kimsenin uğraşmaya değer bulmadığı bir konserve ve bir şişe su buluyorsun. Fazla değil ama çantanda bir şeyle eve dönüş yolu daha hafif geliyor.' },
        effect: { stats: { energy: -8 }, addItems: { cannedFood: 1, waterBottle: 1 } },
        risk: { failChance: 0.25,
          outcome: { en: 'Every door you try has already been opened and emptied. You come home tired and empty-handed, with nothing to show for the day but sore feet and a better sense of which streets are finished.', tr: 'Denediğin her kapı çoktan açılıp boşaltılmış. Eve yorgun ve eli boş dönüyorsun; gün boyunca elde ettiğin tek şey ağrıyan ayaklar ve hangi sokakların tükendiğine dair daha net bir fikir.' },
          effect: { stats: { energy: -8, morale: -3 } } },
      },
      {
        id: 'mend', tags: ['safe'],
        text: { en: 'Spend the day mending your shelter', tr: 'Günü sığınağını onararak geçir' },
        outcome: { en: 'You tighten a hinge, wedge a draughty gap with cardboard and sweep out the grit. Small things, but by evening your shelter feels a little more like a place and a little less like a hiding spot.', tr: 'Bir menteşeyi sıkıyor, cereyan yapan bir boşluğa karton sıkıştırıyor, kumu süpürüyorsun. Küçük şeyler ama akşama sığınağın biraz daha bir yer, biraz daha az bir saklanma köşesi gibi geliyor.' },
        effect: { stats: { energy: -4 }, shelter: { condition: 8 } },
      },
      {
        id: 'rest', tags: ['rest'],
        text: { en: 'Rest while the quiet lasts', tr: 'Sessizlik sürerken dinlen' },
        outcome: { en: 'You sleep in the afternoon light and wake without the usual jolt of fear. It is a small gift, and you know better now than to refuse small gifts. Your body thanks you for it.', tr: 'Öğleden sonra ışığında uyuyor ve her zamanki korku sarsıntısı olmadan uyanıyorsun. Küçük bir armağan; artık küçük armağanları geri çevirmemen gerektiğini biliyorsun. Bedenin sana teşekkür ediyor.' },
        effect: { stats: { energy: 10, morale: 3 } },
      },
    ],
  },
];
