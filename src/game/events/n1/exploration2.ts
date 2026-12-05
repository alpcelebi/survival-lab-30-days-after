import type { GameEvent } from '../../models/types';

/** N1 exploration events, part 2 (chapter 2–3, further afield). */
export const N1_EXPLORATION_2: GameEvent[] = [
  {
    id: 'ex_hospital',
    category: 'exploration',
    title: { en: 'St. Avel Reception', tr: 'St. Avel Kabul Salonu' },
    text: {
      en: 'The reception hall of St. Avel Hospital smells of standing water and disinfectant. A brown tide line runs along the walls at knee height, and wheelchairs stand in the shallows like abandoned boats. Behind the triage desk, a whiteboard still lists patients in blue marker, half of them crossed out with a single neat line. A sign points down to the basement pharmacy, where no light reaches. The records office upstairs has a door that someone has forced, then carefully closed again.',
      tr: 'St. Avel Hastanesi’nin kabul salonu durgun su ve dezenfektan kokuyor. Duvarlar boyunca diz hizasında kahverengi bir su izi var; tekerlekli sandalyeler sığ suyun içinde terk edilmiş kayıklar gibi duruyor. Triyaj masasının arkasındaki beyaz tahtada hâlâ mavi kalemle hasta adları yazılı, yarısının üstü tek ve düzgün bir çizgiyle çizilmiş. Bir tabela, hiç ışık ulaşmayan bodrumdaki eczaneyi gösteriyor. Üst kattaki kayıt odasının kapısını biri zorlayıp açmış, sonra özenle yeniden kapatmış.',
    },
    scene: 'hospital_reception',
    chapters: [2, 3], minDay: 6, maxDay: 17, weight: 2,
    location: 'hospital',
    choices: [
      {
        id: 'records_office',
        text: { en: 'Wade through the hall to the records office', tr: 'Salonu yürüyerek geç, kayıt odasına çık' },
        outcome: {
          en: 'The records office is dry. In a staff locker you find a sealed first-aid kit and a plastic access card on a lanyard, the kind that opens doors in buildings that once had power. The photo shows a smiling woman in scrubs. You hang it around your neck.',
          tr: 'Kayıt odası kuru. Bir personel dolabında mühürlü bir ilk yardım çantası ve bir boyun askısında plastik bir giriş kartı buluyorsun; bir zamanlar elektriği olan binalarda kapı açan türden. Fotoğrafta önlüklü, gülümseyen bir kadın var. Kartı boynuna asıyorsun.',
        },
        effect: { stats: { energy: -12 }, addItems: { firstAid: 1, accessCard: 1 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'Under the dark water your foot finds a gap where a floor grate has been lifted. You go down to the hip and gash your shin on the edge. You make it out, soaked and bleeding, with nothing but the certainty that this place is not finished with you.',
            tr: 'Karanlık suyun altında ayağın, kaldırılmış bir ızgaranın bıraktığı boşluğa basıyor. Kalçana kadar batıp kaval kemiğini kenarına sürtüyorsun. Sırılsıklam ve kanayarak çıkıyorsun; elinde yalnızca buranın seninle işinin bitmediği hissi var.',
          },
          effect: { stats: { energy: -12, health: -10, morale: -4 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'basement_pharmacy',
        text: { en: 'Take your flashlight down to the basement pharmacy', tr: 'Fenerini alıp bodrumdaki eczaneye in' },
        outcome: {
          en: 'Your torch beam slides over smashed cabinets until it finds a locked cupboard that the looters gave up on. The hinges are cheap. Inside: boxed bandages and two strips of painkillers, the labels in a language you do not read. Your torch flickers once on the way out.',
          tr: 'Fenerinin ışığı parçalanmış dolapların üstünde kayarak yağmacıların vazgeçtiği kilitli bir dolabı buluyor. Menteşeler ucuz. İçinde: kutulu sargı bezleri ve okuyamadığın bir dilde etiketlenmiş iki şerit ağrı kesici. Çıkarken fenerin bir kez titriyor.',
        },
        effect: { stats: { energy: -10 }, addItems: { bandage: 2, painkillers: 2 } },
        requires: { items: ['flashlight'] },
        tags: ['explore'],
      },
      {
        id: 'read_board',
        text: { en: 'Read the whiteboard and the notices by the desk', tr: 'Beyaz tahtayı ve masadaki duyuruları oku' },
        outcome: {
          en: 'Under the patient list, someone has pinned a transport notice dated the third day: all remaining patients moved by boat from the harbour terminal. Not the station. The harbour. You read it three times. The crossed-out names stay with you longer than you would like.',
          tr: 'Hasta listesinin altına biri üçüncü güne tarihli bir nakil duyurusu iğnelemiş: kalan tüm hastalar liman terminalinden tekneyle taşındı. İstasyondan değil. Limandan. Üç kez okuyorsun. Üstü çizili isimler aklında istediğinden uzun süre kalıyor.',
        },
        effect: {
          stats: { energy: -3, morale: -2 }, setFlags: ['ex_hospital_board'],
          learn: { en: 'St. Avel’s last patients were evacuated by boat from the harbour, not the station.', tr: 'St. Avel’in son hastaları istasyondan değil, limandan tekneyle tahliye edilmiş.' },
        },
        tags: ['safe', 'goal'],
      },
    ],
  },
  {
    id: 'ex_garage',
    category: 'exploration',
    title: { en: 'Level Minus Two', tr: 'Eksi İkinci Kat' },
    text: {
      en: 'The multistorey car park under the old shopping arcade is a cave of concrete and dust. Cars sit where they were left on the first night, some with doors open, some with sunshades still folded across the windscreens. A delivery van with a cracked side door is parked across two bays near the ramp. Your footsteps echo down to level minus two, where it is very dark, and where a hatchback’s boot stands open on what looks like a toolbox.',
      tr: 'Eski alışveriş pasajının altındaki katlı otopark betondan ve tozdan bir mağara. Arabalar ilk gece bırakıldıkları yerde duruyor; kimisinin kapıları açık, kimisinin ön camına hâlâ güneşlik katlanmış. Rampanın yanında, yan kapısı çatlak bir teslimat kamyoneti iki park yerine yayılmış. Ayak seslerin eksi ikinci kata kadar yankılanıyor; orası çok karanlık ve bir hatchback’in açık bagajında alet kutusuna benzer bir şey duruyor.',
    },
    scene: 'parking_garage',
    chapters: [2, 3], minDay: 6, maxDay: 16, weight: 2,
    choices: [
      {
        id: 'search_cars',
        text: { en: 'Go down to minus two and search the cars', tr: 'Eksi ikiye in ve arabaları ara' },
        outcome: {
          en: 'The hatchback’s toolbox holds a multitool, a roadside repair kit, a coil of tow rope and a bag of spare batteries for a child’s ride-on car. In a glovebox nearby, a parking ticket from a month ago and a photo of a dog. You take the tools and leave the dog.',
          tr: 'Hatchback’in alet kutusundan bir çok amaçlı alet, bir yol onarım seti, bir kangal çekme halatı ve bir çocuğun akülü arabası için bir torba yedek pil çıkıyor. Yakındaki bir torpidoda bir ay önceki bir park fişi ve bir köpek fotoğrafı. Aletleri alıp köpeği bırakıyorsun.',
        },
        effect: { stats: { energy: -10 }, addItems: { multitool: 1, rope: 1, batteries: 2, repairKit: 1 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'On the ramp to minus two your boots hit a slick of old oil and you slide the length of it, landing hard against a pillar. You lie in the dark for a while, counting your breaths, then crawl back up toward the grey light with empty hands.',
            tr: 'Eksi ikiye inen rampada botların eski bir yağ birikintisine basıyor ve rampanın sonuna kadar kayıp bir sütuna sertçe çarpıyorsun. Bir süre karanlıkta yatıp nefeslerini sayıyor, sonra elin boş, gri ışığa doğru sürünerek çıkıyorsun.',
          },
          effect: { stats: { energy: -10, health: -8, morale: -3 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'van_radio',
        text: { en: 'Unscrew the delivery van’s portable radio and battery', tr: 'Teslimat kamyonetinin taşınabilir radyosunu ve aküsünü sök' },
        outcome: {
          en: 'The driver had clipped a battered shortwave set under the dashboard. Your multitool frees it in twenty minutes, along with a pair of batteries taped to the back. When you turn the dial outside, it hisses into life. Somewhere, somebody is still talking.',
          tr: 'Sürücü, gösterge panelinin altına hırpalanmış bir kısa dalga radyo tutturmuş. Çok amaçlı aletin onu, arkasına bantlanmış iki pille birlikte yirmi dakikada kurtarıyor. Dışarıda kadranı çevirince cızırdayarak canlanıyor. Bir yerlerde biri hâlâ konuşuyor.',
        },
        effect: { stats: { energy: -8, morale: 5 }, addItems: { radio: 1, batteries: 2 } },
        requires: { items: ['multitool'] },
        tags: ['explore'],
      },
      {
        id: 'rest_van',
        text: { en: 'Climb into the van and sleep for a few hours', tr: 'Kamyonete gir ve birkaç saat uyu' },
        outcome: {
          en: 'You lock the van from inside and stretch out on a pile of flattened parcels. The concrete keeps out the weather and the sounds of the city. You sleep deeply for the first time in days and wake stiff, thirsty and strangely calm.',
          tr: 'Kamyoneti içeriden kilitleyip yassılmış koli yığınının üstüne uzanıyorsun. Beton havayı da şehrin seslerini de dışarıda tutuyor. Günlerdir ilk kez derin uyuyor, tutulmuş, susamış ve garip bir şekilde sakin uyanıyorsun.',
        },
        effect: { stats: { energy: 14, water: -4, morale: -1 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'ex_library',
    category: 'exploration',
    title: { en: 'The Merrow Library', tr: 'Merrow Kütüphanesi' },
    text: {
      en: 'Half the roof of Merrow Central Library has fallen into the reading room, and pigeons nest in the light fittings. Books are everywhere, swollen with rain. Yet the map room at the back is still dry under its iron staircase, its long drawers jammed shut by a collapsed shelf. A glass office marked ARCHIVE – STAFF ONLY has an electronic lock with a battery backup, its small green light still blinking patiently. Somebody has left a reading lamp and a chair beside the poetry shelves.',
      tr: 'Merrow Merkez Kütüphanesi’nin çatısının yarısı okuma salonuna çökmüş, güvercinler lamba armatürlerinde yuva yapmış. Kitaplar her yerde, yağmurdan şişmiş. Yine de arkadaki harita odası demir merdivenin altında hâlâ kuru; uzun çekmeceleri yıkılmış bir rafın altında sıkışmış. ARŞİV – YALNIZCA PERSONEL yazan camlı bir ofisin pil destekli elektronik bir kilidi var; küçük yeşil ışığı hâlâ sabırla yanıp sönüyor. Biri şiir raflarının yanına bir okuma lambası ve bir sandalye bırakmış.',
    },
    scene: 'library_ruin',
    chapters: [2, 3], minDay: 7, maxDay: 17, weight: 2,
    choices: [
      {
        id: 'map_drawers',
        text: { en: 'Dig the map room drawers out from under the shelf', tr: 'Harita odasının çekmecelerini rafın altından çıkar' },
        outcome: {
          en: 'It takes an hour of shifting soaked encyclopedias. The drawers hold coastal charts, survey maps and, rolling in the bottom of one, a brass hiking compass in a leather case. Its needle swings and settles, pointing at the broken wall. North is still where it was.',
          tr: 'Islanmış ansiklopedileri kaydırmak bir saat sürüyor. Çekmecelerde kıyı haritaları, arazi haritaları ve birinin dibinde yuvarlanan, deri kılıfında pirinç bir yürüyüş pusulası var. İbresi sallanıp duruyor ve yıkık duvarı gösteriyor. Kuzey hâlâ olduğu yerde.',
        },
        effect: {
          stats: { energy: -12 }, addItems: { compass: 1 },
          learn: { en: 'Old coastal charts show a road along the shore toward the northern valleys.', tr: 'Eski kıyı haritaları, sahil boyunca kuzey vadilerine uzanan bir yol gösteriyor.' },
        },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'As you lever the shelf, the iron staircase above groans and drops a shower of plaster and books onto your back. You get out from under it bruised and coughing. The drawers stay jammed, and the pigeons resettle above you as if nothing happened.',
            tr: 'Rafı kaldırırken üstteki demir merdiven inliyor ve sırtına bir sıva ve kitap yağmuru indiriyor. Altından berelenmiş ve öksürerek çıkıyorsun. Çekmeceler sıkışık kalıyor; güvercinler hiçbir şey olmamış gibi tepende yeniden yerleşiyor.',
          },
          effect: { stats: { energy: -12, health: -7 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'archive_card',
        text: { en: 'Swipe the access card at the archive office', tr: 'Giriş kartını arşiv ofisinde okut' },
        outcome: {
          en: 'The lock clicks green. Inside, among boxes of council minutes, you find a staff repair kit and spare batteries. Pinned to the noticeboard, a regional grid bulletin mentions “LANTERN-9 balancing trials” scheduled for last month. The name means nothing to you yet, but you copy it down.',
          tr: 'Kilit yeşil yanıp tık diye açılıyor. İçeride, belediye tutanaklarıyla dolu kutuların arasında bir personel onarım seti ve yedek piller buluyorsun. Pano üstüne iğnelenmiş bölgesel şebeke bülteni, geçen aya planlanmış “FENER-9 dengeleme denemeleri”nden söz ediyor. İsim sana henüz bir şey ifade etmiyor ama not alıyorsun.',
        },
        effect: {
          stats: { energy: -6 }, addItems: { repairKit: 1, batteries: 1 }, setFlags: ['ex_library_bulletin'],
          learn: { en: 'A grid bulletin mentioned “LANTERN-9 balancing trials” just before the Silence.', tr: 'Bir şebeke bülteni, Sessizlikten hemen önce “FENER-9 dengeleme denemeleri”nden söz ediyordu.' },
        },
        requires: { items: ['accessCard'] },
        tags: ['explore', 'goal'],
      },
      {
        id: 'read_awhile',
        text: { en: 'Sit by the poetry shelves and read for an hour', tr: 'Şiir raflarının yanına otur ve bir saat oku' },
        outcome: {
          en: 'You choose a thin book at random and read it in the chair someone left. The poems are about the sea and about leaving. For an hour the city is just weather outside a window. When you stand, something in your chest has unclenched.',
          tr: 'Rastgele ince bir kitap seçip birinin bıraktığı sandalyede okuyorsun. Şiirler deniz ve gitmek üzerine. Bir saat boyunca şehir, bir pencerenin dışındaki havadan ibaret. Kalktığında göğsünde bir şey gevşemiş.',
        },
        effect: { stats: { morale: 12, energy: 2 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'ex_kiln_salvage',
    category: 'exploration',
    title: { en: 'Copper at Kiln Street', tr: 'Kiln Sokağı’nda Bakır' },
    text: {
      en: 'Kiln Street Works runs along the canal: warehouses, silent cranes, roller shutters painted with old company names. Ozan’s sketch leads you to a yard behind a scooter repair shop, where a stocky man with grease to the elbows is stripping a generator. Teo Marsh. Behind him, shelf after shelf of salvaged electronics, sorted into labelled crates. “Radio boards?” he says, when you show him the drawing on your hand. “Got three. One might even work. What’s it worth to you?”',
      tr: 'Kiln Sokağı Atölyeleri kanal boyunca uzanıyor: depolar, sessiz vinçler, eski şirket adlarıyla boyanmış kepenkler. Ozan’ın krokisi seni bir motosiklet tamirhanesinin arkasındaki avluya götürüyor; dirseklerine kadar yağa bulanmış tıknaz bir adam bir jeneratörü söküyor. Teo Marsh. Arkasında raf raf kurtarılmış elektronik parça, etiketli kasalara ayrılmış. Elindeki çizimi gösterince “Radyo kartı mı?” diyor. “Üç tane var. Biri belki çalışır bile. Senin için değeri ne?”',
    },
    scene: 'industrial_yard',
    chapters: [2, 3, 4], minDay: 10, maxDay: 24, weight: 1,
    scheduledOnly: true,
    location: 'industrial',
    characters: ['teo'],
    choices: [
      {
        id: 'pay_teo',
        text: { en: 'Pay Teo with a tin of food for the board', tr: 'Kart için Teo’ya bir konserve öde' },
        outcome: {
          en: 'Teo weighs the tin in his palm like a jeweller, then wraps a grey board with a gold edge in a rag and hands it over. “Tell Ozan it’s tested. Tell him it cost you dinner.” He almost smiles. The radio component is yours.',
          tr: 'Teo konserveyi bir kuyumcu gibi avucunda tartıyor, sonra altın kenarlı gri bir kartı bir beze sarıp uzatıyor. “Ozan’a test edildiğini söyle. Sana bir akşam yemeğine mal olduğunu da söyle.” Neredeyse gülümsüyor. Radyo parçası artık senin.',
        },
        effect: { removeItems: { cannedFood: 1 }, addItems: { radioPart: 1 }, rel: { teo: 10 }, trust: { teo: 5 } },
        requires: { items: ['cannedFood'] },
        tags: ['goal'],
      },
      {
        id: 'work_for_it',
        text: { en: 'Offer a day hauling engine blocks for him', tr: 'Onun için bir gün motor bloğu taşımayı teklif et' },
        outcome: {
          en: 'You spend the day dragging engine blocks across the yard and holding torches while he swears at a carburettor. At dusk Teo tosses you the board and a bottle of water. “You work like you mean it. Come back if you need something fixed.”',
          tr: 'Günü motor bloklarını avlu boyunca sürükleyerek ve o bir karbüratöre söverken fener tutarak geçiriyorsun. Akşamüstü Teo sana kartı ve bir şişe su fırlatıyor. “Ciddi çalışıyorsun. Tamir edilecek bir şey olursa yine gel.”',
        },
        effect: {
          stats: { energy: -14, food: -6 }, addItems: { radioPart: 1, waterBottle: 1 }, rel: { teo: 15 }, trust: { teo: 12 },
          charState: { teo: 'ally' }, setFlags: ['teo_ally'], helped: ['teo'],
        },
        tags: ['goal', 'help'],
      },
      {
        id: 'scavenge_yard',
        text: { en: 'Thank him, then search the scrap barges yourself', tr: 'Teşekkür et, sonra hurda mavnalarını kendin ara' },
        outcome: {
          en: 'Two barges down the canal, inside a flooded wheelhouse, you find a marine radio with its board intact. It takes cold hands and a long afternoon to free it. Teo watches you walk past with it and raises an eyebrow, impressed despite himself.',
          tr: 'Kanalda iki mavna ötede, su basmış bir dümen evinde kartı sağlam bir denizci telsizi buluyorsun. Onu kurtarmak üşümüş eller ve uzun bir öğleden sonra istiyor. Teo önünden onunla geçişini izliyor ve kendine rağmen etkilenmiş, bir kaşını kaldırıyor.',
        },
        effect: { stats: { energy: -16 }, addItems: { radioPart: 1 }, rel: { teo: 3 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The wheelhouse deck is rotten. You go through it into waist-deep canal water, and the board you were reaching for cracks in two against the hull. You climb out shivering. Teo is waiting with a towel and a look that says: should have paid.',
            tr: 'Dümen evinin güvertesi çürük. Delip bel hizasında kanal suyuna düşüyorsun ve uzandığın kart gövdeye çarpıp ikiye ayrılıyor. Titreyerek çıkıyorsun. Teo elinde bir havlu ve “parasını verseydin” diyen bir bakışla bekliyor.',
          },
          effect: { stats: { energy: -16, health: -8, morale: -5 }, rel: { teo: 2 } },
        },
        tags: ['explore', 'risky', 'independent'],
      },
      {
        id: 'not_today',
        text: { en: 'Haggle for a while, then leave empty-handed', tr: 'Bir süre pazarlık et, sonra eli boş ayrıl' },
        outcome: {
          en: '“Suit yourself,” Teo says, and goes back to his generator. The board stays on his shelf, gold edge glinting. On the walk home you think of Ozan on his hill, waiting, and wonder what else might buy you a second chance.',
          tr: '“Sen bilirsin,” diyor Teo ve jeneratörüne dönüyor. Kart rafında kalıyor, altın kenarı parlıyor. Eve yürürken tepesinde bekleyen Ozan’ı düşünüyor, sana ikinci bir şans satın alabilecek başka ne olabileceğini merak ediyorsun.',
        },
        effect: { stats: { morale: -3 }, rel: { teo: -3 } },
        tags: ['independent'],
      },
    ],
  },
];
