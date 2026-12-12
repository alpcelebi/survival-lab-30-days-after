import type { GameEvent } from '../../models/types';

const ALL = [1, 2, 3, 4, 5];

/** Desert island: exploration, survivors, moral, weather and rare events. */
export const ISLAND_WORLD: GameEvent[] = [
  {
    id: 'isl_spring', scenario: 'island', category: 'exploration',
    title: { en: 'The Sound of Water', tr: 'Su Sesi' },
    text: {
      en: 'Deep in the jungle, under the screech of birds, you hear it: running water. The undergrowth is thick and full of thorns, and the ground drops away into a ravine. Your water is running low, and seawater is not an option.',
      tr: 'Ormanın derinliklerinde, kuş çığlıklarının altında onu duyuyorsun: akan su. Çalılar sık ve dikenli, zemin bir vadiye doğru alçalıyor. Suyun azalıyor ve deniz suyu bir seçenek değil.',
    },
    scene: 'island_jungle', chapters: [1, 2, 3], minDay: 2, maxDay: 12, weight: 7, location: 'jungle',
    conditions: { notFlags: ['water_source'] },
    choices: [
      {
        id: 'follow', text: { en: 'Push through the thorns toward the sound', tr: 'Dikenlerin arasından sese doğru ilerle' },
        outcome: {
          en: 'You come out scratched and bleeding at the edge of a pool fed by a small waterfall. The water is cold and sweet. You drink until your stomach hurts, then fill every container you have.',
          tr: 'Küçük bir şelalenin beslediği bir havuzun kenarına çizik ve kan içinde çıkıyorsun. Su soğuk ve tatlı. Miden ağrıyana kadar içiyor, sonra elindeki her kabı dolduruyorsun.',
        },
        effect: { stats: { water: 30, energy: -10, health: -3, morale: 10 }, setFlags: ['water_source'], moveTo: 'spring', addItems: { waterBottle: 1 } },
        tags: ['explore', 'goal'],
      },
      {
        id: 'ravine', text: { en: 'Climb down into the ravine. It is faster', tr: 'Vadiye in. Daha hızlı' },
        outcome: {
          en: 'You slide down the muddy slope and land right beside the stream. Fresh water, and a whole grove of wild bananas nearby. Luck is on your side today.',
          tr: 'Çamurlu yamaçtan kayıp tam derenin yanına iniyorsun. Temiz su ve yakınlarda bütün bir yabani muz korusu. Bugün şans senden yana.',
        },
        effect: { stats: { water: 30, food: 10, energy: -6, morale: 10 }, setFlags: ['water_source'], moveTo: 'spring' },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'The slope gives way and you tumble the last few metres onto rocks. You find the stream, but you limp home with a twisted knee.',
            tr: 'Yamaç kayıyor ve son birkaç metreyi taşların üstüne yuvarlanarak iniyorsun. Dereyi buluyorsun ama eve burkulmuş bir dizle topallayarak dönüyorsun.',
          },
          effect: { stats: { water: 25, energy: -10, health: -12 }, setFlags: ['water_source'], moveTo: 'spring' },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'mark', text: { en: 'Mark the spot and come back with Leyla', tr: 'Yeri işaretle ve Leyla ile geri gel' },
        outcome: {
          en: 'You blaze the trees with a shell and return the next morning with Leyla. Together you clear a path. The spring will be easy to reach from now on.',
          tr: 'Ağaçları bir kabukla işaretleyip ertesi sabah Leyla ile geri dönüyorsunuz. Birlikte bir patika açıyorsunuz. Pınara artık kolayca ulaşılabilecek.',
        },
        effect: { stats: { water: 22, energy: -6, morale: 6 }, setFlags: ['water_source'], discover: ['spring'], rel: { leyla: 6 } },
        requires: { charStates: { leyla: ['ally', 'companion'] } },
        tags: ['trust', 'safe'],
      },
    ],
  },
  {
    id: 'isl_coconuts', scenario: 'island', category: 'exploration',
    title: { en: 'High Fruit', tr: 'Yüksekteki Meyve' },
    text: {
      en: 'A leaning palm at the edge of the beach is heavy with green coconuts, fifteen metres up. The trunk is rough and the wind is picking up. Below it, a few brown coconuts lie half buried in the sand, probably old.',
      tr: 'Kumsalın kenarındaki eğik bir palmiye, on beş metre yukarıda yeşil hindistancevizleriyle yüklü. Gövde pürüzlü ve rüzgâr artıyor. Altında birkaç kahverengi hindistancevizi yarı yarıya kuma gömülü yatıyor, muhtemelen eski.',
    },
    scene: 'island_beach', chapters: ALL, minDay: 2, maxDay: 19, weight: 4, location: 'crashBeach',
    choices: [
      {
        id: 'climb', text: { en: 'Climb the palm', tr: 'Palmiyeye tırman' },
        outcome: {
          en: 'You loop your belt around the trunk and inch up. At the top you twist off six coconuts and drop them to the sand. Coming down, you feel ten metres taller.',
          tr: 'Kemerini gövdeye dolayıp santim santim tırmanıyorsun. Tepede altı hindistancevizi koparıp kuma atıyorsun. İnerken kendini on metre daha uzun hissediyorsun.',
        },
        effect: { stats: { energy: -10 }, addItems: { coconut: 4 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'Halfway up, your hands slip on the bark. You fall and hit the sand hard, knocking the wind out of you. You crawl away with one coconut and a sore back.',
            tr: 'Yarı yolda ellerin kabukta kayıyor. Düşüp kuma sertçe çarpıyorsun, nefesin kesiliyor. Bir hindistancevizi ve ağrıyan bir sırtla sürünerek uzaklaşıyorsun.',
          },
          effect: { stats: { energy: -10, health: -10 }, addItems: { coconut: 1 } },
        },
        tags: ['risky', 'explore'],
      },
      {
        id: 'ground', text: { en: 'Crack open the old ones on the ground', tr: 'Yerdeki eski olanları kır' },
        outcome: {
          en: 'Most are rotten, but two are still good: a little dry, a little sour, but food and water all the same.',
          tr: 'Çoğu çürük ama ikisi hâlâ iyi: biraz kuru, biraz ekşi ama yine de yiyecek ve su.',
        },
        effect: { stats: { energy: -2 }, addItems: { coconut: 2 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_fishing', scenario: 'island', category: 'exploration',
    title: { en: 'Fish in the Lagoon', tr: 'Lagündeki Balıklar' },
    text: {
      en: 'The lagoon is full of fish flashing silver in the shallows. Catching them by hand is almost impossible, but a spear, a net made from a seat cover, or a trap of stones could work.',
      tr: 'Lagün, sığ suda gümüş gibi parlayan balıklarla dolu. Onları elle yakalamak neredeyse imkânsız ama bir mızrak, koltuk kılıfından yapılmış bir ağ ya da taştan bir tuzak işe yarayabilir.',
    },
    scene: 'island_reef', chapters: ALL, minDay: 2, maxDay: 19, weight: 5, location: 'reef',
    choices: [
      {
        id: 'spear', text: { en: 'Hunt with your spear', tr: 'Mızrağınla avlan' },
        outcome: {
          en: 'You stand motionless in the water until your legs ache, then strike. And again. You wade back to shore with three fat reef fish.',
          tr: 'Bacakların ağrıyana kadar suda kıpırdamadan duruyor, sonra saplıyorsun. Ve yine. Üç tombul resif balığıyla kıyıya yürüyorsun.',
        },
        effect: { stats: { energy: -8, morale: 4 }, addItems: { fish: 3 } },
        requires: { items: ['spear'] },
        tags: ['explore'],
      },
      {
        id: 'trap', text: { en: 'Build a stone fish trap', tr: 'Taştan bir balık tuzağı yap' },
        outcome: {
          en: 'You pile stones into a horseshoe in the shallows. When the tide goes out, two fish are trapped in the pool. The trap will keep working for days.',
          tr: 'Sığ suya at nalı şeklinde taşlar diziyorsun. Gelgit çekildiğinde havuzda iki balık kapana kısılmış. Tuzak günlerce çalışmaya devam edecek.',
        },
        effect: { stats: { energy: -12 }, addItems: { fish: 2 }, setFlags: ['fish_trap'] },
        tags: ['safe'],
      },
      {
        id: 'deep', text: { en: 'Swim out to the deep edge where the big fish are', tr: 'İri balıkların olduğu derin kenara yüz' },
        outcome: {
          en: 'At the reef edge a huge grouper hides under a ledge. You drive it into a crack and grab it with both hands. It is the best meal you have had in weeks.',
          tr: 'Resif kenarında kocaman bir orfoz bir çıkıntının altına saklanıyor. Onu bir yarığa sıkıştırıp iki elinle yakalıyorsun. Haftalardır yediğin en iyi yemek.',
        },
        effect: { stats: { energy: -12, food: 12, morale: 6 }, addItems: { fish: 2 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'A reef shark appears out of the blue and circles you. You make it back to the shallows, but you scrape your leg open on the coral in your panic.',
            tr: 'Maviliğin içinden bir resif köpekbalığı çıkıp etrafında dönüyor. Sığ suya geri dönmeyi başarıyorsun ama panikle bacağını mercana sürtüp yarıyorsun.',
          },
          effect: { stats: { energy: -14, health: -12, morale: -6 } },
        },
        tags: ['risky', 'explore'],
      },
    ],
  },
  {
    id: 'isl_spear', scenario: 'island', category: 'shelter',
    title: { en: 'Bamboo and a Blade', tr: 'Bambu ve Bir Bıçak' },
    text: {
      en: 'You found a grove of thick bamboo near the jungle edge. With a blade lashed to the end, a straight shaft would make a fishing spear, and something to hold in your hand when the boars come snorting through the dark.',
      tr: 'Orman kenarında kalın bir bambu korusu buldun. Ucuna bir bıçak bağlanırsa, düz bir sap balık mızrağı olur; yaban domuzları karanlıkta hırıldayarak geldiğinde elinde tutacak bir şey de.',
    },
    scene: 'island_jungle', chapters: [1, 2, 3, 4], minDay: 2, maxDay: 16, weight: 5, location: 'jungle',
    conditions: { notItems: ['spear'] },
    choices: [
      {
        id: 'make', text: { en: 'Make a spear with your multitool blade', tr: 'Çok amaçlı aletinin bıçağıyla mızrak yap' },
        outcome: {
          en: 'You split the bamboo, seat the blade and bind it with fishing line and resin. The balance is good. You feel less like prey.',
          tr: 'Bambuyu yarıyor, bıçağı yerleştiriyor ve balık misinası ile reçineyle bağlıyorsun. Dengesi iyi. Kendini daha az av gibi hissediyorsun.',
        },
        effect: { stats: { energy: -8, morale: 6 }, addItems: { spear: 1 } },
        requires: { items: ['multitool'] },
        tags: ['safe'],
      },
      {
        id: 'fire_harden', text: { en: 'Sharpen a shaft and harden the tip in fire', tr: 'Bir sapı sivrilt ve ucunu ateşte sertleştir' },
        outcome: {
          en: 'Hours of scraping on rock and turning the point in the coals. The result is crude, but it is sharp and it is yours.',
          tr: 'Saatlerce taşa sürtmek ve ucu közlerde çevirmek. Sonuç kaba ama keskin ve senin.',
        },
        effect: { stats: { energy: -14, morale: 4 }, addItems: { spear: 1 } },
        requires: { flags: ['fire_known'] },
        tags: ['safe'],
      },
      {
        id: 'skip', text: { en: 'Cut some bamboo cups instead', tr: 'Bunun yerine bambudan bardaklar kes' },
        outcome: {
          en: 'Bamboo sections make perfect water containers. You cut five and fill them with rainwater from leaves on the way back.',
          tr: 'Bambu boğumları mükemmel su kapları oluyor. Beş tane kesip dönüş yolunda yapraklardaki yağmur suyuyla dolduruyorsun.',
        },
        effect: { stats: { energy: -4, water: 8 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_hut_build', scenario: 'island', category: 'shelter',
    title: { en: 'A Real Roof', tr: 'Gerçek Bir Çatı' },
    text: {
      en: 'The fuselage is an oven by day and a drum in the rain. Above the beach, between four sturdy palms, there is a flat spot that would be perfect for a raised hut with a palm-frond roof.',
      tr: 'Uçak gövdesi gündüz fırın, yağmurda davul gibi. Kumsalın yukarısında, dört sağlam palmiyenin arasında, palmiye yapraklı çatısı olan yükseltilmiş bir kulübe için mükemmel olacak düz bir yer var.',
    },
    scene: 'island_campfire', chapters: [1, 2, 3, 4], minDay: 3, maxDay: 15, weight: 5, location: 'crashBeach',
    conditions: { notFlags: ['shelter_unlocked_palmHut'] },
    choices: [
      {
        id: 'build', text: { en: 'Build the hut and move in', tr: 'Kulübeyi kur ve taşın' },
        outcome: {
          en: 'It takes the whole day and every muscle you have, but by evening you sleep off the ground, out of the wind, under a roof you made. It smells of green leaves.',
          tr: 'Bütün günü ve her kasını alıyor ama akşam yerden yüksekte, rüzgârdan uzakta, kendi yaptığın bir çatının altında uyuyorsun. Yeşil yaprak kokuyor.',
        },
        effect: { stats: { energy: -18, morale: 10 }, setFlags: ['shelter_unlocked_palmHut'], setShelter: 'palmHut' },
        tags: ['safe', 'goal'],
      },
      {
        id: 'frame', text: { en: 'Build just the frame now and finish it later', tr: 'Şimdilik sadece iskeleti kur, sonra bitir' },
        outcome: {
          en: 'You set the posts and the platform and leave the roof for another day. At least you know you can move there when you need to.',
          tr: 'Direkleri ve platformu kuruyor, çatıyı başka bir güne bırakıyorsun. En azından gerektiğinde oraya taşınabileceğini biliyorsun.',
        },
        effect: { stats: { energy: -8 }, setFlags: ['shelter_unlocked_palmHut'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_cave', scenario: 'island', category: 'exploration',
    title: { en: 'The Sea Cave', tr: 'Deniz Mağarası' },
    text: {
      en: 'Following the western shore, you find a dark opening in the cliff above the tideline. Cool air breathes out of it. Inside you hear dripping water and the leathery rustle of bats. Someone has scratched marks into the rock at the entrance: tally lines, dozens of them.',
      tr: 'Batı kıyısını izlerken gelgit çizgisinin üstünde, kayalıkta karanlık bir ağız buluyorsun. İçinden serin bir hava soluyor. İçeride damlayan su ve yarasaların deri gibi hışırtısını duyuyorsun. Biri girişteki kayaya çentikler kazımış: düzinelerce sayım çizgisi.',
    },
    scene: 'island_cave', chapters: [1, 2, 3, 4], minDay: 3, maxDay: 15, weight: 5, location: 'seaCave',
    conditions: { notFlags: ['shelter_unlocked_cave'] },
    choices: [
      {
        id: 'explore', text: { en: 'Go inside with a light', tr: 'Bir ışıkla içeri gir' },
        outcome: {
          en: 'The cave opens into a dry chamber. Someone lived here long ago: a fire ring, a rusted knife, a tin box with fishhooks and line. It would be the safest shelter on the island.',
          tr: 'Mağara kuru bir odaya açılıyor. Uzun zaman önce biri burada yaşamış: bir ateş çemberi, paslı bir bıçak, oltalar ve misinayla dolu teneke bir kutu. Adadaki en güvenli barınak olur.',
        },
        effect: { stats: { energy: -6, morale: 6 }, setFlags: ['shelter_unlocked_cave'], addItems: { multitool: 1, rope: 1 } },
        requires: { items: ['flashlight'] },
        tags: ['explore'],
      },
      {
        id: 'dark', text: { en: 'Feel your way into the dark', tr: 'El yordamıyla karanlığa gir' },
        outcome: {
          en: 'You inch along the wall until the floor turns dry and sandy. A wide, sheltered chamber. You will come back with fire.',
          tr: 'Zemin kuru ve kumlu olana kadar duvar boyunca santim santim ilerliyorsun. Geniş, korunaklı bir oda. Ateşle geri geleceksin.',
        },
        effect: { stats: { energy: -6 }, setFlags: ['shelter_unlocked_cave'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'You slip on wet rock and slam your head. Bats explode around you. You find the dry chamber, but you leave with a gash on your forehead.',
            tr: 'Islak kayada kayıp başını çarpıyorsun. Yarasalar etrafında patlıyor. Kuru odayı buluyorsun ama alnında bir yarıkla çıkıyorsun.',
          },
          effect: { stats: { energy: -8, health: -10 }, setFlags: ['shelter_unlocked_cave'] },
        },
        tags: ['risky', 'explore'],
      },
      {
        id: 'count', text: { en: 'Count the tally marks and leave', tr: 'Çentikleri say ve çık' },
        outcome: {
          en: 'Three hundred and twelve marks. Someone survived here almost a year. The thought is terrifying and comforting at the same time. You will remember this place.',
          tr: 'Üç yüz on iki çentik. Biri burada neredeyse bir yıl hayatta kalmış. Bu düşünce hem korkutucu hem teselli edici. Burayı hatırlayacaksın.',
        },
        effect: { stats: { morale: 3 }, setFlags: ['shelter_unlocked_cave'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_leyla_fever', scenario: 'island', category: 'survivor',
    title: { en: 'Leyla Is Burning Up', tr: 'Leyla Ateşler İçinde' },
    text: {
      en: 'Leyla didn’t get up this morning. Her skin is hot and dry, and the cut on her leg from the crash has turned an angry red. She tries to joke about it and fails. Infection, on an island with no hospital.',
      tr: 'Leyla bu sabah kalkmadı. Teni sıcak ve kuru, kazada bacağında açılan kesik öfkeli bir kırmızıya dönmüş. Bununla ilgili espri yapmaya çalışıyor ve başaramıyor. Hastanesi olmayan bir adada enfeksiyon.',
    },
    scene: 'island_fuselage', chapters: [2, 3, 4], minDay: 6, maxDay: 16, weight: 5,
    characters: ['leyla'],
    conditions: { charStates: { leyla: ['ally', 'companion', 'met'] } },
    choices: [
      {
        id: 'medkit', text: { en: 'Use the first-aid kit on her', tr: 'İlk yardım çantasını onun için kullan' },
        outcome: {
          en: 'You clean the wound, dress it and give her the antibiotics from the kit. By the next evening the fever breaks. She squeezes your hand. “I owe you a flight,” she whispers.',
          tr: 'Yarayı temizliyor, sarıyor ve çantadaki antibiyotikleri ona veriyorsun. Ertesi akşam ateşi düşüyor. Elini sıkıyor. “Sana bir uçuş borçluyum,” diye fısıldıyor.',
        },
        effect: { removeItems: { firstAid: 1 }, rel: { leyla: 25 }, charState: { leyla: 'companion' }, helped: ['leyla'], stats: { morale: 6 } },
        requires: { items: ['firstAid'] },
        tags: ['help'],
      },
      {
        id: 'nurse', text: { en: 'Clean the wound with boiled water and stay with her', tr: 'Yarayı kaynamış suyla temizle ve yanında kal' },
        outcome: {
          en: 'You sit with her for two days, boiling water, changing dressings made from shirts, keeping her drinking. It costs you, but on the third morning she sits up and asks for fish.',
          tr: 'İki gün yanında oturuyorsun; su kaynatıyor, gömleklerden yapılmış sargıları değiştiriyor, su içmesini sağlıyorsun. Sana pahalıya patlıyor ama üçüncü sabah doğrulup balık istiyor.',
        },
        effect: { stats: { energy: -14, water: -10, food: -6 }, rel: { leyla: 20 }, charState: { leyla: 'companion' }, helped: ['leyla'] },
        requires: { flags: ['fire_known'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'Despite everything, the fever climbs. On the third day a rescue would have saved her; you only have hope. She survives, barely, weak and silent for days.',
            tr: 'Her şeye rağmen ateş yükseliyor. Üçüncü gün bir kurtarma ekibi onu kurtarırdı; elinde sadece umut var. Zar zor hayatta kalıyor, günlerce halsiz ve sessiz.',
          },
          effect: { stats: { energy: -14, water: -10, morale: -8 }, rel: { leyla: 10 } },
        },
        tags: ['help', 'risky'],
      },
      {
        id: 'distance', text: { en: 'Keep your distance. You can’t afford to get sick', tr: 'Mesafeni koru. Hastalanmayı göze alamazsın' },
        outcome: {
          en: 'You leave water by her side and keep away. She recovers slowly, alone. Something between you has changed, and she doesn’t pretend otherwise.',
          tr: 'Yanına su bırakıp uzak duruyorsun. Yavaş yavaş, yalnız başına iyileşiyor. Aranızda bir şey değişti ve öyle değilmiş gibi davranmıyor.',
        },
        effect: { rel: { leyla: -25 }, charState: { leyla: 'estranged' }, stats: { morale: -6 } },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'isl_tomas_steal', scenario: 'island', category: 'moral',
    title: { en: 'Caught in the Act', tr: 'Suçüstü' },
    text: {
      en: 'You wake before dawn to a soft scrape. Tomas is crouched over your supplies, a bottle of your water already in his bag. He freezes. “I was going to replace it,” he says. Neither of you believes it.',
      tr: 'Şafaktan önce hafif bir sürtünme sesiyle uyanıyorsun. Tomas erzakının üstüne çömelmiş, suyunun bir şişesi çoktan çantasında. Donup kalıyor. “Yerine koyacaktım,” diyor. İkiniz de buna inanmıyorsunuz.',
    },
    scene: 'island_campfire', chapters: [2, 3, 4], minDay: 5, maxDay: 16, weight: 5,
    characters: ['tomas'],
    conditions: { charStates: { tomas: ['met', 'ally', 'estranged'] } },
    choices: [
      {
        id: 'forgive', text: { en: 'Let him keep it. Everyone is thirsty', tr: 'Ona bırak. Herkes susuz' },
        outcome: {
          en: 'Tomas stares at you as if you have spoken another language. Then he puts the bottle back and leaves without a word. The next morning, a coconut is waiting beside your bed.',
          tr: 'Tomas sana başka bir dilde konuşmuşsun gibi bakıyor. Sonra şişeyi yerine koyup tek kelime etmeden gidiyor. Ertesi sabah yatağının yanında bir hindistancevizi bekliyor.',
        },
        effect: { rel: { tomas: 25 }, trust: { tomas: 15 }, charState: { tomas: 'ally' }, helped: ['tomas'], addItems: { coconut: 1 } },
        tags: ['help', 'trust'],
      },
      {
        id: 'banish', text: { en: 'Throw him out of camp for good', tr: 'Onu kamptan temelli kov' },
        outcome: {
          en: 'You march him to the edge of the jungle. “If I see you near my things again—” He holds up his hands and backs into the trees. You hear him laughing quietly, out of sight.',
          tr: 'Onu ormanın kenarına kadar götürüyorsun. “Eşyalarımın yakınında seni bir daha görürsem—” Ellerini kaldırıp geri geri ağaçların arasına giriyor. Gözden kaybolduktan sonra sessizce güldüğünü duyuyorsun.',
        },
        effect: { rel: { tomas: -40 }, charState: { tomas: 'hostile' }, stats: { morale: 2 }, setFlags: ['tomas_grudge'], schedule: [{ eventId: 'isl_tomas_revenge', inDays: 3 }] },
        tags: ['independent', 'risky'],
      },
      {
        id: 'deal', text: { en: 'Make a deal: water for the flare gun', tr: 'Bir anlaşma yap: suya karşılık işaret tabancası' },
        outcome: {
          en: 'Tomas thinks about it, then digs into his suitcase and hands you a flare gun with two cartridges. “Fair,” he says. “For now.”',
          tr: 'Tomas düşünüyor, sonra valizini karıştırıp sana iki fişekli bir işaret tabancası uzatıyor. “Adil,” diyor. “Şimdilik.”',
        },
        effect: { removeItems: { waterBottle: 1 }, addItems: { flareGun: 1 }, rel: { tomas: 5 } },
        requires: { items: ['waterBottle'] },
        visibleIf: { notItems: ['flareGun'] },
        tags: ['trust'],
      },
    ],
  },
  {
    id: 'isl_tomas_injured', scenario: 'island', category: 'survivor',
    title: { en: 'A Cry from the Rocks', tr: 'Kayalardan Bir Çığlık' },
    text: {
      en: 'Screams from the western rocks. You find Tomas pinned in a crevice, his leg trapped, the tide rising around him. His suitcase is wedged beside him. “Please,” he says. It is the first time you have heard him say it.',
      tr: 'Batı kayalıklarından çığlıklar. Tomas’ı bir yarığa sıkışmış, bacağı kapana kısılmış, etrafında yükselen gelgitle buluyorsun. Valizi yanına sıkışmış. “Lütfen,” diyor. Bunu söylediğini ilk kez duyuyorsun.',
    },
    scene: 'island_cave', chapters: [3, 4, 5], minDay: 9, maxDay: 19, weight: 4,
    characters: ['tomas'],
    conditions: { notCharStates: { tomas: ['unknown', 'gone'] } },
    choices: [
      {
        id: 'free', text: { en: 'Climb down and free him', tr: 'Aşağı in ve onu kurtar' },
        outcome: {
          en: 'You lever the rock with a branch while the water reaches your chest. He comes free with a cry. Back on the beach, shaking, he opens the suitcase and pushes it toward you. “Take what you need. All of it.”',
          tr: 'Su göğsüne kadar çıkarken taşı bir dalla kaldırıyorsun. Bir çığlıkla kurtuluyor. Kumsalda, titreyerek valizi açıp sana doğru itiyor. “Neye ihtiyacın varsa al. Hepsini.”',
        },
        effect: { stats: { energy: -14, health: -4 }, rel: { tomas: 40 }, charState: { tomas: 'companion' }, helped: ['tomas'], addItems: { flareGun: 1, energyBar: 2, rope: 1 } },
        tags: ['help', 'risky'],
      },
      {
        id: 'suitcase', text: { en: 'Grab the suitcase and go for help', tr: 'Valizi kap ve yardım çağırmaya git' },
        outcome: {
          en: 'You promise to come back. By the time you return with Leyla, the tide has done its work, but Tomas has dragged himself onto a ledge. He says nothing about the suitcase in your hands. He doesn’t have to.',
          tr: 'Geri geleceğine söz veriyorsun. Leyla ile döndüğünde gelgit işini yapmış ama Tomas kendini bir çıkıntıya sürüklemiş. Elindeki valiz hakkında hiçbir şey söylemiyor. Söylemesine gerek yok.',
        },
        effect: { addItems: { flareGun: 1, energyBar: 2 }, rel: { tomas: -30 }, charState: { tomas: 'hostile' }, stats: { morale: -6 } },
        tags: ['selfish'],
      },
      {
        id: 'rope', text: { en: 'Throw him your rope from above', tr: 'Ona yukarıdan halatını at' },
        outcome: {
          en: 'You brace yourself and haul. With the rope he can free his leg and climb. He collapses on the rocks beside you and laughs, then cries. “I misjudged you,” he says.',
          tr: 'Kendini sağlamlaştırıp çekiyorsun. Halatla bacağını kurtarıp tırmanabiliyor. Yanında kayalara yığılıp gülüyor, sonra ağlıyor. “Seni yanlış değerlendirmişim,” diyor.',
        },
        effect: { stats: { energy: -8 }, rel: { tomas: 35 }, charState: { tomas: 'ally' }, helped: ['tomas'], addItems: { flareGun: 1 } },
        requires: { items: ['rope'] },
        tags: ['help', 'safe'],
      },
    ],
  },
  {
    id: 'isl_turtle', scenario: 'island', category: 'moral',
    title: { en: 'Turtle Night', tr: 'Kaplumbağa Gecesi' },
    text: {
      en: 'Under the full moon a huge sea turtle hauls herself onto the beach, digs a pit and begins to lay eggs. Dozens of them. You are so hungry your hands shake.',
      tr: 'Dolunayın altında kocaman bir deniz kaplumbağası kendini kumsala çekiyor, bir çukur kazıyor ve yumurtlamaya başlıyor. Düzinelerce yumurta. O kadar açsın ki ellerin titriyor.',
    },
    scene: 'island_campfire', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'take_some', text: { en: 'Take a few eggs and leave the rest', tr: 'Birkaç yumurta al, gerisini bırak' },
        outcome: {
          en: 'You take six and cover the nest again. Cooked in the coals, they are rich and strange. You feel you made a fair bargain with the island.',
          tr: 'Altı tane alıp yuvayı yeniden örtüyorsun. Közde pişince yoğun ve tuhaf bir tadı var. Adayla adil bir pazarlık yaptığını hissediyorsun.',
        },
        effect: { stats: { food: 16, morale: 2 } },
        tags: ['safe'],
      },
      {
        id: 'take_all', text: { en: 'Take them all. You need everything you can get', tr: 'Hepsini al. Alabileceğin her şeye ihtiyacın var' },
        outcome: {
          en: 'You eat well for days. But every time you walk past the empty nest you feel worse, and one of the eggs you ate raw leaves you doubled over with cramps.',
          tr: 'Günlerce iyi besleniyorsun. Ama boş yuvanın yanından her geçtiğinde daha kötü hissediyorsun ve çiğ yediğin yumurtalardan biri seni kramplarla iki büklüm bırakıyor.',
        },
        effect: { stats: { food: 30, morale: -8 }, schedule: [{ eventId: 'isl_dysentery', inDays: 2 }] },
        tags: ['selfish'],
      },
      {
        id: 'watch', text: { en: 'Just watch her, and let her go', tr: 'Sadece onu izle ve gitmesine izin ver' },
        outcome: {
          en: 'You sit in the dark and watch until she drags herself back to the sea. It is the most beautiful thing you have seen since the crash. You go to bed hungry and strangely full.',
          tr: 'Karanlıkta oturup kendini denize geri sürükleyene kadar izliyorsun. Kazadan beri gördüğün en güzel şey. Aç ama tuhaf bir şekilde dolu yatıyorsun.',
        },
        effect: { stats: { morale: 14 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_rain_collect', scenario: 'island', category: 'weather',
    title: { en: 'Rain!', tr: 'Yağmur!' },
    text: {
      en: 'Warm, heavy tropical rain drums on the palms. Water is literally falling from the sky. You have plane seat covers, broken luggage shells and bamboo sections. How much can you catch?',
      tr: 'Ilık, ağır bir tropik yağmur palmiyelerin üstünde davul çalıyor. Su resmen gökten yağıyor. Elinde uçak koltuğu kılıfları, kırık valiz kabukları ve bambu boğumları var. Ne kadarını yakalayabilirsin?',
    },
    scene: 'island_beach', chapters: ALL, minDay: 2, maxDay: 19, weight: 4,
    conditions: { weather: ['rain', 'heavyRain', 'storm'] },
    choices: [
      {
        id: 'catch', text: { en: 'Set out every container you have', tr: 'Elindeki her kabı dışarı koy' },
        outcome: {
          en: 'You run around in the downpour laughing, setting out cases and shells. By evening you have drunk your fill and every bottle is full.',
          tr: 'Sağanakta gülerek koşturuyor, valizleri ve kabukları dışarı diziyorsun. Akşama kana kana içmiş ve her şişeyi doldurmuş oluyorsun.',
        },
        effect: { stats: { water: 30, energy: -4, morale: 6 }, addItems: { waterBottle: 1 } },
        tags: ['safe'],
      },
      {
        id: 'tarp', text: { en: 'Rig a big funnel from seat fabric', tr: 'Koltuk kumaşından büyük bir huni kur' },
        outcome: {
          en: 'The funnel channels a stream of water into a suitcase shell. It works so well that you leave it set up for the next storm.',
          tr: 'Huni bir su akıntısını valiz kabuğuna yönlendiriyor. O kadar iyi çalışıyor ki bir sonraki fırtına için kurulu bırakıyorsun.',
        },
        effect: { stats: { water: 24, energy: -8 }, addItems: { waterBottle: 2 } },
        tags: ['goal'],
      },
    ],
  },
  {
    id: 'isl_heatwave', scenario: 'island', category: 'weather',
    title: { en: 'White Sun', tr: 'Beyaz Güneş' },
    text: {
      en: 'There is no wind today. The sand is too hot to walk on, the air shimmers, and the sun is a white hole in the sky. By mid-morning your head is pounding.',
      tr: 'Bugün hiç rüzgâr yok. Kum üstünde yürünemeyecek kadar sıcak, hava titreşiyor ve güneş gökyüzünde beyaz bir delik. Kuşluk vakti başın zonklamaya başlıyor.',
    },
    scene: 'island_beach', chapters: ALL, minDay: 2, maxDay: 19, weight: 3,
    conditions: { weather: ['clear'] },
    choices: [
      {
        id: 'shade', text: { en: 'Lie in the shade and do nothing', tr: 'Gölgede yat ve hiçbir şey yapma' },
        outcome: {
          en: 'You dig into the cool sand under the palms and doze through the worst of it. Wasted day, but you are alive.',
          tr: 'Palmiyelerin altındaki serin kuma gömülüp en kötü saatleri uyuklayarak geçiriyorsun. Boşa geçen bir gün ama hayattasın.',
        },
        effect: { stats: { energy: 6, water: -4 } },
        tags: ['rest'],
      },
      {
        id: 'work', text: { en: 'Push on with your work anyway', tr: 'Yine de işine devam et' },
        outcome: {
          en: 'You gather firewood and fish through the heat. At noon your vision tunnels and you nearly faint. You get things done, but at a price.',
          tr: 'Sıcakta odun topluyor ve balık tutuyorsun. Öğlen görüşün daralıyor ve neredeyse bayılıyorsun. İşlerini hallediyorsun ama bir bedeli var.',
        },
        effect: { stats: { water: -12, health: -6 }, addItems: { fish: 1, firewood: 1 } },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'isl_bottle', scenario: 'island', category: 'rare',
    title: { en: 'Message in a Bottle', tr: 'Şişedeki Mesaj' },
    text: {
      en: 'Something glints in the surf: a thick old glass bottle, corked and sealed with wax. Inside is a rolled paper, brown with age.',
      tr: 'Dalgaların arasında bir şey parlıyor: tıpalı ve mumla mühürlenmiş, kalın, eski bir cam şişe. İçinde yaştan kahverengileşmiş, rulo yapılmış bir kâğıt var.',
    },
    scene: 'island_beach', chapters: ALL, minDay: 3, maxDay: 19, weight: 2,
    choices: [
      {
        id: 'read', text: { en: 'Break the bottle and read the note', tr: 'Şişeyi kır ve notu oku' },
        outcome: {
          en: 'It is a hand-drawn map of this very island, signed “M. Okafor, 1987”. It marks the spring, the cave, and a cache “under the twin palms” with a compass rose. You find the cache that afternoon: a compass and a tin of dried fruit.',
          tr: 'Tam da bu adanın elle çizilmiş bir haritası, “M. Okafor, 1987” imzalı. Pınarı, mağarayı ve bir pusula gülüyle “ikiz palmiyelerin altında” bir zulayı işaretliyor. Zulayı o öğleden sonra buluyorsun: bir pusula ve bir teneke kuru meyve.',
        },
        effect: { addItems: { compass: 1, driedFruit: 2 }, discover: ['spring', 'seaCave'], stats: { morale: 10 } },
        tags: ['explore'],
      },
      {
        id: 'send', text: { en: 'Add your own message and throw it back', tr: 'Kendi mesajını ekle ve geri at' },
        outcome: {
          en: 'You write your name, the date and “Flight 714 survivors, alive” on the back and throw the bottle as far as you can. It is foolish. It makes you feel better than anything has in days.',
          tr: 'Arkasına adını, tarihi ve “714 sefer sayılı uçuşun kazazedeleri, hayattayız” yazıp şişeyi atabildiğin kadar uzağa fırlatıyorsun. Aptalca. Günlerdir hiçbir şeyin hissettirmediği kadar iyi hissettiriyor.',
        },
        effect: { stats: { morale: 14 } },
        tags: ['safe'],
      },
    ],
  },
];
