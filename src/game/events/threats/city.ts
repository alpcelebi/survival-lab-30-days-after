import type { GameEvent } from '../../models/types';

/**
 * City threats: the One-Eye pack arc, hostile survivors and sudden disasters.
 * No `scenario` field, so these belong to the original city scenario.
 */
export const CITY_THREATS: GameEvent[] = [
  // ------------------------------------------------------------ One-Eye arc
  {
    id: 'city_oneeye_howl', category: 'threat',
    title: { en: 'The Pack', tr: 'Sürü' },
    text: {
      en: 'Crossing the overgrown park, you hear claws on asphalt. A dozen dogs fan out between the trees, and behind them walks something far too big to be a dog: a grey mastiff-wolf with one milky, ruined eye. It looks straight at you. The pack waits for its signal.',
      tr: 'Bakımsız parkı geçerken asfaltta pençe sesleri duyuyorsun. Ağaçların arasına bir düzine köpek yayılıyor ve arkalarından köpek olamayacak kadar büyük bir şey yürüyor: tek gözü süt beyazı ve harap olmuş gri bir mastif-kurt melezi. Doğrudan sana bakıyor. Sürü onun işaretini bekliyor.',
    },
    scene: 'park_overgrown', chapters: [2, 3], minDay: 6, maxDay: 16, weight: 3,
    characters: ['oneEye'],
    choices: [
      {
        id: 'feed', text: { en: 'Throw it a can of food and back away', tr: 'Ona bir konserve at ve geri çekil' },
        outcome: {
          en: 'The can rolls to its paws. One-Eye sniffs it, then you, for a long moment. It lets you go. You have a feeling it will remember this.',
          tr: 'Konserve pençelerinin dibine yuvarlanıyor. Tek Göz önce onu, sonra seni uzun uzun kokluyor. Gitmene izin veriyor. Bunu hatırlayacağını hissediyorsun.',
        },
        effect: { stats: { morale: 2 }, removeItems: { cannedFood: 1 }, setFlags: ['oneeye_seen', 'oneeye_fed'], rel: { oneEye: 15 } },
        requires: { items: ['cannedFood'] },
        tags: ['help'],
      },
      {
        id: 'car', text: { en: 'Climb onto a wrecked car and wait them out', tr: 'Hurda bir arabanın üstüne çık ve gitmelerini bekle' },
        outcome: {
          en: 'You sit on the roof for two hours while the pack circles below. When the light changes, One-Eye turns and the pack melts away with it.',
          tr: 'Sürü aşağıda dönerken iki saat çatıda oturuyorsun. Işık değiştiğinde Tek Göz dönüyor ve sürü onunla birlikte dağılıyor.',
        },
        effect: { stats: { energy: -10, water: -6, morale: -6 }, setFlags: ['oneeye_seen'], charState: { oneEye: 'hostile' } },
        tags: ['safe'],
      },
      {
        id: 'light', text: { en: 'Blind it with your flashlight and run', tr: 'Fenerinle gözünü kamaştır ve koş' },
        outcome: {
          en: 'The beam hits its good eye and the giant flinches. The pack hesitates without its leader, and you are over the fence before they recover.',
          tr: 'Işık sağlam gözüne çarpıyor ve dev geri çekiliyor. Lideri olmadan sürü duraksıyor ve onlar toparlanamadan çitin üstündesin.',
        },
        effect: { stats: { energy: -10, morale: 4 }, setFlags: ['oneeye_seen'], charState: { oneEye: 'hostile' }, rel: { oneEye: -15 } },
        requires: { items: ['flashlight'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'You trip on a root. Two dogs reach you before you get up; their teeth find your calf. You make it over the fence bleeding.',
            tr: 'Bir köke takılıyorsun. Sen kalkamadan iki köpek yetişiyor; dişleri baldırına geçiyor. Çiti kanlar içinde aşıyorsun.',
          },
          effect: { stats: { energy: -14, health: -16, morale: -6 }, setFlags: ['oneeye_seen'], charState: { oneEye: 'hostile' } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'city_oneeye_raid', category: 'threat',
    title: { en: 'They Found You', tr: 'Seni Buldular' },
    text: {
      en: 'You come back to find the pack tearing at your shelter door. One-Eye stands on a car roof across the street, watching, like a general. They have followed your scent home.',
      tr: 'Döndüğünde sürüyü sığınağının kapısını parçalarken buluyorsun. Tek Göz sokağın karşısında bir arabanın çatısında, bir general gibi izliyor. Kokunu eve kadar takip etmişler.',
    },
    scene: 'street_residential', chapters: [3, 4], minDay: 11, maxDay: 24, weight: 3,
    characters: ['oneEye'],
    conditions: { flags: ['oneeye_seen'], notFlags: ['oneeye_tamed', 'oneeye_gone'] },
    choices: [
      {
        id: 'noise', text: { en: 'Bang pots and charge them, screaming', tr: 'Tencereleri çarparak bağırarak üstlerine koş' },
        outcome: {
          en: 'You come at them like a madman. The smaller dogs scatter. One-Eye watches you for a long second, then leaps down and leads them off. Not beaten. Postponed.',
          tr: 'Bir deli gibi üzerlerine gidiyorsun. Küçük köpekler dağılıyor. Tek Göz seni uzun bir saniye izliyor, sonra aşağı atlayıp onları uzaklaştırıyor. Yenilmedi. Ertelendi.',
        },
        effect: { stats: { energy: -12, morale: 6 }, shelter: { condition: -6 }, setFlags: ['oneeye_hunting'] },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The pack does not scatter. They turn on you. You fight your way inside with a bitten arm, and they leave with half a bag of food.',
            tr: 'Sürü dağılmıyor. Sana dönüyorlar. Isırılmış bir kolla içeri kadar dövüşerek giriyorsun ve yarım torba yiyecekle gidiyorlar.',
          },
          effect: { stats: { energy: -14, health: -18, food: -12 }, shelter: { condition: -10 }, setFlags: ['oneeye_hunting'] },
        },
        tags: ['risky'],
      },
      {
        id: 'snare', text: { en: 'Rig a rope snare at the entrance', tr: 'Girişe ip tuzağı kur' },
        outcome: {
          en: 'You slip in through the back and string a noose across the doorway. Within the hour a dog is caught yelping and the rest flee. The pack will think twice.',
          tr: 'Arkadan içeri süzülüp kapı aralığına bir ilmik geriyorsun. Bir saat içinde bir köpek ciyaklayarak yakalanıyor ve geri kalanı kaçıyor. Sürü iki kez düşünecek.',
        },
        effect: { stats: { energy: -8, morale: 6 }, shelter: { safety: 10 }, setFlags: ['oneeye_hunting'] },
        requires: { items: ['rope'] },
        tags: ['safe'],
      },
      {
        id: 'food', text: { en: 'Leave food in the street as a peace offering', tr: 'Barış teklifi olarak sokağa yiyecek bırak' },
        outcome: {
          en: 'You throw out your dried fruit and a can. The pack falls on it. One-Eye eats last, and looks at you while it does.',
          tr: 'Kuru meyveni ve bir konserveyi dışarı atıyorsun. Sürü üzerine çullanıyor. Tek Göz en son yiyor ve yerken sana bakıyor.',
        },
        effect: { stats: { food: -10 }, rel: { oneEye: 15 }, setFlags: ['oneeye_fed', 'oneeye_hunting'] },
        tags: ['help'],
      },
    ],
  },
  {
    id: 'city_oneeye_final', category: 'threat',
    title: { en: 'The Den', tr: 'İn' },
    text: {
      en: 'The trail leads to the industrial yard, to a loading bay full of bones and torn bedding. The pack is asleep. One-Eye is not. It rises slowly from the shadows, and for the first time you see how thin it is beneath the fur.',
      tr: 'İz sanayi sahasına, kemikler ve parçalanmış yataklarla dolu bir yükleme rampasına çıkıyor. Sürü uyuyor. Tek Göz uyumuyor. Gölgelerden yavaşça kalkıyor ve ilk kez kürkünün altında ne kadar zayıf olduğunu görüyorsun.',
    },
    scene: 'industrial_yard', chapters: [4, 5], minDay: 17, maxDay: 28, weight: 4, location: 'industrial',
    characters: ['oneEye'],
    conditions: { flags: ['oneeye_hunting'], notFlags: ['oneeye_tamed', 'oneeye_gone'] },
    choices: [
      {
        id: 'tame', text: { en: 'Kneel, hold out food, and wait', tr: 'Diz çök, yiyecek uzat ve bekle' },
        outcome: {
          en: 'It takes an eternity. Then the giant steps forward, takes the food from your hand as gently as a puppy, and lies down at your feet. From tonight, the pack guards your street.',
          tr: 'Sonsuzluk kadar sürüyor. Sonra dev öne çıkıyor, yiyeceği bir yavru kadar nazikçe elinden alıyor ve ayaklarının dibine uzanıyor. Bu geceden itibaren sürü senin sokağını koruyor.',
        },
        effect: { stats: { food: -8, morale: 20 }, shelter: { safety: 25 }, charState: { oneEye: 'ally' }, rel: { oneEye: 40 }, setFlags: ['oneeye_tamed'], helped: ['oneEye'] },
        requires: { flags: ['oneeye_fed'] },
        tags: ['trust'],
      },
      {
        id: 'fire', text: { en: 'Set the bedding alight and drive them out of the city', tr: 'Yatakları ateşe ver ve onları şehirden sür' },
        outcome: {
          en: 'Smoke pours from the bay and the pack bolts for the river. One-Eye is last out, singed and snarling. By morning they are gone across the bridge.',
          tr: 'Rampadan duman yükseliyor ve sürü nehre doğru fırlıyor. Tek Göz en son çıkıyor, yanık ve hırlayarak. Sabaha doğru köprünün karşısına geçip gitmişler.',
        },
        effect: { stats: { energy: -14, morale: 10 }, shelter: { safety: 15 }, charState: { oneEye: 'gone' }, setFlags: ['oneeye_gone'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'One-Eye comes through the smoke straight at you. You go down under its weight and only the heat drives it off. You limp home burned and bitten, but the pack is gone.',
            tr: 'Tek Göz dumanın içinden doğrudan üzerine geliyor. Ağırlığının altında yere düşüyorsun ve onu ancak sıcaklık uzaklaştırıyor. Yanık ve ısırılmış halde topallayarak eve dönüyorsun ama sürü gitti.',
          },
          effect: { stats: { energy: -18, health: -24, morale: 4 }, charState: { oneEye: 'gone' }, setFlags: ['oneeye_gone'] },
        },
        tags: ['risky'],
      },
      {
        id: 'leave', text: { en: 'Back out quietly. This is their home', tr: 'Sessizce geri çekil. Burası onların evi' },
        outcome: {
          en: 'You retreat step by step. One-Eye lets you go. The streets will stay dangerous, but you are alive.',
          tr: 'Adım adım geri çekiliyorsun. Tek Göz gitmene izin veriyor. Sokaklar tehlikeli kalacak ama hayattasın.',
        },
        effect: { stats: { energy: -6, morale: -4 } },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ hostile survivors
  {
    id: 'city_sniper', category: 'threat',
    title: { en: 'Sniper', tr: 'Keskin Nişancı' },
    text: {
      en: 'A crack, and a puff of brick dust beside your head. Someone on a rooftop is shooting at anyone who crosses Hale Street. The pharmacy you need is on the other side.',
      tr: 'Bir çatırtı ve başının yanında bir tuğla tozu bulutu. Çatılardan birinde biri Hale Caddesi’ni geçen herkese ateş ediyor. İhtiyacın olan eczane karşı tarafta.',
    },
    scene: 'rooftop_view', chapters: [2, 3, 4], minDay: 7, maxDay: 24, weight: 2,
    choices: [
      {
        id: 'sprint', text: { en: 'Sprint across between shots', tr: 'Atışların arasında koşarak geç' },
        outcome: {
          en: 'You count the seconds between shots and run. A bullet sparks off the pavement behind you. You make it, and the pharmacy shelves still hold bandages.',
          tr: 'Atışlar arasındaki saniyeleri sayıp koşuyorsun. Bir kurşun arkanda kaldırımdan kıvılcım çıkarıyor. Başarıyorsun ve eczane raflarında hâlâ sargı bezi var.',
        },
        effect: { stats: { energy: -12, morale: 4 }, addItems: { bandage: 2, painkillers: 1 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'Something hot slices across your shoulder mid-stride. You make it into a doorway and bind the graze with your shirt, shaking.',
            tr: 'Koşarken omzunda sıcak bir şey kesiyor. Bir kapı eşiğine ulaşıp sıyrığı titreyerek gömleğinle sarıyorsun.',
          },
          effect: { stats: { energy: -12, health: -20, morale: -8 } },
        },
        tags: ['risky'],
      },
      {
        id: 'sewer', text: { en: 'Go under the street through the storm drain', tr: 'Yağmur kanalından caddenin altından geç' },
        outcome: {
          en: 'Knee-deep in black water, you crawl under the road and come up behind the pharmacy. Filthy, but untouched.',
          tr: 'Diz boyu siyah suyun içinde yolun altından sürünüp eczanenin arkasından çıkıyorsun. Pis ama yara almadan.',
        },
        effect: { stats: { energy: -16, health: -4 }, addItems: { bandage: 1 } },
        tags: ['explore'],
      },
      {
        id: 'turn', text: { en: 'Turn back. Nothing is worth a bullet', tr: 'Geri dön. Hiçbir şey bir kurşuna değmez' },
        outcome: {
          en: 'You retreat the way you came. The shooting stops when you are out of sight.',
          tr: 'Geldiğin yoldan geri çekiliyorsun. Gözden kaybolunca ateş kesiliyor.',
        },
        effect: { stats: { energy: -4, morale: -4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'city_roadblock', category: 'threat',
    title: { en: 'The Toll', tr: 'Geçiş Ücreti' },
    text: {
      en: 'Three armed men have chained a bus across the avenue. “Road tax,” says the one with the shotgun. “Half your bag, or go around through Dog Town.”',
      tr: 'Üç silahlı adam caddeye bir otobüsü zincirlemiş. “Yol vergisi,” diyor pompalılı olan. “Çantanın yarısı ya da Köpek Mahallesi’nden dolaş.”',
    },
    scene: 'highway_overpass', chapters: [2, 3, 4, 5], minDay: 6, maxDay: 28, weight: 2,
    choices: [
      {
        id: 'pay', text: { en: 'Pay the toll', tr: 'Ücreti öde' },
        outcome: {
          en: 'They take your food and your batteries and wave you through, laughing.',
          tr: 'Yiyeceğini ve pillerini alıp gülerek geçmene izin veriyorlar.',
        },
        effect: { stats: { food: -12, morale: -8 }, removeItems: { batteries: 1 } },
        tags: ['safe'],
      },
      {
        id: 'bluff', text: { en: 'Tell them the camp is sending soldiers', tr: 'Onlara kampın asker gönderdiğini söyle' },
        outcome: {
          en: 'You describe the patrol in convincing detail. They exchange glances, unchain the bus, and are gone within the hour.',
          tr: 'Devriyeyi inandırıcı ayrıntılarla anlatıyorsun. Bakışıyorlar, otobüsün zincirini çözüyorlar ve bir saat içinde gidiyorlar.',
        },
        effect: { stats: { morale: 10 } },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'The leader laughs and slams the shotgun butt into your stomach. They take the toll and a bit more for the lie.',
            tr: 'Lider gülüp pompalının dipçiğini midene indiriyor. Ücreti ve yalan için biraz fazlasını alıyorlar.',
          },
          effect: { stats: { health: -12, food: -16, morale: -10 } },
        },
        tags: ['risky'],
      },
      {
        id: 'around', text: { en: 'Go around through Dog Town', tr: 'Köpek Mahallesi’nden dolaş' },
        outcome: {
          en: 'Three extra hours through streets full of eyes and growling. You arrive exhausted but with everything you own.',
          tr: 'Gözler ve hırıltılarla dolu sokaklarda üç saat fazladan. Bitkin ama sahip olduğun her şeyle varıyorsun.',
        },
        effect: { stats: { energy: -18, water: -8 } },
        tags: ['independent'],
      },
    ],
  },
  // ------------------------------------------------------------ creatures & disasters
  {
    id: 'city_rats', category: 'threat',
    title: { en: 'The Swarm', tr: 'Sürü Halinde' },
    text: {
      en: 'The basement floor moves. Hundreds of rats pour out of a broken sewer pipe, a living carpet heading straight for your food stash.',
      tr: 'Bodrum zemini hareket ediyor. Kırık bir kanalizasyon borusundan yüzlerce fare dökülüyor; doğrudan yiyecek zulana giden canlı bir halı.',
    },
    scene: 'basement_shelter', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 28, weight: 2,
    choices: [
      {
        id: 'grab', text: { en: 'Grab what you can and get upstairs', tr: 'Alabildiğini kap ve yukarı çık' },
        outcome: {
          en: 'You save two cans and your water. Everything else is shredded within minutes.',
          tr: 'İki konserveyi ve suyunu kurtarıyorsun. Geri kalan her şey dakikalar içinde lime lime oluyor.',
        },
        effect: { stats: { food: -14, morale: -6 } },
        tags: ['safe'],
      },
      {
        id: 'fire', text: { en: 'Block the pipe with burning rags', tr: 'Boruyu yanan bezlerle tıka' },
        outcome: {
          en: 'The smoke drives them back down the pipe. You lose a little food and a lot of sleep, but you stop the flood.',
          tr: 'Duman onları borudan aşağı geri sürüyor. Biraz yiyecek ve epey uyku kaybediyorsun ama akını durduruyorsun.',
        },
        effect: { stats: { energy: -10, food: -4, morale: 4 }, shelter: { condition: -4 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'Several rats bite your hands before the smoke takes hold. By evening one bite is red and hot.',
            tr: 'Duman etkisini göstermeden önce birkaç fare ellerini ısırıyor. Akşama doğru ısırıklardan biri kızarıp ateş basıyor.',
          },
          effect: { stats: { energy: -10, health: -14, food: -6 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'city_quake', category: 'threat',
    title: { en: 'Aftershock', tr: 'Artçı Sarsıntı' },
    text: {
      en: 'No warning. The ground lurches and the building groans like a ship. Plaster rains from the ceiling and the stairwell splits down the middle. Merrow’s old fault line is awake.',
      tr: 'Uyarı yok. Zemin sarsılıyor ve bina bir gemi gibi inliyor. Tavandan sıva yağıyor ve merdiven boşluğu ortadan yarılıyor. Merrow’un eski fay hattı uyanmış.',
    },
    scene: 'apartment_damaged', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 28, weight: 2,
    choices: [
      {
        id: 'out', text: { en: 'Run for the street', tr: 'Sokağa koş' },
        outcome: {
          en: 'You take the stairs three at a time and burst out as a balcony crashes down behind you. You are outside, alive, with only what you carry.',
          tr: 'Merdivenleri üçer üçer inip arkanda bir balkon çökerken dışarı fırlıyorsun. Dışarıdasın, hayattasın, sadece üstündekilerle.',
        },
        effect: { stats: { energy: -10, morale: -6, food: -6 }, shelter: { condition: -25 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A chunk of concrete clips you on the stairs. You crawl the last flight with a ringing head.',
            tr: 'Merdivende bir beton parçası sana çarpıyor. Son kat merdiveni başın çınlayarak sürünüyorsun.',
          },
          effect: { stats: { energy: -12, health: -18, morale: -6 }, shelter: { condition: -25 } },
        },
        tags: ['risky'],
      },
      {
        id: 'cover', text: { en: 'Drop under the table and hold on', tr: 'Masanın altına çök ve tutun' },
        outcome: {
          en: 'Forty seconds that last forever. When the shaking stops, the room is wrecked but you are whole.',
          tr: 'Sonsuza kadar süren kırk saniye. Sarsıntı durduğunda oda harabe ama sen sağlamsın.',
        },
        effect: { stats: { morale: -8 }, shelter: { condition: -18 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'city_chemical', category: 'threat',
    title: { en: 'Yellow Cloud', tr: 'Sarı Bulut' },
    text: {
      en: 'An explosion at the industrial district. Within minutes a low yellow cloud rolls down the streets toward you, and the air starts to taste of metal and bleach.',
      tr: 'Sanayi bölgesinde bir patlama. Dakikalar içinde alçak, sarı bir bulut sokaklardan sana doğru yuvarlanıyor ve hava metal ve çamaşır suyu tadı almaya başlıyor.',
    },
    scene: 'fog_street', chapters: [3, 4, 5], minDay: 10, maxDay: 28, weight: 2,
    choices: [
      {
        id: 'roof', text: { en: 'Climb to the highest roof', tr: 'En yüksek çatıya tırman' },
        outcome: {
          en: 'The gas is heavy and stays low. From the roof you watch it flood the streets like dirty water, and wait for the wind.',
          tr: 'Gaz ağır ve aşağıda kalıyor. Çatıdan onun sokakları kirli su gibi doldurmasını izliyor ve rüzgârı bekliyorsun.',
        },
        effect: { stats: { energy: -12, water: -8 } },
        tags: ['safe'],
      },
      {
        id: 'seal', text: { en: 'Seal the windows with wet blankets', tr: 'Pencereleri ıslak battaniyelerle kapat' },
        outcome: {
          en: 'You stuff every gap and breathe through a wet cloth. Your eyes burn all night, but the cloud passes.',
          tr: 'Her boşluğu tıkayıp ıslak bir bezden nefes alıyorsun. Gözlerin bütün gece yanıyor ama bulut geçiyor.',
        },
        effect: { stats: { water: -10, health: -6 } },
        requires: { items: ['blanket'] },
        tags: ['safe'],
      },
      {
        id: 'run', text: { en: 'Run upwind, now', tr: 'Rüzgârın tersine koş, hemen' },
        outcome: {
          en: 'You run with your shirt over your face until your lungs scream. You get clear, coughing, eyes streaming.',
          tr: 'Ciğerlerin haykırana kadar gömleğin yüzünde koşuyorsun. Öksürerek, gözlerin akarak kurtuluyorsun.',
        },
        effect: { stats: { energy: -18, health: -10 } },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'city_flashflood', category: 'threat',
    title: { en: 'Flash Flood', tr: 'Ani Sel' },
    text: {
      en: 'The canal lock gives way upstream. A brown wall of water comes down the street, carrying cars, bins and furniture. It is already at your knees.',
      tr: 'Yukarıdaki kanal savağı çöküyor. Arabaları, çöp kutularını ve mobilyaları sürükleyen kahverengi bir su duvarı sokaktan aşağı geliyor. Şimdiden dizlerinde.',
    },
    scene: 'flooded_street', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 28, weight: 2,
    conditions: { weather: ['rain', 'heavyRain', 'storm'] },
    choices: [
      {
        id: 'climb', text: { en: 'Climb a lamp post and hold on', tr: 'Bir sokak lambasına tırman ve tutun' },
        outcome: {
          en: 'You cling on while the torrent roars beneath you. In an hour the water drops, leaving mud and wreckage everywhere.',
          tr: 'Sel altında kükrerken tutunuyorsun. Bir saatte su çekiliyor; her yerde çamur ve enkaz bırakıyor.',
        },
        effect: { stats: { energy: -14, morale: -4 } },
        tags: ['safe'],
      },
      {
        id: 'save', text: { en: 'Wade back to save your supplies', tr: 'Erzakını kurtarmak için suya dal' },
        outcome: {
          en: 'You fight the current to your shelter and haul your bag onto a high shelf just in time.',
          tr: 'Akıntıya karşı sığınağına kadar savaşıp çantanı tam zamanında yüksek bir rafa çıkarıyorsun.',
        },
        effect: { stats: { energy: -16 }, shelter: { condition: -10 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The current takes your legs. You are swept a block before you grab a railing, battered and half-drowned. Your bag is gone.',
            tr: 'Akıntı bacaklarını alıyor. Bir korkuluğa tutunana kadar bir sokak boyu sürükleniyorsun; hırpalanmış ve yarı boğulmuş. Çantan gitti.',
          },
          effect: { stats: { energy: -20, health: -16, food: -14, water: -6 }, shelter: { condition: -15 } },
        },
        tags: ['risky'],
      },
    ],
  },
];
