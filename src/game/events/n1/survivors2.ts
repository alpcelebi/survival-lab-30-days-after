import type { GameEvent } from '../../models/types';

/** N1 survivor encounters, part 2. */
export const N1_SURVIVORS_2: GameEvent[] = [
  {
    id: 'sv_silas',
    category: 'survivor',
    title: { en: 'The Smiling Trader', tr: 'Gülümseyen Tüccar' },
    text: {
      en: 'Under the arches of the old flower market, a man in a camel coat has laid out a blanket of goods like a jeweller’s window: batteries in neat towers, a pair of walking boots, sealed medicine, and a grey circuit board with a gold edge. “Silas Crane,” he says, with a smile that arrives a moment before his eyes do. “Everything here is genuine. Mostly. I take food, water, tools. Promises I take only from people I like, and I’ve only just met you.”',
      tr: 'Eski çiçek pazarının kemerleri altında deve tüyü paltolu bir adam, mallarını bir kuyumcu vitrini gibi bir battaniyeye dizmiş: düzgün kuleler halinde piller, bir çift yürüyüş botu, mühürlü ilaçlar ve altın kenarlı gri bir devre kartı. “Silas Crane,” diyor; gülümsemesi gözlerinden bir an önce geliyor. “Buradaki her şey hakiki. Çoğunlukla. Yiyecek, su, alet alırım. Sözü yalnızca sevdiğim insanlardan alırım, seninle de daha yeni tanıştık.”',
    },
    scene: 'market_trade',
    chapters: [2, 3], minDay: 6, maxDay: 16, weight: 2.5,
    characters: ['silas'],
    followUps: ['dl_silas_reckoning'],
    choices: [
      {
        id: 'buy_part',
        text: { en: 'Trade your multitool for the radio board', tr: 'Çok amaçlı aletini radyo kartıyla takas et' },
        outcome: {
          en: 'Silas tests the multitool’s every blade before he hands over the board, wrapped in a page of newspaper. “Military surplus,” he says. “Ask your friend on the hill.” The gold edge is real; the serial numbers match Ozan’s sketch. For once, a fair deal.',
          tr: 'Silas kartı bir gazete sayfasına sarıp uzatmadan önce çok amaçlı aletin her bıçağını deniyor. “Askerî fazlalık,” diyor. “Tepedeki arkadaşına sor.” Altın kenar gerçek; seri numaraları Ozan’ın krokisiyle uyuşuyor. Bir kereliğine adil bir alışveriş.',
        },
        effect: { removeItems: { multitool: 1 }, addItems: { radioPart: 1 }, setFlags: ['silas_deal'], rel: { silas: 10 }, trust: { silas: 5 } },
        requires: { items: ['multitool'] },
        visibleIf: { flags: ['radio_part_quest'] },
        tags: ['goal'],
      },
      {
        id: 'buy_boots',
        text: { en: 'Pay a day’s rations for the boots and batteries', tr: 'Botlar ve piller için bir günlük erzak öde' },
        outcome: {
          en: 'The boots are good leather, broken in by someone else’s miles. He throws in two batteries “for goodwill.” You walk away lighter in the stomach and surer on your feet. Silas waves after you like an old friend, which you suspect is how he waves at everyone.',
          tr: 'Botlar iyi deri, başka birinin kilometreleriyle alıştırılmış. “Hatır için” iki pil de ekliyor. Miden daha hafif, adımların daha emin uzaklaşıyorsun. Silas arkandan eski bir dost gibi el sallıyor; herkese böyle el salladığından şüpheleniyorsun.',
        },
        effect: { stats: { food: -12, water: -6 }, addItems: { boots: 1, batteries: 2 }, setFlags: ['silas_deal'], rel: { silas: 5 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'Two streets later the left sole flaps loose; the leather is glued cardboard under a shiny coat. The batteries are dead. When you go back to the arches, Silas’s blanket is gone. You keep the food you did not eat in your memory for a long time.',
            tr: 'İki sokak sonra sol taban gevşeyip sallanıyor; deri dediği, parlak bir kaplamanın altında yapıştırılmış karton. Piller ölü. Kemerlere döndüğünde Silas’ın battaniyesi yok. Yemediğin yiyeceği uzun süre aklında tutuyorsun.',
          },
          effect: { stats: { food: -12, water: -6, morale: -6 }, setFlags: ['silas_cheated', 'sv_silas_fooled_you'], rel: { silas: -15 }, schedule: [{ eventId: 'dl_silas_reckoning', inDays: 4 }] },
        },
        tags: ['risky'],
      },
      {
        id: 'cheat_him',
        text: { en: 'Pay with a tin you have secretly filled with gravel', tr: 'Gizlice çakılla doldurduğun bir konserveyle öde' },
        outcome: {
          en: 'You hand over the resealed tin with a straight face. Silas weighs it, smiles, and passes you two towers of batteries and the walking boots. You are three streets away before your heart slows down. It will not stay quiet, this kind of thing. It never does.',
          tr: 'Yeniden kapattığın konserveyi yüzün hiç kıpırdamadan uzatıyorsun. Silas tartıyor, gülümsüyor ve sana iki kule pil ile yürüyüş botlarını veriyor. Kalbin yavaşlamadan üç sokak uzaklaşmış oluyorsun. Bu tür şeyler sessiz kalmaz. Hiç kalmaz.',
        },
        effect: { stats: { morale: -4 }, addItems: { batteries: 2, boots: 1 }, setFlags: ['silas_cheated', 'sv_silas_you_cheated'], schedule: [{ eventId: 'dl_silas_reckoning', inDays: 5 }] },
        risk: {
          failChance: 0.45,
          outcome: {
            en: 'Silas shakes the tin beside his ear, listens to the gravel, and laughs with real delight. “Oh, I like you.” Then two large men step out from behind the arches, and the fee for wasting his time is a day’s food. He keeps the tin as a souvenir.',
            tr: 'Silas konserveyi kulağının yanında sallıyor, çakılı dinliyor ve gerçek bir keyifle gülüyor. “Ah, seni sevdim.” Sonra kemerlerin arkasından iki iri adam çıkıyor ve vaktini harcamanın bedeli bir günlük yiyecek. Konserveyi hatıra olarak saklıyor.',
          },
          effect: { stats: { food: -10, morale: -6 }, rel: { silas: -15 } },
        },
        tags: ['selfish', 'risky'],
      },
      {
        id: 'browse',
        text: { en: 'Browse, ask about rumours, and buy nothing', tr: 'Göz gezdir, söylentileri sor ve hiçbir şey alma' },
        outcome: {
          en: 'Silas does not mind. He tells you, for free, that the station is crowded and the camp is short on medicine, and that a woman named Iris asks too many questions. “Information is my loss leader,” he says. You leave with nothing and a head full of gossip.',
          tr: 'Silas aldırmıyor. Sana bedavaya istasyonun kalabalık, kampın ilaç sıkıntısında olduğunu ve Iris adında bir kadının fazla soru sorduğunu anlatıyor. “Bilgi benim zararına sattığım mal,” diyor. Elin boş, kafan dedikoduyla dolu ayrılıyorsun.',
        },
        effect: { stats: { morale: 2 }, rel: { silas: 2 }, discover: ['station', 'camp'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'sv_nadia',
    category: 'survivor',
    title: { en: 'The Clinic at Linden', tr: 'Ihlamur’daki Revir' },
    text: {
      en: 'It is a clinic day at Linden Pharmacy. Six people wait on folding chairs while a broad woman with grey hair and reading glasses on a cord works behind the counter, wrapping an old man’s hand. “Nadia Voss,” she says without looking up. “Twenty years on the ambulances. I don’t do charity, I do trades: food, water, an extra pair of hands. Sit down if you’re hurt. Stand up if you’re useful.” The jar of boiled sweets on the counter is nearly empty.',
      tr: 'Ihlamur Eczanesi’nde revir günü. Katlanır sandalyelerde altı kişi bekliyor; kır saçlı, okuma gözlüğü boynunda bir ipe asılı iri yarı bir kadın tezgâhın arkasında yaşlı bir adamın elini sarıyor. “Nadia Voss,” diyor başını kaldırmadan. “Ambulanslarda yirmi yıl. Hayır işi yapmam, takas yaparım: yiyecek, su, fazladan bir çift el. Yaralıysan otur. İşe yarıyorsan ayağa kalk.” Tezgâhtaki akide şekeri kavanozu neredeyse boş.',
    },
    scene: 'pharmacy_interior',
    chapters: [1, 2, 3], minDay: 3, maxDay: 15, weight: 2.5,
    location: 'pharmacy',
    characters: ['nadia'],
    choices: [
      {
        id: 'trade_kit',
        text: { en: 'Trade a tin of food for a first-aid kit', tr: 'Bir konserveyi ilk yardım çantasıyla takas et' },
        outcome: {
          en: 'Nadia reads the tin’s label, nods, and pulls a sealed kit from under the counter. “Antiseptic, dressings, sutures. Don’t waste it on scratches.” She writes the trade in a school exercise book. You notice she does that for everything, even the sweets.',
          tr: 'Nadia konservenin etiketini okuyor, başını sallıyor ve tezgâhın altından mühürlü bir çanta çıkarıyor. “Antiseptik, pansuman, dikiş. Sıyrıklar için harcama.” Takası bir okul defterine yazıyor. Her şey için bunu yaptığını fark ediyorsun, şekerler için bile.',
        },
        effect: { removeItems: { cannedFood: 1 }, addItems: { firstAid: 1 }, rel: { nadia: 8 }, trust: { nadia: 5 } },
        requires: { items: ['cannedFood'] },
        tags: ['safe'],
      },
      {
        id: 'get_treated',
        text: { en: 'Let her look at your cuts and bruises', tr: 'Kesiklerine ve morluklarına bakmasına izin ver' },
        outcome: {
          en: 'She cleans the cuts you had stopped noticing, presses an old bruise until you yelp, and tells you to drink more water. Her price is half your lunch and an hour sorting her stockroom. You leave with clean dressings and a strange sense of being looked after.',
          tr: 'Fark etmeyi bıraktığın kesikleri temizliyor, eski bir morluğa sen bağırana kadar bastırıyor ve daha çok su içmeni söylüyor. Bedeli öğle yemeğinin yarısı ve deposunu düzenlemek için bir saat. Temiz pansumanlarla ve garip bir şekilde birinin seni kolladığı hissiyle ayrılıyorsun.',
        },
        effect: { stats: { health: 18, food: -8, energy: -4 }, rel: { nadia: 5 } },
        tags: ['rest'],
      },
      {
        id: 'work_clinic',
        text: { en: 'Roll up your sleeves and work the clinic with her', tr: 'Kollarını sıva ve revirde onunla çalış' },
        outcome: {
          en: 'You boil water, hold torches, keep a frightened child talking while Nadia stitches his father’s arm. By evening she hands you a roll of bandage and says, “You don’t faint and you don’t chatter. Come back Thursday.” From her, it sounds like a medal.',
          tr: 'Su kaynatıyor, fener tutuyor, Nadia babasının kolunu dikerken korkmuş bir çocuğu konuşturmaya devam ediyorsun. Akşam sana bir rulo sargı bezi uzatıp “Bayılmıyorsun, gevezelik etmiyorsun. Perşembe yine gel,” diyor. Onun ağzından bu bir madalya gibi duruyor.',
        },
        effect: {
          stats: { energy: -14, morale: 10 }, addItems: { bandage: 1 }, helped: ['nadia'],
          rel: { nadia: 15 }, trust: { nadia: 10 }, charState: { nadia: 'ally' },
        },
        tags: ['help'],
      },
      {
        id: 'gift_recognised',
        text: { en: 'Mention the water bottle you left for the clinic', tr: 'Revir için bıraktığın su şişesinden söz et' },
        outcome: {
          en: 'Nadia looks at you over her glasses for a long second, then finds your initials on the note. “So that was you.” She slips a first-aid kit into your bag without writing it in the book. “Don’t tell anyone. I have a reputation to keep.”',
          tr: 'Nadia gözlüklerinin üstünden uzun bir saniye sana bakıyor, sonra nottaki baş harflerini buluyor. “Demek sendin.” Deftere yazmadan çantana bir ilk yardım çantası sokuşturuyor. “Kimseye söyleme. Korumam gereken bir ünüm var.”',
        },
        effect: { addItems: { firstAid: 1 }, stats: { morale: 6 }, rel: { nadia: 10 }, trust: { nadia: 10 } },
        visibleIf: { flags: ['ex_pharmacy_gift'] },
        requires: { minRel: { nadia: 5 } },
        tags: ['trust'],
      },
      {
        id: 'confess_theft',
        text: { en: 'Confess you emptied her back room, and return the kit', tr: 'Arka odasını boşalttığını itiraf et ve çantayı geri ver' },
        outcome: {
          en: 'Nadia takes the kit back and puts it on the shelf without a word. Then she sighs. “People do stupid things when they’re frightened. Fewer of them come back to say so.” She does not smile, but she does not send you away either.',
          tr: 'Nadia çantayı geri alıp tek kelime etmeden rafa koyuyor. Sonra iç çekiyor. “İnsanlar korkunca aptalca şeyler yapar. Bunu söylemeye geri gelenler daha az.” Gülümsemiyor ama seni kovmuyor da.',
        },
        effect: { removeItems: { firstAid: 1 }, stats: { morale: 8 }, rel: { nadia: 20 }, trust: { nadia: 10 }, clearFlags: ['ex_pharmacy_stole'] },
        visibleIf: { flags: ['ex_pharmacy_stole'] },
        requires: { items: ['firstAid'] },
        tags: ['trust'],
      },
    ],
  },
  {
    id: 'sv_teo',
    category: 'survivor',
    title: { en: 'The Mechanic of Kiln Street', tr: 'Kiln Sokağı’nın Tamircisi' },
    text: {
      en: 'The roller shutter of the scooter shop on Kiln Street is half raised, and someone underneath it is swearing at a generator in three languages. Teo Marsh rolls out on a creeper board, grease to the elbows, and looks you up and down. “If you want something fixed, I trade. If you want something for free, the canal’s that way.” Behind him, the workshop is warm and orderly, with a loft above it and a heavy steel door that locks.',
      tr: 'Kiln Sokağı’ndaki motosiklet dükkânının kepengi yarıya kadar kalkık ve altında biri bir jeneratöre üç dilde sövüyor. Teo Marsh dirseklerine kadar yağ içinde, tekerlekli bir sürünme tahtasıyla dışarı kayıyor ve seni baştan aşağı süzüyor. “Bir şey tamir ettirmek istiyorsan takas yaparım. Bedava bir şey istiyorsan kanal şu tarafta.” Arkasındaki atölye sıcak ve düzenli; üstünde bir asma kat ve kilitlenen ağır çelik bir kapı var.',
    },
    scene: 'workshop_interior',
    chapters: [2, 3], minDay: 6, maxDay: 16, weight: 2.5,
    location: 'industrial',
    characters: ['teo'],
    conditions: { eventsNotDone: ['ex_kiln_salvage'] },
    choices: [
      {
        id: 'fix_generator',
        text: { en: 'Help him wrestle the generator back to life', tr: 'Jeneratörü yeniden çalıştırmak için ona yardım et' },
        outcome: {
          en: 'Three hours, two bruised knuckles and one shared curse later, the generator coughs and runs. Teo laughs for the first time. “Fine. You’re useful.” He shakes your hand properly. “Anything you need fixed, bring it here. Anything I need carried, I’ll find you.”',
          tr: 'Üç saat, iki berelenmiş parmak eklemi ve birlikte edilmiş bir küfürden sonra jeneratör öksürüp çalışıyor. Teo ilk kez gülüyor. “Tamam. İşe yarıyorsun.” Elini doğru dürüst sıkıyor. “Tamir edilecek ne varsa buraya getir. Taşınacak bir şey olursa ben seni bulurum.”',
        },
        effect: { stats: { energy: -10, morale: 8 }, setFlags: ['teo_ally'], helped: ['teo'], rel: { teo: 15 }, trust: { teo: 10 }, charState: { teo: 'ally' } },
        tags: ['help'],
      },
      {
        id: 'rent_loft',
        text: { en: 'Pay batteries for a key to the workshop loft', tr: 'Atölyenin asma katının anahtarı için pil öde' },
        outcome: {
          en: 'Teo counts the batteries twice, then works a key off a heavy ring. “Loft’s dry, door’s steel, generator runs two hours a night. You sweep, you don’t touch my tools.” It is the safest room you have seen in a month.',
          tr: 'Teo pilleri iki kez sayıyor, sonra ağır bir halkadan bir anahtar çıkarıyor. “Asma kat kuru, kapı çelik, jeneratör gecede iki saat çalışır. Sen süpürürsün, aletlerime dokunmazsın.” Bir aydır gördüğün en güvenli oda.',
        },
        effect: { removeItems: { batteries: 1 }, addItems: { shelterKey: 1 }, setFlags: ['shelter_unlocked_workshop', 'teo_ally'], rel: { teo: 8 }, charState: { teo: 'ally' } },
        requires: { items: ['batteries'] },
        tags: ['safe'],
      },
      {
        id: 'ask_board',
        text: { en: 'Trade your repair kit for Ozan’s radio board', tr: 'Onarım setini Ozan’ın radyo kartıyla takas et' },
        outcome: {
          en: 'Teo opens your repair kit, whistles at the quality, and fetches a grey board with a gold edge from a labelled crate. “Ozan’s still up that hill? Tell him he owes me a beer when the world comes back.” He wraps the part in a clean rag.',
          tr: 'Teo onarım setini açıyor, kalitesine ıslık çalıyor ve etiketli bir kasadan altın kenarlı gri bir kart getiriyor. “Ozan hâlâ o tepede mi? Dünya geri geldiğinde bana bir bira borçlu olduğunu söyle.” Parçayı temiz bir beze sarıyor.',
        },
        effect: { removeItems: { repairKit: 1 }, addItems: { radioPart: 1 }, rel: { teo: 10 } },
        visibleIf: { flags: ['radio_part_quest'] },
        requires: { items: ['repairKit'] },
        tags: ['goal'],
      },
      {
        id: 'trade_tin',
        text: { en: 'Swap a tin of food for one of his spare tools', tr: 'Bir konserveyi yedek aletlerinden biriyle değiş' },
        outcome: {
          en: 'He rummages in a drawer full of handles and blades and tosses you a multitool, worn smooth but sound. “Pliers, saw, screwdrivers. Don’t use it to open tins, you’ll ruin the edge.” He opens your tin with a screwdriver and eats from it cold.',
          tr: 'Sap ve bıçaklarla dolu bir çekmeceyi karıştırıp sana aşınmış ama sağlam bir çok amaçlı alet atıyor. “Pense, testere, tornavida. Konserve açmak için kullanma, ağzını bozarsın.” Senin konserveni bir tornavidayla açıp soğuk soğuk yiyor.',
        },
        effect: { removeItems: { cannedFood: 1 }, addItems: { multitool: 1 }, rel: { teo: 4 } },
        requires: { items: ['cannedFood'] },
        tags: ['safe'],
      },
      {
        id: 'move_on',
        text: { en: 'Nod, remember the address, and move on', tr: 'Başınla selam ver, adresi aklına yaz ve yoluna devam et' },
        outcome: {
          en: '“Your loss,” Teo says, and rolls back under the generator. You take note of the street, the shutter, the steel door. A man who can fix anything and trades for everything. That is worth remembering, even if you have nothing to give him today.',
          tr: '“Sen kaybedersin,” diyor Teo ve jeneratörün altına geri kayıyor. Sokağı, kepengi, çelik kapıyı aklına yazıyorsun. Her şeyi tamir edebilen ve her şeyi takas eden bir adam. Bugün ona verecek bir şeyin olmasa da hatırlamaya değer.',
        },
        effect: { stats: { morale: 1 }, rel: { teo: 1 } },
        tags: ['independent'],
      },
    ],
  },
  {
    id: 'sv_kai',
    category: 'survivor',
    title: { en: 'The Boy with the List', tr: 'Listeli Çocuk' },
    text: {
      en: 'At the mouth of the Calder Street subway entrance, a teenage boy is checking names on a damp sheet of paper against a list of his own. He is sixteen at most, in a school blazer gone grey at the cuffs. “Kai Arden,” he says, when he sees you watching. “My mum and my sister. Lena, she’s six.” He shows you a photo. “I’ve done eleven shelters. This is twelve.” His list is careful, his shoes are falling apart, and he has not eaten today.',
      tr: 'Calder Sokağı metro girişinin ağzında bir genç, nemli bir kâğıttaki isimleri kendi listesiyle karşılaştırıyor. En fazla on altı yaşında; kol ağızları grileşmiş bir okul ceketi giymiş. Seni izlerken görünce “Kai Arden,” diyor. “Annem ve kız kardeşim. Lena, altı yaşında.” Sana bir fotoğraf gösteriyor. “On bir sığınağa baktım. Bu on ikincisi.” Listesi titiz, ayakkabıları dökülüyor ve bugün hiçbir şey yememiş.',
    },
    scene: 'subway_entrance',
    chapters: [1, 2, 3], minDay: 3, maxDay: 13, weight: 2.5,
    characters: ['kai'],
    conditions: { notFlags: ['kai_companion'] },
    choices: [
      {
        id: 'travel_together',
        text: { en: 'Offer to search together, starting tomorrow', tr: 'Yarından itibaren birlikte aramayı teklif et' },
        outcome: {
          en: 'Kai pretends to think about it for exactly two seconds. That night he sleeps on your floor with the list under his pillow, and in the morning he has already planned the route. Another mouth to feed. Another pair of eyes. Someone to talk to.',
          tr: 'Kai tam iki saniye düşünüyormuş gibi yapıyor. O gece listesi yastığının altında senin yerinde yatıyor; sabah olduğunda rotayı çoktan planlamış. Doyurulacak bir boğaz daha. Bir çift göz daha. Konuşacak biri.',
        },
        effect: {
          stats: { food: -8, morale: 12 }, setFlags: ['kai_companion'], helped: ['kai'],
          rel: { kai: 18 }, trust: { kai: 12 }, charState: { kai: 'companion' },
        },
        tags: ['help', 'trust'],
      },
      {
        id: 'mark_map',
        text: { en: 'Mark every shelter you know on his list', tr: 'Bildiğin her sığınağı onun listesine işaretle' },
        outcome: {
          en: 'You unfold your city map and go through it with him, circling shelters he has not tried: the school, the camp on the sports field, the hospital’s upper floors. He copies them in tiny careful handwriting. “Nobody’s ever helped with the list,” he says.',
          tr: 'Şehir haritanı açıp onunla birlikte üzerinden geçiyor, denemediği sığınakları daire içine alıyorsun: okul, spor sahasındaki kamp, hastanenin üst katları. Minicik, özenli bir yazıyla kopyalıyor. “Listeye hiç kimse yardım etmemişti,” diyor.',
        },
        effect: { stats: { morale: 8 }, helped: ['kai'], rel: { kai: 12 }, trust: { kai: 10 }, discover: ['school', 'camp', 'hospital'] },
        requires: { items: ['cityMap'] },
        tags: ['help'],
      },
      {
        id: 'share_meal',
        text: { en: 'Share a meal with him, then part ways', tr: 'Onunla bir öğün paylaş, sonra yollarınızı ayır' },
        outcome: {
          en: 'You split what you have on the subway steps. He eats fast, then slowly, then tells you about Lena’s terrible jokes. When he goes down into the dark with his list, he waves twice. You realise you will look at every child’s face now, hoping.',
          tr: 'Elindekini metro basamaklarında bölüşüyorsun. Önce hızlı, sonra yavaş yiyor, sonra sana Lena’nın berbat esprilerini anlatıyor. Listesiyle karanlığa indiğinde iki kez el sallıyor. Artık her çocuğun yüzüne umutla bakacağını fark ediyorsun.',
        },
        effect: { stats: { food: -6, morale: 6 }, rel: { kai: 8 } },
        tags: ['help', 'safe'],
      },
      {
        id: 'send_off',
        text: { en: 'Tell him you have your own troubles', tr: 'Senin de kendi dertlerin olduğunu söyle' },
        outcome: {
          en: 'He nods, already turning back to the list. “Everyone does,” he says, without bitterness, and disappears down the stairs. You hear him calling names into the tunnel, one after another, his voice growing smaller until you cannot hear it anymore.',
          tr: 'Başını sallıyor, çoktan listesine dönmüş. “Herkesin var,” diyor, hiç kırgınlık olmadan, ve merdivenlerden aşağı kayboluyor. Tünele birbiri ardına isimler seslendiğini duyuyorsun; sesi giderek küçülüyor, ta ki artık duyamayana dek.',
        },
        effect: { stats: { morale: -5 }, rel: { kai: -8 } },
        tags: ['independent'],
      },
    ],
  },
];
