import type { GameEvent } from '../../models/types';

const ALL = [1, 2, 3, 4, 5];

/** Blizzard: exploration, survivors, moral, weather, rare events, threats, delayed and repeatable days. */
export const BLIZZARD_WORLD: GameEvent[] = [
  {
    id: 'bz_lodge', scenario: 'blizzard', category: 'exploration',
    title: { en: 'The Ski Lodge', tr: 'Kayak Evi' },
    text: {
      en: 'Across the valley, a timber ski lodge with dark windows and a sign reading CLOSED FOR SEASON. The front door is chained, but a side window on the first floor is cracked. Inside there could be a kitchen, blankets, a fireplace.',
      tr: 'Vadinin karşısında karanlık pencereli ve SEZON KAPALI yazan tabelalı ahşap bir kayak evi. Ön kapı zincirli ama birinci kattaki bir yan pencere çatlak. İçeride bir mutfak, battaniyeler, bir şömine olabilir.',
    },
    scene: 'snow_lodge', chapters: [1, 2, 3, 4], minDay: 2, maxDay: 16, weight: 5, location: 'skiLodge',
    conditions: { notFlags: ['shelter_unlocked_lodge'] },
    choices: [
      {
        id: 'window', text: { en: 'Climb in through the cracked window', tr: 'Çatlak pencereden içeri gir' },
        outcome: {
          en: 'The kitchen pantry is half full: tins, tea, sugar. There is a stone fireplace and a stack of dry logs. You could live here.',
          tr: 'Mutfak kileri yarı yarıya dolu: konserveler, çay, şeker. Taş bir şömine ve bir yığın kuru odun var. Burada yaşayabilirsin.',
        },
        effect: { stats: { energy: -8, morale: 10 }, addItems: { cannedFood: 2, thermos: 1, firewood: 2 }, setFlags: ['shelter_unlocked_lodge'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'The glass gives way under your weight and slices your forearm. You get inside and find food, but you leave a trail of red across the clean kitchen floor.',
            tr: 'Cam ağırlığının altında kırılıp ön kolunu kesiyor. İçeri girip yiyecek buluyorsun ama temiz mutfak zemininde kırmızı bir iz bırakıyorsun.',
          },
          effect: { stats: { energy: -8, health: -12 }, addItems: { cannedFood: 2, firewood: 1 }, setFlags: ['shelter_unlocked_lodge'] },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'chain', text: { en: 'Cut the chain with your multitool', tr: 'Zinciri çok amaçlı aletinle kes' },
        outcome: {
          en: 'The saw blade bites through the cold steel in twenty minutes. You walk in through the front door like a guest. The lodge is yours.',
          tr: 'Testere ağzı soğuk çeliği yirmi dakikada kesiyor. Bir misafir gibi ön kapıdan giriyorsun. Kayak evi senin.',
        },
        effect: { stats: { energy: -6, morale: 10 }, addItems: { cannedFood: 2, thermos: 1, firewood: 2 }, setFlags: ['shelter_unlocked_lodge'] },
        requires: { items: ['multitool'] },
        tags: ['explore'],
      },
      {
        id: 'later', text: { en: 'Note it and head back before dark', tr: 'Not al ve karanlık çökmeden dön' },
        outcome: {
          en: 'You mark the lodge in your memory and turn back. The days are short here, and the wolves are not.',
          tr: 'Kayak evini aklına yazıp geri dönüyorsun. Burada günler kısa, kurtlar ise öyle değil.',
        },
        effect: { stats: { energy: -4 }, setFlags: ['shelter_unlocked_lodge'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_snowcave', scenario: 'blizzard', category: 'shelter',
    title: { en: 'Into the Snow', tr: 'Karın İçine' },
    text: {
      en: 'Greta remembers a survival lecture: snow is an insulator. A cave dug into a deep drift stays near zero degrees inside even when it is minus thirty outside. The drift behind the bus is three metres deep.',
      tr: 'Greta bir hayatta kalma dersini hatırlıyor: kar bir yalıtkandır. Derin bir kar yığınına kazılmış bir mağara, dışarısı eksi otuzken bile içeride sıfır dereceye yakın kalır. Otobüsün arkasındaki yığın üç metre derinliğinde.',
    },
    scene: 'snow_cave', chapters: [1, 2, 3], minDay: 2, maxDay: 12, weight: 4,
    characters: ['greta'],
    conditions: { notFlags: ['shelter_unlocked_snowCave'] },
    choices: [
      {
        id: 'dig', text: { en: 'Dig the snow cave', tr: 'Kar mağarasını kaz' },
        outcome: {
          en: 'You dig for hours with a hubcap, then smooth the dome and poke an air hole. Inside, by the light of a candle, it is eerily quiet and almost warm.',
          tr: 'Bir jant kapağıyla saatlerce kazıyor, sonra kubbeyi düzeltip bir hava deliği açıyorsun. İçeride, bir mumun ışığında, ürkütücü derecede sessiz ve neredeyse sıcak.',
        },
        effect: { stats: { energy: -16, morale: 6 }, setFlags: ['shelter_unlocked_snowCave'] },
        tags: ['safe'],
      },
      {
        id: 'skip', text: { en: 'Stick with the bus for now', tr: 'Şimdilik otobüste kal' },
        outcome: {
          en: 'You decide the bus is good enough. Greta shrugs and starts digging a small one herself, just in case.',
          tr: 'Otobüsün yeterince iyi olduğuna karar veriyorsun. Greta omuz silkip her ihtimale karşı küçük bir tane kendisi kazmaya başlıyor.',
        },
        effect: { stats: { energy: 4 }, setFlags: ['shelter_unlocked_snowCave'] },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'bz_lake_fish', scenario: 'blizzard', category: 'exploration',
    title: { en: 'Fish Under the Ice', tr: 'Buzun Altındaki Balıklar' },
    text: {
      en: 'The frozen lake stretches white and silent. Ayaz says there are trout below, if you can cut a hole and keep it open. Near the shore the ice groans; further out it looks thick and blue.',
      tr: 'Donmuş göl beyaz ve sessiz uzanıyor. Ayaz aşağıda alabalık olduğunu söylüyor; bir delik açıp açık tutabilirsen. Kıyıya yakın yerde buz inliyor; daha açıkta kalın ve mavi görünüyor.',
    },
    scene: 'snow_lake', chapters: ALL, minDay: 2, maxDay: 19, weight: 4, location: 'frozenLake',
    choices: [
      {
        id: 'far', text: { en: 'Walk out to the thick blue ice', tr: 'Kalın mavi buza doğru yürü' },
        outcome: {
          en: 'You chip a hole with a tyre iron and drop a line baited with chocolate. Within an hour you pull up three speckled trout.',
          tr: 'Bir lastik demiriyle bir delik açıp çikolatayla yemlenmiş bir misina sarkıtıyorsun. Bir saat içinde üç benekli alabalık çekiyorsun.',
        },
        effect: { stats: { energy: -10, morale: 6 }, addItems: { fish: 3 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A crack shoots across the ice with a sound like a gunshot and your leg plunges into black water. You roll free, soaked to the hip, and run for the fire.',
            tr: 'Buzun üstünde silah sesi gibi bir çatlak ilerliyor ve bacağın kara suya dalıyor. Kalçana kadar sırılsıklam kendini kurtarıp ateşe koşuyorsun.',
          },
          effect: { stats: { energy: -16, health: -12 }, addItems: { fish: 1 } },
        },
        tags: ['risky', 'explore'],
      },
      {
        id: 'shore', text: { en: 'Fish carefully near the shore', tr: 'Kıyıya yakın dikkatlice balık tut' },
        outcome: {
          en: 'The fish are smaller and fewer near the shore. You catch one, and the ice holds.',
          tr: 'Kıyıya yakın balıklar daha küçük ve daha az. Bir tane yakalıyorsun ve buz dayanıyor.',
        },
        effect: { stats: { energy: -6 }, addItems: { fish: 1 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_snowshoes', scenario: 'blizzard', category: 'shelter',
    title: { en: 'Floating on Snow', tr: 'Karın Üstünde Yüzmek' },
    text: {
      en: 'Every step in the deep snow sinks you to the thigh and burns energy you don’t have. Ayaz shows you how hunters once made snowshoes from bent green branches and webbing. The bus seats have plenty of webbing.',
      tr: 'Derin karda her adım seni uyluğuna kadar gömüyor ve olmayan enerjini yakıyor. Ayaz, avcıların bir zamanlar bükülmüş yeşil dallar ve kayışlardan nasıl kar ayakkabısı yaptığını gösteriyor. Otobüs koltuklarında bolca kayış var.',
    },
    scene: 'snow_forest', chapters: [1, 2, 3, 4], minDay: 3, maxDay: 16, weight: 5,
    conditions: { notItems: ['snowshoes'] },
    choices: [
      {
        id: 'make', text: { en: 'Spend the day making snowshoes', tr: 'Günü kar ayakkabısı yaparak geçir' },
        outcome: {
          en: 'Bending the branches over the fire, lacing the webbing, testing, adjusting. By evening you walk across the drift behind the bus without sinking. It feels like a miracle.',
          tr: 'Dalları ateşin üstünde bükmek, kayışları bağlamak, denemek, ayarlamak. Akşam otobüsün arkasındaki yığının üstünden batmadan yürüyorsun. Bir mucize gibi.',
        },
        effect: { stats: { energy: -12, morale: 6 }, addItems: { snowshoes: 1 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'The green wood keeps cracking. By nightfall you have a pile of broken frames and cut fingers.',
            tr: 'Yeşil odun çatlayıp duruyor. Akşama bir yığın kırık iskelet ve kesik parmakların var.',
          },
          effect: { stats: { energy: -12, morale: -4 } },
        },
        tags: ['risky'],
      },
      {
        id: 'ayaz', text: { en: 'Let Ayaz guide your hands', tr: 'Ellerine Ayaz yol göstersin' },
        outcome: {
          en: 'Ayaz talks you through every knot from his bed. The result is ugly, sturdy and perfect.',
          tr: 'Ayaz yatağından her düğümü sana tarif ediyor. Sonuç çirkin, sağlam ve kusursuz.',
        },
        effect: { stats: { energy: -8 }, addItems: { snowshoes: 1 }, rel: { ayaz: 5 } },
        requires: { charStates: { ayaz: ['ally', 'companion'] } },
        tags: ['trust'],
      },
    ],
  },
  {
    id: 'bz_greta_bag', scenario: 'blizzard', category: 'survivor',
    title: { en: 'Greta’s Bag', tr: 'Greta’nın Çantası' },
    text: {
      en: 'Greta is running out. Bandages, antiseptic, painkillers: the medical bag is nearly empty. She tells you her second suitcase, with a full trauma kit, is still somewhere in the buried luggage hold. Digging it out could take all day.',
      tr: 'Greta’nın malzemesi tükeniyor. Sargılar, antiseptik, ağrı kesiciler: doktor çantası neredeyse boş. İkinci valizinin, içinde tam bir travma kitiyle, hâlâ gömülü bagaj bölmesinde bir yerde olduğunu söylüyor. Onu kazıp çıkarmak bütün günü alabilir.',
    },
    scene: 'snow_road', chapters: [2, 3, 4], minDay: 5, maxDay: 16, weight: 5, location: 'busWreck',
    characters: ['greta'],
    conditions: { notCharStates: { greta: ['unknown', 'gone'] } },
    choices: [
      {
        id: 'dig', text: { en: 'Dig until you find it', tr: 'Bulana kadar kaz' },
        outcome: {
          en: 'Six hours later your shovel hits hard plastic. Greta opens the case and actually cries: a full trauma kit, sealed. She hands you a first-aid kit and keeps the rest for everyone.',
          tr: 'Altı saat sonra küreğin sert plastiğe çarpıyor. Greta valizi açıyor ve gerçekten ağlıyor: tam bir travma kiti, mühürlü. Sana bir ilk yardım çantası verip gerisini herkes için saklıyor.',
        },
        effect: { stats: { energy: -18, morale: 8 }, addItems: { firstAid: 1, bandage: 2 }, rel: { greta: 25 }, charState: { greta: 'companion' }, helped: ['greta'] },
        tags: ['help'],
      },
      {
        id: 'trade', text: { en: 'Help her only if she shares the painkillers', tr: 'Ancak ağrı kesicileri paylaşırsa ona yardım et' },
        outcome: {
          en: 'Greta looks at you for a long moment, then nods. You dig together, and she counts out your share of the pills with clinical precision. She does not smile.',
          tr: 'Greta uzun bir an sana bakıyor, sonra başını sallıyor. Birlikte kazıyorsunuz ve payına düşen hapları klinik bir titizlikle sayıyor. Gülümsemiyor.',
        },
        effect: { stats: { energy: -12 }, addItems: { painkillers: 2, bandage: 1 }, rel: { greta: -10 } },
        tags: ['selfish'],
      },
      {
        id: 'no', text: { en: 'You can’t spare the energy today', tr: 'Bugün buna ayıracak enerjin yok' },
        outcome: {
          en: 'Greta says she understands. She goes out alone with a hubcap and comes back at dusk, empty-handed and shaking with cold.',
          tr: 'Greta anladığını söylüyor. Bir jant kapağıyla yalnız çıkıyor ve akşamüstü eli boş, soğuktan titreyerek dönüyor.',
        },
        effect: { rel: { greta: -12 }, stats: { morale: -4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_snowplow', scenario: 'blizzard', category: 'exploration',
    title: { en: 'The Abandoned Snowplough', tr: 'Terk Edilmiş Kar Küreme Aracı' },
    text: {
      en: 'Up on the road, a yellow snowplough sits buried to its windows, its driver long gone. Emergency vehicles carry emergency gear: flares, rations, sometimes a radio. The cab door is frozen shut.',
      tr: 'Yolun yukarısında sarı bir kar küreme aracı camlarına kadar gömülü duruyor; şoförü çoktan gitmiş. Acil durum araçları acil durum malzemesi taşır: işaret fişekleri, erzak, bazen telsiz. Kabin kapısı donup yapışmış.',
    },
    scene: 'snow_road', chapters: [2, 3, 4], minDay: 5, maxDay: 17, weight: 4,
    choices: [
      {
        id: 'smash', text: { en: 'Smash the window and climb in', tr: 'Camı kır ve içeri tırman' },
        outcome: {
          en: 'Behind the seat: a flare gun, a box of batteries, two ration bars and a road atlas. You stuff everything inside your coat.',
          tr: 'Koltuğun arkasında: bir işaret fişeği tabancası, bir kutu pil, iki erzak barı ve bir yol atlası. Her şeyi montunun içine tıkıyorsun.',
        },
        effect: { stats: { energy: -10 }, addItems: { flareGun: 1, batteries: 2, energyBar: 2 } },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'The glass shatters inward and you slice your hand reaching through. You get the batteries and the flare gun, and leave blood on the seat.',
            tr: 'Cam içeri doğru dağılıyor ve uzanırken elini kesiyorsun. Pilleri ve fişek tabancasını alıyorsun, koltukta kan bırakıyorsun.',
          },
          effect: { stats: { energy: -10, health: -10 }, addItems: { flareGun: 1, batteries: 1 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'thaw', text: { en: 'Thaw the door with a small fire', tr: 'Kapıyı küçük bir ateşle çöz' },
        outcome: {
          en: 'It takes an hour and a bundle of firewood, but the door pops open cleanly. You take the flare gun and batteries without a scratch.',
          tr: 'Bir saat ve bir demet odun gerekiyor ama kapı temizce açılıyor. Fişek tabancasını ve pilleri tek çizik almadan alıyorsun.',
        },
        effect: { stats: { energy: -6 }, removeItems: { firewood: 1 }, addItems: { flareGun: 1, batteries: 2 } },
        requires: { items: ['firewood'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_frozen_car', scenario: 'blizzard', category: 'moral',
    title: { en: 'The Car in the Drift', tr: 'Kar Yığınındaki Araba' },
    text: {
      en: 'A small car lies in a drift off the road. The driver is still inside, frozen, a photograph of two children on the dashboard. On the back seat: a down jacket, a bag of groceries, a thermos.',
      tr: 'Yoldan çıkmış küçük bir araba bir kar yığınında yatıyor. Şoför hâlâ içinde, donmuş; torpidoda iki çocuğun fotoğrafı. Arka koltukta bir kuş tüyü mont, bir torba market alışverişi, bir termos.',
    },
    scene: 'snow_road', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'take', text: { en: 'Take everything. He doesn’t need it anymore', tr: 'Her şeyi al. Artık ona ihtiyacı yok' },
        outcome: {
          en: 'You take the jacket, the food, the thermos. It is the right call for survival. You don’t look at the photograph.',
          tr: 'Montu, yiyecekleri, termosu alıyorsun. Hayatta kalmak için doğru karar. Fotoğrafa bakmıyorsun.',
        },
        effect: { addItems: { cannedFood: 2, thermos: 1, blanket: 1 }, stats: { morale: -6 } },
        tags: ['selfish'],
      },
      {
        id: 'respect', text: { en: 'Take the food, cover him, and bring the photo back for his family', tr: 'Yiyeceği al, onu ört ve fotoğrafı ailesi için getir' },
        outcome: {
          en: 'You lay the jacket over him and take the groceries and the photograph. If you make it out, someone will want to know. Carrying that small promise makes you feel more human.',
          tr: 'Montu üstüne örtüp market torbasını ve fotoğrafı alıyorsun. Buradan çıkarsan biri bilmek isteyecek. O küçük sözü taşımak seni daha insan hissettiriyor.',
        },
        effect: { addItems: { cannedFood: 2 }, stats: { morale: 6 } },
        tags: ['help'],
      },
    ],
  },
  {
    id: 'bz_stranger', scenario: 'blizzard', category: 'survivor',
    title: { en: 'The Hiker', tr: 'Yürüyüşçü' },
    text: {
      en: 'A man staggers out of the trees, his beard white with ice. He says he is a hiker, separated from his group three days ago. He is starving. His eyes keep sliding to your supplies.',
      tr: 'Ağaçların arasından sakalı buzdan bembeyaz bir adam sendeleyerek çıkıyor. Üç gün önce grubundan ayrılmış bir yürüyüşçü olduğunu söylüyor. Açlıktan ölüyor. Gözleri sürekli erzakına kayıyor.',
    },
    scene: 'snow_forest', chapters: [2, 3, 4], minDay: 5, maxDay: 16, weight: 4,
    choices: [
      {
        id: 'feed', text: { en: 'Feed him and let him rest by the fire', tr: 'Onu doyur ve ateşin yanında dinlenmesine izin ver' },
        outcome: {
          en: 'He eats like a wolf and sleeps for hours. In the morning he is gone, but he left a hand-drawn sketch of a hot spring on the eastern slope and a pair of hand warmers.',
          tr: 'Kurt gibi yiyor ve saatlerce uyuyor. Sabah gitmiş ama doğu yamacındaki bir kaplıcanın elle çizilmiş bir krokisini ve bir çift el ısıtıcısı bırakmış.',
        },
        effect: { stats: { food: -12, morale: 8 }, addItems: { handWarmers: 2 }, setFlags: ['hot_spring_known'] },
        tags: ['help'],
      },
      {
        id: 'send', text: { en: 'Give him one bar and send him on his way', tr: 'Ona bir bar ver ve yoluna gönder' },
        outcome: {
          en: 'He takes the bar, looks at your camp for a long moment, and walks off without thanks. You sleep badly that night.',
          tr: 'Barı alıyor, uzun bir an kampına bakıyor ve teşekkür etmeden uzaklaşıyor. O gece kötü uyuyorsun.',
        },
        effect: { stats: { food: -4, morale: -2 }, schedule: [{ eventId: 'bz_stranger_return', inDays: 3 }] },
        tags: ['independent'],
      },
      {
        id: 'refuse', text: { en: 'Refuse. You don’t trust him', tr: 'Reddet. Ona güvenmiyorsun' },
        outcome: {
          en: '“You’ll regret that,” he says quietly, and disappears into the snow.',
          tr: '“Pişman olacaksın,” diyor sessizce ve karın içinde kayboluyor.',
        },
        effect: { stats: { morale: -4 }, schedule: [{ eventId: 'bz_stranger_return', inDays: 2 }] },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'bz_hot_spring', scenario: 'blizzard', category: 'rare',
    title: { en: 'Steam in the Snow', tr: 'Karda Buhar' },
    text: {
      en: 'On the eastern slope, a column of steam rises from a fold in the rock. A natural hot spring, ringed with ice, water the temperature of a bath.',
      tr: 'Doğu yamacında kayanın bir kıvrımından bir buhar sütunu yükseliyor. Etrafı buzla çevrili, suyu banyo sıcaklığında doğal bir kaplıca.',
    },
    scene: 'snow_lake', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 2,
    conditions: { anyFlags: ['hot_spring_known', 'route_known'] },
    choices: [
      {
        id: 'soak', text: { en: 'Strip off and soak', tr: 'Soyun ve içine gir' },
        outcome: {
          en: 'You sink into the hot water up to your chin and feel every frozen muscle let go. For an hour the storm doesn’t exist.',
          tr: 'Sıcak suya çenene kadar gömülüyor ve donmuş her kasının gevşediğini hissediyorsun. Bir saat boyunca fırtına yok.',
        },
        effect: { stats: { health: 12, energy: 14, morale: 16 } },
        tags: ['rest'],
      },
      {
        id: 'fill', text: { en: 'Fill your bottles with warm water', tr: 'Şişelerini ılık suyla doldur' },
        outcome: {
          en: 'Warm water that doesn’t need melting. You fill everything you have and walk back with the bottles inside your coat like hot-water bags.',
          tr: 'Eritilmesi gerekmeyen ılık su. Elindeki her şeyi doldurup şişeleri montunun içinde termofor gibi taşıyarak dönüyorsun.',
        },
        effect: { stats: { water: 25, morale: 6 }, addItems: { waterBottle: 2 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_deer', scenario: 'blizzard', category: 'exploration',
    title: { en: 'Tracks', tr: 'İzler' },
    text: {
      en: 'Fresh tracks in the snow: a deer, maybe two, heading into the forest. They are struggling in the deep drifts too. A weakened animal could mean meat for a week.',
      tr: 'Karda taze izler: bir geyik, belki iki, ormana doğru gidiyor. Onlar da derin kar yığınlarında zorlanıyor. Zayıflamış bir hayvan bir haftalık et demek olabilir.',
    },
    scene: 'snow_forest', chapters: ALL, minDay: 3, maxDay: 19, weight: 3, location: 'pineForest',
    choices: [
      {
        id: 'track', text: { en: 'Follow the tracks into the forest', tr: 'İzleri ormana kadar takip et' },
        outcome: {
          en: 'You find a young deer stuck in a drift, exhausted. It is quick. You drag the meat back on a sled made from a car door.',
          tr: 'Bir kar yığınına sıkışmış, bitkin genç bir geyik buluyorsun. Çabuk oluyor. Eti bir araba kapısından yapılmış bir kızakla sürükleyerek getiriyorsun.',
        },
        effect: { stats: { energy: -14, food: 28, morale: 4 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The tracks go on and on. By the time you turn back, the light is fading and you are deep in wolf country. You return empty-handed and frozen.',
            tr: 'İzler bitmek bilmiyor. Geri döndüğünde ışık sönüyor ve kurt bölgesinin derinliklerindesin. Eli boş ve donmuş halde dönüyorsun.',
          },
          effect: { stats: { energy: -18, health: -6 } },
        },
        tags: ['risky', 'explore'],
      },
      {
        id: 'snare', text: { en: 'Set snares along the trail and come back tomorrow', tr: 'Patika boyunca tuzak kur ve yarın gel' },
        outcome: {
          en: 'The next morning one snare holds a snow hare. Not a deer, but it is dinner.',
          tr: 'Ertesi sabah tuzaklardan birinde bir kar tavşanı var. Geyik değil ama akşam yemeği.',
        },
        effect: { stats: { energy: -6, food: 12 } },
        requires: { items: ['rope'] },
        tags: ['safe'],
      },
      {
        id: 'leave', text: { en: 'Leave them be', tr: 'Onları rahat bırak' },
        outcome: {
          en: 'You watch the tracks disappear into the trees and gather firewood instead.',
          tr: 'İzlerin ağaçların arasında kaybolmasını izliyor ve bunun yerine odun topluyorsun.',
        },
        effect: { stats: { energy: -6 }, addItems: { firewood: 1 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_clear_day', scenario: 'blizzard', category: 'weather',
    title: { en: 'Blinding Sun', tr: 'Kör Edici Güneş' },
    text: {
      en: 'The clouds tear open and the sun hits the snow so hard it hurts. It is the first clear day in a week, and still minus twenty. Everything sparkles.',
      tr: 'Bulutlar yırtılıyor ve güneş kara öyle sert vuruyor ki canını acıtıyor. Bir haftadır ilk açık gün ve hâlâ eksi yirmi. Her şey ışıl ışıl.',
    },
    scene: 'snow_pass', chapters: ALL, minDay: 2, maxDay: 19, weight: 3,
    conditions: { weather: ['clear'] },
    choices: [
      {
        id: 'dry', text: { en: 'Dry everything in the sun and rest', tr: 'Her şeyi güneşte kurut ve dinlen' },
        outcome: {
          en: 'You spread damp clothes and blankets on the bus roof. By afternoon they are dry and warm. Morale rises with the temperature.',
          tr: 'Nemli giysileri ve battaniyeleri otobüs çatısına seriyorsun. Öğleden sonra kuru ve sıcaklar. Moral de sıcaklıkla birlikte yükseliyor.',
        },
        effect: { stats: { energy: 8, morale: 10 } },
        tags: ['rest'],
      },
      {
        id: 'explore', text: { en: 'Use the visibility to scout far', tr: 'Görüş açıklığını uzakları keşfetmek için kullan' },
        outcome: {
          en: 'From the ridge you can see the whole valley: the lake, the lodge, and the notch of the high pass. You plan your routes. But by evening your eyes burn from the glare.',
          tr: 'Sırttan bütün vadiyi görebiliyorsun: gölü, kayak evini ve yüksek geçidin boğazını. Güzergâhlarını planlıyorsun. Ama akşama gözlerin parlamadan yanıyor.',
        },
        effect: { stats: { energy: -10, health: -4 }, discover: ['frozenLake', 'skiLodge', 'highPass'] },
        tags: ['explore'],
      },
    ],
  },
  // ------------------------------------------------------------ threats
  {
    id: 'bz_wolf_pack', scenario: 'blizzard', category: 'threat',
    title: { en: 'The Pack', tr: 'Sürü' },
    text: {
      en: 'You are dragging firewood back through the trees when you hear it: a long howl, answered from your left. Then from your right. Grey shapes slip between the trunks, keeping pace with you. Six of them. Maybe more.',
      tr: 'Ağaçların arasından odun sürüklerken onu duyuyorsun: uzun bir uluma, solundan cevap geliyor. Sonra sağından. Gri şekiller gövdelerin arasından süzülerek seninle aynı hızda ilerliyor. Altı tane. Belki daha fazla.',
    },
    scene: 'snow_forest', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 19, weight: 4, location: 'pineForest',
    choices: [
      {
        id: 'fire', text: { en: 'Light a branch and wave the flame at them', tr: 'Bir dalı yak ve alevi onlara salla' },
        outcome: {
          en: 'You strike a match against your boot and the resin-soaked branch flares. The wolves stop, flatten their ears, and fall back into the trees.',
          tr: 'Botuna bir kibrit sürtüyorsun ve reçineli dal parlıyor. Kurtlar duruyor, kulaklarını yatırıyor ve ağaçların arasına geri çekiliyor.',
        },
        effect: { stats: { energy: -6, morale: 6 }, removeItems: { firewood: 1 } },
        requires: { items: ['firewood'] },
        tags: ['safe'],
      },
      {
        id: 'flare', text: { en: 'Fire the flare gun into the pack', tr: 'İşaret fişeğini sürüye ateşle' },
        outcome: {
          en: 'The flare explodes into red light and smoke in the middle of the pack. The wolves scatter yelping. You walk home with your heart in your throat and your firewood intact.',
          tr: 'Fişek sürünün ortasında kırmızı ışık ve dumanla patlıyor. Kurtlar ciyaklayarak dağılıyor. Kalbin ağzında, odunların sağlam eve yürüyorsun.',
        },
        effect: { stats: { morale: 8 } },
        requires: { items: ['flareGun'] },
        tags: ['risky'],
      },
      {
        id: 'back', text: { en: 'Back away slowly, facing them', tr: 'Yüzün onlara dönük, yavaşça geri çekil' },
        outcome: {
          en: 'You keep your eyes on the lead wolf and step backwards, one step at a time, all the way to camp. They follow but never close the distance.',
          tr: 'Gözünü sürü liderinden ayırmadan, adım adım geriye doğru kampa kadar yürüyorsun. Peşinden geliyorlar ama mesafeyi hiç kapatmıyorlar.',
        },
        effect: { stats: { energy: -10, morale: -4 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'You stumble on a buried root and they are on you. You fight with fists and the firewood until they break off. Your arm is badly bitten.',
            tr: 'Gömülü bir köke takılıyorsun ve üstüne çullanıyorlar. Vazgeçene kadar yumruklarınla ve odunlarla dövüşüyorsun. Kolun kötü ısırılmış.',
          },
          effect: { stats: { energy: -14, health: -22, morale: -8 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'bz_avalanche', scenario: 'blizzard', category: 'threat',
    title: { en: 'The Mountain Moves', tr: 'Dağ Kıpırdıyor' },
    text: {
      en: 'A deep crack echoes off the peaks. Above you, the entire slope seems to slide, a white wave rolling down, swallowing trees. You have seconds.',
      tr: 'Zirvelerden derin bir çatırtı yankılanıyor. Yukarıda bütün yamaç kayıyor gibi; ağaçları yutarak aşağı yuvarlanan beyaz bir dalga. Saniyelerin var.',
    },
    scene: 'snow_pass', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 3,
    conditions: { weather: ['cold', 'storm', 'fog', 'cloudy'] },
    choices: [
      {
        id: 'side', text: { en: 'Run sideways, out of its path', tr: 'Yolundan çıkmak için yana koş' },
        outcome: {
          en: 'You sprint across the slope, snowshoes slapping. The edge of the avalanche thunders past behind you, close enough to spray you with ice.',
          tr: 'Kar ayakkabıların şaplayarak yamaç boyunca koşuyorsun. Çığın kenarı arkandan gürleyerek geçiyor, üstüne buz serpecek kadar yakın.',
        },
        effect: { stats: { energy: -12 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'It catches you. The world turns white and heavy. You swim, punch an air pocket, and dig upward for what feels like an hour. You come out battered and half frozen.',
            tr: 'Seni yakalıyor. Dünya beyaz ve ağır oluyor. Yüzüyor, bir hava boşluğu açıyor ve bir saat gibi gelen bir süre yukarı kazıyorsun. Hırpalanmış ve yarı donmuş çıkıyorsun.',
          },
          effect: { stats: { energy: -20, health: -22, morale: -8 } },
        },
        tags: ['risky'],
      },
      {
        id: 'tree', text: { en: 'Grab the nearest big tree and hold on', tr: 'En yakın büyük ağaca sarıl ve tutun' },
        outcome: {
          en: 'You wrap your arms around a pine. The snow slams into you and tries to rip you away, but you hold on. When it stops, you are buried to the waist but alive.',
          tr: 'Kollarını bir çama doluyorsun. Kar sana çarpıp seni koparmaya çalışıyor ama tutunuyorsun. Durduğunda beline kadar gömülüsün ama hayattasın.',
        },
        effect: { stats: { energy: -14, health: -8 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_creek', scenario: 'blizzard', category: 'threat',
    title: { en: 'Through the Ice', tr: 'Buzun İçinden' },
    text: {
      en: 'Crossing a snow-covered creek, the crust gives way and you plunge waist deep into freezing black water. The cold hits like a hammer. You have maybe ten minutes before your body stops obeying.',
      tr: 'Karla kaplı bir dereyi geçerken kabuk çöküyor ve beline kadar buz gibi kara suya dalıyorsun. Soğuk çekiç gibi vuruyor. Vücudun söz dinlemeyi bırakmadan önce belki on dakikan var.',
    },
    scene: 'snow_lake', chapters: ALL, minDay: 3, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'fire', text: { en: 'Get out and light a fire right here', tr: 'Çık ve hemen burada bir ateş yak' },
        outcome: {
          en: 'Fingers barely working, you get your firewood lit on the third match. You strip and dry yourself by the flames. It works.',
          tr: 'Parmakların zar zor çalışırken üçüncü kibritte odununu tutuşturuyorsun. Soyunup alevlerin yanında kuruluyorsun. İşe yarıyor.',
        },
        effect: { stats: { energy: -10, health: -4 }, removeItems: { firewood: 1 } },
        requires: { items: ['firewood'] },
        tags: ['safe'],
      },
      {
        id: 'run', text: { en: 'Run for camp before you freeze', tr: 'Donmadan önce kampa koş' },
        outcome: {
          en: 'You run with your clothes freezing stiff around you. Greta strips you and wraps you in every blanket the second you stumble in.',
          tr: 'Giysilerin etrafında donup kaskatı kesilirken koşuyorsun. Sendeleyerek içeri girdiğin anda Greta seni soyup elindeki bütün battaniyelere sarıyor.',
        },
        effect: { stats: { energy: -18, health: -12, morale: -4 } },
        tags: ['risky'],
      },
      {
        id: 'warmers', text: { en: 'Crack every hand warmer you have', tr: 'Bütün el ısıtıcılarını patlat' },
        outcome: {
          en: 'You stuff hand warmers into your armpits and boots and walk home steadily. Shivering, but in control.',
          tr: 'El ısıtıcılarını koltuk altlarına ve botlarına tıkıyor ve eve istikrarlı adımlarla yürüyorsun. Titriyorsun ama kontrol sende.',
        },
        effect: { stats: { energy: -10, health: -4 }, removeItems: { handWarmers: 2 } },
        requires: { items: ['handWarmers'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_snowmobiles', scenario: 'blizzard', category: 'threat',
    title: { en: 'Engines on the Ridge', tr: 'Sırtta Motor Sesleri' },
    text: {
      en: 'Two snowmobiles roar up to your camp. The riders wear balaclavas and carry hunting rifles. “Toll road,” the bigger one says. “Food and fuel. Then we go.” He is looking at your firewood and your supplies.',
      tr: 'İki kar motosikleti gürleyerek kampına geliyor. Sürücüler kar maskesi takmış ve av tüfekleri taşıyor. “Paralı yol,” diyor iri olanı. “Yiyecek ve yakıt. Sonra gideriz.” Gözü odununda ve erzakında.',
    },
    scene: 'snow_road', chapters: [3, 4, 5], minDay: 9, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'pay', text: { en: 'Give them some food and let them go', tr: 'Onlara biraz yiyecek ver ve gitsinler' },
        outcome: {
          en: 'You hand over two tins. The big one laughs, pockets them and revs away. You are poorer, but nobody bled.',
          tr: 'İki konserve uzatıyorsun. İri olanı gülüyor, ceplerine koyuyor ve gazlayıp gidiyor. Daha fakirsin ama kimse kan dökmedi.',
        },
        effect: { removeItems: { cannedFood: 2, energyBar: 1 }, stats: { morale: -6 } },
        tags: ['safe'],
      },
      {
        id: 'bluff', text: { en: 'Bluff: tell them rescue is on the way', tr: 'Blöf yap: kurtarma ekibinin yolda olduğunu söyle' },
        outcome: {
          en: 'You hold up the radio and say the helicopter is due in an hour. They exchange a look, curse, and drive off without taking anything.',
          tr: 'Telsizi kaldırıp helikopterin bir saat içinde geleceğini söylüyorsun. Birbirlerine bakıyor, küfrediyor ve hiçbir şey almadan gidiyorlar.',
        },
        effect: { stats: { morale: 8 } },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'The big one laughs and swings his rifle butt into your face. They take what they want and leave you bleeding in the snow.',
            tr: 'İri olanı gülüyor ve tüfeğinin dipçiğini yüzüne savuruyor. İstediklerini alıp seni karda kanlar içinde bırakıyorlar.',
          },
          effect: { stats: { health: -16, morale: -10 }, removeItems: { cannedFood: 2, firewood: 2, thermos: 1 } },
        },
        tags: ['risky'],
      },
      {
        id: 'together', text: { en: 'Stand together with Ayaz and Greta', tr: 'Ayaz ve Greta ile birlikte dur' },
        outcome: {
          en: 'Three people with axes and a flare gun are not worth the trouble. The riders curse and drive off into the white.',
          tr: 'Baltaları ve bir işaret tabancası olan üç kişi bu zahmete değmez. Sürücüler küfredip beyazlığın içine gidiyor.',
        },
        effect: { stats: { morale: 10 }, rel: { ayaz: 5, greta: 5 } },
        requires: { charStates: { ayaz: ['ally', 'companion'], greta: ['ally', 'companion'] } },
        tags: ['trust'],
      },
    ],
  },
  {
    id: 'bz_bear_den', scenario: 'blizzard', category: 'threat',
    title: { en: 'The Den', tr: 'İn' },
    text: {
      en: 'You are digging firewood out from under a fallen tree when the snow beneath you breathes. A warm, rank smell. You have broken into the roof of a bear’s winter den, and something huge is stirring below.',
      tr: 'Devrilmiş bir ağacın altından odun kazarken altındaki kar nefes alıyor. Sıcak, ağır bir koku. Bir ayının kış ininin tavanını delmişsin ve aşağıda kocaman bir şey kıpırdanıyor.',
    },
    scene: 'snow_forest', chapters: [3, 4, 5], minDay: 9, maxDay: 19, weight: 2, location: 'pineForest',
    choices: [
      {
        id: 'freeze', text: { en: 'Freeze, then creep away', tr: 'Don kal, sonra sessizce uzaklaş' },
        outcome: {
          en: 'You don’t breathe. After a minute the stirring settles into a low snore. You inch away and don’t stop until you see camp.',
          tr: 'Nefes almıyorsun. Bir dakika sonra kıpırtı alçak bir horlamaya dönüşüyor. Santim santim uzaklaşıyor ve kampı görene kadar durmuyorsun.',
        },
        effect: { stats: { energy: -6, morale: -2 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A branch cracks under your boot. A massive head bursts from the snow. You run. A claw rakes your back before the bear decides you are not worth leaving its den for.',
            tr: 'Botunun altında bir dal çatırdıyor. Kardan kocaman bir kafa fırlıyor. Koşuyorsun. Ayı inini terk etmeye değmeyeceğine karar vermeden önce bir pençe sırtını yırtıyor.',
          },
          effect: { stats: { energy: -14, health: -24, morale: -10 } },
        },
        tags: ['safe'],
      },
      {
        id: 'flare', text: { en: 'Fire the flare gun into the den and run', tr: 'İşaret fişeğini ine ateşle ve koş' },
        outcome: {
          en: 'The den fills with red fire and a roar that shakes the snow off the trees. You run and don’t look back. The bear stays in its smoking den.',
          tr: 'İn kırmızı ateş ve ağaçlardaki karı silkeleyen bir kükremeyle doluyor. Koşuyor ve arkana bakmıyorsun. Ayı tüten ininde kalıyor.',
        },
        effect: { stats: { energy: -8, morale: 4 } },
        requires: { items: ['flareGun'] },
        tags: ['risky'],
      },
    ],
  },
  // ------------------------------------------------------------ delayed
  {
    id: 'bz_stranger_return', scenario: 'blizzard', category: 'delayed', scheduledOnly: true,
    title: { en: 'He Came Back', tr: 'Geri Geldi' },
    text: {
      en: 'You wake at night to a shape in the doorway. The hiker. He is not alone this time: two others stand behind him in the snow. “Just the food,” he says. “Nobody needs to get hurt.”',
      tr: 'Gece kapı aralığında bir siluetle uyanıyorsun. Yürüyüşçü. Bu sefer yalnız değil: karın içinde arkasında iki kişi daha duruyor. “Sadece yiyecek,” diyor. “Kimsenin canının yanmasına gerek yok.”',
    },
    scene: 'snow_campfire', chapters: ALL, minDay: 1, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'give', text: { en: 'Give them the food', tr: 'Yiyeceği ver' },
        outcome: {
          en: 'They take your tins and your thermos and vanish into the storm. You sit up until dawn, angry and hungry.',
          tr: 'Konservelerini ve termosunu alıp fırtınanın içinde kayboluyorlar. Öfkeli ve aç, şafağa kadar oturuyorsun.',
        },
        effect: { removeItems: { cannedFood: 2, energyBar: 2, thermos: 1, fish: 2 }, stats: { morale: -8 } },
        tags: ['safe'],
      },
      {
        id: 'fight', text: { en: 'Grab a burning log and drive them out', tr: 'Yanan bir kütüğü kap ve onları kov' },
        outcome: {
          en: 'You swing the burning log and scream. They stumble back into the snow, one of them with his coat smoking. They don’t come back.',
          tr: 'Yanan kütüğü savuruyor ve bağırıyorsun. Karın içine geri sendeliyorlar, birinin montu tütüyor. Geri gelmiyorlar.',
        },
        effect: { stats: { energy: -10, morale: 6 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'One of them gets behind you. A blow to the head, darkness. You wake up with a split scalp and half your supplies gone.',
            tr: 'Biri arkana geçiyor. Kafaya bir darbe, karanlık. Yarılmış bir kafa derisi ve erzakının yarısı gitmiş halde uyanıyorsun.',
          },
          effect: { stats: { health: -18, morale: -10 }, removeItems: { cannedFood: 1, energyBar: 1, firewood: 1 } },
        },
        tags: ['risky'],
      },
    ],
  },
  // ------------------------------------------------------------ repeatable days
  {
    id: 'bz_fb_wood', scenario: 'blizzard', category: 'exploration', repeatable: true,
    title: { en: 'Wood Run', tr: 'Odun Seferi' },
    text: {
      en: 'Firewood is life here. The pile is shrinking again and the forest is waiting, dark and quiet, a kilometre away through the drifts.',
      tr: 'Burada odun hayat demek. Yığın yine küçülüyor ve orman, kar yığınlarının arasından bir kilometre ötede, karanlık ve sessiz bekliyor.',
    },
    scene: 'snow_forest', chapters: ALL, minDay: 1, maxDay: 20, weight: 2, location: 'pineForest',
    choices: [
      {
        id: 'big', text: { en: 'Haul back as much as you can carry', tr: 'Taşıyabildiğin kadarını getir' },
        outcome: {
          en: 'Three trips through the snow. Your shoulders scream but the pile is high again.',
          tr: 'Karın içinden üç sefer. Omuzların çığlık atıyor ama yığın yeniden yüksek.',
        },
        effect: { stats: { energy: -14 }, addItems: { firewood: 3 } },
        tags: ['explore'],
      },
      {
        id: 'small', text: { en: 'Gather a little and get back before the wind rises', tr: 'Biraz topla ve rüzgâr çıkmadan dön' },
        outcome: {
          en: 'One bundle, quickly. Enough for tonight.',
          tr: 'Bir demet, çabucak. Bu gecelik yeter.',
        },
        effect: { stats: { energy: -6 }, addItems: { firewood: 1 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_fb_melt', scenario: 'blizzard', category: 'shelter', repeatable: true,
    title: { en: 'Melting Snow', tr: 'Kar Eritmek' },
    text: {
      en: 'Snow everywhere and nothing to drink. Eating snow steals body heat, so it has to be melted over the fire, a slow, smoky job that eats fuel.',
      tr: 'Her yer kar ve içecek hiçbir şey yok. Kar yemek vücut ısısını çalar, bu yüzden ateşin üstünde eritilmesi gerekir; yakıt yiyen yavaş, dumanlı bir iş.',
    },
    scene: 'snow_campfire', chapters: ALL, minDay: 1, maxDay: 20, weight: 2,
    choices: [
      {
        id: 'melt', text: { en: 'Spend a log and melt pots of snow', tr: 'Bir odun harca ve tencerelerce kar erit' },
        outcome: {
          en: 'Pot after pot of grey water, boiled clean. You drink until you are full and fill every bottle.',
          tr: 'Tencere tencere gri su, kaynatılıp temizlenmiş. Doyana kadar içip her şişeyi dolduruyorsun.',
        },
        effect: { stats: { water: 30 }, removeItems: { firewood: 1 }, addItems: { waterBottle: 1 } },
        requires: { items: ['firewood'] },
        tags: ['safe'],
      },
      {
        id: 'body', text: { en: 'Melt snow in a bottle inside your coat', tr: 'Montunun içindeki bir şişede kar erit' },
        outcome: {
          en: 'Slow and cold against your skin, but it costs no fuel. By evening you have a litre of water.',
          tr: 'Yavaş ve tenine soğuk geliyor ama yakıt harcamıyor. Akşama bir litre suyun oluyor.',
        },
        effect: { stats: { water: 14, energy: -6 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_fb_watch', scenario: 'blizzard', category: 'threat', repeatable: true,
    title: { en: 'Eyes in the Dark', tr: 'Karanlıktaki Gözler' },
    text: {
      en: 'At dusk, a single wolf sits at the edge of the trees, watching your camp. It doesn’t move. It doesn’t leave. It is waiting for something.',
      tr: 'Akşamüstü tek bir kurt ağaçların kenarına oturmuş, kampını izliyor. Kıpırdamıyor. Gitmiyor. Bir şey bekliyor.',
    },
    scene: 'snow_campfire', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'watch', text: { en: 'Keep the fire high and stand watch', tr: 'Ateşi yüksek tut ve nöbet bekle' },
        outcome: {
          en: 'You sit up with the fire until the wolf finally melts back into the trees before dawn. Tired, but safe.',
          tr: 'Kurt nihayet şafaktan önce ağaçların arasına karışana kadar ateşle birlikte oturuyorsun. Yorgun ama güvende.',
        },
        effect: { stats: { energy: -10 }, shelter: { safety: 5 } },
        tags: ['safe'],
      },
      {
        id: 'barricade', text: { en: 'Barricade the shelter and sleep', tr: 'Barınağı barikatla ve uyu' },
        outcome: {
          en: 'You wedge the door shut with a seat frame. Scratching in the night, then silence. In the morning there are tracks all around the shelter.',
          tr: 'Kapıyı bir koltuk iskeletiyle sıkıştırıyorsun. Gece tırmalama sesleri, sonra sessizlik. Sabah barınağın etrafı izlerle dolu.',
        },
        effect: { stats: { energy: 4, morale: -4 }, shelter: { condition: -4 } },
        tags: ['rest'],
      },
    ],
  },
];
