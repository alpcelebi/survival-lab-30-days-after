import type { GameEvent } from '../../models/types';


/** Desert island: story milestones (fixed days 1, 4, 8, 12, 16, 20) and main quest events. */
export const ISLAND_MAIN: GameEvent[] = [
  {
    id: 'isl_crash', scenario: 'island', category: 'main', fixedDay: 1,
    title: { en: 'Washed Ashore', tr: 'Kıyıya Vuranlar' },
    text: {
      en: 'Salt in your mouth, sun on your face. The fuselage lies broken on the sand like a beached whale, its tail section gone. Suitcases bob in the shallows. Somewhere down the beach a woman in a torn uniform is shouting names, and nobody is answering. Your head is pounding and your throat is dry. The tide is coming in.',
      tr: 'Ağzında tuz, yüzünde güneş. Uçak gövdesi karaya vurmuş bir balina gibi kumda kırık yatıyor, kuyruk kısmı yok. Sığ suda valizler sallanıyor. Kumsalın ilerisinde yırtık üniformalı bir kadın isimler bağırıyor ve kimse cevap vermiyor. Başın zonkluyor, boğazın kupkuru. Gelgit yükseliyor.',
    },
    scene: 'island_beach', chapters: [1], minDay: 1, maxDay: 1, weight: 1, location: 'crashBeach',
    characters: ['leyla'],
    choices: [
      {
        id: 'wreck', text: { en: 'Search the fuselage before the tide takes it', tr: 'Gelgit almadan önce gövdeyi ara' },
        outcome: {
          en: 'You squeeze through a split in the hull. Overhead bins have burst open: you pull out bottled water, a first-aid kit and a tray of airline meals still sealed in foil. Water is already lapping at your ankles when you crawl out.',
          tr: 'Gövdedeki bir yarıktan içeri sıkışıyorsun. Bagaj dolapları patlamış: şişe suları, bir ilk yardım çantası ve hâlâ folyoya sarılı bir tepsi uçak yemeği çıkarıyorsun. Dışarı süründüğünde su çoktan ayak bileklerine vuruyor.',
        },
        effect: { stats: { energy: -10 }, addItems: { waterBottle: 2, cannedFood: 1, firstAid: 1 } },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'A loose seat frame swings down and opens a gash on your arm. You grab one bottle of water and get out before the hull shifts again.',
            tr: 'Gevşek bir koltuk iskeleti aşağı savruluyor ve kolunda bir yarık açıyor. Gövde yeniden kaymadan önce bir şişe su kapıp dışarı çıkıyorsun.',
          },
          effect: { stats: { energy: -10, health: -10 }, addItems: { waterBottle: 1 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'help_leyla', text: { en: 'Run to help the woman in uniform', tr: 'Üniformalı kadına yardıma koş' },
        outcome: {
          en: 'Her name is Leyla, a flight attendant. Together you drag an unconscious passenger out of the surf and lay him in the shade. She grips your hand hard. “We are not alone,” she says. “That matters. Remember that.”',
          tr: 'Adı Leyla, bir kabin memuru. Birlikte baygın bir yolcuyu dalgaların arasından çekip gölgeye yatırıyorsunuz. Elini sıkıca kavrıyor. “Yalnız değiliz,” diyor. “Bu önemli. Bunu unutma.”',
        },
        effect: { stats: { energy: -6, morale: 8 }, rel: { leyla: 25 }, charState: { leyla: 'ally' }, helped: ['leyla'], setFlags: ['leyla_ally'] },
        tags: ['help', 'trust'],
      },
      {
        id: 'high_ground', text: { en: 'Climb the dunes and look around', tr: 'Kum tepelerine tırman ve etrafa bak' },
        outcome: {
          en: 'From the top of the dunes you see it all: a green island ringed by reef, a jungle-covered hill in the middle, cliffs to the west and a rusting metal roof on the northern hill. No town, no boats. Just you.',
          tr: 'Kum tepelerinin üstünden her şeyi görüyorsun: resiflerle çevrili yeşil bir ada, ortada ormanla kaplı bir tepe, batıda kayalıklar ve kuzey tepesinde paslı metal bir çatı. Kasaba yok, tekne yok. Sadece sen.',
        },
        effect: { stats: { energy: -5, morale: -2 }, discover: ['jungle', 'cliffs', 'researchHut'], learn: { en: 'There is a metal-roofed building on the northern hill.', tr: 'Kuzey tepesinde metal çatılı bir yapı var.' } },
        tags: ['explore', 'safe'],
      },
    ],
  },
  {
    id: 'isl_tomas', scenario: 'island', category: 'main', fixedDay: 4,
    title: { en: 'The Man with the Suitcase', tr: 'Valizli Adam' },
    text: {
      en: 'A man in an expensive, ruined shirt has set up camp at the far end of the beach, sitting on a hard-shell suitcase. You saw him carry it out of the cockpit section. He introduces himself as Tomas, smiles too widely, and says the case is “personal effects”. Something inside it rattles like flare cartridges.',
      tr: 'Pahalı ama mahvolmuş bir gömlek giymiş bir adam kumsalın öbür ucunda kamp kurmuş, sert kabuklu bir valizin üstünde oturuyor. Onu kokpit bölümünden taşırken görmüştün. Kendini Tomas diye tanıtıyor, fazla geniş gülümsüyor ve valizde “kişisel eşyalar” olduğunu söylüyor. İçinde fişek kartuşu gibi bir şey tıkırdıyor.',
    },
    scene: 'island_beach', chapters: [1], minDay: 4, maxDay: 4, weight: 1, location: 'crashBeach',
    characters: ['tomas'],
    choices: [
      {
        id: 'share', text: { en: 'Offer to pool everything you both have', tr: 'İkinizin her şeyini ortaklaşa kullanmayı teklif et' },
        outcome: {
          en: 'Tomas hesitates, then opens the case a crack: biscuits, a lighter, rope. He keeps a hand over the rest. “Trust is earned,” he says. Still, you eat together that night, and he laughs at one of Leyla’s jokes.',
          tr: 'Tomas tereddüt ediyor, sonra valizi biraz aralıyor: bisküviler, bir çakmak, halat. Elini geri kalanların üstünde tutuyor. “Güven kazanılır,” diyor. Yine de o gece birlikte yemek yiyorsunuz ve Leyla’nın bir esprisine gülüyor.',
        },
        effect: { stats: { morale: 4 }, addItems: { rope: 1, energyBar: 1 }, rel: { tomas: 15 }, trust: { tomas: 10 }, setFlags: ['tomas_truce', 'fire_known'], learn: { en: 'Tomas has a lighter: you can make fire.', tr: 'Tomas’ın bir çakmağı var: ateş yakabilirsin.' } },
        tags: ['trust', 'help'],
      },
      {
        id: 'demand', text: { en: 'Demand he open the case. Those supplies belong to everyone', tr: 'Valizi açmasını iste. O malzemeler herkesindir' },
        outcome: {
          en: 'You stand over him until he flips the latches. Inside: a flare gun, rope, biscuits, a lighter. You take the flare gun “for the group”. He doesn’t argue. He just watches you with flat, cold eyes.',
          tr: 'Mandalları açana kadar başında dikiliyorsun. İçinde: bir işaret fişeği tabancası, halat, bisküviler, bir çakmak. Tabancayı “grup için” alıyorsun. Tartışmıyor. Sadece sana donuk, soğuk gözlerle bakıyor.',
        },
        effect: { addItems: { flareGun: 1 }, rel: { tomas: -30 }, charState: { tomas: 'estranged' }, setFlags: ['tomas_grudge', 'fire_known'], schedule: [{ eventId: 'isl_tomas_revenge', inDays: 4 }] },
        tags: ['selfish', 'risky'],
      },
      {
        id: 'leave', text: { en: 'Leave him alone. You have your own problems', tr: 'Onu rahat bırak. Kendi derdin yeter' },
        outcome: {
          en: 'You walk away. Tomas calls after you that you will be back. Maybe he is right, but for now you would rather not owe him anything.',
          tr: 'Uzaklaşıyorsun. Tomas arkandan geri döneceğini söylüyor. Belki haklıdır ama şimdilik ona borçlu olmamayı tercih ediyorsun.',
        },
        effect: { stats: { morale: -2 }, charState: { tomas: 'met' } },
        tags: ['independent', 'safe'],
      },
    ],
  },
  {
    id: 'isl_hut_found', scenario: 'island', category: 'main', fixedDay: 8,
    title: { en: 'The Weather Station', tr: 'Hava İstasyonu' },
    text: {
      en: 'You finally reach the metal roof on the northern hill: a rusting research hut, its door hanging from one hinge. Inside are mouldy logbooks, a cot, a rain gauge, and on the desk a long-range radio with its back panel open. A component is missing from the board, the size of a matchbox. Through the window you can see the whole south shore.',
      tr: 'Sonunda kuzey tepesindeki metal çatıya ulaşıyorsun: paslanan bir araştırma kulübesi, kapısı tek menteşeden sarkıyor. İçeride küflü kayıt defterleri, bir portatif yatak, bir yağmur ölçer ve masada arka kapağı açık uzun menzilli bir telsiz var. Devre kartından kibrit kutusu büyüklüğünde bir parça eksik. Pencereden bütün güney kıyısını görebiliyorsun.',
    },
    scene: 'island_hut', chapters: [2], minDay: 8, maxDay: 8, weight: 1, location: 'researchHut',
    choices: [
      {
        id: 'study', text: { en: 'Study the radio and the logbooks', tr: 'Telsizi ve kayıt defterlerini incele' },
        outcome: {
          en: 'The logs mention a supply drop by plane every few weeks and a part number for the radio’s transmitter module. Similar modules are fitted in aircraft cockpits. The sunken nose of your plane lies in the lagoon.',
          tr: 'Kayıtlar birkaç haftada bir uçakla yapılan ikmal atışlarından ve telsizin verici modülünün parça numarasından bahsediyor. Benzer modüller uçak kokpitlerinde de var. Uçağının batık burnu lagünde yatıyor.',
        },
        effect: { stats: { energy: -4, morale: 6 }, setFlags: ['radio_quest'], discover: ['reef'], learn: { en: 'The hut radio needs a transmitter module, like the ones in a cockpit.', tr: 'Kulübe telsizinin bir verici modüle ihtiyacı var; kokpittekiler gibi.' } },
        tags: ['goal', 'explore'],
      },
      {
        id: 'scavenge', text: { en: 'Strip the hut for supplies', tr: 'Kulübedeki malzemeleri topla' },
        outcome: {
          en: 'You find a tin of crackers, purification tablets and a still-working flashlight in a drawer. Before you leave you notice the radio and remember the missing part. Maybe later.',
          tr: 'Bir çekmecede bir kutu kraker, arıtma tabletleri ve hâlâ çalışan bir el feneri buluyorsun. Çıkmadan önce telsizi ve eksik parçayı fark ediyorsun. Belki sonra.',
        },
        effect: { stats: { energy: -6 }, addItems: { cannedFood: 1, purifyTabs: 2, flashlight: 1 }, setFlags: ['radio_quest'] },
        tags: ['explore'],
      },
      {
        id: 'move_in', text: { en: 'Make the hut your lookout and rest here', tr: 'Kulübeyi gözcü yerin yap ve burada dinlen' },
        outcome: {
          en: 'You sweep out the leaves and sleep on a real cot for the first time since the crash. The rain gauge is full; you drink it. Before dawn, you notice the radio’s empty slot and file it away.',
          tr: 'Yaprakları süpürüyor ve kazadan beri ilk kez gerçek bir yatakta uyuyorsun. Yağmur ölçer dolu; içiyorsun. Şafaktan önce telsizin boş yuvasını fark edip aklının bir köşesine yazıyorsun.',
        },
        effect: { stats: { energy: 10, water: 8, morale: 4 }, setFlags: ['radio_quest'] },
        tags: ['rest', 'safe'],
      },
    ],
  },
  {
    id: 'isl_storm_main', scenario: 'island', category: 'main', fixedDay: 12,
    title: { en: 'The Sky Turns Green', tr: 'Gökyüzü Yeşile Dönüyor' },
    text: {
      en: 'By noon the birds have gone silent and the sky has turned a sick yellow-green. The sea pulls back from the beach, further than you have ever seen it. Leyla grabs your arm: “That is a cyclone. We have maybe four hours.” Everything you have built is on the beach.',
      tr: 'Öğleye doğru kuşlar susuyor ve gökyüzü hastalıklı bir sarı-yeşile dönüyor. Deniz kumsaldan geri çekiliyor, hiç görmediğin kadar uzağa. Leyla kolunu yakalıyor: “Bu bir kasırga. Belki dört saatimiz var.” Kurduğun her şey kumsalda.',
    },
    scene: 'island_beach', chapters: [3], minDay: 12, maxDay: 12, weight: 1,
    choices: [
      {
        id: 'cave', text: { en: 'Carry everything to the sea cave', tr: 'Her şeyi deniz mağarasına taşı' },
        outcome: {
          en: 'You make four trips through rising wind. When the storm hits, you are deep in the cave with your supplies, listening to the island being torn apart outside. In the morning your beach camp is gone, but you are not.',
          tr: 'Yükselen rüzgârın içinden dört kez gidip geliyorsun. Fırtına vurduğunda erzakınla mağaranın derinliklerindesin ve dışarıda adanın parçalanmasını dinliyorsun. Sabah kumsal kampın yok olmuş ama sen buradasın.',
        },
        effect: { stats: { energy: -14, morale: 4 }, setShelter: 'cave', weather: 'storm' },
        requires: { flags: ['shelter_unlocked_cave'] },
        tags: ['safe', 'goal'],
      },
      {
        id: 'brace', text: { en: 'Lash everything down and ride it out in camp', tr: 'Her şeyi bağla ve fırtınayı kampta atlat' },
        outcome: {
          en: 'You tie down every line and dig in. The night is a roaring black hell of wind and rain. By morning half your roof is gone and you are bruised all over, but the core of the camp held.',
          tr: 'Her ipi bağlıyor ve yere kapanıyorsun. Gece, rüzgârın ve yağmurun kükreyen kara bir cehennemi. Sabaha çatının yarısı gitmiş, her yerin morarmış ama kampın çekirdeği dayanmış.',
        },
        effect: { stats: { energy: -10, health: -8, morale: -4 }, shelter: { condition: -25 }, weather: 'storm' },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'A palm trunk smashes through the camp at midnight. You crawl out of the wreckage with a cracked rib and watch the sea carry your supplies away.',
            tr: 'Gece yarısı bir palmiye gövdesi kampın içinden geçiyor. Kırık bir kaburgayla enkazdan sürünerek çıkıyor ve denizin erzakını alıp götürmesini izliyorsun.',
          },
          effect: { stats: { energy: -12, health: -18, morale: -8 }, shelter: { condition: -40 }, removeItems: { cannedFood: 1, waterBottle: 1, coconut: 2 }, weather: 'storm' },
        },
        tags: ['risky'],
      },
      {
        id: 'hut', text: { en: 'Run for the research hut on the hill', tr: 'Tepedeki araştırma kulübesine koş' },
        outcome: {
          en: 'You reach the hut as the first rain bands hit. The metal roof screams all night but holds. You only had time to grab what you could carry.',
          tr: 'İlk yağmur bantları vururken kulübeye ulaşıyorsun. Metal çatı bütün gece çığlık atıyor ama dayanıyor. Ancak taşıyabildiğini kapmaya vaktin oldu.',
        },
        effect: { stats: { energy: -12, morale: -2 }, moveTo: 'researchHut', shelter: { condition: -10 }, weather: 'storm' },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_ship', scenario: 'island', category: 'main', fixedDay: 16,
    title: { en: 'A Ship!', tr: 'Bir Gemi!' },
    text: {
      en: 'Leyla is screaming your name from the beach. On the horizon, a grey shape: a cargo ship, moving slowly west. It is far, maybe ten kilometres. It will be out of sight within the hour. Your heart is beating so hard it hurts.',
      tr: 'Leyla kumsaldan adını haykırıyor. Ufukta gri bir şekil var: yavaşça batıya ilerleyen bir yük gemisi. Uzakta, belki on kilometre. Bir saat içinde gözden kaybolacak. Kalbin o kadar hızlı atıyor ki acıyor.',
    },
    scene: 'island_cliffs', chapters: [4], minDay: 16, maxDay: 16, weight: 1, location: 'cliffs',
    choices: [
      {
        id: 'flare', text: { en: 'Fire the flare gun', tr: 'İşaret fişeğini ateşle' },
        outcome: {
          en: 'The flare arcs red into the sky and hangs there, burning. A minute later the ship’s horn sounds twice across the water. It doesn’t turn, but it saw you. Someone out there now knows this island is not empty.',
          tr: 'Fişek kırmızı bir yay çizerek gökyüzüne yükseliyor ve orada yanarak asılı kalıyor. Bir dakika sonra geminin düdüğü suyun üstünde iki kez çalıyor. Dönmüyor ama seni gördü. Artık dışarıda biri bu adanın boş olmadığını biliyor.',
        },
        effect: { stats: { morale: 15 }, setFlags: ['ship_seen'], learn: { en: 'A passing ship saw your flare and sounded its horn.', tr: 'Geçen bir gemi fişeğini gördü ve düdüğünü çaldı.' } },
        requires: { items: ['flareGun'] },
        tags: ['goal'],
      },
      {
        id: 'fire', text: { en: 'Light the signal fire on the cliffs', tr: 'Kayalıklardaki işaret ateşini yak' },
        outcome: {
          en: 'You throw green leaves on the pyre and a thick column of smoke rises. You wait. The ship’s course bends, just a little, then a light blinks from the bridge. They saw you.',
          tr: 'Odun yığınına yeşil yapraklar atıyorsun ve kalın bir duman sütunu yükseliyor. Bekliyorsun. Geminin rotası biraz, çok az bükülüyor, sonra köprü üstünden bir ışık yanıp sönüyor. Seni gördüler.',
        },
        effect: { stats: { morale: 12, energy: -6 }, setFlags: ['ship_seen'] },
        requires: { flags: ['signal_fire'] },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The wood is damp and the smoke comes too late. You watch the grey shape slide behind the horizon. Leyla doesn’t speak for the rest of the day.',
            tr: 'Odunlar nemli ve duman çok geç yükseliyor. Gri şeklin ufkun ardına kaymasını izliyorsun. Leyla günün geri kalanında hiç konuşmuyor.',
          },
          effect: { stats: { morale: -12, energy: -6 } },
        },
        tags: ['goal', 'risky'],
      },
      {
        id: 'wave', text: { en: 'Wave a shirt and shout until your voice breaks', tr: 'Bir gömlek salla ve sesin kısılana kadar bağır' },
        outcome: {
          en: 'You wave and scream until your throat is raw. The ship doesn’t change course. When it is gone you sit on the rocks for a long time. Next time, you tell yourself, you will be ready.',
          tr: 'Boğazın tahriş olana kadar el sallıyor ve bağırıyorsun. Gemi rotasını değiştirmiyor. Gittiğinde uzun süre kayaların üstünde oturuyorsun. Bir dahaki sefere hazır olacağım, diyorsun kendine.',
        },
        effect: { stats: { morale: -10, energy: -4, water: -4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_final', scenario: 'island', category: 'main', fixedDay: 20,
    title: { en: 'Day Twenty', tr: 'Yirminci Gün' },
    text: {
      en: 'The search window you have been counting toward has arrived. Today, if anyone is going to find you, they will. Leyla stands beside you at dawn. Behind you is everything you built; in front of you, the empty sea. You get one chance to choose how this ends.',
      tr: 'Saydığın arama penceresi geldi. Bugün biri seni bulacaksa, bulacak. Şafakta Leyla yanında duruyor. Arkanda kurduğun her şey, önünde boş deniz. Bunun nasıl biteceğini seçmek için tek bir şansın var.',
    },
    scene: 'island_cliffs', chapters: [5], minDay: 20, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'signal', text: { en: 'Light the great signal fire and keep it burning all day', tr: 'Büyük işaret ateşini yak ve bütün gün yanık tut' },
        outcome: {
          en: 'You light the pyre at first light and feed it for hours. Smoke towers over the island. You do not take your eyes off the horizon.',
          tr: 'Odun yığınını ilk ışıkla yakıyor ve saatlerce besliyorsun. Duman adanın üstünde bir kule gibi yükseliyor. Gözlerini ufuktan ayırmıyorsun.',
        },
        effect: { setFlags: ['final_isl_signal'], stats: { energy: -10 } },
        requires: { flags: ['signal_fire'] },
        tags: ['goal'],
      },
      {
        id: 'raft', text: { en: 'Launch the raft and sail for the shipping lane', tr: 'Salı denize indir ve gemi rotasına doğru yelken aç' },
        outcome: {
          en: 'You drag the raft into the surf at dawn and push out past the reef. The island shrinks behind you.',
          tr: 'Şafakta salı dalgalara sürükleyip resifin ötesine itiyorsun. Ada arkanda küçülüyor.',
        },
        effect: { setFlags: ['final_isl_raft'], stats: { energy: -12 } },
        requires: { flags: ['raft_built'] },
        tags: ['risky', 'goal'],
      },
      {
        id: 'wait', text: { en: 'Stay in camp, conserve your strength, and wait', tr: 'Kampta kal, gücünü koru ve bekle' },
        outcome: {
          en: 'You decide the island has kept you alive this long. You will not gamble now. You sit in the shade and wait for whatever comes.',
          tr: 'Adanın seni bu zamana kadar hayatta tuttuğuna karar veriyorsun. Şimdi kumar oynamayacaksın. Gölgeye oturup ne gelirse gelsin bekliyorsun.',
        },
        effect: { setFlags: ['final_isl_wait'], stats: { morale: 2 } },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ main quest (random, condition driven)
  {
    id: 'isl_fire', scenario: 'island', category: 'main',
    title: { en: 'Fire', tr: 'Ateş' },
    text: {
      en: 'The nights are colder than you expected, and raw fish is making you sick. You need fire. You have dry coconut husk, a bow you could make from a shoelace, and the lens from a pair of broken glasses you found in the sand.',
      tr: 'Geceler beklediğinden soğuk ve çiğ balık midene dokunuyor. Ateşe ihtiyacın var. Elinde kuru hindistancevizi lifi, bir ayakkabı bağcığından yapabileceğin bir yay ve kumda bulduğun kırık bir gözlüğün camı var.',
    },
    scene: 'island_beach', chapters: [1, 2, 3], minDay: 2, maxDay: 12, weight: 5,
    conditions: { notFlags: ['fire_known'] },
    choices: [
      {
        id: 'lens', text: { en: 'Focus the sun through the lens', tr: 'Güneşi camla odakla' },
        outcome: {
          en: 'It takes an hour of patience and a burnt thumb, but a thread of smoke rises, then a tiny orange tongue. You cup it like something alive. Tonight you eat cooked food.',
          tr: 'Bir saatlik sabır ve yanmış bir başparmak gerekiyor ama ince bir duman yükseliyor, sonra minicik turuncu bir alev. Onu canlı bir şeymiş gibi avuçluyorsun. Bu gece pişmiş yemek yiyeceksin.',
        },
        effect: { stats: { energy: -6, morale: 12 }, setFlags: ['fire_known'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'Clouds roll in every time you get close. By evening you have nothing but a headache and a burnt thumb.',
            tr: 'Her yaklaştığında bulutlar geliyor. Akşama elinde baş ağrısı ve yanık bir başparmaktan başka bir şey yok.',
          },
          effect: { stats: { energy: -6, morale: -4 } },
        },
        tags: ['goal'],
      },
      {
        id: 'bow', text: { en: 'Build a bow drill and work it until it smokes', tr: 'Bir yay matkabı yap ve duman çıkana kadar çevir' },
        outcome: {
          en: 'Your palms blister and your arms burn, but the ember finally glows. The fire you build that night feels like the first thing on this island that belongs to you.',
          tr: 'Avuçların su topluyor, kolların yanıyor ama sonunda köz parlıyor. O gece yaktığın ateş bu adada sana ait olan ilk şey gibi geliyor.',
        },
        effect: { stats: { energy: -14, morale: 10 }, setFlags: ['fire_known'] },
        tags: ['goal'],
      },
      {
        id: 'ask_tomas', text: { en: 'Ask Tomas for his lighter', tr: 'Tomas’tan çakmağını iste' },
        outcome: {
          en: 'Tomas lights your fire himself and keeps the lighter. “You owe me,” he says lightly. You know he means it.',
          tr: 'Tomas ateşini kendisi yakıyor ve çakmağı saklıyor. “Bana borçlusun,” diyor hafifçe. Ciddi olduğunu biliyorsun.',
        },
        effect: { stats: { morale: 6 }, setFlags: ['fire_known', 'owe_tomas'], rel: { tomas: 5 } },
        visibleIf: { charStates: { tomas: ['met', 'ally', 'companion'] } },
        tags: ['trust'],
      },
    ],
  },
  {
    id: 'isl_signal_build', scenario: 'island', category: 'main',
    title: { en: 'A Pyre on the Cliffs', tr: 'Kayalıklarda Bir Ateş Yığını' },
    text: {
      en: 'The lookout cliffs are the highest point on the island. A fire there would be visible for twenty kilometres; green leaves would make smoke visible for even more. Building it means hauling driftwood up a goat path in the heat, again and again.',
      tr: 'Gözcü kayalıkları adanın en yüksek noktası. Orada yakılacak bir ateş yirmi kilometreden görünür; yeşil yapraklar dumanı daha da uzaktan görünür kılar. Onu kurmak, sıcağın altında bir keçi patikasından tekrar tekrar deniz odunu taşımak demek.',
    },
    scene: 'island_cliffs', chapters: [2, 3, 4], minDay: 5, maxDay: 18, weight: 6, location: 'cliffs',
    conditions: { flags: ['fire_known'], notFlags: ['signal_fire'] },
    choices: [
      {
        id: 'build', text: { en: 'Spend the day building the pyre', tr: 'Günü ateş yığınını kurarak geçir' },
        outcome: {
          en: 'By sunset a tower of driftwood and palm stands on the cliff, covered with a tarp of plane seat fabric to keep it dry. One spark and the whole sea will know you are here.',
          tr: 'Gün batımına kadar kayalığın üstünde deniz odunu ve palmiyeden bir kule yükseliyor; kuru kalsın diye uçak koltuğu kumaşından bir örtüyle kaplı. Tek bir kıvılcım ve bütün deniz burada olduğunu bilecek.',
        },
        effect: { stats: { energy: -18, water: -6, morale: 10 }, setFlags: ['signal_fire'] },
        tags: ['goal'],
      },
      {
        id: 'with_leyla', text: { en: 'Build it together with Leyla', tr: 'Leyla ile birlikte kur' },
        outcome: {
          en: 'With two of you, it goes twice as fast. Leyla sings old cabin announcements while you work. When it’s done you both sit on the edge and watch the sun go down over your future rescue.',
          tr: 'İki kişiyle iki kat hızlı oluyor. Siz çalışırken Leyla eski kabin anonslarını şarkı gibi söylüyor. Bittiğinde ikiniz de kenara oturup gelecekteki kurtuluşunuzun üstüne batan güneşi izliyorsunuz.',
        },
        effect: { stats: { energy: -10, morale: 14 }, setFlags: ['signal_fire'], rel: { leyla: 10 } },
        requires: { charStates: { leyla: ['ally', 'companion'] } },
        tags: ['goal', 'trust'],
      },
      {
        id: 'later', text: { en: 'It is too hot. Rest and do it another day', tr: 'Çok sıcak. Dinlen ve başka bir gün yap' },
        outcome: {
          en: 'You lie in the shade at the foot of the cliffs and watch the horizon. Empty. You promise yourself you will build it soon.',
          tr: 'Kayalıkların dibinde gölgeye uzanıp ufku izliyorsun. Bomboş. Yakında kuracağına dair kendine söz veriyorsun.',
        },
        effect: { stats: { energy: 8 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'isl_cockpit', scenario: 'island', category: 'main',
    title: { en: 'The Sunken Cockpit', tr: 'Batık Kokpit' },
    text: {
      en: 'At low tide you can see it from the reef: the nose of the plane, three metres down, windows dark. Inside are radios, flares, maybe the emergency locator. The water around it is clear, and once, briefly, a grey shadow slides past.',
      tr: 'Gelgit çekildiğinde resiften görebiliyorsun: uçağın burnu, üç metre derinde, camları karanlık. İçeride telsizler, işaret fişekleri, belki acil durum vericisi var. Etrafındaki su berrak ve bir kez, kısa bir an, gri bir gölge yanından süzülüyor.',
    },
    scene: 'island_reef', chapters: [2, 3, 4], minDay: 6, maxDay: 18, weight: 5, location: 'reef',
    conditions: { flags: ['radio_quest'], notItems: ['radioPart'], notFlags: ['radio_fixed'] },
    choices: [
      {
        id: 'dive', text: { en: 'Dive into the cockpit', tr: 'Kokpite dal' },
        outcome: {
          en: 'Lungs burning, you pry open the avionics panel. On your third dive the transmitter module comes free in your hand, and in a side pocket you find a sealed flare kit. You surface laughing and coughing.',
          tr: 'Ciğerlerin yanarken aviyonik paneli zorla açıyorsun. Üçüncü dalışında verici modül elinde kalıyor ve yan bir cepte kapalı bir işaret fişeği seti buluyorsun. Gülerek ve öksürerek yüzeye çıkıyorsun.',
        },
        effect: { stats: { energy: -16 }, addItems: { radioPart: 1, flareGun: 1 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'Your shirt snags on torn metal and for ten terrible seconds you can’t get free. You tear loose and burst to the surface, bleeding from the shoulder, with nothing but the module.',
            tr: 'Gömleğin yırtık metale takılıyor ve korkunç on saniye boyunca kurtulamıyorsun. Kendini koparıp omzun kanayarak yüzeye fırlıyorsun; elinde sadece modül var.',
          },
          effect: { stats: { energy: -18, health: -14 }, addItems: { radioPart: 1 } },
        },
        tags: ['risky', 'goal'],
      },
      {
        id: 'rope_dive', text: { en: 'Tie a rope to the reef as a lifeline and dive carefully', tr: 'Resife can halatı bağla ve dikkatlice dal' },
        outcome: {
          en: 'The rope lets you pull yourself down and back up without wasting breath. It takes all afternoon, but you come back with the transmitter module and the cockpit flare gun.',
          tr: 'Halat, nefesini boşa harcamadan aşağı inip yukarı çıkmanı sağlıyor. Bütün öğleden sonrayı alıyor ama verici modül ve kokpitteki işaret tabancasıyla dönüyorsun.',
        },
        effect: { stats: { energy: -14 }, addItems: { radioPart: 1, flareGun: 1 } },
        requires: { items: ['rope'] },
        tags: ['goal', 'safe'],
      },
      {
        id: 'not_today', text: { en: 'That shadow was too big. Not today', tr: 'O gölge çok büyüktü. Bugün değil' },
        outcome: {
          en: 'You sit on the reef until the tide comes back and covers the cockpit again. The shadow doesn’t return. Neither does your courage, for now.',
          tr: 'Gelgit geri gelip kokpiti yeniden örtene kadar resifin üstünde oturuyorsun. Gölge geri dönmüyor. Cesaretin de şimdilik dönmüyor.',
        },
        effect: { stats: { morale: -3, energy: 4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_radio_fix', scenario: 'island', category: 'main',
    title: { en: 'Mayday', tr: 'İmdat' },
    text: {
      en: 'You set the transmitter module on the hut’s desk next to the open radio. The pins look right. The battery bank on the roof is half dead but the solar panel still trickles power. If this works, someone, somewhere, will hear you.',
      tr: 'Verici modülü kulübenin masasına, açık telsizin yanına koyuyorsun. Pimler doğru görünüyor. Çatıdaki akü grubu yarı ölü ama güneş paneli hâlâ biraz güç sızdırıyor. Bu işe yararsa, bir yerlerde biri seni duyacak.',
    },
    scene: 'island_hut', chapters: [2, 3, 4, 5], minDay: 7, maxDay: 19, weight: 9, location: 'researchHut',
    conditions: { flags: ['radio_quest'], items: ['radioPart'], notFlags: ['radio_fixed'] },
    choices: [
      {
        id: 'fix_tools', text: { en: 'Fit the module carefully with your multitool', tr: 'Modülü çok amaçlı aletinle dikkatlice yerleştir' },
        outcome: {
          en: 'The radio crackles, hums, then a voice: “…station seven, say again…” You say it again. And again. A fishing authority dispatcher takes your coordinates and promises to relay them. You have to sit down.',
          tr: 'Telsiz cızırdıyor, uğulduyor, sonra bir ses: “…yedi numaralı istasyon, tekrar edin…” Tekrar ediyorsun. Ve tekrar. Bir balıkçılık idaresi operatörü koordinatlarını alıyor ve iletmeye söz veriyor. Oturman gerekiyor.',
        },
        effect: { stats: { morale: 20, energy: -4 }, setFlags: ['radio_fixed'], removeItems: { radioPart: 1 }, learn: { en: 'Your mayday reached the mainland. They know where you are.', tr: 'İmdat çağrın anakaraya ulaştı. Nerede olduğunu biliyorlar.' } },
        requires: { items: ['multitool'] },
        tags: ['goal'],
      },
      {
        id: 'fix_hands', text: { en: 'Jam it in by hand and hope', tr: 'Elle yerine sıkıştır ve umut et' },
        outcome: {
          en: 'You bend the pins with your fingernails and force it in. Static. Then, faintly, a voice repeating your coordinates back to you. It cuts out, but they heard. They heard.',
          tr: 'Pimleri tırnaklarınla büküp zorla yerleştiriyorsun. Parazit. Sonra, belli belirsiz, koordinatlarını sana geri tekrarlayan bir ses. Kesiliyor ama duydular. Duydular.',
        },
        effect: { stats: { morale: 18, energy: -4 }, setFlags: ['radio_fixed'], removeItems: { radioPart: 1 } },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'A spark, a smell of burning plastic, and the module goes dark. You have broken a pin. Maybe it can be straightened, with time.',
            tr: 'Bir kıvılcım, yanık plastik kokusu ve modül sönüyor. Bir pimi kırdın. Belki zamanla düzeltilebilir.',
          },
          effect: { stats: { morale: -10, energy: -4 } },
        },
        tags: ['risky', 'goal'],
      },
      {
        id: 'leyla_fix', text: { en: 'Let Leyla do it. She knows aircraft radios', tr: 'Leyla yapsın. Uçak telsizlerini biliyor' },
        outcome: {
          en: 'Leyla’s hands are steady. “Cabin crew training,” she says, and grins. Ten minutes later she is calmly reading your coordinates to a coast guard station four hundred kilometres away.',
          tr: 'Leyla’nın elleri titremiyor. “Kabin ekibi eğitimi,” diyor ve sırıtıyor. On dakika sonra koordinatlarınızı dört yüz kilometre ötedeki bir sahil güvenlik istasyonuna sakin sakin okuyor.',
        },
        effect: { stats: { morale: 20 }, setFlags: ['radio_fixed'], removeItems: { radioPart: 1 }, rel: { leyla: 10 } },
        requires: { charStates: { leyla: ['ally', 'companion'] } },
        tags: ['goal', 'trust'],
      },
    ],
  },
  {
    id: 'isl_raft_plan', scenario: 'island', category: 'main',
    title: { en: 'The Raft', tr: 'Sal' },
    text: {
      en: 'Leyla draws in the sand with a stick: the island, the reef, and a line west. “Shipping lanes,” she says. “Two days out, maybe three. If no one comes for us, we go to them.” It would mean cutting logs, lashing them, and finding something to catch the wind.',
      tr: 'Leyla bir sopayla kuma çiziyor: ada, resif ve batıya giden bir çizgi. “Gemi rotaları,” diyor. “İki gün açıkta, belki üç. Bizi almaya kimse gelmezse, biz onlara gideriz.” Bu, kütük kesmek, onları bağlamak ve rüzgârı yakalayacak bir şey bulmak demek.',
    },
    scene: 'island_beach', chapters: [2, 3, 4], minDay: 5, maxDay: 16, weight: 4,
    conditions: { notFlags: ['raft_plan'] },
    choices: [
      {
        id: 'start', text: { en: 'Start cutting logs today', tr: 'Bugün kütük kesmeye başla' },
        outcome: {
          en: 'You drag the first bamboo trunks down to the beach. Your hands blister, but the frame starts to take shape. You will need rope to bind it and a sail to move it.',
          tr: 'İlk bambu gövdelerini kumsala sürüklüyorsun. Ellerin su topluyor ama iskelet şekillenmeye başlıyor. Onu bağlamak için halata, hareket ettirmek için bir yelkene ihtiyacın olacak.',
        },
        effect: { stats: { energy: -14 }, setFlags: ['raft_plan'] },
        tags: ['goal'],
      },
      {
        id: 'skeptic', text: { en: 'Tell her it is too dangerous', tr: 'Ona bunun çok tehlikeli olduğunu söyle' },
        outcome: {
          en: '“Staying is dangerous too,” Leyla says quietly. She doesn’t push, but she keeps the drawing. The idea stays with you.',
          tr: '“Kalmak da tehlikeli,” diyor Leyla sessizce. Üstelemiyor ama çizimi saklıyor. Fikir aklından çıkmıyor.',
        },
        effect: { stats: { morale: -2 }, setFlags: ['raft_plan'], rel: { leyla: -3 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_raft_sail', scenario: 'island', category: 'exploration',
    title: { en: 'Fabric from the Fuselage', tr: 'Gövdeden Kumaş' },
    text: {
      en: 'The emergency slide from the rear door is still wedged in the fuselage, a long sheet of tough yellow fabric. Cut and stitched with fishing line, it could be a sail. Getting it out means climbing into the tilted, unstable cabin.',
      tr: 'Arka kapının acil durum kaydırağı hâlâ gövdeye sıkışmış duruyor; uzun, sağlam sarı bir kumaş. Kesilip balık misinasıyla dikilirse yelken olabilir. Onu çıkarmak, yan yatmış, sallantılı kabine tırmanmak demek.',
    },
    scene: 'island_fuselage', chapters: [2, 3, 4, 5], minDay: 6, maxDay: 19, weight: 5, location: 'crashBeach',
    conditions: { flags: ['raft_plan'], notFlags: ['raft_sail'] },
    choices: [
      {
        id: 'cut', text: { en: 'Climb in and cut the slide free', tr: 'İçeri tırman ve kaydırağı kesip çıkar' },
        outcome: {
          en: 'The cabin groans as you work, but the slide comes loose in one long piece. Spread on the sand it looks enormous, and perfect.',
          tr: 'Sen çalışırken kabin inliyor ama kaydırak tek uzun parça halinde kurtuluyor. Kumun üstüne serildiğinde muazzam ve kusursuz görünüyor.',
        },
        effect: { stats: { energy: -10 }, setFlags: ['raft_sail'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'The fuselage lurches and you fall hard against a seat row. You get the fabric out, but your ankle is swollen and purple.',
            tr: 'Gövde sarsılıyor ve bir koltuk sırasına sertçe düşüyorsun. Kumaşı çıkarıyorsun ama ayak bileğin şişmiş ve mosmor.',
          },
          effect: { stats: { energy: -12, health: -10 }, setFlags: ['raft_sail'] },
        },
        tags: ['risky', 'goal'],
      },
      {
        id: 'blanket', text: { en: 'Stitch a sail from blankets instead', tr: 'Bunun yerine battaniyelerden yelken dik' },
        outcome: {
          en: 'You sacrifice your blanket and sew it to seat covers. It is patchy and heavy, but it holds wind. Nights will be colder.',
          tr: 'Battaniyeni feda edip koltuk kılıflarına dikiyorsun. Yamalı ve ağır ama rüzgâr tutuyor. Geceler daha soğuk olacak.',
        },
        effect: { stats: { energy: -6 }, setFlags: ['raft_sail'], removeItems: { blanket: 1 } },
        requires: { items: ['blanket'] },
        tags: ['goal', 'safe'],
      },
      {
        id: 'skip', text: { en: 'Leave it for now', tr: 'Şimdilik bırak' },
        outcome: {
          en: 'You look at the slide, then at the creaking hull, and decide another day will do. You spend the afternoon collecting shellfish instead.',
          tr: 'Kaydırağa, sonra gıcırdayan gövdeye bakıp başka bir günün de olacağına karar veriyorsun. Öğleden sonrayı bunun yerine kabuklu deniz ürünü toplayarak geçiriyorsun.',
        },
        effect: { stats: { food: 6, energy: -2 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'isl_raft_finish', scenario: 'island', category: 'main',
    title: { en: 'Lashing the Raft', tr: 'Salı Bağlamak' },
    text: {
      en: 'The bamboo frame lies above the tideline, bleached by sun. Today you could lash it into something that floats. It will take every metre of rope you have and the whole day.',
      tr: 'Bambu iskelet gelgit çizgisinin üstünde, güneşten ağarmış yatıyor. Bugün onu yüzen bir şeye dönüştürecek şekilde bağlayabilirsin. Elindeki her metre halatı ve bütün günü alacak.',
    },
    scene: 'island_beach', chapters: [3, 4, 5], minDay: 9, maxDay: 19, weight: 7, location: 'crashBeach',
    conditions: { flags: ['raft_plan'], notFlags: ['raft_built'] },
    choices: [
      {
        id: 'lash', text: { en: 'Lash it with your rope', tr: 'Halatınla bağla' },
        outcome: {
          en: 'Knot by knot, the raft becomes real. At dusk you push it into the shallows and it floats, solid and level. Leyla whoops so loudly the birds take off.',
          tr: 'Düğüm düğüm sal gerçek oluyor. Akşamüstü onu sığ suya itiyorsun ve yüzüyor; sağlam ve dengeli. Leyla öyle yüksek sesle sevinç çığlığı atıyor ki kuşlar havalanıyor.',
        },
        effect: { stats: { energy: -16, morale: 14 }, setFlags: ['raft_built'], removeItems: { rope: 1 } },
        requires: { items: ['rope'] },
        tags: ['goal'],
      },
      {
        id: 'vines', text: { en: 'Twist jungle vines into cord', tr: 'Orman sarmaşıklarını burarak ip yap' },
        outcome: {
          en: 'Vine cord is weaker than rope, so you double every lashing. By nightfall the raft floats, low and wet, but it floats.',
          tr: 'Sarmaşık ip halattan zayıf, bu yüzden her bağı iki kat yapıyorsun. Akşama sal yüzüyor; alçak ve ıslak ama yüzüyor.',
        },
        effect: { stats: { energy: -22, water: -6, morale: 8 }, setFlags: ['raft_built'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'The vines snap one after another as you tighten them. By sunset the frame is still in pieces and your hands are raw.',
            tr: 'Sıktıkça sarmaşıklar birbiri ardına kopuyor. Gün batımında iskelet hâlâ parça parça ve ellerin yara bere içinde.',
          },
          effect: { stats: { energy: -18, morale: -6 } },
        },
        tags: ['risky', 'goal'],
      },
      {
        id: 'wait', text: { en: 'Not today. Gather food instead', tr: 'Bugün değil. Bunun yerine yiyecek topla' },
        outcome: {
          en: 'You leave the frame to the sun and spend the day on the reef. You come back with crabs and a few clams.',
          tr: 'İskeleti güneşe bırakıp günü resifte geçiriyorsun. Yengeçler ve birkaç midyeyle dönüyorsun.',
        },
        effect: { stats: { food: 10, energy: -4 } },
        tags: ['safe'],
      },
    ],
  },
];
