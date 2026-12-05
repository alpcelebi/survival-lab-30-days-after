import type { GameEvent } from '../../models/types';

/** Shelter events, chapters 3–5. Written by Agent 01-B. */
export const SHELTER_EVENTS: GameEvent[] = [
  {
    id: 'sh_failing', category: 'shelter', chapters: [3, 4, 5], minDay: 12, maxDay: 28, weight: 1.5,
    scene: 'basement_shelter', conditions: { maxShelter: 35, notFlags: ['sh_failing_moved'] },
    title: { en: 'The Walls Give In', tr: 'Duvarlar Pes Ediyor' },
    text: {
      en: 'You wake to the sound of plaster falling. A crack you have been watching for a week has opened into a gap you can put your hand through, and the wind comes in with it. Water drips steadily onto the floor where you sleep. Your shelter has carried you this far, but it is tired, like everything else in this city. You can try to save it, or you can admit it is time to move on while you still have the strength to carry things.',
      tr: 'Dökülen sıva sesine uyanıyorsun. Bir haftadır izlediğin çatlak, elini sokabileceğin bir boşluğa dönüşmüş ve rüzgâr onunla birlikte içeri giriyor. Uyuduğun yerin zeminine durmadan su damlıyor. Sığınağın seni buraya kadar taşıdı ama bu şehirdeki her şey gibi yorgun. Onu kurtarmayı deneyebilir ya da hâlâ bir şeyleri taşıyacak gücün varken gitme vaktinin geldiğini kabul edebilirsin.',
    },
    choices: [
      {
        id: 'kit', tags: ['safe'], requires: { items: ['repairKit'] },
        text: { en: 'Use your repair kit and do it properly', tr: 'Tamir setini kullan ve işi düzgün yap' },
        outcome: { en: 'Brackets, sealant, tape and a long afternoon. When you are done the crack is a scar instead of a wound. The wind stops whistling. For the first time in days you sleep without listening to the walls.', tr: 'Bağlantı parçaları, dolgu, bant ve uzun bir öğleden sonra. Bitirdiğinde çatlak bir yara değil, bir iz. Rüzgârın ıslığı kesiliyor. Günlerdir ilk kez duvarları dinlemeden uyuyorsun.' },
        effect: { stats: { energy: -10 }, removeItems: { repairKit: 1 }, shelter: { condition: 35, protection: 5 } },
      },
      {
        id: 'patch', tags: ['risky'],
        text: { en: 'Patch it with whatever rubble and boards you can find', tr: 'Bulabildiğin moloz ve tahtalarla yamala' },
        outcome: { en: 'You wedge boards against the gap and pack the cracks with rags and mud. It is ugly, but it holds the wind back, and the dripping slows to an occasional tick.', tr: 'Boşluğa tahtalar sıkıştırıyor, çatlakları paçavra ve çamurla dolduruyorsun. Çirkin ama rüzgârı tutuyor; damlama ara sıra duyulan bir tıkırtıya iniyor ve o gece biraz daha rahat uyuyorsun.' },
        effect: { stats: { energy: -12 }, shelter: { condition: 16 } },
        risk: { failChance: 0.3,
          outcome: { en: 'As you lever a board into place, a chunk of ceiling lets go and catches your arm. The patch never goes up. You spend the night cradling your arm, listening to the rain come in.', tr: 'Bir tahtayı yerine kaldırırken tavandan bir parça kopup koluna iniyor. Yama hiç yapılmıyor. Geceyi kolunu tutarak, yağmurun içeri girişini dinleyerek geçiriyorsun.' },
          effect: { stats: { energy: -12, health: -10 }, shelter: { condition: -5 } } },
      },
      {
        id: 'school', tags: ['safe'],
        text: { en: 'Pack up and move to the school gym', tr: 'Toplan ve okulun spor salonuna taşın' },
        outcome: { en: 'You carry everything you own across the city in two trips. The school gym is noisy and smells of other people, but its roof is whole and its walls are thick. You claim a corner under the climbing bars.', tr: 'Sahip olduğun her şeyi iki seferde şehrin öbür ucuna taşıyorsun. Okul spor salonu gürültülü ve başkalarının kokusu sinmiş ama çatısı sağlam, duvarları kalın. Tırmanma barlarının altında bir köşeyi sahipleniyorsun.' },
        effect: { stats: { energy: -14, morale: -2 }, setShelter: 'school', setFlags: ['shelter_unlocked_school', 'sh_failing_moved'], discover: ['school'] },
      },
    ],
  },
  {
    id: 'sh_raided', category: 'shelter', chapters: [3, 4, 5], minDay: 13, maxDay: 28, weight: 1,
    scene: 'apartment_damaged', conditions: { shelterIds: ['apartment', 'school', 'station', 'rooftop', 'workshop'] },
    title: { en: 'Someone Was Here', tr: 'Biri Buradaydı' },
    text: {
      en: 'The door is ajar when you come back, and you know before you push it open. Someone has been through your shelter. Your spare clothes are on the floor, your hiding places turned out, a tin and a bottle gone. They were in a hurry, or they were disturbed. Muddy prints lead out toward the back stairs, still wet. Whoever it was cannot be far, and they know exactly where you sleep.',
      tr: 'Döndüğünde kapı aralık ve itmeden önce anlıyorsun. Biri sığınağını didik didik etmiş. Yedek kıyafetlerin yerde, saklama yerlerin boşaltılmış, bir konserve ve bir şişe gitmiş. Ya aceleleri vardı ya da bir şey onları ürkütmüş. Çamurlu ayak izleri arka merdivene doğru gidiyor; hâlâ ıslak. Her kimse uzakta olamaz ve senin nerede uyuduğunu çok iyi biliyor.',
    },
    choices: [
      {
        id: 'track', tags: ['risky'],
        text: { en: 'Follow the wet prints down the back stairs', tr: 'Islak izleri arka merdivenden aşağı takip et' },
        outcome: { en: 'In the yard you find two teenagers splitting your tin with a penknife. They freeze. You take back the bottle and leave them the food. One of them mumbles sorry. You believe him, which surprises you.', tr: 'Avluda konserveni bir çakıyla paylaşan iki genç buluyorsun. Donup kalıyorlar. Şişeni geri alıp yiyeceği onlara bırakıyorsun. Biri özür diye mırıldanıyor. Ona inanıyorsun ve bu seni şaşırtıyor.' },
        effect: { stats: { energy: -8, morale: 4 }, removeItems: { cannedFood: 1 } },
        risk: { failChance: 0.35,
          outcome: { en: 'The prints lead into a stairwell where someone is waiting for you. A shove, a fall, footsteps running. You lie at the bottom of the stairs for a while, then limp back up to your emptier shelter.', tr: 'İzler, birinin seni beklediği bir merdiven boşluğuna çıkıyor. Bir itiş, bir düşüş, koşan ayak sesleri. Bir süre merdivenin dibinde yatıyorsun, sonra aksayarak daha da boşalmış sığınağına çıkıyorsun.' },
          effect: { stats: { energy: -10, health: -10, morale: -6 }, removeItems: { cannedFood: 1, waterBottle: 1 } } },
      },
      {
        id: 'secure', tags: ['safe'],
        text: { en: 'Let it go and reinforce the door instead', tr: 'Peşlerine düşme, bunun yerine kapıyı güçlendir' },
        outcome: { en: 'You accept the loss and spend the evening barring the door with a heavy wardrobe and screwing a salvaged bolt into the frame. Nobody is coming back in without waking you.', tr: 'Kaybı kabulleniyor ve akşamı kapıyı bir gardıropla kapatıp kasaya bir sürgü vidalayarak geçiriyorsun. Kimse seni uyandırmadan bir daha içeri giremeyecek; bu düşünce kaybın acısını biraz hafifletiyor.' },
        effect: { stats: { energy: -10, morale: -3 }, removeItems: { cannedFood: 1, waterBottle: 1 }, shelter: { safety: 15, condition: 4 } },
      },
      {
        id: 'rehide', tags: ['independent'],
        text: { en: 'Split your stash into new hiding places', tr: 'Zulanı yeni saklama yerlerine böl' },
        outcome: { en: 'Under a floorboard, inside a dead radiator, in a coat pocket you wear to bed. It takes hours and feels a little mad, but your remaining supplies are now harder to find than you are.', tr: 'Bir döşeme tahtasının altına, ölü bir kaloriferin içine, yatarken giydiğin bir ceketin cebine. Saatler sürüyor ve biraz delice geliyor ama kalan erzakını bulmak artık seni bulmaktan daha zor.' },
        effect: { stats: { energy: -6, morale: -5 }, removeItems: { cannedFood: 1, waterBottle: 1 }, shelter: { safety: 8 } },
      },
    ],
  },
  {
    id: 'sh_workshop', category: 'shelter', chapters: [3, 4, 5], minDay: 12, maxDay: 28, weight: 1.6,
    scene: 'workshop_interior', location: 'industrial',
    conditions: { items: ['shelterKey'], shelterIds: ['none', 'apartment', 'school', 'station', 'rooftop', 'camp'] },
    title: { en: 'The Steel Door', tr: 'Çelik Kapı' },
    text: {
      en: 'The key you have been carrying finally meets its lock: a maintenance workshop behind the canal, steel door, no windows at street level. Inside it is dry and dusty and astonishingly intact. A workbench, a stove that runs on bottled gas, a loft with a mattress under a skylight. It smells of oil and old coffee. Somebody built this place to last, and then never came back to it.',
      tr: 'Taşıdığın anahtar sonunda kilidine kavuşuyor: kanalın arkasında bir bakım atölyesi; çelik kapı, sokak hizasında pencere yok. İçerisi kuru, tozlu ve şaşırtıcı derecede sağlam. Bir tezgâh, tüp gazla çalışan bir ocak, bir tavan penceresinin altında şilteli bir asma kat. Yağ ve bayat kahve kokuyor. Biri burayı dayanıklı olsun diye yapmış ve sonra hiç geri dönmemiş.',
    },
    choices: [
      {
        id: 'move', tags: ['safe'],
        text: { en: 'Move in today and lock the steel door', tr: 'Bugün taşın ve çelik kapıyı kilitle' },
        outcome: { en: 'You haul your things through the canal district and bolt the door behind you. The silence in here is different: safe, not empty. You make coffee on the gas stove and drink it slowly.', tr: 'Eşyalarını kanal bölgesinden taşıyıp kapıyı arkandan sürgülüyorsun. Buradaki sessizlik farklı: boş değil, güvenli. Gaz ocağında kahve yapıp yavaş yavaş içiyorsun.' },
        effect: { stats: { energy: -10, morale: 10 }, setShelter: 'workshop', setFlags: ['shelter_unlocked_workshop'] },
      },
      {
        id: 'novaks', tags: ['help'], visibleIf: { notCharStates: { novaks: ['unknown', 'gone', 'safe'] } },
        text: { en: 'Give the key to the Novak family', tr: 'Anahtarı Novak ailesine ver' },
        outcome: { en: 'Ana holds the key like it might vanish. Emil walks the whole workshop twice, testing the walls with his knuckles. That night the children sleep behind a steel door, and you sleep where you always did, oddly content.', tr: 'Ana anahtarı kaybolacakmış gibi tutuyor. Emil bütün atölyeyi iki kez dolaşıp duvarları parmak boğumlarıyla yokluyor. O gece çocuklar çelik bir kapının ardında uyuyor; sen her zamanki yerinde, tuhaf bir huzurla.' },
        effect: { stats: { morale: 12 }, removeItems: { shelterKey: 1 }, rel: { novaks: 20 }, trust: { novaks: 15 }, helped: ['novaks'], setFlags: ['novaks_sheltered'] },
      },
      {
        id: 'stock', tags: ['explore'],
        text: { en: 'Stay where you are but strip the workshop for parts', tr: 'Olduğun yerde kal ama atölyeden parça topla' },
        outcome: { en: 'You fill your pack with tape, brackets, a multitool and a tin of coffee. You note the door and the key for later: it is good to know there is a fortress waiting, even if you are not ready to move.', tr: 'Çantanı bant, bağlantı parçaları, çok amaçlı bir alet ve bir kutu kahveyle dolduruyorsun. Kapıyı ve anahtarı sonrası için aklına yazıyorsun: taşınmaya hazır olmasan da bekleyen bir kale olduğunu bilmek iyi.' },
        effect: { stats: { energy: -8 }, addItems: { repairKit: 1, multitool: 1 }, setFlags: ['shelter_unlocked_workshop'] },
      },
    ],
  },
];
