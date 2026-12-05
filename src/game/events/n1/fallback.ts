import type { GameEvent } from '../../models/types';

/** Repeatable quiet-day events: they guarantee that no day is ever empty. */
export const N1_FALLBACK: GameEvent[] = [
  {
    id: 'fb_quiet_church',
    category: 'exploration',
    title: { en: 'A Quiet Day at St. Brannoc’s', tr: 'St. Brannoc’ta Sakin Bir Gün' },
    text: {
      en: 'Nothing calls you today: no knock, no broadcast, no smoke on the skyline. Your feet take you to the ruins of St. Brannoc’s church, where the roof fell in years before the Silence and ivy has made the nave into a green room open to the sky. People leave things here now: candle stubs, notes tucked between stones, a tin or two on the altar step for whoever needs it. Pigeons murmur in the broken tower. It is the quietest place in Merrow.',
      tr: 'Bugün seni çağıran hiçbir şey yok: ne kapı çalıyor, ne yayın var, ne de ufukta duman. Ayakların seni, çatısı Sessizlikten yıllar önce çökmüş ve sarmaşığın nefi gökyüzüne açık yeşil bir odaya çevirdiği St. Brannoc kilisesinin yıkıntılarına götürüyor. İnsanlar artık buraya bir şeyler bırakıyor: mum dipleri, taşların arasına sıkıştırılmış notlar, ihtiyacı olan için sunak basamağında bir iki konserve. Kırık kulede güvercinler mırıldanıyor. Merrow’un en sessiz yeri burası.',
    },
    scene: 'ruined_church',
    chapters: [1, 2, 3, 4, 5], minDay: 1, maxDay: 30, weight: 1,
    repeatable: true,
    choices: [
      {
        id: 'rest',
        text: { en: 'Sit on a pew in the sun and rest', tr: 'Güneşteki bir sıraya otur ve dinlen' },
        outcome: {
          en: 'You sit in a patch of sunlight with your eyes closed and listen to the pigeons. Nobody comes. Nothing happens. When you finally stand, an hour later, your shoulders have come down from around your ears for the first time in days.',
          tr: 'Gözlerin kapalı, bir güneş lekesinin içinde oturup güvercinleri dinliyorsun. Kimse gelmiyor. Hiçbir şey olmuyor. Bir saat sonra nihayet kalktığında, omuzların günlerdir ilk kez kulaklarının hizasından inmiş.',
        },
        effect: { stats: { energy: 8, morale: 5 } },
        tags: ['rest'],
      },
      {
        id: 'read_notes',
        text: { en: 'Read the notes left between the stones', tr: 'Taşların arasına bırakılmış notları oku' },
        outcome: {
          en: '“Mum, we went to the camp. Love, J.” “If you find this, the pharmacy on Linden still helps.” “I’m sorry about the bike.” You read them all and add one of your own. It feels like speaking to the whole city at once, quietly.',
          tr: '“Anne, kampa gittik. Sevgiler, J.” “Bunu bulursan, Ihlamur’daki eczane hâlâ yardım ediyor.” “Bisiklet için özür dilerim.” Hepsini okuyup kendininkini de ekliyorsun. Bütün şehirle aynı anda, sessizce konuşmak gibi.',
        },
        effect: { stats: { morale: 7, energy: -2 }, discover: ['pharmacy', 'camp'] },
        tags: ['explore'],
      },
      {
        id: 'take_tin',
        text: { en: 'Take a tin from the altar step', tr: 'Sunak basamağından bir konserve al' },
        outcome: {
          en: 'There are three tins on the step today. You take one and stand there for a moment, feeling the weight of it in your hand. The tradition is to leave something when you can. Today you can’t. Maybe next time.',
          tr: 'Bugün basamakta üç konserve var. Birini alıp elindeki ağırlığını hissederek bir an orada duruyorsun. Gelenek, yapabildiğinde bir şey bırakmak. Bugün yapamıyorsun. Belki bir dahaki sefere.',
        },
        effect: { addItems: { cannedFood: 1 }, stats: { morale: -2 } },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'fb_canal_fishing',
    category: 'exploration',
    title: { en: 'Lines at the Canal Lock', tr: 'Kanal Savağında Oltalar' },
    text: {
      en: 'The old canal lock by the industrial district has become a kind of market without money. A dozen people sit along the stone edge with home-made rods and bent-pin hooks, catching small grey fish that taste of mud and are better than nothing. Children skim stones. An old man has rigged a hand pump that brings up cloudy water from somewhere deep. Nobody asks who you are. Today is the kind of day you can spend being nobody in particular.',
      tr: 'Sanayi bölgesinin yanındaki eski kanal savağı parasız bir pazar yerine dönüşmüş. Bir düzine insan taş kenar boyunca ev yapımı oltalarla ve bükülmüş iğne kancalarla oturmuş; çamur tadında ama hiç yoktan iyi olan küçük gri balıklar tutuyor. Çocuklar sekerek taş atıyor. Yaşlı bir adam derinlerden bulanık su çeken bir el pompası kurmuş. Kimse kim olduğunu sormuyor. Bugün, kimse olmadan geçirebileceğin günlerden biri.',
    },
    scene: 'canal_lock',
    chapters: [1, 2, 3, 4, 5], minDay: 1, maxDay: 30, weight: 1,
    repeatable: true,
    choices: [
      {
        id: 'fish',
        text: { en: 'Borrow a rod and fish until dusk', tr: 'Bir olta ödünç al ve akşama kadar balık tut' },
        outcome: {
          en: 'It takes four hours and a lot of advice from a boy of nine, but you catch three small fish and cook them on a shared fire by the lock. They taste of mud and smoke. You eat every bite and lick your fingers.',
          tr: 'Dört saat ve dokuz yaşında bir oğlandan bolca tavsiye gerekiyor ama üç küçük balık tutup savağın yanındaki ortak ateşte pişiriyorsun. Çamur ve duman tadındalar. Her lokmasını yiyip parmaklarını yalıyorsun.',
        },
        effect: { stats: { food: 10, energy: -6, morale: 4 } },
        tags: ['explore'],
      },
      {
        id: 'pump_water',
        text: { en: 'Queue at the hand pump and fill your bottles', tr: 'El pompasında sıraya gir ve şişelerini doldur' },
        outcome: {
          en: 'The queue is long and slow, and the water comes up cloudy, but the old man swears by it and boils it over a camping stove for anyone who asks. You leave with your bottles full and a sore arm from your turn at the pump.',
          tr: 'Sıra uzun ve yavaş; su bulanık çıkıyor ama yaşlı adam ona yemin ediyor ve isteyen herkes için bir kamp ocağında kaynatıyor. Pompada sıranı çevirmekten ağrıyan bir kol ve dolu şişelerle ayrılıyorsun.',
        },
        effect: { stats: { water: 12, energy: -4 } },
        tags: ['safe'],
      },
      {
        id: 'just_watch',
        text: { en: 'Sit on the lock gate and watch the water', tr: 'Savak kapağına otur ve suyu izle' },
        outcome: {
          en: 'You sit with your legs over the lock gate and watch the slow water, the fishing lines, the light. Someone passes you a cup of tea without a word. It is a small day, but it is a whole one, and you are still here at the end of it.',
          tr: 'Bacakların savak kapağından sarkarak oturup ağır akan suyu, oltaları, ışığı izliyorsun. Biri tek kelime etmeden sana bir bardak çay uzatıyor. Küçük bir gün ama eksiksiz bir gün ve sonunda hâlâ buradasın.',
        },
        effect: { stats: { morale: 6, energy: 4 } },
        tags: ['rest'],
      },
    ],
  },
];
