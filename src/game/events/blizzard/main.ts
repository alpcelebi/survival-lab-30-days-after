import type { GameEvent } from '../../models/types';

/** Blizzard: story milestones (fixed days 1, 4, 8, 12, 16, 20) and main quest events. */
export const BLIZZARD_MAIN: GameEvent[] = [
  {
    id: 'bz_crash', scenario: 'blizzard', category: 'main', fixedDay: 1,
    title: { en: 'The Bus in the Gully', tr: 'Deredeki Otobüs' },
    text: {
      en: 'The bus lies on its side, windows packed with snow. People are moaning in the dark. The driver is gone; his seat is empty and the door above you is open to the storm. A woman with a medical bag is already kneeling beside an older man whose leg is bent the wrong way. “I’m a doctor,” she shouts over the wind. “I need hands!”',
      tr: 'Otobüs yan yatmış, camları karla dolu. Karanlıkta insanlar inliyor. Şoför yok; koltuğu boş ve üstündeki kapı fırtınaya açık. Doktor çantalı bir kadın, bacağı ters bükülmüş yaşlı bir adamın yanına çoktan diz çökmüş. “Ben doktorum,” diye bağırıyor rüzgârın üstünden. “Ele ihtiyacım var!”',
    },
    scene: 'snow_road', chapters: [1], minDay: 1, maxDay: 1, weight: 1, location: 'busWreck',
    characters: ['greta', 'ayaz'],
    choices: [
      {
        id: 'help', text: { en: 'Help the doctor with the injured man', tr: 'Yaralı adam için doktora yardım et' },
        outcome: {
          en: 'You hold the man while Dr. Greta Holm splints his leg with a seat bar. He grits his teeth and introduces himself between breaths: Ayaz, mountain guide. “I know this pass,” he says. “Keep me alive and I will get you over it.”',
          tr: 'Dr. Greta Holm bacağını bir koltuk demiriyle atele alırken adamı tutuyorsun. Dişlerini sıkıp nefes aralarında kendini tanıtıyor: Ayaz, dağ rehberi. “Bu geçidi bilirim,” diyor. “Beni hayatta tutun, sizi öbür tarafa geçiririm.”',
        },
        effect: { stats: { energy: -6, morale: 8 }, rel: { greta: 20, ayaz: 20 }, charState: { greta: 'ally', ayaz: 'ally' }, helped: ['ayaz'] },
        tags: ['help', 'trust'],
      },
      {
        id: 'luggage', text: { en: 'Dig the luggage hold out before it is buried', tr: 'Bagaj bölmesini gömülmeden kazıp çıkar' },
        outcome: {
          en: 'You claw at the snow until you can open the hold. Suitcases full of clothes, a box of chocolate bars, a thermos, a roll of duct tape. Your hands are numb, but you have supplies.',
          tr: 'Bagaj kapağını açabilene kadar karı tırmalıyorsun. Kıyafetle dolu valizler, bir kutu çikolata, bir termos, bir rulo koli bandı. Ellerin uyuşmuş ama erzakın var.',
        },
        effect: { stats: { energy: -12 }, addItems: { energyBar: 3, thermos: 1, blanket: 1 }, charState: { greta: 'met', ayaz: 'met' } },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'Snow slides off the roof and buries you to the shoulders. By the time you dig out, the cold has bitten deep. You manage to drag out one bag.',
            tr: 'Çatıdan kayan kar seni omuzlarına kadar gömüyor. Kazıp çıktığında soğuk derine işlemiş. Bir çantayı çekip çıkarabiliyorsun.',
          },
          effect: { stats: { energy: -14, health: -8 }, addItems: { energyBar: 1, blanket: 1 }, charState: { greta: 'met', ayaz: 'met' } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'seal', text: { en: 'Seal the broken windows against the wind', tr: 'Kırık camları rüzgâra karşı kapat' },
        outcome: {
          en: 'You stuff coats and seat cushions into the shattered windows. The howling drops to a moan and the temperature inside rises a few precious degrees. People stop shivering long enough to sleep.',
          tr: 'Kırık camlara montlar ve koltuk minderleri tıkıyorsun. Uluma bir iniltiye dönüşüyor ve içerideki sıcaklık birkaç değerli derece yükseliyor. İnsanlar uyuyabilecek kadar titremeyi bırakıyor.',
        },
        effect: { stats: { energy: -8, morale: 4 }, shelter: { condition: 15, comfort: 10, protection: 10 }, charState: { greta: 'met', ayaz: 'met' } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_freeze', scenario: 'blizzard', category: 'main', fixedDay: 4,
    title: { en: 'Minus Thirty', tr: 'Eksi Otuz' },
    text: {
      en: 'Overnight the thermometer on Greta’s watch fell to minus thirty. The water bottles froze solid. If you do not get a proper fire going today, someone will not wake up tomorrow. The black pine forest is a kilometre away through deep snow. The bus itself is full of things that would burn.',
      tr: 'Gece Greta’nın saatindeki termometre eksi otuza düştü. Su şişeleri buz kesti. Bugün düzgün bir ateş yakamazsan biri yarın uyanmayacak. Karaçam ormanı derin karın içinden bir kilometre uzakta. Otobüsün kendisi de yanacak şeylerle dolu.',
    },
    scene: 'snow_road', chapters: [1], minDay: 4, maxDay: 4, weight: 1, location: 'busWreck',
    choices: [
      {
        id: 'forest', text: { en: 'Trudge to the forest for real firewood', tr: 'Gerçek odun için ormana yürü' },
        outcome: {
          en: 'The kilometre takes an hour. You break dead branches from the lower trunks until your arms shake, and drag back a bundle so big Greta laughs out loud. That night the fire roars.',
          tr: 'Bir kilometre bir saat sürüyor. Kolların titreyene kadar alt gövdelerden kuru dallar kırıyor ve Greta’yı kahkahalara boğacak kadar büyük bir demeti sürükleyerek getiriyorsun. O gece ateş gürlüyor.',
        },
        effect: { stats: { energy: -16, morale: 8 }, addItems: { firewood: 3 }, discover: ['pineForest'], setFlags: ['fire_lit'] },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'Halfway back you break through a crust of snow into a hidden stream up to your knees. You make it back with the wood, but your feet are blocks of ice.',
            tr: 'Dönüş yolunun yarısında bir kar kabuğunu kırıp dizlerine kadar gizli bir dereye düşüyorsun. Odunlarla geri dönmeyi başarıyorsun ama ayakların buz kalıbı.',
          },
          effect: { stats: { energy: -18, health: -10 }, addItems: { firewood: 2 }, discover: ['pineForest'], setFlags: ['fire_lit'] },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'seats', text: { en: 'Break up the bus seats and burn them', tr: 'Otobüs koltuklarını parçala ve yak' },
        outcome: {
          en: 'The foam stinks and smokes, but the wooden frames burn hot. You keep a small fire alive in a hubcap. It is enough. Barely.',
          tr: 'Sünger kokuyor ve tütüyor ama ahşap iskeletler sıcak yanıyor. Bir jant kapağında küçük bir ateşi canlı tutuyorsun. Yeterli. Zar zor.',
        },
        effect: { stats: { energy: -8, health: -2 }, addItems: { firewood: 2 }, shelter: { comfort: -5 }, setFlags: ['fire_lit'] },
        tags: ['safe'],
      },
      {
        id: 'huddle', text: { en: 'Huddle everyone together under blankets', tr: 'Herkesi battaniyelerin altında bir araya topla' },
        outcome: {
          en: 'Body heat is a fire too. You lie packed together like puppies through the endless night. Nobody dies. Everybody is exhausted.',
          tr: 'Vücut ısısı da bir ateştir. Sonsuz gece boyunca yavru köpekler gibi birbirinize sokulmuş yatıyorsunuz. Kimse ölmüyor. Herkes bitkin.',
        },
        effect: { stats: { energy: -10, morale: 6 }, rel: { greta: 6, ayaz: 6 } },
        tags: ['safe', 'help'],
      },
    ],
  },
  {
    id: 'bz_ranger_post', scenario: 'blizzard', category: 'main', fixedDay: 8,
    title: { en: 'Smoke on the Ridge', tr: 'Sırttaki Duman' },
    text: {
      en: 'Ayaz points with a shaking finger. Up on the forest ridge, a stone hut with a radio mast: the old ranger post. “Stove inside. Map on the wall. Radio, if the batteries live.” Getting there means a steep climb in fresh snow.',
      tr: 'Ayaz titreyen bir parmakla gösteriyor. Orman sırtının yukarısında telsiz direği olan taş bir kulübe: eski korucu kulübesi. “İçinde soba var. Duvarda harita. Piller sağsa telsiz de.” Oraya varmak, taze karda dik bir tırmanış demek.',
    },
    scene: 'snow_cabin', chapters: [2], minDay: 8, maxDay: 8, weight: 1, location: 'rangerPost',
    choices: [
      {
        id: 'map', text: { en: 'Study the trail map on the wall', tr: 'Duvardaki patika haritasını incele' },
        outcome: {
          en: 'The map shows the route over the high pass to the relief camp, every switchback and avalanche gully marked in red. You copy it onto the back of a bus ticket with a burnt stick.',
          tr: 'Harita yüksek geçitten yardım kampına giden yolu gösteriyor; her viraj ve çığ deresi kırmızıyla işaretli. Yanık bir çubukla bir otobüs biletinin arkasına kopyalıyorsun.',
        },
        effect: { stats: { energy: -10, morale: 8 }, setFlags: ['route_known', 'ranger_found', 'shelter_unlocked_ranger'], discover: ['highPass', 'reliefCamp'], learn: { en: 'The route over the high pass leads to the relief camp.', tr: 'Yüksek geçitten geçen yol yardım kampına çıkıyor.' } },
        tags: ['goal'],
      },
      {
        id: 'radio', text: { en: 'Try the ranger radio', tr: 'Korucu telsizini dene' },
        outcome: {
          en: 'The radio lights up for three seconds and dies. The batteries are flat. But the set itself works. With fresh batteries, you could call for help. You note the map on the wall too.',
          tr: 'Telsiz üç saniyeliğine yanıp sönüyor. Piller bitmiş. Ama cihazın kendisi çalışıyor. Yeni pillerle yardım çağırabilirsin. Duvardaki haritayı da not ediyorsun.',
        },
        effect: { stats: { energy: -10 }, setFlags: ['ranger_found', 'radio_quest', 'shelter_unlocked_ranger'], discover: ['highPass'] },
        tags: ['goal'],
      },
      {
        id: 'move', text: { en: 'Move everyone up to the ranger post', tr: 'Herkesi korucu kulübesine taşı' },
        outcome: {
          en: 'It takes all day to get Ayaz up the slope on a stretcher of skis. But by night the iron stove is glowing and for the first time in a week the walls don’t shake.',
          tr: 'Ayaz’ı kayaklardan yapılmış bir sedyeyle yokuşa çıkarmak bütün günü alıyor. Ama gece demir soba kızarıyor ve bir haftadır ilk kez duvarlar sarsılmıyor.',
        },
        effect: { stats: { energy: -20, morale: 10 }, setFlags: ['ranger_found', 'radio_quest', 'shelter_unlocked_ranger'], setShelter: 'ranger', rel: { ayaz: 8, greta: 8 } },
        tags: ['safe', 'help'],
      },
    ],
  },
  {
    id: 'bz_whiteout', scenario: 'blizzard', category: 'main', fixedDay: 12,
    title: { en: 'Whiteout', tr: 'Beyaz Körlük' },
    text: {
      en: 'You went out for wood in the morning. Now the world has vanished. Snow and cloud have merged into one white wall; you cannot see your own boots. The camp is somewhere close, maybe a hundred metres. Maybe not.',
      tr: 'Sabah odun için dışarı çıktın. Şimdi dünya yok oldu. Kar ve bulut tek bir beyaz duvarda birleşti; kendi botlarını göremiyorsun. Kamp yakında bir yerde, belki yüz metre. Belki de değil.',
    },
    scene: 'snow_pass', chapters: [3], minDay: 12, maxDay: 12, weight: 1,
    choices: [
      {
        id: 'compass', text: { en: 'Trust the compass and walk your bearing', tr: 'Pusulaya güven ve rotanda yürü' },
        outcome: {
          en: 'You count steps and keep the needle steady. Two hundred and twelve steps later, a dark shape: the camp. You stumble inside and laugh until you cough.',
          tr: 'Adımlarını sayıyor ve ibreyi sabit tutuyorsun. İki yüz on iki adım sonra karanlık bir şekil: kamp. Sendeleyerek içeri giriyor ve öksürene kadar gülüyorsun.',
        },
        effect: { stats: { energy: -8, morale: 6 }, weather: 'fog' },
        requires: { items: ['compass'] },
        tags: ['safe'],
      },
      {
        id: 'dig', text: { en: 'Dig into the snow and wait for it to pass', tr: 'Kara gömül ve geçmesini bekle' },
        outcome: {
          en: 'You scrape a hollow in a drift and curl up inside. Hours pass. When the white thins, you see the camp smoke forty metres away. You were nearly home the whole time.',
          tr: 'Bir kar yığınında bir oyuk kazıyıp içine kıvrılıyorsun. Saatler geçiyor. Beyazlık incelince kampın dumanını kırk metre ötede görüyorsun. Baştan beri neredeyse evdeydin.',
        },
        effect: { stats: { energy: -12, health: -6, morale: -2 }, weather: 'fog' },
        tags: ['safe'],
      },
      {
        id: 'walk', text: { en: 'Walk toward where you think camp is', tr: 'Kampın olduğunu düşündüğün yere yürü' },
        outcome: {
          en: 'You walk. And walk. Then, faintly, Greta banging a pot to guide you. You follow the sound home with frost in your eyebrows.',
          tr: 'Yürüyorsun. Ve yürüyorsun. Sonra, belli belirsiz, sana yol göstermek için tencereye vuran Greta. Kaşlarında kırağıyla sesi izleyerek eve dönüyorsun.',
        },
        effect: { stats: { energy: -14 }, weather: 'fog' },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'You walk in a circle for hours. When the whiteout lifts at dusk you are on the wrong slope, frostbitten and terrified. It takes until midnight to get back.',
            tr: 'Saatlerce daire çizerek yürüyorsun. Akşamüstü beyaz körlük kalktığında yanlış yamaçtasın; donmuş ve dehşet içinde. Geri dönmek gece yarısına kadar sürüyor.',
          },
          effect: { stats: { energy: -24, health: -16, morale: -8 }, weather: 'fog' },
        },
        tags: ['risky'],
      },
    ],
  },
  {
    id: 'bz_pass_scout', scenario: 'blizzard', category: 'main', fixedDay: 16,
    title: { en: 'Scouting the Pass', tr: 'Geçidi Keşif' },
    text: {
      en: 'The storm lulls for a few hours. Ayaz says this is the moment: someone must climb toward the high pass and mark a safe line through the avalanche gullies, so that when the final break comes, you can cross in a single day.',
      tr: 'Fırtına birkaç saatliğine duruluyor. Ayaz bunun tam zamanı olduğunu söylüyor: biri yüksek geçide doğru tırmanıp çığ derelerinin arasından güvenli bir hat işaretlemeli ki son açıklık geldiğinde tek günde geçebilesiniz.',
    },
    scene: 'snow_pass', chapters: [4], minDay: 16, maxDay: 16, weight: 1, location: 'highPass',
    choices: [
      {
        id: 'climb', text: { en: 'Climb and mark the route yourself', tr: 'Tırman ve güzergâhı kendin işaretle' },
        outcome: {
          en: 'You climb for five hours, planting branches as markers along the safest line. From the saddle you see it: floodlights in the next valley. The relief camp is real.',
          tr: 'Beş saat tırmanıyor, en güvenli hat boyunca işaret olarak dallar dikiyorsun. Boyundan onu görüyorsun: bir sonraki vadide projektörler. Yardım kampı gerçek.',
        },
        effect: { stats: { energy: -22, morale: 14 }, setFlags: ['route_known', 'pass_marked'], discover: ['reliefCamp'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A slab of snow breaks away beneath you and carries you fifty metres down the slope. You claw your way out, bruised and shaking, the route only half marked.',
            tr: 'Altındaki bir kar levhası kopup seni yamaçtan elli metre aşağı sürüklüyor. Morarmış ve titreyerek tırmalaya tırmalaya çıkıyorsun; güzergâh ancak yarıya kadar işaretli.',
          },
          effect: { stats: { energy: -24, health: -16 }, setFlags: ['route_known'] },
        },
        tags: ['goal', 'risky'],
      },
      {
        id: 'ayaz_guide', text: { en: 'Go with Ayaz. His leg can take it now', tr: 'Ayaz ile git. Bacağı artık dayanır' },
        outcome: {
          en: 'Ayaz reads the snow like a book, choosing ridges you would never trust. By noon the whole route is marked and he is grinning like a young man.',
          tr: 'Ayaz karı bir kitap gibi okuyor; senin asla güvenmeyeceğin sırtları seçiyor. Öğleye kadar bütün güzergâh işaretlenmiş ve genç bir adam gibi sırıtıyor.',
        },
        effect: { stats: { energy: -14, morale: 16 }, setFlags: ['route_known', 'pass_marked'], discover: ['reliefCamp'], rel: { ayaz: 10 } },
        requires: { flags: ['ayaz_leg_set'] },
        tags: ['goal', 'trust'],
      },
      {
        id: 'stay', text: { en: 'It is too dangerous. Stay and gather wood', tr: 'Çok tehlikeli. Kal ve odun topla' },
        outcome: {
          en: 'You spend the lull stocking firewood instead. Ayaz says nothing, but he stares at the pass for a long time.',
          tr: 'Durgunluğu bunun yerine odun stoklayarak geçiriyorsun. Ayaz bir şey söylemiyor ama uzun süre geçide bakıyor.',
        },
        effect: { stats: { energy: -8 }, addItems: { firewood: 2 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_final', scenario: 'blizzard', category: 'main', fixedDay: 20,
    title: { en: 'The Storm Breaks', tr: 'Fırtına Diniyor' },
    text: {
      en: 'Day twenty. The wind drops at dawn and the sky turns an impossible blue. Ayaz says the window will last eight hours, maybe less. Whatever you are going to do, you must do it now.',
      tr: 'Yirminci gün. Rüzgâr şafakta diniyor ve gökyüzü inanılmaz bir maviye dönüyor. Ayaz açıklığın sekiz saat, belki daha az süreceğini söylüyor. Ne yapacaksan şimdi yapmalısın.',
    },
    scene: 'snow_pass', chapters: [5], minDay: 20, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'march', text: { en: 'March for the relief camp over the high pass', tr: 'Yüksek geçidi aşıp yardım kampına yürü' },
        outcome: {
          en: 'You rope everyone together and start climbing toward the pass.',
          tr: 'Herkesi birbirine iple bağlayıp geçide doğru tırmanmaya başlıyorsun.',
        },
        effect: { setFlags: ['final_bz_march'], stats: { energy: -10 } },
        tags: ['goal', 'risky'],
      },
      {
        id: 'signal', text: { en: 'Radio for the helicopter and fire your signal', tr: 'Helikopter için telsizle çağrı yap ve işaret ver' },
        outcome: {
          en: 'You key the radio and give your position, then stamp a giant X into the snow and wait with the flare ready.',
          tr: 'Telsizin tuşuna basıp konumunu veriyor, sonra kara kocaman bir X çiziyor ve fişek hazır bekliyorsun.',
        },
        effect: { setFlags: ['final_bz_signal'] },
        requires: { flags: ['radio_contact'] },
        tags: ['goal'],
      },
      {
        id: 'stay', text: { en: 'Stay put. The mountain has taught you patience', tr: 'Yerinde kal. Dağ sana sabrı öğretti' },
        outcome: {
          en: 'You decide not to gamble on a few hours of blue sky. You bank the fire and wait.',
          tr: 'Birkaç saatlik mavi gökyüzü için kumar oynamamaya karar veriyorsun. Ateşi besleyip bekliyorsun.',
        },
        effect: { setFlags: ['final_bz_stay'], stats: { morale: 2 } },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ main quest (random)
  {
    id: 'bz_radio_fix', scenario: 'blizzard', category: 'main',
    title: { en: 'Calling Out', tr: 'Çağrı' },
    text: {
      en: 'The ranger radio sits on its shelf, dead. You have scavenged batteries in your pocket, cold and possibly half drained. If you warm them against your body first, they might hold enough charge for one call.',
      tr: 'Korucu telsizi rafında ölü duruyor. Cebinde topladığın piller var; soğuk ve belki yarı yarıya boş. Önce onları vücudunda ısıtırsan tek bir çağrıya yetecek kadar şarj tutabilirler.',
    },
    scene: 'snow_cabin', chapters: [2, 3, 4, 5], minDay: 8, maxDay: 19, weight: 9, location: 'rangerPost',
    conditions: { flags: ['ranger_found'], items: ['batteries'], notFlags: ['radio_contact'] },
    choices: [
      {
        id: 'warm', text: { en: 'Warm the batteries inside your coat, then call', tr: 'Pilleri montunun içinde ısıt, sonra çağrı yap' },
        outcome: {
          en: 'After an hour against your chest, the batteries wake the radio. A mountain rescue dispatcher answers on the second try. They know about the bus. They will fly the moment the storm breaks.',
          tr: 'Göğsünde bir saat kaldıktan sonra piller telsizi uyandırıyor. İkinci denemede bir dağ kurtarma operatörü cevap veriyor. Otobüsü biliyorlar. Fırtına diner dinmez uçacaklar.',
        },
        effect: { stats: { morale: 20 }, removeItems: { batteries: 1 }, setFlags: ['radio_contact'], learn: { en: 'Mountain rescue will fly as soon as the storm breaks.', tr: 'Dağ kurtarma fırtına diner dinmez uçacak.' } },
        tags: ['goal'],
      },
      {
        id: 'rush', text: { en: 'Put them straight in and call now', tr: 'Hemen tak ve şimdi çağrı yap' },
        outcome: {
          en: 'A burst of static, a voice, your position shouted twice before the radio dies again. Did they get it? A crackle that might be “copy” is all you hear.',
          tr: 'Bir parazit patlaması, bir ses; telsiz yeniden ölmeden önce konumunu iki kez bağırıyorsun. Aldılar mı? Duyduğun tek şey “anlaşıldı” olabilecek bir cızırtı.',
        },
        effect: { stats: { morale: 10 }, removeItems: { batteries: 1 }, setFlags: ['radio_contact'] },
        risk: {
          failChance: 0.5,
          outcome: {
            en: 'The cold batteries give one flicker and die for good. Nobody heard you. You will need more batteries.',
            tr: 'Soğuk piller bir kez titreyip tamamen ölüyor. Kimse seni duymadı. Daha fazla pile ihtiyacın olacak.',
          },
          effect: { stats: { morale: -8 }, removeItems: { batteries: 1 } },
        },
        tags: ['risky', 'goal'],
      },
    ],
  },
  {
    id: 'bz_ayaz_leg', scenario: 'blizzard', category: 'survivor',
    title: { en: 'Ayaz’s Leg', tr: 'Ayaz’ın Bacağı' },
    text: {
      en: 'Ayaz’s leg is swollen and dark around the splint. Greta says the bone has to be reset properly, now, or he will never walk again, and you will lose the only person who knows the way over the mountain.',
      tr: 'Ayaz’ın bacağı atelin etrafında şişmiş ve kararmış. Greta kemiğin hemen, düzgünce yerine oturtulması gerektiğini söylüyor; yoksa bir daha asla yürüyemeyecek ve dağın öbür tarafına giden yolu bilen tek kişiyi kaybedeceksiniz.',
    },
    scene: 'snow_cabin', chapters: [1, 2, 3, 4], minDay: 3, maxDay: 15, weight: 6,
    characters: ['ayaz', 'greta'],
    conditions: { notFlags: ['ayaz_leg_set'], notCharStates: { ayaz: ['gone', 'missing'] } },
    choices: [
      {
        id: 'reset', text: { en: 'Hold him down while Greta resets the bone', tr: 'Greta kemiği yerine oturturken onu tut' },
        outcome: {
          en: 'Ayaz bites a leather strap and screams into it. There is a crunch you will never forget. Then Greta sits back, pale and satisfied. “Two weeks,” she says. Ayaz grips your hand. “I owe you a mountain.”',
          tr: 'Ayaz deri bir kayışı ısırıp içine çığlık atıyor. Hiç unutamayacağın bir çıtırtı. Sonra Greta solgun ve memnun geri çekiliyor. “İki hafta,” diyor. Ayaz elini sıkıyor. “Sana bir dağ borçluyum.”',
        },
        effect: { stats: { energy: -6, morale: 6 }, setFlags: ['ayaz_leg_set', 'route_known'], rel: { ayaz: 25, greta: 10 }, charState: { ayaz: 'companion' }, helped: ['ayaz'], learn: { en: 'Ayaz knows the route over the high pass.', tr: 'Ayaz yüksek geçitten geçen yolu biliyor.' } },
        tags: ['help'],
      },
      {
        id: 'painkillers', text: { en: 'Give him your painkillers first', tr: 'Önce ona ağrı kesicilerini ver' },
        outcome: {
          en: 'The pills take the edge off. The reset goes cleanly, and afterwards Ayaz sleeps for fourteen hours. When he wakes, he draws you the route over the pass in the frost on the window.',
          tr: 'Haplar acıyı biraz alıyor. Kemik temizce yerine oturuyor ve sonra Ayaz on dört saat uyuyor. Uyandığında geçitten geçen yolu sana camdaki kırağının üstüne çiziyor.',
        },
        effect: { removeItems: { painkillers: 1 }, setFlags: ['ayaz_leg_set', 'route_known'], rel: { ayaz: 30 }, charState: { ayaz: 'companion' }, helped: ['ayaz'] },
        requires: { items: ['painkillers'] },
        tags: ['help'],
      },
      {
        id: 'wait', text: { en: 'Wait. Moving the bone could make it worse', tr: 'Bekle. Kemiği oynatmak durumu kötüleştirebilir' },
        outcome: {
          en: 'Greta argues, then gives up. Ayaz says nothing. The leg will heal crooked if it heals at all.',
          tr: 'Greta tartışıyor, sonra vazgeçiyor. Ayaz bir şey söylemiyor. Bacak iyileşirse bile çarpık iyileşecek.',
        },
        effect: { rel: { ayaz: -15, greta: -10 }, stats: { morale: -4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'bz_map_cabin', scenario: 'blizzard', category: 'exploration',
    title: { en: 'The Hunter’s Cabin', tr: 'Avcı Kulübesi' },
    text: {
      en: 'Half buried in the forest you find a tiny log cabin, its chimney cold. Inside: a cot, a cast-iron pan, snowshoes hanging on a nail and a drawer that sticks.',
      tr: 'Ormanda yarısı gömülü küçücük bir kütük kulübe buluyorsun, bacası soğuk. İçinde bir portatif yatak, bir döküm tava, bir çivide asılı kar ayakkabıları ve sıkışan bir çekmece var.',
    },
    scene: 'snow_forest', chapters: [1, 2, 3, 4], minDay: 3, maxDay: 16, weight: 5, location: 'pineForest',
    choices: [
      {
        id: 'drawer', text: { en: 'Force the stuck drawer', tr: 'Sıkışan çekmeceyi zorla' },
        outcome: {
          en: 'Inside: a brass compass, a hand-drawn hunting map of the valley with the pass marked, and a box of matches. You hold the compass like treasure.',
          tr: 'İçinde bir pirinç pusula, geçidin işaretli olduğu vadinin elle çizilmiş bir av haritası ve bir kutu kibrit var. Pusulayı bir hazine gibi tutuyorsun.',
        },
        effect: { stats: { energy: -4, morale: 8 }, addItems: { compass: 1 }, setFlags: ['route_known'] },
        tags: ['explore'],
      },
      {
        id: 'snowshoes', text: { en: 'Take the snowshoes', tr: 'Kar ayakkabılarını al' },
        outcome: {
          en: 'Real snowshoes, wood and rawhide. The walk back takes half the time. You feel like you have been given wings.',
          tr: 'Gerçek kar ayakkabıları; ahşap ve ham deri. Dönüş yürüyüşü yarı süre alıyor. Kanat verilmiş gibi hissediyorsun.',
        },
        effect: { stats: { energy: -2, morale: 6 }, addItems: { snowshoes: 1 } },
        visibleIf: { notItems: ['snowshoes'] },
        tags: ['explore'],
      },
      {
        id: 'sleep', text: { en: 'Light the stove and rest here for the day', tr: 'Sobayı yak ve günü burada dinlenerek geçir' },
        outcome: {
          en: 'The little stove heats the cabin in minutes. You sleep for six hours straight and wake up warm for the first time in days.',
          tr: 'Küçük soba kulübeyi dakikalar içinde ısıtıyor. Altı saat deliksiz uyuyor ve günlerdir ilk kez sıcak uyanıyorsun.',
        },
        effect: { stats: { energy: 16, health: 4, morale: 6 } },
        tags: ['rest'],
      },
    ],
  },
];
