import type { GameEvent } from '../../models/types';

/** N1 rare events: low weight, strict conditions. */
export const N1_RARE: GameEvent[] = [
  {
    id: 'rare_frequency',
    category: 'rare',
    title: { en: 'The Frequency Between Stations', tr: 'İstasyonlar Arasındaki Frekans' },
    text: {
      en: 'Late at night, sweeping the dial of your radio for anything but the station loop, you catch it between two bands of static: a slow, careful voice reading numbers, then a pause, then a sentence in plain words. “…to anyone still listening in Merrow. The valley is holding. Follow the coast road north from the harbour. Repeat: the valley is holding.” Then the numbers again. The batteries are already weakening. The voice sounds tired, kind and very far away.',
      tr: 'Gece geç saatte, istasyon döngüsünden başka bir şey bulmak için radyonun kadranını tararken iki parazit bandının arasında yakalıyorsun: rakamlar okuyan ağır, dikkatli bir ses, sonra bir duraklama, sonra düz kelimelerle bir cümle. “…Merrow’da hâlâ dinleyen herkese. Vadi dayanıyor. Limandan kuzeye kıyı yolunu izleyin. Tekrar ediyorum: vadi dayanıyor.” Sonra yine rakamlar. Piller şimdiden zayıflıyor. Ses yorgun, şefkatli ve çok uzak.',
    },
    scene: 'campfire_night',
    chapters: [2, 3, 4], minDay: 6, maxDay: 22, weight: 0.8,
    conditions: { items: ['radio', 'batteries'] },
    choices: [
      {
        id: 'listen_all_night',
        text: { en: 'Listen all night and write down everything', tr: 'Bütün gece dinle ve her şeyi yaz' },
        outcome: {
          en: 'You fill four pages with numbers and the few plain sentences between them. Near dawn the voice says a name, “Greenhollow,” and then the battery dies mid-word. You sit in the grey light holding a dead radio and a living secret.',
          tr: 'Rakamlarla ve aralarındaki birkaç düz cümleyle dört sayfa dolduruyorsun. Şafağa doğru ses bir isim söylüyor, “Yeşilvadi”, sonra pil bir kelimenin ortasında ölüyor. Gri ışıkta elinde ölü bir radyo ve yaşayan bir sırla oturuyorsun.',
        },
        effect: {
          removeItems: { batteries: 1 }, stats: { energy: -8, morale: 10 }, setFlags: ['rare_frequency_heard'],
          learn: { en: 'A hidden frequency speaks of a valley called Greenhollow, reached by the coast road north of the harbour.', tr: 'Gizli bir frekans, limanın kuzeyindeki kıyı yoluyla ulaşılan Yeşilvadi adında bir vadiden söz ediyor.' },
        },
        tags: ['goal'],
      },
      {
        id: 'mark_map',
        text: { en: 'Mark the coast road on your city map', tr: 'Kıyı yolunu şehir haritana işaretle' },
        outcome: {
          en: 'By torchlight you trace the harbour, the coast road and the edge of the map where the road runs off the paper. You draw an arrow pointing north and write VALLEY beside it. It is only ink, but it looks like a way out.',
          tr: 'Fener ışığında limanı, kıyı yolunu ve yolun kâğıttan taştığı harita kenarını takip ediyorsun. Kuzeyi gösteren bir ok çizip yanına VADİ yazıyorsun. Sadece mürekkep ama bir çıkış yolu gibi görünüyor.',
        },
        effect: {
          removeItems: { batteries: 1 }, stats: { morale: 8 }, discover: ['evacZone'], setFlags: ['rare_frequency_heard'],
          learn: { en: 'The voice on the hidden frequency told listeners to follow the coast road north from the harbour.', tr: 'Gizli frekanstaki ses, dinleyenlere limandan kuzeye kıyı yolunu izlemelerini söyledi.' },
        },
        requires: { items: ['cityMap'] },
        tags: ['goal'],
      },
      {
        id: 'switch_off',
        text: { en: 'Switch off to save the batteries', tr: 'Pilleri korumak için kapat' },
        outcome: {
          en: 'You turn the dial back to silence. Batteries are batteries, and a voice in the night does not feed anyone. But you lie awake for a long time afterwards, repeating it under your breath: the valley is holding.',
          tr: 'Kadranı yeniden sessizliğe çeviriyorsun. Pil pildir ve geceleyin bir ses kimseyi doyurmaz. Ama sonrasında uzun süre uyanık yatıp fısıltıyla tekrarlıyorsun: vadi dayanıyor.',
        },
        effect: { stats: { morale: 4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'rare_dog',
    category: 'rare',
    title: { en: 'A Dog Named Nobody', tr: 'Adı Hiç Kimse Olan Köpek' },
    text: {
      en: 'In the overgrown rose beds of Linden Park, a scruffy grey dog with one torn ear is watching you. It has a collar but no tag, and its ribs show under the fur. It does not bark or approach; it simply sits, tail sweeping the leaves, and looks at your bag with the patient, devastating hope of an animal that has been waiting for someone for a month. When you take a step, it takes one too, and stops.',
      tr: 'Ihlamur Parkı’nın yabanileşmiş gül tarhlarında, bir kulağı yırtık, karmakarışık tüylü gri bir köpek seni izliyor. Tasması var ama künyesi yok; kaburgaları tüylerinin altından belli oluyor. Havlamıyor, yaklaşmıyor; sadece oturuyor, kuyruğu yaprakları süpürüyor ve bir aydır birini bekleyen bir hayvanın sabırlı, yürek parçalayan umuduyla çantana bakıyor. Bir adım atınca o da bir adım atıyor ve duruyor.',
    },
    scene: 'park_overgrown',
    chapters: [1, 2, 3], minDay: 3, maxDay: 17, weight: 1,
    conditions: { items: ['cannedFood'], maxStats: { morale: 80 }, notFlags: ['rare_dog_companion'] },
    choices: [
      {
        id: 'feed',
        text: { en: 'Open a tin and share it with the dog', tr: 'Bir konserve aç ve köpekle paylaş' },
        outcome: {
          en: 'The dog eats with enormous dignity and then leans its whole weight against your leg. When you walk home, it follows a step behind, as if it has always done this. You call it Nobody, because that is who you thought you would meet today.',
          tr: 'Köpek büyük bir vakarla yiyor, sonra bütün ağırlığıyla bacağına yaslanıyor. Eve yürürken bir adım arkandan, sanki hep bunu yapıyormuş gibi takip ediyor. Ona Hiç Kimse adını veriyorsun, çünkü bugün karşılaşacağını sandığın kişi buydu.',
        },
        effect: { removeItems: { cannedFood: 1 }, stats: { morale: 20 }, setFlags: ['rare_dog_companion'] },
        tags: ['help'],
      },
      {
        id: 'call_it',
        text: { en: 'Crouch down and call it over without food', tr: 'Çömel ve yiyecek vermeden onu çağır' },
        outcome: {
          en: 'You hold out an empty hand. The dog considers it for a long time, then comes and pushes its head under your palm. It follows you home on faith alone. You feel an unreasonable amount of pride about that.',
          tr: 'Boş bir el uzatıyorsun. Köpek uzun süre düşünüyor, sonra gelip başını avucunun altına sokuyor. Sırf güvenle seni eve kadar takip ediyor. Bundan mantıksız derecede gurur duyuyorsun.',
        },
        effect: { stats: { morale: 14 }, setFlags: ['rare_dog_companion'] },
        risk: {
          failChance: 0.5,
          outcome: {
            en: 'The dog watches your empty hand, then your bag, then turns and trots into the rose beds. You wait a while, calling softly, feeling foolish. It does not come back. The park seems emptier than before you saw it.',
            tr: 'Köpek önce boş eline, sonra çantana bakıyor, sonra dönüp gül tarhlarına doğru tırıs gidiyor. Kendini aptal hissederek bir süre yavaşça seslenip bekliyorsun. Geri gelmiyor. Park, onu görmeden öncekinden daha boş görünüyor.',
          },
          effect: { stats: { morale: -3 } },
        },
        tags: ['risky', 'trust'],
      },
      {
        id: 'walk_away',
        text: { en: 'You cannot feed another mouth. Walk away.', tr: 'Bir boğaz daha doyuramazsın. Uzaklaş.' },
        outcome: {
          en: 'You turn and walk, and do not look back until the park gate. When you do, the dog is still sitting where you left it, tail still, watching. You tell yourself someone else will come along. You almost believe it.',
          tr: 'Dönüp yürüyorsun ve parkın kapısına kadar arkana bakmıyorsun. Baktığında köpek hâlâ bıraktığın yerde, kuyruğu hareketsiz, izliyor. Kendine başka birinin geleceğini söylüyorsun. Neredeyse inanıyorsun.',
        },
        effect: { stats: { morale: -4 } },
        tags: ['independent'],
      },
    ],
  },
];
