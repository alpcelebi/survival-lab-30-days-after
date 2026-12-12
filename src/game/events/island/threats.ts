import type { GameEvent } from '../../models/types';

const ALL = [1, 2, 3, 4, 5];

/** Desert island: attacks, dangers, delayed consequences and repeatable quiet days. */
export const ISLAND_THREATS: GameEvent[] = [
  {
    id: 'isl_boar_hunt', scenario: 'island', category: 'threat',
    title: { en: 'Tusks in the Undergrowth', tr: 'Çalıların Arasındaki Dişler' },
    text: {
      en: 'You are gathering fruit when the bushes explode. A wild boar, huge and bristling, stands ten metres away, head low, tusks yellow. It paws the ground. There is a tree behind you and open beach to your left.',
      tr: 'Meyve toplarken çalılar patlıyor. Kocaman, kılları dikilmiş bir yaban domuzu on metre ötede, başı aşağıda, dişleri sapsarı duruyor. Toprağı eşeliyor. Arkanda bir ağaç, solunda açık kumsal var.',
    },
    scene: 'island_jungle', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 19, weight: 4, location: 'jungle',
    choices: [
      {
        id: 'fight', text: { en: 'Brace your spear and meet its charge', tr: 'Mızrağını sabitle ve hücumunu karşıla' },
        outcome: {
          en: 'It charges. You plant the butt of the spear in the ground and the boar runs onto it. The impact throws you backwards, but when you get up, it is over. Meat for days.',
          tr: 'Hücum ediyor. Mızrağın dibini yere sabitliyorsun ve domuz üstüne koşuyor. Darbe seni geriye fırlatıyor ama kalktığında her şey bitmiş. Günlerce yetecek et.',
        },
        effect: { stats: { energy: -12, food: 25, morale: 10 } },
        requires: { items: ['spear'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'The spear glances off its shoulder. The boar rips past you, a tusk tearing your thigh open, and vanishes into the jungle.',
            tr: 'Mızrak omzundan sekiyor. Domuz yanından geçerken bir dişi uyluğunu yarıyor ve ormanın içinde kayboluyor.',
          },
          effect: { stats: { energy: -12, health: -18, morale: -6 } },
        },
        tags: ['risky'],
      },
      {
        id: 'tree', text: { en: 'Climb the tree and wait it out', tr: 'Ağaca tırman ve gitmesini bekle' },
        outcome: {
          en: 'You scramble up just as it reaches the trunk. It circles below for an hour, grunting, before it loses interest. Your fruit is trampled.',
          tr: 'Tam gövdeye ulaştığında yukarı tırmanıyorsun. Bir saat boyunca homurdanarak altında dolaşıyor, sonra ilgisini kaybediyor. Meyvelerin ezilmiş.',
        },
        effect: { stats: { energy: -8, morale: -3 } },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'You are not quite fast enough. A tusk catches your calf as you pull yourself up. You hang in the branches bleeding until it leaves.',
            tr: 'Yeterince hızlı değilsin. Kendini yukarı çekerken bir diş baldırını yakalıyor. Gidene kadar dallarda kanayarak asılı kalıyorsun.',
          },
          effect: { stats: { energy: -8, health: -12 } },
        },
        tags: ['safe'],
      },
      {
        id: 'run', text: { en: 'Run for the beach', tr: 'Kumsala koş' },
        outcome: {
          en: 'You sprint out of the trees and into the shallows. The boar stops at the waterline and snorts. You stand in the sea, heart hammering, until it trots away.',
          tr: 'Ağaçların arasından fırlayıp sığ suya dalıyorsun. Domuz su kenarında duruyor ve burnundan soluyor. Uzaklaşana kadar kalbin çekiç gibi atarken denizde dikiliyorsun.',
        },
        effect: { stats: { energy: -10 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'It is faster than you. It hits you from behind and sends you sprawling into the sand before crashing back into the jungle.',
            tr: 'Senden hızlı. Arkadan çarpıp seni kuma yayıyor, sonra yeniden ormana dalıyor.',
          },
          effect: { stats: { energy: -10, health: -15, morale: -4 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'isl_shark', scenario: 'island', category: 'threat',
    title: { en: 'Fin', tr: 'Yüzgeç' },
    text: {
      en: 'You are waist deep in the lagoon checking your fish trap when Leyla screams from the shore. A dark fin is cutting toward you, fast, between you and the beach.',
      tr: 'Lagünde belinize kadar suda balık tuzağını kontrol ederken Leyla kıyıdan çığlık atıyor. Karanlık bir yüzgeç hızla sana doğru, seninle kumsalın arasından suyu yarıyor.',
    },
    scene: 'island_reef', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 3, location: 'reef',
    choices: [
      {
        id: 'still', text: { en: 'Stand still and face it', tr: 'Kıpırdama ve ona dön' },
        outcome: {
          en: 'You make yourself big and still. The shark passes so close you could touch it, then turns lazily and heads out to the reef. You walk to shore on legs that don’t feel like yours.',
          tr: 'Kendini büyük ve hareketsiz tutuyorsun. Köpekbalığı dokunabileceğin kadar yakından geçiyor, sonra tembelce dönüp resife doğru gidiyor. Sana ait değilmiş gibi gelen bacaklarla kıyıya yürüyorsun.',
        },
        effect: { stats: { morale: -4, energy: -4 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'It bumps you, testing, and its rough skin tears your leg. You thrash for the shore, bleeding, and make it. Barely.',
            tr: 'Seni yokluyor gibi çarpıyor ve pürüzlü derisi bacağını yırtıyor. Kanayarak kıyıya çırpınıyor ve ulaşıyorsun. Zar zor.',
          },
          effect: { stats: { health: -18, morale: -8 } },
        },
        tags: ['safe'],
      },
      {
        id: 'strike', text: { en: 'Jab it with your spear as it comes', tr: 'Gelirken mızrağınla dürt' },
        outcome: {
          en: 'You strike its snout hard. The shark jerks away and disappears in a swirl of sand. You keep the spear pointed at the water all the way back to shore.',
          tr: 'Burnuna sertçe saplıyorsun. Köpekbalığı irkilip bir kum girdabında kayboluyor. Kıyıya kadar mızrağı suya doğrultmaya devam ediyorsun.',
        },
        effect: { stats: { morale: 6, energy: -4 } },
        requires: { items: ['spear'] },
        tags: ['risky'],
      },
      {
        id: 'swim', text: { en: 'Swim for the beach as fast as you can', tr: 'Kumsala olabildiğince hızlı yüz' },
        outcome: {
          en: 'Splashing, you race the fin to the shore and throw yourself onto the sand. When you look back, it is already gone.',
          tr: 'Çırpınarak yüzgeçle kıyıya kadar yarışıyor ve kendini kumun üstüne atıyorsun. Arkana baktığında çoktan gitmiş.',
        },
        effect: { stats: { energy: -8 } },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'The splashing draws it in. Teeth close on your foot for one awful second before it lets go. You crawl out of the water and Leyla ties a tourniquet with her scarf.',
            tr: 'Çırpınış onu çekiyor. Korkunç bir saniye boyunca dişler ayağına kapanıyor, sonra bırakıyor. Sudan sürünerek çıkıyorsun ve Leyla eşarbıyla turnike bağlıyor.',
          },
          effect: { stats: { health: -24, morale: -10, energy: -8 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'isl_snakebite', scenario: 'island', category: 'threat',
    title: { en: 'In the Supplies', tr: 'Erzakın İçinde' },
    text: {
      en: 'You reach into the supply crate and your hand touches something cold that moves. A banded sea snake is coiled among the coconuts, head raised, watching you.',
      tr: 'Erzak sandığına elini sokuyorsun ve hareket eden soğuk bir şeye dokunuyorsun. Hindistancevizlerinin arasında halkalı bir deniz yılanı kıvrılmış, başı havada, seni izliyor.',
    },
    scene: 'island_campfire', chapters: ALL, minDay: 3, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'slow', text: { en: 'Pull your hand back very, very slowly', tr: 'Elini çok, çok yavaş geri çek' },
        outcome: {
          en: 'An inch at a time. The snake sways, then lowers its head. You get your hand out and tip the crate over with a stick. The snake slides away into the grass.',
          tr: 'Santim santim. Yılan sallanıyor, sonra başını indiriyor. Elini çıkarıyor ve sandığı bir sopayla deviriyorsun. Yılan otların arasına süzülüp gidiyor.',
        },
        effect: { stats: { morale: -2 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'It strikes. Two small punctures on your wrist, and within an hour your arm is on fire and you are vomiting. You spend the day shaking in the shade.',
            tr: 'Sokuyor. Bileğinde iki küçük delik; bir saat içinde kolun alev alev yanıyor ve kusuyorsun. Günü gölgede titreyerek geçiriyorsun.',
          },
          effect: { stats: { health: -20, energy: -14 } },
        },
        tags: ['safe'],
      },
      {
        id: 'grab', text: { en: 'Snatch your hand away and kill it', tr: 'Elini hızla çek ve onu öldür' },
        outcome: {
          en: 'You yank your hand out and bring a rock down. It takes three tries. Then you sit down hard, shaking, and realise you were not bitten.',
          tr: 'Elini çekip bir taşı indiriyorsun. Üç deneme sürüyor. Sonra titreyerek yere çöküyor ve ısırılmadığını fark ediyorsun.',
        },
        effect: { stats: { energy: -4, morale: 2 } },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'Not fast enough. It bites the back of your hand before you crush it. The venom makes the rest of the day a fever dream.',
            tr: 'Yeterince hızlı değil. Onu ezmeden önce elinin üstünü ısırıyor. Zehir günün geri kalanını ateşli bir rüyaya çeviriyor.',
          },
          effect: { stats: { health: -18, energy: -12 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'isl_smugglers', scenario: 'island', category: 'threat',
    title: { en: 'Engines in the Night', tr: 'Gecenin İçinde Motorlar' },
    text: {
      en: 'Just after dusk, an unlit speedboat noses into the lagoon. Four men with rifles wade ashore and start unloading crates near the cliffs. They have not seen your camp yet. One of them has a satellite phone on his belt.',
      tr: 'Akşam karanlığından hemen sonra ışıksız bir sürat teknesi lagüne giriyor. Tüfekli dört adam kıyıya yürüyor ve kayalıkların yakınında sandık indirmeye başlıyor. Henüz kampını görmediler. Birinin kemerinde uydu telefonu var.',
    },
    scene: 'island_campfire', chapters: [4, 5], minDay: 13, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'hide', text: { en: 'Douse the fire and hide until they leave', tr: 'Ateşi söndür ve gidene kadar saklan' },
        outcome: {
          en: 'You lie in the dark, barely breathing, while flashlights sweep the beach. At dawn the boat is gone. So are the crates, and two of your water bottles they found on the sand.',
          tr: 'El fenerleri kumsalı tararken karanlıkta, nefes bile almadan yatıyorsun. Şafakta tekne gitmiş. Sandıklar da, kumda buldukları iki su şişen de.',
        },
        effect: { stats: { morale: -6, energy: -4 }, removeItems: { waterBottle: 2 } },
        tags: ['safe'],
      },
      {
        id: 'approach', text: { en: 'Walk out with your hands up and ask for help', tr: 'Ellerin havada çık ve yardım iste' },
        outcome: {
          en: 'The rifles come up. You talk fast. The leader listens, lowers his gun and laughs. “Plane people. We heard on the news.” He gives you a bag of rice and promises to “call someone”. You don’t know if he will.',
          tr: 'Tüfekler kalkıyor. Hızlı konuşuyorsun. Lider dinliyor, silahını indiriyor ve gülüyor. “Uçaktakiler. Haberlerde duyduk.” Sana bir torba pirinç veriyor ve “birini arayacağına” söz veriyor. Arayıp aramayacağını bilmiyorsun.',
        },
        effect: { stats: { food: 15, morale: 8 }, setFlags: ['ship_seen'] },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'A rifle butt to the stomach puts you on the sand. They take everything in your camp they can carry and leave you with a warning not to follow.',
            tr: 'Mideye yenen bir dipçik darbesi seni kuma seriyor. Kampındaki taşıyabildikleri her şeyi alıp seni peşlerinden gelmemen için bir uyarıyla bırakıyorlar.',
          },
          effect: { stats: { health: -16, morale: -12 }, removeItems: { cannedFood: 2, waterBottle: 2, coconut: 3, fish: 2 } },
        },
        tags: ['risky', 'trust'],
      },
      {
        id: 'phone', text: { en: 'Sneak up and steal the satellite phone', tr: 'Gizlice yaklaş ve uydu telefonunu çal' },
        outcome: {
          en: 'You wait until the man with the phone sets it down to lift a crate. Thirty seconds later you are in the jungle with it. You make one call to the emergency number before the battery dies. One is enough.',
          tr: 'Telefonlu adamın bir sandığı kaldırmak için onu yere koymasını bekliyorsun. Otuz saniye sonra telefonla birlikte ormandasın. Pil bitmeden acil durum numarasını bir kez arıyorsun. Bir kez yeterli.',
        },
        effect: { stats: { morale: 16, energy: -10 }, setFlags: ['radio_fixed'], learn: { en: 'You called the emergency services on a stolen satellite phone.', tr: 'Çalıntı bir uydu telefonuyla acil servisi aradın.' } },
        risk: {
          failChance: 0.5,
          outcome: {
            en: 'A twig snaps. Shouts, a gunshot. The bullet clips your arm as you dive into the trees. They search for you half the night before giving up.',
            tr: 'Bir dal çatırdıyor. Bağırışlar, bir silah sesi. Ağaçların arasına dalarken kurşun kolunu sıyırıyor. Vazgeçmeden önce gecenin yarısı boyunca seni arıyorlar.',
          },
          effect: { stats: { health: -20, energy: -12, morale: -6 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'isl_wildfire', scenario: 'island', category: 'threat',
    title: { en: 'The Jungle Is Burning', tr: 'Orman Yanıyor' },
    text: {
      en: 'Weeks of dry heat, a careless ember or a strike of distant lightning: the dry grass on the slope above your camp is on fire, and the wind is pushing it straight toward you.',
      tr: 'Haftalarca süren kuru sıcak, dikkatsiz bir köz ya da uzak bir yıldırım: kampının yukarısındaki yamaçta kuru otlar yanıyor ve rüzgâr ateşi doğrudan sana doğru itiyor.',
    },
    scene: 'island_jungle', chapters: [3, 4, 5], minDay: 9, maxDay: 19, weight: 3,
    conditions: { weather: ['clear', 'cloudy'] },
    choices: [
      {
        id: 'firebreak', text: { en: 'Cut a firebreak and save the camp', tr: 'Bir yangın şeridi aç ve kampı kurtar' },
        outcome: {
          en: 'You hack and drag brush away in the choking smoke until your lungs scream. The fire reaches the break, hesitates, and burns itself out. The camp stands.',
          tr: 'Boğucu dumanın içinde ciğerlerin çığlık atana kadar çalıları kesip sürüklüyorsun. Ateş şeride ulaşıyor, duraksıyor ve kendi kendine sönüyor. Kamp ayakta.',
        },
        effect: { stats: { energy: -18, health: -6, morale: 6 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'The wind gusts and the fire jumps the break. You get out with burns on your arms and watch your shelter go up in flames.',
            tr: 'Rüzgâr esiyor ve ateş şeridi aşıyor. Kollarında yanıklarla çıkıyorsun ve barınağının alevler içinde kalmasını izliyorsun.',
          },
          effect: { stats: { energy: -18, health: -14, morale: -10 }, shelter: { condition: -45 } },
        },
        tags: ['risky'],
      },
      {
        id: 'flee', text: { en: 'Grab what you can and flee to the water', tr: 'Alabildiğini kap ve suya kaç' },
        outcome: {
          en: 'You stand in the sea with your arms full and watch the slope burn. The camp is scorched and you lose what you could not carry, but nobody is hurt.',
          tr: 'Kolların dolu halde denizde durup yamacın yanmasını izliyorsun. Kamp kavrulmuş ve taşıyamadıklarını kaybediyorsun ama kimse yaralanmadı.',
        },
        effect: { stats: { morale: -8 }, shelter: { condition: -30 }, removeItems: { coconut: 2, firewood: 2 } },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ delayed consequences
  {
    id: 'isl_tomas_revenge', scenario: 'island', category: 'delayed', scheduledOnly: true,
    title: { en: 'Tomas Settles the Score', tr: 'Tomas Hesap Soruyor' },
    text: {
      en: 'You come back from the reef to find your camp torn apart. Supplies scattered, the water containers slashed. In the sand, written with a stick: “WE ARE EVEN.” Footprints lead into the jungle.',
      tr: 'Resiften döndüğünde kampını darmadağın buluyorsun. Erzak saçılmış, su kapları kesilmiş. Kuma bir sopayla yazılmış: “ÖDEŞTİK.” Ayak izleri ormana gidiyor.',
    },
    scene: 'island_campfire', chapters: ALL, minDay: 1, maxDay: 20, weight: 1,
    characters: ['tomas'],
    choices: [
      {
        id: 'track', text: { en: 'Track him down and take it back', tr: 'İzini sür ve geri al' },
        outcome: {
          en: 'You find his hideout under a rock overhang. He is gone, but half your supplies are stacked there. You take them back, and his rope as interest.',
          tr: 'Bir kaya çıkıntısının altındaki saklanma yerini buluyorsun. Kendisi yok ama erzakının yarısı orada istiflenmiş. Onları ve faiz olarak halatını geri alıyorsun.',
        },
        effect: { stats: { energy: -12 }, addItems: { cannedFood: 1, rope: 1 }, rel: { tomas: -10 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'He was waiting for you. A branch swung from the shadows catches you across the ribs. When you get up, he is gone, and so is your morale.',
            tr: 'Seni bekliyordu. Gölgelerden savrulan bir dal kaburgalarına çarpıyor. Kalktığında gitmiş, moralin de.',
          },
          effect: { stats: { energy: -12, health: -12, morale: -8 } },
        },
        tags: ['risky'],
      },
      {
        id: 'rebuild', text: { en: 'Let it go and rebuild', tr: 'Boş ver ve yeniden kur' },
        outcome: {
          en: 'You spend the day repairing containers and recovering what you can. It is a hard lesson about enemies on a small island.',
          tr: 'Günü kapları onararak ve kurtarabildiklerini toplayarak geçiriyorsun. Küçük bir adada düşman edinmekle ilgili zor bir ders.',
        },
        effect: { stats: { energy: -8, morale: -8, water: -10 }, removeItems: { waterBottle: 1, cannedFood: 1 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_dysentery', scenario: 'island', category: 'delayed', scheduledOnly: true,
    title: { en: 'Cramps', tr: 'Kramplar' },
    text: {
      en: 'Something you ate was bad. Your stomach knots, you are sweating and freezing at the same time, and you cannot keep water down. On an island, this kills people.',
      tr: 'Yediğin bir şey bozukmuş. Miden düğümleniyor, aynı anda hem terliyor hem donuyorsun ve suyu midende tutamıyorsun. Bir adada bu insanları öldürür.',
    },
    scene: 'island_fuselage', chapters: ALL, minDay: 1, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'meds', text: { en: 'Take painkillers and purified water', tr: 'Ağrı kesici ve arıtılmış su al' },
        outcome: {
          en: 'You force yourself to sip clean water with a pinch of salt every few minutes. By evening the worst has passed.',
          tr: 'Kendini birkaç dakikada bir bir tutam tuzla temiz su yudumlamaya zorluyorsun. Akşama en kötüsü geçiyor.',
        },
        effect: { stats: { health: -4, water: -6 }, removeItems: { purifyTabs: 1 } },
        requires: { anyItems: ['purifyTabs', 'painkillers', 'firstAid'] },
        tags: ['safe'],
      },
      {
        id: 'endure', text: { en: 'Ride it out', tr: 'Geçmesini bekle' },
        outcome: {
          en: 'It is a long, miserable day and a longer night. You come out of it weak and dehydrated, but alive.',
          tr: 'Uzun, sefil bir gün ve daha uzun bir gece. Halsiz ve susuz kalmış ama hayatta çıkıyorsun.',
        },
        effect: { stats: { health: -12, water: -14, energy: -10 } },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ repeatable quiet days
  {
    id: 'isl_fb_shore', scenario: 'island', category: 'exploration', repeatable: true,
    title: { en: 'What the Tide Brought', tr: 'Gelgitin Getirdikleri' },
    text: {
      en: 'Every tide leaves something new on the beach: plastic, rope, splintered wood, once a sealed suitcase. Today the tideline is long and littered.',
      tr: 'Her gelgit kumsala yeni bir şey bırakıyor: plastik, halat, kıymık kıymık ahşap, bir keresinde de kapalı bir valiz. Bugün gelgit çizgisi uzun ve dağınık.',
    },
    scene: 'island_beach', chapters: ALL, minDay: 1, maxDay: 20, weight: 1, location: 'crashBeach',
    choices: [
      {
        id: 'comb', text: { en: 'Comb the whole beach', tr: 'Bütün kumsalı tara' },
        outcome: {
          en: 'Hours of walking in the sun. You come back with driftwood for the fire, a coconut, and a crushed but sealed packet of crackers.',
          tr: 'Güneşin altında saatlerce yürüyüş. Ateş için deniz odunu, bir hindistancevizi ve ezik ama kapalı bir paket krakerle dönüyorsun.',
        },
        effect: { stats: { energy: -8, water: -3 }, addItems: { firewood: 1, coconut: 1, energyBar: 1 } },
        tags: ['explore'],
      },
      {
        id: 'rest', text: { en: 'Sit by the water and rest', tr: 'Suyun kenarına otur ve dinlen' },
        outcome: {
          en: 'You watch the waves for a long time. The sea is enormous and you are very small, and somehow that helps.',
          tr: 'Uzun süre dalgaları izliyorsun. Deniz uçsuz bucaksız, sen çok küçüksün ve bir şekilde bu iyi geliyor.',
        },
        effect: { stats: { energy: 10, morale: 5 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'isl_fb_spring', scenario: 'island', category: 'exploration', repeatable: true,
    title: { en: 'Water Run', tr: 'Su Seferi' },
    text: {
      en: 'The path to the spring is worn now, a green tunnel through the jungle. The walk takes an hour each way, but the pool is always cold and clear.',
      tr: 'Pınara giden patika artık aşınmış; ormanın içinden geçen yeşil bir tünel. Gidiş dönüş birer saat sürüyor ama havuz her zaman soğuk ve berrak.',
    },
    scene: 'island_spring', chapters: ALL, minDay: 1, maxDay: 20, weight: 2, location: 'spring',
    conditions: { flags: ['water_source'] },
    choices: [
      {
        id: 'fill', text: { en: 'Fill every container and carry it back', tr: 'Her kabı doldur ve geri taşı' },
        outcome: {
          en: 'You drink, bathe, and come back staggering under the weight of full bottles.',
          tr: 'İçiyor, yıkanıyor ve dolu şişelerin ağırlığı altında sendeleyerek dönüyorsun.',
        },
        effect: { stats: { water: 25, energy: -6 }, addItems: { waterBottle: 1 } },
        tags: ['safe'],
      },
      {
        id: 'bananas', text: { en: 'Forage for fruit on the way', tr: 'Yolda meyve topla' },
        outcome: {
          en: 'Wild bananas and some sour red fruit Leyla swears are safe. You eat as you walk.',
          tr: 'Yabani muzlar ve Leyla’nın güvenli olduğuna yemin ettiği ekşi kırmızı meyveler. Yürürken yiyorsun.',
        },
        effect: { stats: { water: 15, food: 10, energy: -6 } },
        tags: ['explore'],
      },
    ],
  },
  {
    id: 'isl_fb_fish', scenario: 'island', category: 'exploration', repeatable: true,
    title: { en: 'Low Tide', tr: 'Alçalan Gelgit' },
    text: {
      en: 'The tide has gone far out, leaving rock pools full of crabs, sea urchins and small trapped fish. It is a good day to fill your stomach.',
      tr: 'Gelgit iyice çekilmiş; yengeç, deniz kestanesi ve kapana kısılmış küçük balıklarla dolu kaya havuzları bırakmış. Karnını doyurmak için iyi bir gün.',
    },
    scene: 'island_reef', chapters: ALL, minDay: 1, maxDay: 20, weight: 1, location: 'reef',
    choices: [
      {
        id: 'pools', text: { en: 'Search the rock pools', tr: 'Kaya havuzlarını ara' },
        outcome: {
          en: 'A bucket of crabs and two small fish. Your fingers are cut by the rocks, but it is worth it.',
          tr: 'Bir kova yengeç ve iki küçük balık. Parmakların kayalardan kesilmiş ama değer.',
        },
        effect: { stats: { energy: -6 }, addItems: { fish: 2 } },
        tags: ['explore'],
      },
      {
        id: 'urchins', text: { en: 'Pry sea urchins off the rocks', tr: 'Kayalardan deniz kestanesi sök' },
        outcome: {
          en: 'Salty orange roe eaten straight from the shell. Strange, rich and filling. You get a spine in your thumb for your trouble.',
          tr: 'Doğrudan kabuğundan yenen tuzlu turuncu yumurtalar. Tuhaf, yoğun ve doyurucu. Zahmetine karşılık başparmağına bir diken batıyor.',
        },
        effect: { stats: { food: 14, health: -2, energy: -4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_fb_night', scenario: 'island', category: 'threat', repeatable: true,
    title: { en: 'Something in the Dark', tr: 'Karanlıkta Bir Şey' },
    text: {
      en: 'At dusk, something big moves at the edge of the firelight, snapping branches. Eyes catch the light for a moment, then vanish. It will be back.',
      tr: 'Akşamüstü ateşin ışığının kenarında büyük bir şey dalları kırarak hareket ediyor. Gözler bir an ışığı yakalıyor, sonra kayboluyor. Geri gelecek.',
    },
    scene: 'island_campfire', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'fire', text: { en: 'Build up the fire and keep watch all night', tr: 'Ateşi büyüt ve bütün gece nöbet tut' },
        outcome: {
          en: 'You sit up until dawn feeding the fire. Whatever it was never comes closer. You are exhausted but whole.',
          tr: 'Şafağa kadar ateşi besleyerek oturuyorsun. Her neyse bir daha yaklaşmıyor. Bitkinsin ama sağsalim.',
        },
        effect: { stats: { energy: -12, morale: 2 }, shelter: { safety: 5 } },
        tags: ['safe'],
      },
      {
        id: 'trap', text: { en: 'Set a snare where it came from', tr: 'Geldiği yere bir tuzak kur' },
        outcome: {
          en: 'In the morning your snare holds a young wild pig. The thing in the dark was dinner all along.',
          tr: 'Sabah tuzağında genç bir yaban domuzu var. Karanlıktaki şey baştan beri akşam yemeğiymiş.',
        },
        effect: { stats: { energy: -6, food: 20 } },
        requires: { items: ['rope'] },
        tags: ['risky'],
      },
      {
        id: 'ignore', text: { en: 'Ignore it and sleep', tr: 'Aldırma ve uyu' },
        outcome: {
          en: 'You wake to find your food scattered and half eaten. Wild pigs. At least they didn’t come for you.',
          tr: 'Uyandığında yiyeceğini dağılmış ve yarısı yenmiş buluyorsun. Yaban domuzları. En azından sana gelmediler.',
        },
        effect: { stats: { energy: 6, food: -8, morale: -4 } },
        tags: ['rest'],
      },
    ],
  },
];
