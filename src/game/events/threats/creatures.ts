import type { GameEvent } from '../../models/types';

const ALL = [1, 2, 3, 4, 5];

/**
 * Creature nemeses (Old Scar, the Ghost, the Crawler) and sudden natural disasters
 * for the island, blizzard and Mars scenarios. Each nemesis has a three-step arc:
 * sighting → escalation → final confrontation (with a peaceful resolution when earned).
 */
export const CREATURE_EVENTS: GameEvent[] = [
  // ============================================================ ISLAND — Old Scar
  {
    id: 'isl_scar_spring', scenario: 'island', category: 'threat',
    title: { en: 'Eyes in the Water', tr: 'Sudaki Gözler' },
    text: {
      en: 'You kneel at the spring mouth to fill your bottles. A log drifts in the brackish water where the stream meets the lagoon. Logs do not have eyes. It is five metres long, and it is already moving.',
      tr: 'Şişelerini doldurmak için pınarın ağzında diz çöküyorsun. Derenin lagünle buluştuğu acı suda bir kütük sürükleniyor. Kütüklerin gözü olmaz. Beş metre uzunluğunda ve şimdiden hareket ediyor.',
    },
    scene: 'island_spring', chapters: [1, 2, 3], minDay: 3, maxDay: 12, weight: 5, location: 'spring',
    characters: ['oldScar'],
    choices: [
      {
        id: 'throw', text: { en: 'Throw yourself backwards up the bank', tr: 'Kendini geriye, kıyıya doğru at' },
        outcome: {
          en: 'The jaws slam shut where your arm was a heartbeat ago. You scramble up the rocks and lie there shaking. A pale scar runs across its snout as it sinks back under.',
          tr: 'Çeneler bir an önce kolunun olduğu yerde kapanıyor. Kayalara tırmanıp titreyerek uzanıyorsun. Tekrar suya gömülürken burnunun üzerinde soluk bir yara izi görüyorsun.',
        },
        effect: { stats: { energy: -8, morale: -8 }, setFlags: ['scar_seen'], charState: { oldScar: 'hostile' } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A tooth rakes your forearm as you pull away. You escape, but the wound is deep and the water was filthy.',
            tr: 'Geri çekilirken bir diş ön kolunu yarıyor. Kaçıyorsun ama yara derin ve su pisti.',
          },
          effect: { stats: { energy: -10, health: -20, morale: -8 }, setFlags: ['scar_seen'], charState: { oldScar: 'hostile' } },
        },
        tags: ['risky'],
      },
      {
        id: 'spear', text: { en: 'Jab the spear at its eye', tr: 'Mızrağı gözüne sapla' },
        outcome: {
          en: 'The point glances off its brow and it twists away with a hiss, giving you the second you need to escape.',
          tr: 'Mızrağın ucu kaşından sekiyor ve tıslayarak dönüyor; kaçman için gereken saniyeyi kazanıyorsun.',
        },
        effect: { stats: { energy: -8, morale: 4 }, setFlags: ['scar_seen'], charState: { oldScar: 'hostile' }, rel: { oldScar: -10 } },
        requires: { items: ['spear'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_scar_hunt', scenario: 'island', category: 'threat',
    title: { en: 'It Hunts at Dusk', tr: 'Akşamüstü Avlanıyor' },
    text: {
      en: 'A scream from the lagoon. Leyla went to check the fish trap and Old Scar has her by the ankle, dragging her backwards into the shallows. She is clinging to a mangrove root.',
      tr: 'Lagünden bir çığlık. Leyla balık tuzağına bakmaya gitti ve Yaşlı Yara onu ayak bileğinden yakalamış, sığ suya doğru geri sürüklüyor. Bir mangrov köküne tutunuyor.',
    },
    scene: 'island_reef', chapters: [2, 3, 4], minDay: 7, maxDay: 17, weight: 6, location: 'reef',
    characters: ['oldScar', 'leyla'],
    conditions: { flags: ['scar_seen'], notCharStates: { leyla: ['gone', 'missing', 'unknown'] } },
    choices: [
      {
        id: 'eyes', text: { en: 'Jump on its back and gouge its eyes', tr: 'Sırtına atla ve gözlerini oy' },
        outcome: {
          en: 'You land on armour like wet stone and drive your thumbs into its eyes. It lets go and rolls. You drag Leyla out together, both bleeding, both alive.',
          tr: 'Islak taş gibi bir zırhın üstüne düşüp başparmaklarını gözlerine bastırıyorsun. Bırakıp yuvarlanıyor. Leyla’yı birlikte çıkarıyorsunuz; ikiniz de kanıyorsunuz, ikiniz de hayattasınız.',
        },
        effect: { stats: { energy: -18, health: -12, morale: 10 }, rel: { leyla: 25 }, trust: { leyla: 20 }, helped: ['leyla'], setFlags: ['scar_hurt'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'It rolls with you underneath. You come up choking with Leyla pulling you out. Her ankle is badly torn; yours is worse.',
            tr: 'Seni altında yuvarlanıyor. Leyla seni çekerken boğularak yüzeye çıkıyorsun. Onun bileği kötü yırtılmış; seninki daha beter.',
          },
          effect: { stats: { energy: -20, health: -26, morale: -4 }, rel: { leyla: 20 }, helped: ['leyla'] },
        },
        tags: ['help', 'risky'],
      },
      {
        id: 'flare', text: { en: 'Fire the flare gun into its mouth', tr: 'İşaret fişeğini ağzına ateşle' },
        outcome: {
          en: 'Red fire bursts between its teeth. It releases Leyla and vanishes into the deep water. You have lost a rescue flare, but not a friend.',
          tr: 'Dişlerinin arasında kırmızı ateş patlıyor. Leyla’yı bırakıp derin suda kayboluyor. Bir kurtarma fişeğini kaybettin ama bir dostu değil.',
        },
        effect: { stats: { morale: 8 }, removeItems: { flareGun: 1 }, rel: { leyla: 25 }, helped: ['leyla'], setFlags: ['scar_hurt'] },
        requires: { items: ['flareGun'] },
        tags: ['help'],
      },
      {
        id: 'rope', text: { en: 'Throw her a vine and pull from the bank', tr: 'Ona bir sarmaşık at ve kıyıdan çek' },
        outcome: {
          en: 'A tug of war with a crocodile. The root holds, the vine holds, and Leyla slides free with a ruined ankle.',
          tr: 'Bir timsahla halat çekme. Kök dayanıyor, sarmaşık dayanıyor ve Leyla harap olmuş bir bilekle kurtuluyor.',
        },
        effect: { stats: { energy: -14, morale: 2 }, rel: { leyla: 15 }, helped: ['leyla'] },
        tags: ['help'],
      },
    ],
  },
  {
    id: 'isl_scar_final', scenario: 'island', category: 'threat',
    title: { en: 'The Lagoon’s Owner', tr: 'Lagünün Sahibi' },
    text: {
      en: 'Old Scar now waits at the spring every evening. Your water is running low. Either you deal with the crocodile, or you find another way to live on this island.',
      tr: 'Yaşlı Yara artık her akşam pınarda bekliyor. Suyun azalıyor. Ya timsahla başa çıkacaksın ya da bu adada yaşamanın başka bir yolunu bulacaksın.',
    },
    scene: 'island_spring', chapters: [3, 4, 5], minDay: 11, maxDay: 19, weight: 6, location: 'spring',
    characters: ['oldScar'],
    conditions: { flags: ['scar_seen'], notFlags: ['scar_gone'] },
    choices: [
      {
        id: 'trap', text: { en: 'Build a stake pit at its path', tr: 'Yoluna kazıklı bir çukur kaz' },
        outcome: {
          en: 'A full day of digging and sharpening. At dusk it slides into the pit and does not come out. The spring is yours, and there is meat for a week.',
          tr: 'Bütün gün kazma ve sivriltme. Akşamüstü çukura kayıyor ve çıkamıyor. Pınar senin ve bir haftalık et var.',
        },
        effect: { stats: { energy: -22, food: 30, morale: 14 }, charState: { oldScar: 'gone' }, setFlags: ['scar_gone'] },
        requires: { anyItems: ['spear', 'multitool'] },
        tags: ['goal'],
      },
      {
        id: 'fence', text: { en: 'Fence off a pool upstream', tr: 'Yukarıda bir gölcüğü çitle çevir' },
        outcome: {
          en: 'You wall off a rock pool with stakes and stones above the waterfall. Old Scar can keep the lagoon. You will drink in peace.',
          tr: 'Şelalenin üstündeki bir kaya havuzunu kazık ve taşlarla çeviriyorsun. Yaşlı Yara lagünü alabilir. Sen huzur içinde içeceksin.',
        },
        effect: { stats: { energy: -16, water: 20, morale: 8 }, setFlags: ['scar_gone'], rel: { oldScar: 10 } },
        tags: ['safe'],
      },
      {
        id: 'risk', text: { en: 'Fill your bottles fast while it sleeps', tr: 'O uyurken şişelerini hızla doldur' },
        outcome: {
          en: 'You sneak in at noon when it basks on the far bank. Bottles full, heart pounding, you get away.',
          tr: 'Öğlen, karşı kıyıda güneşlenirken gizlice yaklaşıyorsun. Şişeler dolu, kalbin küt küt, kurtuluyorsun.',
        },
        effect: { stats: { water: 18, morale: -2 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'It was not asleep. You lose the bottles and very nearly your leg.',
            tr: 'Uyumuyormuş. Şişeleri ve neredeyse bacağını kaybediyorsun.',
          },
          effect: { stats: { health: -22, morale: -10 }, removeItems: { waterBottle: 1 } },
        },
        tags: ['risky'],
      },
    ],
  },
  // ============================================================ ISLAND — disasters
  {
    id: 'isl_tsunami', scenario: 'island', category: 'threat',
    title: { en: 'The Sea Pulls Back', tr: 'Deniz Çekiliyor' },
    text: {
      en: 'A deep shudder runs through the sand. Minutes later the sea starts to drain away from the beach, further and further, exposing reef and flopping fish. Leyla goes white. “Tsunami. Get to high ground. Now.”',
      tr: 'Kumun içinden derin bir titreme geçiyor. Dakikalar sonra deniz kumsaldan çekilmeye başlıyor; giderek uzaklaşıyor, resifi ve çırpınan balıkları açığa çıkarıyor. Leyla’nın beti benzi atıyor. “Tsunami. Yükseğe çıkın. Hemen.”',
    },
    scene: 'island_beach', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'run', text: { en: 'Drop everything and run for the cliffs', tr: 'Her şeyi bırak ve kayalıklara koş' },
        outcome: {
          en: 'You reach the cliff top as the wave hits. It smashes through the beach camp and rolls deep into the jungle. You are alive. Your camp is not.',
          tr: 'Dalga vururken kayalıkların tepesine ulaşıyorsun. Kumsal kampını paramparça edip ormanın derinliklerine yuvarlanıyor. Sen hayattasın. Kampın değil.',
        },
        effect: { stats: { energy: -16, food: -10, morale: -10 }, shelter: { condition: -40 } },
        tags: ['safe'],
      },
      {
        id: 'grab', text: { en: 'Grab the supplies first', tr: 'Önce erzakı kap' },
        outcome: {
          en: 'Thirty precious seconds. You make it up the slope with your pack as the water roars past below your feet.',
          tr: 'Değerli otuz saniye. Su ayaklarının altından kükreyerek geçerken çantanla yokuşu çıkıyorsun.',
        },
        effect: { stats: { energy: -18, morale: 2 }, shelter: { condition: -40 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The wave catches you at the tree line and tumbles you through branches and debris. You wake tangled in a palm, battered and empty-handed.',
            tr: 'Dalga seni ağaç sınırında yakalayıp dalların ve enkazın arasından yuvarlıyor. Bir palmiyeye dolanmış, hırpalanmış ve eli boş uyanıyorsun.',
          },
          effect: { stats: { energy: -22, health: -24, food: -14, morale: -12 }, shelter: { condition: -40 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'isl_rockfall', scenario: 'island', category: 'threat',
    title: { en: 'The Cliff Gives Way', tr: 'Kayalık Çöküyor' },
    text: {
      en: 'Halfway along the cliff path there is a crack like thunder above you. Boulders the size of cars start bouncing down the slope.',
      tr: 'Kayalık yolunun yarısında üstünde gök gürültüsü gibi bir çatırtı. Araba büyüklüğünde kayalar yamaçtan aşağı sekmeye başlıyor.',
    },
    scene: 'island_cliffs', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 19, weight: 3, location: 'cliffs',
    choices: [
      {
        id: 'ledge', text: { en: 'Press flat under an overhang', tr: 'Bir çıkıntının altına yapış' },
        outcome: {
          en: 'Rocks thunder past inches from your face. When the dust settles, the path behind you is gone, but you are not.',
          tr: 'Kayalar yüzünden santimler ötede gürleyerek geçiyor. Toz yatıştığında arkandaki yol yok olmuş ama sen değil.',
        },
        effect: { stats: { energy: -8, morale: -6 } },
        tags: ['safe'],
      },
      {
        id: 'sprint', text: { en: 'Sprint for the end of the path', tr: 'Yolun sonuna doğru koş' },
        outcome: {
          en: 'You outrun the slide by a whisker and find a sheltered gull colony full of eggs at the end of the path.',
          tr: 'Heyelanı kıl payı geçip yolun sonunda yumurtalarla dolu korunaklı bir martı kolonisi buluyorsun.',
        },
        effect: { stats: { energy: -12, food: 14, morale: 6 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'A stone smashes into your shoulder and knocks you flat. You crawl to safety with your arm hanging uselessly.',
            tr: 'Bir taş omzuna çarpıp seni yere seriyor. Kolun işe yaramaz halde sallanırken sürünerek güvenli yere ulaşıyorsun.',
          },
          effect: { stats: { energy: -14, health: -20 } },
        },
        tags: ['risky'],
      },
    ],
  },
  // ============================================================ BLIZZARD — the Ghost
  {
    id: 'bz_ghost_tracks', scenario: 'blizzard', category: 'threat',
    title: { en: 'Tracks Like Plates', tr: 'Tabak Gibi İzler' },
    text: {
      en: 'Fresh tracks circle the camp, each print as wide as a dinner plate, claws gouging the ice. Ayaz crouches over them and goes quiet. “The Ghost,” he says. “I thought it was a story.”',
      tr: 'Taze izler kampın etrafında dönüyor; her biri yemek tabağı genişliğinde, pençeler buzu oymuş. Ayaz üzerlerine eğilip susuyor. “Hayalet,” diyor. “Bir hikâye sanıyordum.”',
    },
    scene: 'snow_forest', chapters: [1, 2, 3], minDay: 3, maxDay: 11, weight: 5,
    characters: ['ghost'],
    choices: [
      {
        id: 'hang', text: { en: 'Hang the food high in a tree, far from camp', tr: 'Yiyeceği kamptan uzakta bir ağaca yükseğe as' },
        outcome: {
          en: 'You haul the food bag twenty feet up a pine a hundred metres away. Ayaz nods. “Now it comes for the bag, not for us.”',
          tr: 'Yiyecek torbasını yüz metre ötede bir çamın yedi metre yukarısına çekiyorsun. Ayaz başını sallıyor. “Artık bizim için değil, torba için gelir.”',
        },
        effect: { stats: { energy: -10 }, setFlags: ['ghost_seen', 'food_hung'], charState: { ghost: 'hostile' } },
        requires: { items: ['rope'] },
        tags: ['safe'],
      },
      {
        id: 'follow', text: { en: 'Follow the tracks to see where it sleeps', tr: 'Nerede uyuduğunu görmek için izleri takip et' },
        outcome: {
          en: 'The tracks lead to a hollow beneath a fallen spruce. Something huge and pale breathes inside. You back away very, very quietly, and now you know where it lives.',
          tr: 'İzler devrilmiş bir ladinin altındaki bir oyuğa çıkıyor. İçeride devasa ve soluk bir şey nefes alıyor. Çok ama çok sessizce geri çekiliyorsun; artık nerede yaşadığını biliyorsun.',
        },
        effect: { stats: { energy: -14, morale: -4 }, setFlags: ['ghost_seen', 'ghost_den_known'], charState: { ghost: 'hostile' } },
        tags: ['explore', 'risky'],
      },
      {
        id: 'ignore', text: { en: 'Build the fire higher and hope', tr: 'Ateşi büyüt ve umut et' },
        outcome: {
          en: 'You burn wood you cannot spare and sit up all night listening to the forest.',
          tr: 'Harcayamayacağın odunları yakıp bütün gece ormanı dinleyerek oturuyorsun.',
        },
        effect: { stats: { energy: -10, morale: -6 }, removeItems: { firewood: 1 }, setFlags: ['ghost_seen'], charState: { ghost: 'hostile' } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_ghost_raid', scenario: 'blizzard', category: 'threat',
    title: { en: 'Something at the Door', tr: 'Kapıda Bir Şey' },
    text: {
      en: 'At 3 a.m. the whole shelter shakes. Claws rake the wall. A white shape fills the window, steam pouring from a muzzle as wide as your chest. The Ghost has come for your food, and it is not leaving without it.',
      tr: 'Saat gece 3’te bütün sığınak sarsılıyor. Pençeler duvarı tırmalıyor. Pencereyi beyaz bir şekil dolduruyor; göğsün kadar geniş bir burundan buhar çıkıyor. Hayalet yiyeceğin için geldi ve onu almadan gitmeyecek.',
    },
    scene: 'snow_cabin', chapters: [2, 3, 4], minDay: 7, maxDay: 16, weight: 6,
    characters: ['ghost'],
    conditions: { flags: ['ghost_seen'], notFlags: ['ghost_gone', 'food_hung'] },
    choices: [
      {
        id: 'flare', text: { en: 'Fire the flare gun through the window', tr: 'İşaret fişeğini pencereden ateşle' },
        outcome: {
          en: 'Red fire and smoke explode in its face. The bear roars, a sound you feel in your teeth, and crashes away through the trees.',
          tr: 'Kırmızı ateş ve duman yüzünde patlıyor. Ayı dişlerinde hissettiğin bir sesle kükrüyor ve ağaçların arasından gürültüyle uzaklaşıyor.',
        },
        effect: { stats: { morale: 6 }, removeItems: { flareGun: 1 }, shelter: { condition: -10 }, setFlags: ['ghost_burned'] },
        requires: { items: ['flareGun'] },
        tags: ['risky'],
      },
      {
        id: 'throw', text: { en: 'Throw the food out of the back window', tr: 'Yiyeceği arka pencereden dışarı at' },
        outcome: {
          en: 'The sack hits the snow and the shaking stops. You listen to it eat everything you had for three days. It leaves at dawn.',
          tr: 'Çuval kara düşüyor ve sarsıntı duruyor. Üç günlük her şeyini yemesini dinliyorsun. Şafakta gidiyor.',
        },
        effect: { stats: { food: -22, morale: -8 }, setFlags: ['ghost_fed'] },
        tags: ['safe'],
      },
      {
        id: 'hold', text: { en: 'Brace the door and pray it holds', tr: 'Kapıya dayan ve dayanması için dua et' },
        outcome: {
          en: 'You and Greta throw your weight against the door for an hour. The hinges scream, but they hold. The Ghost leaves with nothing.',
          tr: 'Greta ile bir saat boyunca kapıya yükleniyorsunuz. Menteşeler çığlık atıyor ama dayanıyor. Hayalet eli boş gidiyor.',
        },
        effect: { stats: { energy: -14, morale: 4 }, shelter: { condition: -18 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The door splinters. A paw the size of a shovel swipes through the gap and opens your arm before the bear wedges itself stuck and retreats.',
            tr: 'Kapı kıymık kıymık oluyor. Kürek büyüklüğünde bir pati aralıktan uzanıp kolunu yarıyor; sonra ayı sıkışıp geri çekiliyor.',
          },
          effect: { stats: { energy: -14, health: -24, food: -10 }, shelter: { condition: -30 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'bz_ghost_final', scenario: 'blizzard', category: 'threat',
    title: { en: 'The Ghost on the Pass', tr: 'Geçitteki Hayalet' },
    text: {
      en: 'On the trail to the pass, the Ghost stands across your path, gaunt and enormous, white fur stained grey. It is starving. So are you. Neither of you can turn back.',
      tr: 'Geçide giden patikada Hayalet yolunun karşısında duruyor; sıska ve devasa, beyaz kürkü griye bulanmış. Açlıktan ölüyor. Sen de öyle. İkiniz de geri dönemezsiniz.',
    },
    scene: 'snow_pass', chapters: [3, 4, 5], minDay: 11, maxDay: 19, weight: 6, location: 'highPass',
    characters: ['ghost'],
    conditions: { flags: ['ghost_seen'], notFlags: ['ghost_gone'] },
    choices: [
      {
        id: 'meat', text: { en: 'Leave your meat on a rock and circle wide', tr: 'Etini bir kayanın üstüne bırak ve geniş bir daire çiz' },
        outcome: {
          en: 'The bear falls on the food. You walk past in a wide arc, never turning your back. When you look back from the ridge, it is watching you go, almost gently.',
          tr: 'Ayı yiyeceğin üstüne çullanıyor. Hiç sırtını dönmeden geniş bir yay çizerek yanından geçiyorsun. Sırttan geri baktığında gidişini izliyor, neredeyse şefkatle.',
        },
        effect: { stats: { food: -16, morale: 10 }, charState: { ghost: 'gone' }, setFlags: ['ghost_gone'], helped: ['ghost'] },
        requires: { flags: ['ghost_fed'] },
        tags: ['help'],
      },
      {
        id: 'fire', text: { en: 'Light every piece of firewood and advance', tr: 'Bütün odunları yak ve ilerle' },
        outcome: {
          en: 'You walk at it holding a blazing bundle, shouting. The Ghost rears, swipes the air, and finally turns away into the storm for good.',
          tr: 'Alev alev bir demetle bağırarak üzerine yürüyorsun. Hayalet şahlanıyor, havayı pençeliyor ve sonunda fırtınaya doğru temelli dönüp gidiyor.',
        },
        effect: { stats: { energy: -12, morale: 14 }, removeItems: { firewood: 2 }, charState: { ghost: 'gone' }, setFlags: ['ghost_gone'] },
        requires: { items: ['firewood'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'The wind kills your torch. The bear charges. You survive by playing dead under its weight until it loses interest, with broken ribs.',
            tr: 'Rüzgâr meşaleni söndürüyor. Ayı saldırıyor. İlgisini kaybedene kadar ağırlığının altında ölü taklidi yaparak, kırık kaburgalarla hayatta kalıyorsun.',
          },
          effect: { stats: { energy: -18, health: -28, morale: -8 }, charState: { ghost: 'gone' }, setFlags: ['ghost_gone'] },
        },
        tags: ['risky'],
      },
      {
        id: 'wait', text: { en: 'Retreat and try another day', tr: 'Geri çekil ve başka bir gün dene' },
        outcome: {
          en: 'You turn back to camp. The pass will still be there tomorrow. So will the bear.',
          tr: 'Kampa geri dönüyorsun. Geçit yarın da orada olacak. Ayı da.',
        },
        effect: { stats: { energy: -10, morale: -8 } },
        tags: ['safe'],
      },
    ],
  },
  // ============================================================ BLIZZARD — disasters
  {
    id: 'bz_ice_storm', scenario: 'blizzard', category: 'threat',
    title: { en: 'Ice Storm', tr: 'Buz Fırtınası' },
    text: {
      en: 'Freezing rain falls all night and turns to glass on contact. By morning every branch is encased in ice, and trees are exploding like gunshots as they snap under the weight. One leans over your shelter.',
      tr: 'Bütün gece donan yağmur yağıyor ve değdiği yerde cama dönüşüyor. Sabaha her dal buza gömülmüş ve ağaçlar ağırlığın altında kırılırken silah sesi gibi patlıyor. Biri sığınağının üzerine eğiliyor.',
    },
    scene: 'snow_forest', chapters: ALL, minDay: 3, maxDay: 19, weight: 3,
    conditions: { weather: ['cold', 'storm', 'rain'] },
    choices: [
      {
        id: 'cut', text: { en: 'Cut the leaning tree before it falls', tr: 'Eğilen ağacı düşmeden kes' },
        outcome: {
          en: 'You saw through the trunk on the far side and it crashes away from the shelter. Firewood for days.',
          tr: 'Gövdeyi arka taraftan kesiyorsun ve sığınaktan uzağa devriliyor. Günlerce yetecek odun.',
        },
        effect: { stats: { energy: -14, morale: 6 }, addItems: { firewood: 3 } },
        requires: { items: ['multitool'] },
        tags: ['safe'],
      },
      {
        id: 'move', text: { en: 'Move everyone out until it passes', tr: 'Geçene kadar herkesi dışarı çıkar' },
        outcome: {
          en: 'You shiver in the open for hours. At noon the tree comes down across the roof. You are outside, and alive.',
          tr: 'Saatlerce açıkta titriyorsun. Öğlen ağaç çatının üzerine devriliyor. Dışarıdasın ve hayattasın.',
        },
        effect: { stats: { energy: -12, health: -6 }, shelter: { condition: -30 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_lake_crack', scenario: 'blizzard', category: 'threat',
    title: { en: 'Thin Ice', tr: 'İnce Buz' },
    text: {
      en: 'Halfway across the frozen lake, a sound like a whip crack runs under your feet. Black lines spider out across the white. The far shore is two hundred metres away.',
      tr: 'Donmuş gölün yarısında, ayaklarının altından kırbaç şaklaması gibi bir ses geçiyor. Beyazın üzerinde siyah çizgiler örümcek ağı gibi yayılıyor. Karşı kıyı iki yüz metre uzakta.',
    },
    scene: 'snow_lake', chapters: ALL, minDay: 3, maxDay: 19, weight: 3, location: 'frozenLake',
    choices: [
      {
        id: 'crawl', text: { en: 'Lie flat and crawl to spread your weight', tr: 'Yüzüstü yat ve ağırlığını dağıtarak sürün' },
        outcome: {
          en: 'Inch by inch, belly on the ice, you crawl to the shore. It takes an hour. Your clothes are frozen stiff, but you are dry inside.',
          tr: 'Karnın buzda, santim santim kıyıya sürünüyorsun. Bir saat sürüyor. Kıyafetlerin donup kaskatı kesilmiş ama içi kuru.',
        },
        effect: { stats: { energy: -14, health: -4 } },
        tags: ['safe'],
      },
      {
        id: 'run', text: { en: 'Run for it', tr: 'Koş' },
        outcome: {
          en: 'The ice breaks behind your heels with every step. You throw yourself onto the bank as the last slab tips into black water.',
          tr: 'Her adımda buz topuklarının arkasında kırılıyor. Son levha kara suya devrilirken kendini kıyıya atıyorsun.',
        },
        effect: { stats: { energy: -10, morale: 6 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'You go through. The cold hits like a hammer. You claw your way out on your elbows and roll in the snow to strip the water off. You will not feel your feet for hours.',
            tr: 'İçine düşüyorsun. Soğuk bir çekiç gibi çarpıyor. Dirseklerinle tırmanıp çıkıyor ve suyu atmak için karda yuvarlanıyorsun. Saatlerce ayaklarını hissetmeyeceksin.',
          },
          effect: { stats: { energy: -18, health: -26, morale: -10 } },
        },
        tags: ['risky'],
      },
    ],
  },
  // ============================================================ MARS — the Crawler
  {
    id: 'mars_crawler', scenario: 'mars', category: 'threat',
    title: { en: 'The Crawler', tr: 'Sürüngen' },
    text: {
      en: 'A maintenance drone the size of a dog skitters out from under the solar field, six legs clicking, cutting laser glowing. Its firmware has been scrambled by radiation. It has decided the hab is debris to be cleared.',
      tr: 'Köpek büyüklüğünde bir bakım dronu güneş tarlasının altından fırlıyor; altı bacağı tıkırdıyor, kesme lazeri parlıyor. Yazılımı radyasyonla bozulmuş. Habitatın temizlenmesi gereken bir enkaz olduğuna karar vermiş.',
    },
    scene: 'mars_surface', chapters: [1, 2, 3], minDay: 3, maxDay: 12, weight: 5, location: 'solarField',
    characters: ['crawler'],
    choices: [
      {
        id: 'fight', text: { en: 'Flip it with a crowbar', tr: 'Bir levyeyle ters çevir' },
        outcome: {
          en: 'You jam the bar under its belly and heave. It lands on its back, legs flailing, then rights itself and scuttles off into the dust. It will be back.',
          tr: 'Levyeyi karnının altına sokup kaldırıyorsun. Sırtüstü düşüyor, bacakları çırpınıyor, sonra doğrulup toza doğru kaçıyor. Geri gelecek.',
        },
        effect: { stats: { energy: -12, morale: 4 }, setFlags: ['crawler_seen'], charState: { crawler: 'hostile' } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The laser sweeps across your arm and the suit hisses. You slap a patch over the tear and retreat while it carves a line across the hab wall.',
            tr: 'Lazer kolunu yalıyor ve giysi tıslıyor. Yırtığa bir yama yapıştırıp geri çekilirken o habitat duvarına bir çizgi kazıyor.',
          },
          effect: { stats: { energy: -14, health: -14, water: -10 }, shelter: { condition: -15 }, setFlags: ['crawler_seen'], charState: { crawler: 'hostile' } },
        },
        tags: ['risky'],
      },
      {
        id: 'inside', text: { en: 'Retreat and lock the airlock', tr: 'Geri çekil ve hava kilidini kilitle' },
        outcome: {
          en: 'You watch through the porthole as it cuts a solar panel into neat squares and carries them away.',
          tr: 'Pencereden onun bir güneş panelini düzgün karelere kesip götürmesini izliyorsun.',
        },
        effect: { stats: { morale: -6 }, clearFlags: ['solar_cleared'], setFlags: ['crawler_seen'], charState: { crawler: 'hostile' } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_crawler_nest', scenario: 'mars', category: 'threat',
    title: { en: 'It Is Building', tr: 'İnşa Ediyor' },
    text: {
      en: 'You follow scrape marks to the debris field and stop dead. The Crawler has built a nest of stolen panels, and beside it, half-assembled from rover parts, a second drone is twitching to life.',
      tr: 'Sürtünme izlerini enkaz alanına kadar takip ediyor ve olduğun yerde donuyorsun. Sürüngen çalınmış panellerden bir yuva yapmış ve yanında, rover parçalarından yarı monte edilmiş ikinci bir dron titreyerek canlanıyor.',
    },
    scene: 'mars_surface', chapters: [2, 3, 4], minDay: 7, maxDay: 16, weight: 6,
    characters: ['crawler'],
    conditions: { flags: ['crawler_seen'], notFlags: ['crawler_gone', 'crawler_ally'] },
    choices: [
      {
        id: 'smash', text: { en: 'Smash the new drone before it wakes', tr: 'Yeni dronu uyanmadan parçala' },
        outcome: {
          en: 'You bring a rock down on its core again and again until it stops twitching. Among the wreckage: a power cell and a sealant canister.',
          tr: 'Kıpırdamayı bırakana kadar çekirdeğine tekrar tekrar bir taş indiriyorsun. Enkazın arasında: bir güç hücresi ve bir dolgu tüpü.',
        },
        effect: { stats: { energy: -10, morale: 8 }, addItems: { powerCell: 1, sealant: 1 }, setFlags: ['crawler_nest_hit'] },
        tags: ['risky'],
      },
      {
        id: 'study', text: { en: 'Record its behaviour for ORION', tr: 'ORION için davranışını kaydet' },
        outcome: {
          en: 'You film for an hour from behind a rock. ORION analyses the footage. “Its command queue is corrupted, not erased. It can be rewritten, at close range.”',
          tr: 'Bir kayanın arkasından bir saat çekim yapıyorsun. ORION görüntüleri analiz ediyor. “Komut kuyruğu silinmemiş, bozulmuş. Yakın mesafeden yeniden yazılabilir.”',
        },
        effect: { stats: { energy: -8, water: -6 }, setFlags: ['crawler_studied'], rel: { orion: 6 }, learn: { en: 'The Crawler can be reprogrammed at close range.', tr: 'Sürüngen yakın mesafeden yeniden programlanabilir.' } },
        tags: ['explore'],
      },
    ],
  },
  {
    id: 'mars_crawler_final', scenario: 'mars', category: 'threat',
    title: { en: 'Clearing Protocol', tr: 'Temizlik Protokolü' },
    text: {
      en: 'The hab alarm screams. The Crawler is at the airlock, laser cutting through the outer door seal, sparks spraying. It is coming inside to finish the job.',
      tr: 'Habitat alarmı çığlık atıyor. Sürüngen hava kilidinde; lazeri dış kapı contasını kesiyor, kıvılcımlar saçılıyor. İşini bitirmek için içeri giriyor.',
    },
    scene: 'mars_hab', chapters: [3, 4, 5], minDay: 11, maxDay: 19, weight: 6,
    characters: ['crawler'],
    conditions: { flags: ['crawler_seen'], notFlags: ['crawler_gone', 'crawler_ally'] },
    choices: [
      {
        id: 'rewrite', text: { en: 'Pin it and plug ORION into its port', tr: 'Onu yere sabitle ve ORION’u portuna bağla' },
        outcome: {
          en: 'You wrestle the drone down and jam the cable home. ORION speaks in a voice you have never heard, fast and quiet. The laser dies. The Crawler stands, bows its head, and begins sealing the door it was cutting.',
          tr: 'Dronu yere bastırıp kabloyu yerine sokuyorsun. ORION hiç duymadığın bir sesle, hızlı ve sessizce konuşuyor. Lazer sönüyor. Sürüngen doğruluyor, başını eğiyor ve kestiği kapıyı kapatmaya başlıyor.',
        },
        effect: { stats: { energy: -12, morale: 18 }, shelter: { condition: 20, safety: 15 }, charState: { crawler: 'ally' }, rel: { crawler: 40, orion: 10 }, setFlags: ['crawler_ally'], helped: ['crawler'] },
        requires: { flags: ['crawler_studied'] },
        tags: ['trust'],
      },
      {
        id: 'vent', text: { en: 'Open the inner door and blast it with the fire extinguisher', tr: 'İç kapıyı aç ve yangın söndürücüyle püskürt' },
        outcome: {
          en: 'The CO₂ freezes its joints solid. You drag it outside and roll it into the crater. Silence returns to the hab.',
          tr: 'CO₂ eklemlerini dondurup kilitliyor. Onu dışarı sürükleyip kratere yuvarlıyorsun. Habitata sessizlik dönüyor.',
        },
        effect: { stats: { energy: -14, water: -8, morale: 12 }, charState: { crawler: 'gone' }, setFlags: ['crawler_gone'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'It gets one leg through the door before it freezes. The laser slashes across the room, through a water tank and your thigh, before it finally locks up.',
            tr: 'Donmadan önce bir bacağını kapıdan geçiriyor. Lazer sonunda kilitlenmeden önce odayı, bir su tankını ve uyluğunu yarıp geçiyor.',
          },
          effect: { stats: { energy: -16, health: -24, water: -16 }, shelter: { condition: -15 }, charState: { crawler: 'gone' }, setFlags: ['crawler_gone'] },
        },
        tags: ['risky'],
      },
      {
        id: 'cut', text: { en: 'Cut main power to the airlock', tr: 'Hava kilidinin ana gücünü kes' },
        outcome: {
          en: 'The drone draws power from the door circuit. When you kill it, the Crawler slumps. You lose heat for a night, and the Crawler is scrap.',
          tr: 'Dron gücünü kapı devresinden çekiyor. Onu kestiğinde Sürüngen yığılıyor. Bir gece ısıyı kaybediyorsun ve Sürüngen hurda oluyor.',
        },
        effect: { stats: { energy: -8, health: -6, morale: 6 }, charState: { crawler: 'gone' }, setFlags: ['crawler_gone'], addItems: { powerCell: 1 } },
        tags: ['safe'],
      },
    ],
  },
];
