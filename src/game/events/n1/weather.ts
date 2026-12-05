import type { GameEvent } from '../../models/types';

/** N1 weather events. */
export const N1_WEATHER: GameEvent[] = [
  {
    id: 'wx_flood',
    category: 'weather',
    title: { en: 'The River Comes Up the Street', tr: 'Nehir Sokağa Çıkıyor' },
    text: {
      en: 'Overnight the Merrow River has climbed its embankment and walked into Quay Lane. Brown water stands thigh-deep between the terraced houses, carrying plastic chairs, a child’s scooter, a fridge door. Halfway down the street, snagged against a lamp post, a pale blue relief crate bobs on the current, its stencilled letters still legible: EMERGENCY WATER. Rain is still falling, dimpling the surface. On the far side, a dry footbridge leads toward the harbour cranes, if you can get across.',
      tr: 'Merrow Nehri gece setini aşıp Rıhtım Sokağı’na yürümüş. Bitişik nizam evlerin arasında kahverengi su uyluk boyu birikmiş; plastik sandalyeler, bir çocuk scooter’ı, bir buzdolabı kapağı sürükleniyor. Sokağın ortasında bir sokak lambasına takılmış açık mavi bir yardım sandığı akıntıda sallanıyor; şablonla yazılmış harfleri hâlâ okunuyor: ACİL DURUM SUYU. Yağmur hâlâ yağıyor, yüzeyi beneklendiriyor. Karşı tarafta kuru bir yaya köprüsü liman vinçlerine doğru uzanıyor, eğer karşıya geçebilirsen.',
    },
    scene: 'flooded_street',
    chapters: [1, 2, 3], minDay: 3, maxDay: 17, weight: 2,
    location: 'riverside',
    conditions: { weather: ['rain', 'heavyRain', 'storm'] },
    choices: [
      {
        id: 'wade',
        text: { en: 'Wade out to the crate against the current', tr: 'Akıntıya karşı yürüyerek sandığa ulaş' },
        outcome: {
          en: 'The cold takes your breath, and the current shoves at your knees like a crowd. But you reach the lamp post, wrestle the crate free and float it back to the steps. Inside: foil water pouches, sealed and perfect. You shiver for an hour and do not care.',
          tr: 'Soğuk nefesini kesiyor, akıntı dizlerini bir kalabalık gibi itiyor. Ama lambaya ulaşıyor, sandığı kurtarıp yüzdürerek basamaklara getiriyorsun. İçinde: mühürlü, kusursuz folyo su paketleri. Bir saat boyunca titriyorsun ve umurunda değil.',
        },
        effect: { stats: { energy: -12 }, addItems: { waterPack: 2 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'Something under the water catches your ankle and the current takes your feet. You go under once, twice, and come up clinging to a railing, coughing brown water. The crate drifts away toward the river. You crawl home soaked to the bone.',
            tr: 'Suyun altında bir şey bileğine takılıyor ve akıntı ayaklarını alıyor. Bir, iki kez batıp çıkıyor, kahverengi su öksürerek bir korkuluğa tutunuyorsun. Sandık nehre doğru sürüklenip gidiyor. Eve iliklerine kadar ıslanmış halde sürünerek dönüyorsun.',
          },
          effect: { stats: { energy: -14, health: -12, morale: -5 } },
        },
        tags: ['risky', 'explore'],
      },
      {
        id: 'rope_line',
        text: { en: 'Run your rope from the railing and pull it in safely', tr: 'Halatını korkuluktan uzat ve sandığı güvenle çek' },
        outcome: {
          en: 'You tie off on the railing, wade out on the line and loop the crate’s handle. Hand over hand, you haul it in. Water pouches and a strip of purification tablets. From the footbridge, you glimpse fresh paint on the harbour fences before the rain thickens.',
          tr: 'Halatı korkuluğa bağlıyor, ona tutunarak suya giriyor ve sandığın tutamağına geçiriyorsun. El el çekerek içeri alıyorsun. Su paketleri ve bir şerit arıtma tableti. Yağmur koyulaşmadan önce yaya köprüsünden liman çitlerindeki taze boyayı görüyorsun.',
        },
        effect: { stats: { energy: -8 }, addItems: { waterPack: 2, purifyTabs: 1 }, discover: ['evacZone'] },
        requires: { items: ['rope'] },
        tags: ['explore'],
      },
      {
        id: 'turn_back',
        text: { en: 'Too dangerous. Go back the way you came.', tr: 'Fazla tehlikeli. Geldiğin yoldan geri dön.' },
        outcome: {
          en: 'You watch the crate turn slowly on its tether for a long minute, then go back. Rivers do not care how thirsty you are. On the walk home you fill a bottle from a clean downpipe, which is something, and keep all your bones, which is more.',
          tr: 'Sandığın bağında yavaşça dönüşünü uzun bir dakika izleyip geri dönüyorsun. Nehirler ne kadar susadığına aldırmaz. Eve dönerken temiz bir yağmur borusundan bir şişe dolduruyorsun; bu da bir şey. Bütün kemiklerin yerinde; bu daha da fazlası.',
        },
        effect: { stats: { water: 6, morale: -2 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'wx_thunderstorm',
    category: 'weather',
    title: { en: 'A Wall of Cloud', tr: 'Bir Bulut Duvarı' },
    text: {
      en: 'By midday the sky over the harbour has turned the colour of a bruise. The pigeons have gone, the wind has dropped to nothing, and the air tastes of metal. You have seen storms in Merrow before, but never with the city dark and the drains blocked. Whatever is coming will arrive tonight. You have a few hours of strange, heavy calm: enough to brace your shelter, or to make one last run to the shops on Halden Road before the sky opens.',
      tr: 'Öğleye doğru limanın üstündeki gökyüzü çürük rengine dönmüş. Güvercinler gitmiş, rüzgâr tamamen kesilmiş ve hava metal tadında. Merrow’da daha önce de fırtına gördün ama hiç şehir karanlıkken ve kanalizasyon tıkalıyken değil. Ne geliyorsa bu gece gelecek. Önünde birkaç saatlik tuhaf, ağır bir sükûnet var: sığınağını sağlamlaştırmaya ya da gökyüzü yarılmadan Halden Caddesi’ndeki dükkânlara son bir sefer yapmaya yetecek kadar.',
    },
    scene: 'storm_sky',
    chapters: [1, 2, 3], minDay: 2, maxDay: 17, weight: 2,
    choices: [
      {
        id: 'brace',
        text: { en: 'Brace the windows and weigh down the roof', tr: 'Pencereleri destekle, çatıyı ağırlıklarla sabitle' },
        outcome: {
          en: 'You nail boards over the windows, wedge towels under the doors and lash down anything loose. When the storm hits, it screams around the building all night, but your walls hold. At dawn you find the street littered with other people’s roofs.',
          tr: 'Pencerelere tahta çakıyor, kapıların altına havlu sıkıştırıyor ve gevşek her şeyi bağlıyorsun. Fırtına vurduğunda bütün gece binanın etrafında çığlık atıyor ama duvarların dayanıyor. Şafakta sokağı başkalarının çatılarıyla dolu buluyorsun.',
        },
        effect: { stats: { energy: -10, morale: 4 }, shelter: { condition: 15, protection: 10 }, weather: 'storm' },
        tags: ['safe'],
      },
      {
        id: 'last_run',
        text: { en: 'Make one last supply run before it breaks', tr: 'Fırtına kopmadan son bir erzak seferi yap' },
        outcome: {
          en: 'Halden Road is deserted. In the back of a shuttered newsagent you find a box of energy bars and a tin of soup, and you are back inside with the door shut just as the first hailstones bounce off the pavement. Your heart is still racing when the thunder starts.',
          tr: 'Halden Caddesi bomboş. Kepenkleri inik bir gazete bayisinin arkasında bir kutu enerji barı ve bir konserve çorba buluyorsun; ilk dolu taneleri kaldırımdan sekerken içeride, kapıyı kapatmış oluyorsun. Gök gürlemeye başladığında kalbin hâlâ hızlı atıyor.',
        },
        effect: { stats: { energy: -12 }, addItems: { energyBar: 2, cannedFood: 1 }, weather: 'storm' },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'The storm comes early. Halfway home a gust tears a sign loose and it catches you across the shoulder. You make it back drenched and bleeding, with nothing in your bag but rain. The shelter takes a beating you were not there to prevent.',
            tr: 'Fırtına erken geliyor. Eve yarı yoldayken bir rüzgâr bir tabelayı söküp omzuna çarptırıyor. Sırılsıklam ve kanayarak dönüyorsun; çantanda yağmurdan başka bir şey yok. Sığınak, önlemek için orada olmadığın bir hırpalanma yaşıyor.',
          },
          effect: { stats: { energy: -12, health: -12, morale: -5 }, shelter: { condition: -8 }, weather: 'storm' },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'containers',
        text: { en: 'Set out every pot and bucket to catch the rain', tr: 'Yağmuru toplamak için her tencereyi ve kovayı dışarı koy' },
        outcome: {
          en: 'You line every container you own along the balcony and the window ledges, tied down with string. The storm is loud and long and costs you a pane of glass, but by morning you have more clean water than you have had in a week.',
          tr: 'Sahip olduğun her kabı balkona ve pencere pervazlarına dizip iple bağlıyorsun. Fırtına gürültülü ve uzun sürüyor, sana bir cama mal oluyor ama sabah olduğunda bir haftadır olmadığı kadar temiz suyun var.',
        },
        effect: { stats: { water: 16, energy: -3 }, shelter: { condition: -6 }, weather: 'storm' },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'wx_fog',
    category: 'weather',
    title: { en: 'Voices in the Fog', tr: 'Siste Sesler' },
    text: {
      en: 'Fog has rolled in from the sea so thick that the end of your street has disappeared. Sounds travel strangely: a dog barking that might be next door or a mile away, footsteps that stop when yours do. Somewhere to the south, a cart’s wheels squeak, and men’s voices are counting crates. The hardware store on Tanner Street should be only three blocks east, but in this whiteness every corner looks the same, and the street signs drip and vanish.',
      tr: 'Denizden öyle yoğun bir sis gelmiş ki sokağının sonu kaybolmuş. Sesler tuhaf yayılıyor: yan kapıda da olabilecek, bir kilometre ötede de olabilecek bir köpek havlaması; seninkiler durunca duran ayak sesleri. Güneyde bir yerde bir el arabasının tekerlekleri gıcırdıyor, erkek sesleri sandık sayıyor. Tanner Sokağı’ndaki hırdavatçı yalnızca üç blok doğuda olmalı ama bu beyazlıkta her köşe aynı görünüyor; sokak tabelaları damlıyor ve kayboluyor.',
    },
    scene: 'fog_street',
    chapters: [1, 2, 3], minDay: 1, maxDay: 17, weight: 2,
    conditions: { weather: ['fog'] },
    choices: [
      {
        id: 'compass_store',
        text: { en: 'Take a bearing with your compass to the hardware store', tr: 'Pusulanla yön tutup hırdavatçıya git' },
        outcome: {
          en: 'You count steps and trust the needle. Three blocks, a left, and the hardware store’s sign swims out of the white. Its back room was never found: coils of rope, pliers, a box of tools still in their packaging. The fog that hid it now hides you on the way home.',
          tr: 'Adımlarını sayıyor ve ibreye güveniyorsun. Üç blok, bir sol ve hırdavatçının tabelası beyazlığın içinden yüzerek beliriyor. Arka odası hiç bulunmamış: kangal kangal halat, penseler, hâlâ ambalajında bir kutu alet. Onu saklayan sis, eve dönüşte seni saklıyor.',
        },
        effect: { stats: { energy: -10, morale: 6 }, addItems: { rope: 1, multitool: 1 } },
        requires: { items: ['compass'] },
        tags: ['explore'],
      },
      {
        id: 'follow_voices',
        text: { en: 'Follow the voices and the squeaking cart', tr: 'Seslerin ve gıcırdayan arabanın peşine düş' },
        outcome: {
          en: 'The voices belong to a council work crew moving relief crates from a stalled lorry. They are too tired to argue. One of them hands you a water pack and two strips of purification tablets. “Harbour’s where it’s happening,” he mutters, and the fog swallows him again.',
          tr: 'Sesler, arızalı bir kamyondan yardım sandıklarını taşıyan bir belediye ekibine ait. Tartışmak için fazla yorgunlar. Biri sana bir su paketi ve iki şerit arıtma tableti uzatıyor. “Ne oluyorsa limanda oluyor,” diye mırıldanıyor ve sis onu yeniden yutuyor.',
        },
        effect: { stats: { energy: -8 }, addItems: { waterPack: 1, purifyTabs: 2 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The voices move, and you follow, and then they are gone. You walk for hours in the white, past the same post box three times, before the fog thins enough to show you a street you recognise. You are miles from home and exhausted.',
            tr: 'Sesler yer değiştiriyor, sen takip ediyorsun, sonra kayboluyorlar. Beyazlığın içinde saatlerce yürüyor, aynı posta kutusunun önünden üç kez geçiyorsun; sonunda sis, tanıdığın bir sokağı gösterecek kadar inceliyor. Evden kilometrelerce uzaktasın ve bitkinsin.',
          },
          effect: { stats: { energy: -16, morale: -6 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'stay_in',
        text: { en: 'Stay inside and let the fog pass', tr: 'İçeride kal ve sisin geçmesini bekle' },
        outcome: {
          en: 'You wrap up by the window and watch the street dissolve and return. You mend a sock, sort your supplies, sleep in the afternoon. It is a wasted day, in a way. In another way it is the first one in weeks that asked nothing of you.',
          tr: 'Pencerenin yanında sarınıp sokağın eriyip geri gelişini izliyorsun. Bir çorap yamıyor, erzakını düzenliyor, öğleden sonra uyuyorsun. Bir bakıma boşa geçmiş bir gün. Başka bir bakıma, haftalardır senden hiçbir şey istemeyen ilk gün.',
        },
        effect: { stats: { energy: 10, morale: -2 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'wx_cold',
    category: 'weather',
    title: { en: 'The First Hard Frost', tr: 'İlk Sert Ayaz' },
    text: {
      en: 'The cold arrives without warning. By evening the puddles on the street have frozen into grey glass and your breath hangs in the air indoors. Your fingers ache. The radiators have been dead for a month, and the walls give back the chill like stone. Smoke rises from a few chimneys around the block where people are burning what they can. Out at the retail park, the camping store’s windows were boarded, not smashed. Tonight will be long.',
      tr: 'Soğuk habersiz geliyor. Akşama doğru sokaktaki su birikintileri gri cama dönmüş ve içeride nefesin havada asılı kalıyor. Parmakların sızlıyor. Kaloriferler bir aydır ölü, duvarlar soğuğu taş gibi geri veriyor. Mahallede birkaç bacadan, insanların yakabildikleri her şeyi yaktığı yerlerden duman yükseliyor. Alışveriş parkındaki kamp mağazasının camları kırılmamış, tahtayla kapatılmış. Bu gece uzun olacak.',
    },
    scene: 'cold_night',
    chapters: [2, 3, 4], minDay: 6, maxDay: 22, weight: 2,
    conditions: { weather: ['cold'] },
    choices: [
      {
        id: 'burn_furniture',
        text: { en: 'Break up a chair and a shelf for a fire', tr: 'Ateş için bir sandalyeyi ve bir rafı parçala' },
        outcome: {
          en: 'You build a small, careful fire in a metal bin by the open window and feed it your bookshelf one plank at a time. The room fills with warmth and a little smoke. It costs you furniture you will not get back, but your fingers stop aching.',
          tr: 'Açık pencerenin yanında metal bir kovada küçük, dikkatli bir ateş yakıp kitaplığını tahta tahta besliyorsun. Oda sıcaklıkla ve biraz dumanla doluyor. Geri alamayacağın eşyalara mal oluyor ama parmaklarının sızısı diniyor.',
        },
        effect: { stats: { health: 4, morale: 6, energy: 4 }, shelter: { condition: -10, comfort: -4 } },
        tags: ['rest'],
      },
      {
        id: 'camp_fire',
        text: { en: 'Walk to Lantern Camp and share their fire', tr: 'Fener Kampı’na yürü ve ateşlerini paylaş' },
        outcome: {
          en: 'The camp has dragged its braziers into a ring and everyone sleeps close, children in the middle. Marta hands you soup without asking for your token. Someone has a guitar with four strings. You sleep warm for the first time in days, shoulder to shoulder with strangers.',
          tr: 'Kamp mangallarını bir halka halinde dizmiş ve herkes birbirine yakın uyuyor, çocuklar ortada. Marta jetonunu sormadan sana çorba uzatıyor. Birinin dört telli bir gitarı var. Günlerdir ilk kez sıcak uyuyorsun, yabancılarla omuz omuza.',
        },
        effect: { stats: { morale: 12, food: 6, energy: 6 }, moveTo: 'camp', rel: { marta: 5 } },
        requires: { flags: ['camp_member'], notFlags: ['camp_banned'] },
        tags: ['trust', 'rest'],
      },
      {
        id: 'camping_store',
        text: { en: 'Break into the camping store before full dark', tr: 'Hava tamamen kararmadan kamp mağazasına gir' },
        outcome: {
          en: 'The boards come away easier than you feared. Inside, the racks are untouched: you take a pair of walking boots in your size and a foil emergency blanket, and you are home before the frost bites properly. You sleep in the boots.',
          tr: 'Tahtalar korktuğundan daha kolay sökülüyor. İçeride raflara dokunulmamış: kendi numarandan bir çift yürüyüş botu ve folyo bir acil durum battaniyesi alıyorsun, ayaz iyice ısırmadan evdesin. Botlarla uyuyorsun.',
        },
        effect: { stats: { energy: -12 }, addItems: { boots: 1, blanket: 1 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'Someone else had the same idea, and they got there first. The store is stripped and a frightened man with a crowbar tells you to leave. You walk home through the freezing dark with numb feet and nothing to show for it.',
            tr: 'Başka biri de aynı şeyi düşünmüş ve oraya senden önce varmış. Mağaza boşaltılmış ve elinde levye olan korkmuş bir adam gitmeni söylüyor. Uyuşmuş ayaklarla, eli boş, donduran karanlıkta eve yürüyorsun.',
          },
          effect: { stats: { energy: -14, health: -8, morale: -4 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'blanket_night',
        text: { en: 'Wrap yourself in your emergency blanket and endure', tr: 'Acil durum battaniyene sarın ve dayan' },
        outcome: {
          en: 'You layer every piece of clothing you own, crawl into the crinkling foil and pull the duvet over your head. It is loud, ridiculous and warm enough. You sleep in short pieces and wake to frost flowers on the inside of the glass.',
          tr: 'Sahip olduğun her giysiyi üst üste giyip hışırdayan folyonun içine giriyor, yorganı başına çekiyorsun. Gürültülü, gülünç ve yeterince sıcak. Kısa parçalar halinde uyuyor, camın iç yüzünde buz çiçekleriyle uyanıyorsun.',
        },
        effect: { stats: { energy: 6, morale: 2 } },
        requires: { items: ['blanket'] },
        tags: ['rest'],
      },
    ],
  },
];
