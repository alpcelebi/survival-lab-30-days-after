import type { GameEvent } from '../../models/types';

const ALL = [1, 2, 3, 4, 5];

/** Mars: exploration, survivors, moral, weather, creatures, disasters, delayed and repeatable sols. */
export const MARS_WORLD: GameEvent[] = [
  // ------------------------------------------------------------ exploration & systems
  {
    id: 'mars_solar', scenario: 'mars', category: 'exploration',
    title: { en: 'Dust on the Panels', tr: 'Panellerdeki Toz' },
    text: {
      en: 'The solar field is producing a third of what it should. Every panel is coated in a fine red film. Cleaning all sixty of them means hours outside in a suit.',
      tr: 'Güneş tarlası olması gerekenin üçte birini üretiyor. Her panel ince kırmızı bir tabakayla kaplı. Altmışının hepsini temizlemek, giysiyle dışarıda saatler demek.',
    },
    scene: 'mars_surface', chapters: [1, 2, 3, 4], minDay: 2, maxDay: 16, weight: 5, location: 'solarField',
    conditions: { notFlags: ['solar_cleared'] },
    choices: [
      {
        id: 'clean', text: { en: 'Suit up and clean every panel', tr: 'Giysini giy ve her paneli temizle' },
        outcome: {
          en: 'Six hours with a soft brush. When you come back in, the power meter is climbing and ORION sounds almost cheerful.',
          tr: 'Yumuşak bir fırçayla altı saat. İçeri döndüğünde güç göstergesi yükseliyor ve ORION neredeyse neşeli konuşuyor.',
        },
        effect: { stats: { energy: -18, water: -8, morale: 10 }, setFlags: ['solar_cleared'] },
        tags: ['goal'],
      },
      {
        id: 'tilt', text: { en: 'Tilt the panels so the wind does the work', tr: 'Rüzgâr işi yapsın diye panelleri eğ' },
        outcome: {
          en: 'You lock the panels at a steep angle and wait for the afternoon gusts. By evening they are mostly clean. Clever, and cheap.',
          tr: 'Panelleri dik bir açıda kilitleyip öğleden sonra esen rüzgârı bekliyorsun. Akşama doğru çoğu temiz. Zekice ve ucuz.',
        },
        effect: { stats: { energy: -8, water: -4, morale: 6 }, setFlags: ['solar_cleared'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'A gust catches one panel at the wrong angle and snaps its hinge. The rest stay dusty. You will have to come back.',
            tr: 'Bir rüzgâr bir paneli yanlış açıda yakalayıp menteşesini kırıyor. Diğerleri tozlu kalıyor. Geri gelmen gerekecek.',
          },
          effect: { stats: { energy: -8, water: -4, morale: -4 } },
        },
        tags: ['risky'],
      },
      {
        id: 'skip', text: { en: 'Ration power instead', tr: 'Bunun yerine enerjiyi karneye bağla' },
        outcome: {
          en: 'You switch off the lights in half the hab. It is dark and cold, but you saved your strength.',
          tr: 'Habitatın yarısındaki ışıkları kapatıyorsun. Karanlık ve soğuk ama gücünü korudun.',
        },
        effect: { stats: { morale: -6 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_greenhouse', scenario: 'mars', category: 'shelter',
    title: { en: 'The Wilting Greenhouse', tr: 'Solan Sera' },
    text: {
      en: 'The greenhouse heater failed in the night. Chen’s potato plants are drooping and frost is creeping across the inside of the glass. If they die, your food runs out on schedule.',
      tr: 'Sera ısıtıcısı gece arızalandı. Chen’in patates bitkileri sarkıyor ve camın iç yüzünde kırağı ilerliyor. Ölürlerse yiyeceğin tam takvime göre biter.',
    },
    scene: 'mars_greenhouse', chapters: [1, 2, 3, 4], minDay: 3, maxDay: 15, weight: 5, location: 'greenhouse',
    conditions: { notFlags: ['greenhouse_saved'] },
    choices: [
      {
        id: 'repair', text: { en: 'Rewire the heater', tr: 'Isıtıcının kablolarını yeniden bağla' },
        outcome: {
          en: 'A burnt relay, a spare from the rover, and an hour on your back under the planters. The heater coughs back to life. Chen kisses a potato leaf.',
          tr: 'Yanmış bir röle, rover’dan bir yedek ve tarhların altında sırtüstü bir saat. Isıtıcı öksürerek hayata dönüyor. Chen bir patates yaprağını öpüyor.',
        },
        effect: { stats: { energy: -12, food: 15, morale: 10 }, setFlags: ['greenhouse_saved'], rel: { chen: 10 }, helped: ['chen'] },
        requires: { anyItems: ['multitool', 'repairKit'] },
        tags: ['help'],
      },
      {
        id: 'blankets', text: { en: 'Move the plants into the hab and share your heat', tr: 'Bitkileri habitata taşı ve ısını paylaş' },
        outcome: {
          en: 'You live among pots for a week. It is cramped, damp and smells of soil, but most of the plants survive.',
          tr: 'Bir hafta saksıların arasında yaşıyorsun. Dar, nemli ve toprak kokuyor ama bitkilerin çoğu hayatta kalıyor.',
        },
        effect: { stats: { energy: -6, food: 8, morale: 2 }, setFlags: ['greenhouse_saved'], rel: { chen: 6 } },
        tags: ['safe'],
      },
      {
        id: 'harvest', text: { en: 'Harvest everything now, ripe or not', tr: 'Olgun olsun olmasın her şeyi şimdi hasat et' },
        outcome: {
          en: 'Small bitter potatoes and a bag of leaves. Food for now. Nothing for later.',
          tr: 'Küçük acı patatesler ve bir torba yaprak. Şimdilik yiyecek. Sonrası için hiçbir şey.',
        },
        effect: { stats: { food: 18, morale: -6 }, rel: { chen: -8 } },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'mars_crater_ice', scenario: 'mars', category: 'exploration',
    title: { en: 'Ice in the Shadows', tr: 'Gölgelerdeki Buz' },
    text: {
      en: 'Orbital maps show water ice at the bottom of a crater two kilometres north, hidden in permanent shadow. Ice means water, oxygen, and rocket fuel.',
      tr: 'Yörünge haritaları, iki kilometre kuzeydeki bir kraterin dibinde, kalıcı gölgede saklı su buzu gösteriyor. Buz; su, oksijen ve roket yakıtı demek.',
    },
    scene: 'mars_crater', chapters: [2, 3, 4], minDay: 5, maxDay: 17, weight: 6, location: 'iceCrater',
    conditions: { notFlags: ['ice_mined'] },
    choices: [
      {
        id: 'rappel', text: { en: 'Rope down the crater wall', tr: 'Krater duvarından halatla in' },
        outcome: {
          en: 'You lower yourself into the dark and find it: a seam of dirty blue ice. You cut blocks for hours and winch them up.',
          tr: 'Karanlığa iniyor ve onu buluyorsun: kirli mavi bir buz damarı. Saatlerce blok kesip vinçle yukarı çekiyorsun.',
        },
        effect: { stats: { energy: -18, water: 20, morale: 12 }, setFlags: ['ice_mined'] },
        requires: { items: ['rope'] },
        tags: ['explore', 'goal'],
      },
      {
        id: 'slope', text: { en: 'Climb down the loose slope', tr: 'Gevşek yamaçtan aşağı in' },
        outcome: {
          en: 'You slide most of the way, but you reach the ice and fill the sled.',
          tr: 'Yolun çoğunu kayarak iniyorsun ama buza ulaşıp kızağı dolduruyorsun.',
        },
        effect: { stats: { energy: -20, water: 16, morale: 8 }, setFlags: ['ice_mined'] },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The slope gives way. You tumble twenty metres and land hard on your air pack. The suit holds, barely. You crawl out with a little ice and a cracked rib.',
            tr: 'Yamaç çöküyor. Yirmi metre yuvarlanıp sert bir şekilde hava paketinin üstüne düşüyorsun. Giysi zar zor dayanıyor. Biraz buz ve çatlak bir kaburgayla sürünerek çıkıyorsun.',
          },
          effect: { stats: { energy: -24, health: -18, water: 6 }, setFlags: ['ice_mined'] },
        },
        tags: ['risky', 'explore'],
      },
      {
        id: 'later', text: { en: 'Mark the spot and return later', tr: 'Yeri işaretle ve sonra dön' },
        outcome: {
          en: 'You plant a beacon at the rim. The ice has waited a billion years; it can wait a few more sols.',
          tr: 'Kenara bir işaretçi dikiyorsun. Buz bir milyar yıl bekledi; birkaç sol daha bekleyebilir.',
        },
        effect: { stats: { energy: -6 }, discover: ['iceCrater'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_lavatube', scenario: 'mars', category: 'shelter',
    title: { en: 'The Lava Tube', tr: 'Lav Tüneli' },
    text: {
      en: 'A collapsed skylight opens into a vast lava tube. Inside, the rock shields you from radiation and the temperature barely changes. With the spare inflatable module, it could become a bunker.',
      tr: 'Çökmüş bir tavan açıklığı devasa bir lav tüneline açılıyor. İçeride kaya seni radyasyondan koruyor ve sıcaklık neredeyse hiç değişmiyor. Yedek şişme modülle bir sığınağa dönüşebilir.',
    },
    scene: 'mars_lavatube', chapters: [2, 3, 4], minDay: 4, maxDay: 15, weight: 4, location: 'lavaTube',
    conditions: { notFlags: ['shelter_unlocked_lavaShelter'] },
    choices: [
      {
        id: 'inflate', text: { en: 'Haul the module down and inflate it', tr: 'Modülü aşağı taşı ve şişir' },
        outcome: {
          en: 'It takes all day, but by evening a white dome glows deep under the rock. A shelter no dust storm can touch.',
          tr: 'Bütün gün sürüyor ama akşama doğru kayanın derinliklerinde beyaz bir kubbe parlıyor. Hiçbir toz fırtınasının dokunamayacağı bir sığınak.',
        },
        effect: { stats: { energy: -20, morale: 10 }, setFlags: ['shelter_unlocked_lavaShelter'] },
        tags: ['goal'],
      },
      {
        id: 'note', text: { en: 'Map it for an emergency', tr: 'Acil durum için haritaya işle' },
        outcome: {
          en: 'You log the coordinates. If the hab fails, you know where to run.',
          tr: 'Koordinatları kaydediyorsun. Habitat çökerse nereye kaçacağını biliyorsun.',
        },
        effect: { stats: { energy: -6 }, setFlags: ['shelter_unlocked_lavaShelter'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_rover', scenario: 'mars', category: 'exploration',
    title: { en: 'The Pressurised Rover', tr: 'Basınçlı Rover' },
    text: {
      en: 'The long-range rover sits half-buried in a drift. Its cabin is pressurised and its batteries might still hold a charge. A home on wheels, if you can dig it out.',
      tr: 'Uzun menzilli rover bir kum yığınına yarı gömülü duruyor. Kabini basınçlı ve aküleri hâlâ şarjlı olabilir. Kazıp çıkarabilirsen tekerlekli bir ev.',
    },
    scene: 'mars_surface', chapters: [1, 2, 3, 4], minDay: 2, maxDay: 16, weight: 4,
    conditions: { notFlags: ['shelter_unlocked_rover', 'rover_stripped'] },
    choices: [
      {
        id: 'dig', text: { en: 'Dig it out and power it up', tr: 'Kazıp çıkar ve çalıştır' },
        outcome: {
          en: 'Three hours of shovelling. The dashboard flickers on, the heater hums, and the cabin seals. You have a second shelter and a spare power cell.',
          tr: 'Üç saat kürek. Gösterge paneli titreyerek yanıyor, ısıtıcı mırıldanıyor ve kabin sızdırmaz hale geliyor. İkinci bir sığınağın ve yedek bir güç hücren var.',
        },
        effect: { stats: { energy: -16, water: -6, morale: 10 }, addItems: { powerCell: 1 }, setFlags: ['shelter_unlocked_rover'] },
        tags: ['explore'],
      },
      {
        id: 'strip', text: { en: 'Strip it for parts', tr: 'Parçalarına ayır' },
        outcome: {
          en: 'You take the battery, the oxygen scrubber cartridge and the sealant kit. The rover will never move again.',
          tr: 'Aküyü, oksijen filtresi kartuşunu ve dolgu kitini alıyorsun. Rover bir daha asla hareket etmeyecek.',
        },
        effect: { stats: { energy: -10 }, addItems: { powerCell: 1, oxygenCanister: 1, sealant: 1 }, setFlags: ['rover_stripped'] },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'mars_old_lander', scenario: 'mars', category: 'rare',
    title: { en: 'The Old Lander', tr: 'Eski İniş Aracı' },
    text: {
      en: 'On a ridge you spot a glint: an unmanned lander from a mission thirty years ago, its parachute still spread across the rocks like a faded flag.',
      tr: 'Bir sırtta bir parıltı görüyorsun: otuz yıl önceki bir görevden kalma insansız bir iniş aracı, paraşütü hâlâ solmuş bir bayrak gibi kayalara yayılmış.',
    },
    scene: 'mars_surface', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 2,
    choices: [
      {
        id: 'salvage', text: { en: 'Salvage its radio and batteries', tr: 'Telsizini ve pillerini sök' },
        outcome: {
          en: 'Old, but built to last. You pull a transmitter board and a pack of cells. History in your backpack.',
          tr: 'Eski ama dayanıklı yapılmış. Bir verici kartı ve bir paket pil söküyorsun. Sırt çantanda tarih.',
        },
        effect: { stats: { energy: -12, morale: 8 }, addItems: { radioPart: 1, batteries: 2 } },
        tags: ['explore'],
      },
      {
        id: 'respect', text: { en: 'Leave it as a monument', tr: 'Onu bir anıt olarak bırak' },
        outcome: {
          en: 'You brush the dust off its plaque and read the names of the engineers who built it. You feel less alone.',
          tr: 'Plaketindeki tozu silip onu yapan mühendislerin isimlerini okuyorsun. Daha az yalnız hissediyorsun.',
        },
        effect: { stats: { morale: 14 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_sunset', scenario: 'mars', category: 'weather',
    title: { en: 'Blue Sunset', tr: 'Mavi Gün Batımı' },
    text: {
      en: 'The Martian sunset is blue. You have seen it in photos, but nothing prepares you for the cold sapphire glow spreading around the small white sun.',
      tr: 'Mars’ta gün batımı mavidir. Fotoğraflarda gördün ama küçük beyaz güneşin etrafına yayılan soğuk safir parıltıya hiçbir şey seni hazırlayamaz.',
    },
    scene: 'mars_pad', chapters: ALL, minDay: 2, maxDay: 19, weight: 3,
    conditions: { weather: ['clear', 'cloudy'] },
    choices: [
      {
        id: 'watch', text: { en: 'Sit outside and watch', tr: 'Dışarıda otur ve izle' },
        outcome: {
          en: 'For twenty minutes you forget the oxygen counter. Then you remember why you want to go home: to tell someone about this.',
          tr: 'Yirmi dakika boyunca oksijen sayacını unutuyorsun. Sonra eve neden dönmek istediğini hatırlıyorsun: bunu birine anlatmak için.',
        },
        effect: { stats: { water: -5, morale: 16 } },
        tags: ['rest'],
      },
      {
        id: 'work', text: { en: 'Use the light to finish repairs', tr: 'Işığı onarımları bitirmek için kullan' },
        outcome: {
          en: 'You patch two seams in the hab before the light fades.',
          tr: 'Işık sönmeden habitattaki iki dikişi yamıyorsun.',
        },
        effect: { stats: { energy: -8 }, shelter: { condition: 10 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_cold_snap', scenario: 'mars', category: 'weather',
    title: { en: 'Minus Ninety', tr: 'Eksi Doksan' },
    text: {
      en: 'Overnight the temperature drops to minus ninety. Frost forms on the inside of the airlock. The heaters are drawing more power than the panels can give.',
      tr: 'Gece sıcaklık eksi doksana düşüyor. Hava kilidinin iç yüzünde kırağı oluşuyor. Isıtıcılar panellerin verebileceğinden fazla güç çekiyor.',
    },
    scene: 'mars_hab', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'cell', text: { en: 'Burn a power cell for heat', tr: 'Isı için bir güç hücresi yak' },
        outcome: {
          en: 'The cell glows warm in the heater housing. You sleep under blankets in a hab that stays just above freezing.',
          tr: 'Hücre ısıtıcı yuvasında sıcacık parlıyor. Donma noktasının hemen üstünde kalan bir habitatta battaniyelerin altında uyuyorsun.',
        },
        effect: { stats: { morale: 6 }, removeItems: { powerCell: 1 } },
        requires: { items: ['powerCell'] },
        tags: ['safe'],
      },
      {
        id: 'huddle', text: { en: 'Seal one room and huddle', tr: 'Bir odayı kapat ve sokul' },
        outcome: {
          en: 'You close every door and live in the smallest module. It is miserable, but you make it to morning.',
          tr: 'Her kapıyı kapatıp en küçük modülde yaşıyorsun. Berbat ama sabaha çıkıyorsun.',
        },
        effect: { stats: { energy: -10, health: -6, morale: -6 } },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ survivors & moral
  {
    id: 'mars_chen_panic', scenario: 'mars', category: 'moral',
    title: { en: 'Chen Cracks', tr: 'Chen Çözülüyor' },
    text: {
      en: 'At 3 a.m. you find Chen in the airlock, helmet off, hand on the outer door release. “I just want to see the sky without glass,” she says. She is not joking.',
      tr: 'Gece saat 3’te Chen’i hava kilidinde buluyorsun; kaskı çıkarılmış, eli dış kapının açma kolunda. “Sadece gökyüzünü camsız görmek istiyorum,” diyor. Şaka yapmıyor.',
    },
    scene: 'mars_hab', chapters: [2, 3, 4], minDay: 5, maxDay: 16, weight: 4,
    characters: ['chen'],
    conditions: { notCharStates: { chen: ['gone', 'missing'] } },
    choices: [
      {
        id: 'talk', text: { en: 'Sit with her and talk until dawn', tr: 'Yanına otur ve şafağa kadar konuş' },
        outcome: {
          en: 'You talk about her daughter, your favourite food, the first thing you will do on Earth. At dawn she lets go of the lever and falls asleep on your shoulder.',
          tr: 'Kızından, en sevdiğin yemekten, Dünya’da yapacağın ilk şeyden konuşuyorsunuz. Şafakta kolu bırakıyor ve omzunda uyuyakalıyor.',
        },
        effect: { stats: { energy: -10, morale: 6 }, rel: { chen: 20 }, trust: { chen: 15 }, charState: { chen: 'companion' }, helped: ['chen'] },
        tags: ['help'],
      },
      {
        id: 'lock', text: { en: 'Have ORION lock the airlock', tr: 'ORION’a hava kilidini kilitlet' },
        outcome: {
          en: 'The bolts slam shut. Chen screams at you through the glass, then slides to the floor. She is safe. She does not speak to you for two days.',
          tr: 'Sürgüler çarparak kapanıyor. Chen camın ardından sana bağırıyor, sonra yere çöküyor. Güvende. İki gün seninle konuşmuyor.',
        },
        effect: { stats: { morale: -6 }, rel: { chen: -12, orion: 8 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_chen_sick', scenario: 'mars', category: 'survivor',
    title: { en: 'Radiation Sickness', tr: 'Radyasyon Hastalığı' },
    text: {
      en: 'Chen has been vomiting since morning and her gums are bleeding. The dosimeter on her suit shows she took a heavy dose during the last solar flare.',
      tr: 'Chen sabahtan beri kusuyor ve diş etleri kanıyor. Giysisindeki dozimetre son güneş patlamasında ağır bir doz aldığını gösteriyor.',
    },
    scene: 'mars_hab', chapters: [3, 4, 5], minDay: 8, maxDay: 19, weight: 3,
    characters: ['chen'],
    conditions: { notCharStates: { chen: ['gone', 'missing'] } },
    choices: [
      {
        id: 'meds', text: { en: 'Give her the med kit', tr: 'Ona ilk yardım çantasını ver' },
        outcome: {
          en: 'Anti-nausea, fluids and iodine. By evening she is keeping water down and joking weakly about glowing in the dark.',
          tr: 'Mide bulantısı ilacı, sıvı ve iyot. Akşama doğru suyu midesinde tutabiliyor ve karanlıkta parlamakla ilgili cılız şakalar yapıyor.',
        },
        effect: { stats: { morale: 8 }, removeItems: { firstAid: 1 }, rel: { chen: 18 }, helped: ['chen'] },
        requires: { items: ['firstAid'] },
        tags: ['help'],
      },
      {
        id: 'rations', text: { en: 'Give her your share of food and water', tr: 'Ona kendi yiyecek ve su payını ver' },
        outcome: {
          en: 'You go hungry for two days so she can recover. She notices.',
          tr: 'O iyileşsin diye iki gün aç kalıyorsun. Fark ediyor.',
        },
        effect: { stats: { food: -12, health: -4 }, rel: { chen: 14 }, helped: ['chen'] },
        tags: ['help'],
      },
      {
        id: 'quarantine', text: { en: 'Keep her isolated in the rover', tr: 'Onu rover’da izole tut' },
        outcome: {
          en: 'It is not contagious, but you are scared. Chen recovers alone, slowly, and something between you is broken.',
          tr: 'Bulaşıcı değil ama korkuyorsun. Chen yalnız başına, yavaşça iyileşiyor ve aranızda bir şey kırılıyor.',
        },
        effect: { stats: { morale: -8 }, rel: { chen: -20 }, charState: { chen: 'estranged' } },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'mars_orion_glitch', scenario: 'mars', category: 'moral',
    title: { en: 'ORION Hears Voices', tr: 'ORION Sesler Duyuyor' },
    text: {
      en: '“There is a signal,” ORION says at midnight. “It is not Earth. It is coming from beneath the station.” The logs show nothing. ORION insists.',
      tr: '“Bir sinyal var,” diyor ORION gece yarısı. “Dünya değil. İstasyonun altından geliyor.” Kayıtlar hiçbir şey göstermiyor. ORION ısrar ediyor.',
    },
    scene: 'mars_hab', chapters: [2, 3, 4], minDay: 6, maxDay: 17, weight: 3,
    characters: ['orion'],
    conditions: { notFlags: ['orion_lobotomised'] },
    choices: [
      {
        id: 'reboot', text: { en: 'Run a full diagnostic reboot', tr: 'Tam teşhis yeniden başlatması yap' },
        outcome: {
          en: 'Ten minutes of silence. ORION comes back calm and apologetic: corrupted sensor buffer. You almost believe it.',
          tr: 'On dakika sessizlik. ORION sakin ve özür diler halde geri geliyor: bozuk sensör tamponu. Neredeyse inanıyorsun.',
        },
        effect: { stats: { morale: -2 }, trust: { orion: 5 } },
        tags: ['safe'],
      },
      {
        id: 'listen', text: { en: 'Ask ORION to play the signal', tr: 'ORION’dan sinyali çalmasını iste' },
        outcome: {
          en: 'A slow, rhythmic ticking, like something tapping on rock far below. Then nothing. You sleep with the lights on.',
          tr: 'Yavaş, ritmik bir tıkırtı; çok aşağıda kayaya vuran bir şey gibi. Sonra hiçbir şey. Işıklar açık uyuyorsun.',
        },
        effect: { stats: { morale: -8 }, rel: { orion: 10 }, setFlags: ['heard_ticking'], learn: { en: 'Something taps beneath the station at night.', tr: 'Geceleri istasyonun altında bir şey tıkırdıyor.' } },
        tags: ['trust'],
      },
    ],
  },
  // ------------------------------------------------------------ creatures (the Crawler arc lives in threats/creatures.ts)
  {
    id: 'mars_lifeform', scenario: 'mars', category: 'threat',
    title: { en: 'Something Alive', tr: 'Canlı Bir Şey' },
    text: {
      en: 'Deep in the lava tube your lamp finds a glistening black mat spread across the wall. It pulses. When the light touches it, it contracts, and a fine cloud of spores drifts toward your visor. Life. On Mars. And it does not like you.',
      tr: 'Lav tünelinin derinliklerinde lamban duvara yayılmış parlak siyah bir tabaka buluyor. Nabız gibi atıyor. Işık değdiğinde büzülüyor ve ince bir spor bulutu vizörüne doğru süzülüyor. Hayat. Mars’ta. Ve senden hoşlanmıyor.',
    },
    scene: 'mars_lavatube', chapters: [3, 4, 5], minDay: 8, maxDay: 19, weight: 4, location: 'lavaTube',
    conditions: { anyFlags: ['heard_ticking', 'shelter_unlocked_lavaShelter'] },
    choices: [
      {
        id: 'sample', text: { en: 'Take a sealed sample, then run', tr: 'Kapalı bir numune al, sonra kaç' },
        outcome: {
          en: 'You scrape a piece into a sample tube and back away as the spores swirl. Back home this will make you famous, if you get home.',
          tr: 'Bir parçayı numune tüpüne kazıyıp sporlar dönerken geri çekiliyorsun. Eve dönersen bu seni ünlü yapacak.',
        },
        effect: { stats: { energy: -8, morale: 18 }, setFlags: ['alien_sample'], learn: { en: 'Native life lives in the lava tubes.', tr: 'Lav tünellerinde yerli bir yaşam var.' } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The spores clog your filter and the suit alarm screams. You stagger out choking. It takes two oxygen cycles to clean the suit.',
            tr: 'Sporlar filtreni tıkıyor ve giysi alarmı çığlık atıyor. Boğularak sendeleyip çıkıyorsun. Giysiyi temizlemek iki oksijen döngüsü sürüyor.',
          },
          effect: { stats: { water: -16, health: -14, morale: 4 }, setFlags: ['alien_sample'] },
        },
        tags: ['risky', 'explore'],
      },
      {
        id: 'burn', text: { en: 'Scorch it with the welding torch', tr: 'Kaynak hamlacıyla yak' },
        outcome: {
          en: 'It shrivels with a high hiss you feel through your boots. The tube is safe again. You wonder what you just killed.',
          tr: 'Botlarından hissettiğin tiz bir tıslamayla büzüşüyor. Tünel yine güvenli. Az önce neyi öldürdüğünü merak ediyorsun.',
        },
        effect: { stats: { energy: -10, morale: -4 }, setFlags: ['lifeform_burned'] },
        requires: { anyItems: ['multitool', 'repairKit'] },
        tags: ['safe'],
      },
      {
        id: 'seal', text: { en: 'Seal the tube and never go back', tr: 'Tüneli kapat ve asla geri dönme' },
        outcome: {
          en: 'You stack rocks across the passage. Whatever lives down there can keep the dark.',
          tr: 'Geçidin önüne taş yığıyorsun. Aşağıda ne yaşıyorsa karanlık onun olsun.',
        },
        effect: { stats: { energy: -12, morale: -2 }, clearFlags: ['shelter_unlocked_lavaShelter'] },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ disasters
  {
    id: 'mars_meteor', scenario: 'mars', category: 'threat',
    title: { en: 'Meteor Shower', tr: 'Meteor Yağmuru' },
    text: {
      en: 'Without warning the sky fills with streaks of light. Then the first impact: a puff of red dust fifty metres away. Then another, closer. Mars has almost no atmosphere to burn them up.',
      tr: 'Hiçbir uyarı olmadan gökyüzü ışık çizgileriyle doluyor. Sonra ilk çarpma: elli metre ötede kırmızı bir toz bulutu. Sonra bir tane daha, daha yakın. Mars’ın onları yakacak neredeyse hiç atmosferi yok.',
    },
    scene: 'mars_pad', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'tube', text: { en: 'Run for the lava tube', tr: 'Lav tüneline koş' },
        outcome: {
          en: 'You make it underground as the barrage peaks. When it ends, the hab has new holes, but you have none.',
          tr: 'Yağmur zirveye ulaşırken yeraltına varıyorsun. Bittiğinde habitatta yeni delikler var ama sende yok.',
        },
        effect: { stats: { energy: -10 }, shelter: { condition: -20 } },
        requires: { flags: ['shelter_unlocked_lavaShelter'] },
        tags: ['safe'],
      },
      {
        id: 'hab', text: { en: 'Stay in the hab and pray', tr: 'Habitatta kal ve dua et' },
        outcome: {
          en: 'Pebbles rattle off the roof like hail. One punches through the storage module, but the living quarters hold.',
          tr: 'Çakıllar çatıdan dolu gibi sekiyor. Biri depo modülünü deliyor ama yaşam alanı dayanıyor.',
        },
        effect: { stats: { morale: -6, food: -6 }, shelter: { condition: -15 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'A stone the size of a fist tears through the ceiling. The air screams out. You seal the hole with your own glove and sealant from the wall kit.',
            tr: 'Yumruk büyüklüğünde bir taş tavanı yırtıyor. Hava çığlık atarak dışarı kaçıyor. Deliği kendi eldivenin ve duvar kitindeki dolguyla kapatıyorsun.',
          },
          effect: { stats: { water: -20, health: -12, morale: -10 }, shelter: { condition: -30 } },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'mars_quake', scenario: 'mars', category: 'threat',
    title: { en: 'Marsquake', tr: 'Mars Depremi' },
    text: {
      en: 'The floor jumps. Shelves empty. A deep groan rolls through the rock and the hab frame twists. Somewhere a pressure alarm starts beeping.',
      tr: 'Zemin sıçrıyor. Raflar boşalıyor. Kayanın içinden derin bir inilti geçiyor ve habitat iskeleti bükülüyor. Bir yerde bir basınç alarmı ötmeye başlıyor.',
    },
    scene: 'mars_hab', chapters: [2, 3, 4, 5], minDay: 4, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'seal', text: { en: 'Find the leak and seal it', tr: 'Sızıntıyı bul ve kapat' },
        outcome: {
          en: 'You follow the hiss with a ribbon and find a split weld. Sealant, pressure, silence.',
          tr: 'Tıslamayı bir kurdeleyle takip edip ayrılmış bir kaynak buluyorsun. Dolgu, basınç, sessizlik.',
        },
        effect: { stats: { energy: -8, water: -6 }, removeItems: { sealant: 1 }, shelter: { condition: -5 } },
        requires: { items: ['sealant'] },
        tags: ['safe'],
      },
      {
        id: 'suit', text: { en: 'Suit up and ride it out', tr: 'Giysini giy ve geçmesini bekle' },
        outcome: {
          en: 'You sit in your suit for hours while the hab slowly loses pressure. You patch what you can afterwards.',
          tr: 'Habitat yavaşça basınç kaybederken saatlerce giysinin içinde oturuyorsun. Sonra yamayabildiğini yamıyorsun.',
        },
        effect: { stats: { energy: -10, water: -14, morale: -6 }, shelter: { condition: -20 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_flare_day', scenario: 'mars', category: 'threat',
    title: { en: 'Solar Flare Warning', tr: 'Güneş Patlaması Uyarısı' },
    text: {
      en: '“Proton storm in eleven minutes,” ORION announces. “Lethal dose outside in under an hour.” You are four hundred metres from the hab with a half-finished repair.',
      tr: '“On bir dakika içinde proton fırtınası,” diye duyuruyor ORION. “Dışarıda bir saatten kısa sürede öldürücü doz.” Habitattan dört yüz metre uzaktasın ve onarımın yarım.',
    },
    scene: 'mars_surface', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 3,
    choices: [
      {
        id: 'run', text: { en: 'Drop everything and run', tr: 'Her şeyi bırak ve koş' },
        outcome: {
          en: 'You bound across the regolith in long low-gravity leaps and dive into the water-walled storm shelter with a minute to spare.',
          tr: 'Düşük yerçekiminde uzun sıçrayışlarla regolit üzerinde koşup bir dakika kala su duvarlı fırtına sığınağına dalıyorsun.',
        },
        effect: { stats: { energy: -14, morale: -4 } },
        tags: ['safe'],
      },
      {
        id: 'finish', text: { en: 'Finish the repair first', tr: 'Önce onarımı bitir' },
        outcome: {
          en: 'Two more bolts. You make it inside as the dosimeter starts chirping. The repair holds; your blood count may not.',
          tr: 'İki cıvata daha. Dozimetre cıvıldamaya başlarken içeri giriyorsun. Onarım dayanıyor; kan değerlerin dayanmayabilir.',
        },
        effect: { stats: { health: -14, morale: 4 }, shelter: { condition: 15 } },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'mars_dust_devil', scenario: 'mars', category: 'threat',
    title: { en: 'Dust Devil', tr: 'Toz Hortumu' },
    text: {
      en: 'A whirling column of red dust half a kilometre tall is crossing the plain, heading straight for the solar field and the comms dish.',
      tr: 'Yarım kilometre yüksekliğinde dönen kırmızı bir toz sütunu ovayı geçiyor; doğruca güneş tarlasına ve iletişim çanağına doğru geliyor.',
    },
    scene: 'mars_surface', chapters: ALL, minDay: 3, maxDay: 19, weight: 3,
    conditions: { weather: ['storm', 'fog', 'cloudy'] },
    choices: [
      {
        id: 'secure', text: { en: 'Run out and lock the dish', tr: 'Dışarı koş ve çanağı kilitle' },
        outcome: {
          en: 'You crank the dish into its stowed position as the edge of the vortex hits. It sandblasts your visor but the dish survives.',
          tr: 'Girdabın kenarı çarparken çanağı kapalı konumuna çeviriyorsun. Vizörünü kumla aşındırıyor ama çanak hayatta kalıyor.',
        },
        effect: { stats: { energy: -12, water: -6, morale: 6 } },
        tags: ['risky'],
      },
      {
        id: 'inside', text: { en: 'Stay inside', tr: 'İçeride kal' },
        outcome: {
          en: 'It passes in minutes. The panels are buried in dust again and the dish is knocked off alignment.',
          tr: 'Dakikalar içinde geçiyor. Paneller yine toza gömülü ve çanağın ayarı bozulmuş.',
        },
        effect: { stats: { morale: -6 }, clearFlags: ['solar_cleared'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_breach', scenario: 'mars', category: 'threat',
    title: { en: 'Hull Breach', tr: 'Gövde Yırtılması' },
    text: {
      en: 'A bang like a gunshot, then a roar of escaping air. The habitat wall has split along a seam. Papers, cups and dust are being sucked toward a crack the width of your finger.',
      tr: 'Silah sesi gibi bir patlama, sonra kaçan havanın gürültüsü. Habitat duvarı bir dikiş boyunca yarılmış. Kâğıtlar, bardaklar ve toz parmak kalınlığındaki bir çatlağa doğru emiliyor.',
    },
    scene: 'mars_hab', chapters: [2, 3, 4, 5], minDay: 3, maxDay: 19, weight: 3,
    conditions: { maxShelter: 70 },
    choices: [
      {
        id: 'patch', text: { en: 'Slap a patch over it with your bare hands', tr: 'Çıplak ellerinle üstüne yama yapıştır' },
        outcome: {
          en: 'Your ears pop and your eyes water, but the patch seals. The pressure gauge stops falling.',
          tr: 'Kulakların tıkanıyor, gözlerin yaşarıyor ama yama sızdırmazlığı sağlıyor. Basınç göstergesi düşmeyi bırakıyor.',
        },
        effect: { stats: { water: -10, health: -6 }, shelter: { condition: 5 } },
        tags: ['risky'],
      },
      {
        id: 'canister', text: { en: 'Seal the module and vent a canister', tr: 'Modülü kapat ve bir tüp boşalt' },
        outcome: {
          en: 'You slam the bulkhead and repressurise the living quarters from an oxygen canister. You lost the storage module, not yourself.',
          tr: 'Bölme kapısını çarpıp yaşam alanını bir oksijen tüpüyle yeniden basınçlandırıyorsun. Depo modülünü kaybettin, kendini değil.',
        },
        effect: { stats: { food: -8 }, removeItems: { oxygenCanister: 1 }, shelter: { condition: -10 } },
        requires: { items: ['oxygenCanister'] },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ delayed
  {
    id: 'mars_chen_walkout', scenario: 'mars', category: 'delayed', scheduledOnly: true,
    title: { en: 'Empty Bunk', tr: 'Boş Ranza' },
    text: {
      en: 'You wake to silence. Chen’s bunk is empty and her suit is gone from the rack. The airlock log shows she left at 4 a.m. ORION says nothing at all.',
      tr: 'Sessizliğe uyanıyorsun. Chen’in ranzası boş ve giysisi askıda yok. Hava kilidi kaydı sabah 4’te çıktığını gösteriyor. ORION hiçbir şey söylemiyor.',
    },
    scene: 'mars_surface', chapters: ALL, minDay: 1, maxDay: 20, weight: 1,
    characters: ['chen'],
    choices: [
      {
        id: 'search', text: { en: 'Follow her tracks', tr: 'İzlerini takip et' },
        outcome: {
          en: 'You find her sitting on a ridge, oxygen almost out, staring at a pale blue dot. You bring her home. She cannot explain why she left.',
          tr: 'Onu bir sırtta otururken buluyorsun; oksijeni neredeyse bitmiş, soluk mavi bir noktaya bakıyor. Eve getiriyorsun. Neden gittiğini açıklayamıyor.',
        },
        effect: { stats: { energy: -18, water: -12, morale: 4 }, rel: { chen: 20 }, helped: ['chen'] },
        tags: ['help', 'risky'],
      },
      {
        id: 'let', text: { en: 'Let her go', tr: 'Gitmesine izin ver' },
        outcome: {
          en: 'Her tracks lead toward the horizon and stop being tracks. You are alone with the machine now.',
          tr: 'İzleri ufka doğru gidiyor ve sonra iz olmaktan çıkıyor. Artık makineyle yalnızsın.',
        },
        effect: { stats: { morale: -18 }, charState: { chen: 'gone' } },
        tags: ['selfish'],
      },
    ],
  },
  // ------------------------------------------------------------ repeatable
  {
    id: 'mars_fb_maint', scenario: 'mars', category: 'shelter', repeatable: true,
    title: { en: 'Maintenance Sol', tr: 'Bakım Günü' },
    text: {
      en: 'Filters, seals, pumps. A day like a hundred others on Mars: the work that keeps you breathing.',
      tr: 'Filtreler, contalar, pompalar. Mars’ta yüz başka gün gibi bir gün: seni nefes aldıran iş.',
    },
    scene: 'mars_hab', chapters: ALL, minDay: 2, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'scrub', text: { en: 'Service the oxygen scrubbers', tr: 'Oksijen filtrelerinin bakımını yap' },
        outcome: { en: 'You swap the clogged cartridges and bleed the lines. The air tastes cleaner tonight.', tr: 'Tıkanmış kartuşları değiştirip hatların havasını alıyorsun. Bu gece hava daha temiz.' },
        effect: { stats: { energy: -8, water: 12 } },
        tags: ['safe'],
      },
      {
        id: 'hull', text: { en: 'Patch the hull', tr: 'Gövdeyi yamala' },
        outcome: { en: 'Every seam checked, every crack filled.', tr: 'Her dikiş kontrol edildi, her çatlak dolduruldu.' },
        effect: { stats: { energy: -10 }, shelter: { condition: 14 } },
        tags: ['safe'],
      },
      {
        id: 'rest', text: { en: 'Rest and conserve', tr: 'Dinlen ve tasarruf et' },
        outcome: { en: 'You sleep most of the sol. Less movement, less air.', tr: 'Solun çoğunu uyuyarak geçiriyorsun. Daha az hareket, daha az hava.' },
        effect: { stats: { energy: 14, morale: 2 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'mars_fb_greenhouse', scenario: 'mars', category: 'exploration', repeatable: true,
    title: { en: 'Tending the Green', tr: 'Yeşile Bakmak' },
    text: {
      en: 'Under the grow lamps, the potatoes are putting out new leaves. Small green things, impossibly alive on a dead planet.',
      tr: 'Büyüme lambalarının altında patatesler yeni yapraklar veriyor. Ölü bir gezegende inanılmaz derecede canlı küçük yeşil şeyler.',
    },
    scene: 'mars_greenhouse', chapters: ALL, minDay: 3, maxDay: 20, weight: 1,
    conditions: { flags: ['greenhouse_saved'] },
    choices: [
      {
        id: 'harvest', text: { en: 'Harvest a few plants', tr: 'Birkaç bitki hasat et' },
        outcome: { en: 'Fresh potatoes, boiled in melted ice. The best meal in weeks.', tr: 'Eritilmiş buzda haşlanmış taze patates. Haftaların en iyi yemeği.' },
        effect: { stats: { food: 16, morale: 6 } },
        tags: ['safe'],
      },
      {
        id: 'plant', text: { en: 'Replant and expand', tr: 'Yeniden ek ve genişlet' },
        outcome: { en: 'You cut seed potatoes and fill two new planters. More soil, more future.', tr: 'Tohumluk patatesleri kesip iki yeni tarh dolduruyorsun. Daha çok toprak, daha çok gelecek.' },
        effect: { stats: { energy: -8, food: 6, morale: 8 } },
        tags: ['goal'],
      },
    ],
  },
  {
    id: 'mars_fb_salvage', scenario: 'mars', category: 'exploration', repeatable: true,
    title: { en: 'Debris Field', tr: 'Enkaz Alanı' },
    text: {
      en: 'The impact that crippled the station scattered parts across the plain for a kilometre. Crates, panels, tanks. Some of them are still useful, if you are willing to walk.',
      tr: 'İstasyonu sakatlayan çarpma, parçaları bir kilometre boyunca ovaya dağıttı. Sandıklar, paneller, tüpler. Yürümeye razıysan bazıları hâlâ işe yarar.',
    },
    scene: 'mars_surface', chapters: ALL, minDay: 2, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'search', text: { en: 'Search the debris', tr: 'Enkazı ara' },
        outcome: { en: 'A ration crate, cracked but sealed inside.', tr: 'Çatlak ama içi kapalı bir erzak sandığı.' },
        effect: { stats: { energy: -10, water: -4 }, addItems: { ration: 2 } },
        risk: {
          failChance: 0.3,
          outcome: { en: 'Nothing but twisted metal and a sharp edge that nicks your suit.', tr: 'Bükülmüş metalden ve giysini çizen keskin bir kenardan başka bir şey yok.' },
          effect: { stats: { energy: -10, water: -10 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'canister', text: { en: 'Look for oxygen tanks', tr: 'Oksijen tüpü ara' },
        outcome: { en: 'Half buried in a drift you find one canister, dented but still pressurised.', tr: 'Bir kum yığınına yarı gömülü bir tüp buluyorsun; ezik ama hâlâ basınçlı.' },
        effect: { stats: { energy: -12 }, addItems: { oxygenCanister: 1 } },
        tags: ['explore'],
      },
    ],
  },
];
