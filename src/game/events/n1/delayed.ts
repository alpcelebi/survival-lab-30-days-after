import type { GameEvent } from '../../models/types';

const ALL: number[] = [1, 2, 3, 4, 5];

/** N1 delayed consequences (scheduledOnly; triggered by earlier choices). */
export const N1_DELAYED: GameEvent[] = [
  {
    id: 'dl_stranded_return',
    category: 'delayed',
    title: { en: 'A Delivery for You', tr: 'Sana Bir Teslimat' },
    text: {
      en: 'There is a knock in the morning, three short raps and a long one, like a courier’s. When you open the door, Bram from the overpass is standing on the landing, his ankle strapped and a walking stick under his arm, grinning. Behind him a canvas bag sags with weight. “Told you I never forget an address,” he says. “My sister’s husband ran a corner shop. Don’t ask where the stock went. Some of it came here.”',
      tr: 'Sabah kapı çalınıyor; bir kuryeninki gibi üç kısa, bir uzun vuruş. Açtığında üst geçitteki Bram sahanlıkta duruyor; bileği sarılı, koltuğunun altında bir baston, sırıtıyor. Arkasında kanvas bir çanta ağırlıktan sarkıyor. “Sana bir adresi asla unutmam demiştim,” diyor. “Kız kardeşimin kocasının bir bakkalı vardı. Malların nereye gittiğini sorma. Bir kısmı buraya geldi.”',
    },
    scene: 'street_residential',
    chapters: ALL, minDay: 1, maxDay: 30, weight: 1,
    scheduledOnly: true,
    conditions: { flags: ['sv_stranded_helped'] },
    choices: [
      {
        id: 'accept',
        text: { en: 'Accept the bag with thanks', tr: 'Çantayı teşekkürle kabul et' },
        outcome: {
          en: 'Tins, two bottles of water, a packet of biscuits gone soft. Bram refuses to come in. “Got eleven more deliveries,” he says, and taps his stick on the stair like a salute. You unpack slowly, savouring the feeling of being paid back by the world.',
          tr: 'Konserveler, iki şişe su, yumuşamış bir paket bisküvi. Bram içeri girmeyi reddediyor. “On bir teslimatım daha var,” diyor ve bastonuyla selam verir gibi basamağa vuruyor. Dünyanın borcunu ödemesinin tadını çıkararak yavaşça boşaltıyorsun.',
        },
        effect: { addItems: { cannedFood: 2, waterBottle: 2 }, stats: { morale: 10 } },
        tags: ['safe'],
      },
      {
        id: 'ask_news',
        text: { en: 'Ask what he has seen on his routes', tr: 'Rotalarında neler gördüğünü sor' },
        outcome: {
          en: 'Bram drove the harbour route for nine years. “They’re painting the container fences,” he says. “Fresh white lines, numbered gates. Nobody paints a fence for an evacuation that’s happening somewhere else.” He leaves you half the bag and the thought.',
          tr: 'Bram dokuz yıl liman hattında çalışmış. “Konteyner çitlerini boyuyorlar,” diyor. “Taze beyaz çizgiler, numaralı kapılar. Başka bir yerde olacak bir tahliye için kimse çit boyamaz.” Sana çantanın yarısını ve bu düşünceyi bırakıyor.',
        },
        effect: {
          addItems: { cannedFood: 1, waterBottle: 1 }, stats: { morale: 6 }, discover: ['evacZone'],
          learn: { en: 'Someone is freshly painting numbered gates at the harbour container terminal.', tr: 'Biri liman konteyner terminalindeki numaralı kapıları yeni boyuyor.' },
        },
        tags: ['goal'],
      },
      {
        id: 'share_breakfast',
        text: { en: 'Invite him in and cook breakfast together', tr: 'Onu içeri davet et ve birlikte kahvaltı hazırlayın' },
        outcome: {
          en: 'You open two of the tins and heat them on your little stove, and for an hour you talk about nothing: football, his sister’s terrible cat, the first job you ever had. When he leaves, the flat feels warmer than any fire could make it.',
          tr: 'Konservelerden ikisini açıp küçük ocağında ısıtıyorsun; bir saat boyunca hiçbir şey hakkında konuşuyorsunuz: futbol, kız kardeşinin berbat kedisi, ilk işin. O gittiğinde daire, hiçbir ateşin ısıtamayacağı kadar sıcak.',
        },
        effect: { addItems: { cannedFood: 1 }, stats: { food: 10, morale: 16 } },
        tags: ['rest', 'trust'],
      },
    ],
  },
  {
    id: 'dl_wren_return',
    category: 'delayed',
    title: { en: 'Wren on the Bridge', tr: 'Köprüdeki Wren' },
    text: {
      en: 'On the old iron footbridge over the canal, a familiar figure sits on the railing, her army rucksack beside her and her scarred leg swinging. Wren. The biro route on her forearm has been redrawn and extended, now reaching all the way up the coast. She watches you approach for a long moment, as if weighing what you did, or did not do, that day in the alley. “I’m leaving the city tomorrow,” she says. “Thought I might see you first. Or thought I might not.”',
      tr: 'Kanalın üstündeki eski demir yaya köprüsünde tanıdık bir siluet korkuluğa oturmuş; ordu çantası yanında, yaralı bacağı sallanıyor. Wren. Ön kolundaki tükenmez kalem rotası yeniden çizilmiş ve uzatılmış, şimdi kıyı boyunca ta yukarılara uzanıyor. Yaklaşmanı uzun bir an izliyor, sanki o gün ara sokakta yaptığını ya da yapmadığını tartıyormuş gibi. “Yarın şehirden ayrılıyorum,” diyor. “Önce seni görebilirim diye düşündüm. Ya da göremem diye.”',
    },
    scene: 'bridge',
    chapters: ALL, minDay: 1, maxDay: 30, weight: 1,
    scheduledOnly: true,
    characters: ['wren'],
    conditions: { anyFlags: ['wren_saved', 'wren_ignored'] },
    choices: [
      {
        id: 'accept_compass',
        text: { en: 'Accept the brass compass she holds out', tr: 'Uzattığı pirinç pusulayı kabul et' },
        outcome: {
          en: '“I owe you a leg,” she says, and presses an old brass compass into your hand. “The coast road runs north from the harbour. Keep the sea on your right and don’t trust anything that looks like a checkpoint.” Then she shoulders her pack and is gone.',
          tr: '“Sana bir bacak borçluyum,” diyor ve avucuna eski bir pirinç pusula bırakıyor. “Kıyı yolu limandan kuzeye gider. Denizi sağında tut ve kontrol noktasına benzeyen hiçbir şeye güvenme.” Sonra çantasını sırtlanıyor ve gidiyor.',
        },
        effect: {
          addItems: { compass: 1 }, stats: { morale: 10 }, rel: { wren: 10 }, trust: { wren: 10 },
          learn: { en: 'Wren says the coast road runs north from the harbour, with the sea on your right.', tr: 'Wren’e göre kıyı yolu limandan kuzeye gidiyor; deniz sağ tarafında kalıyor.' },
        },
        visibleIf: { flags: ['wren_saved'] },
        tags: ['goal'],
      },
      {
        id: 'ask_stay',
        text: { en: 'Ask her to stay and travel with you', tr: 'Kalmasını ve seninle yolculuk etmesini iste' },
        outcome: {
          en: 'Wren laughs, not unkindly. “Crowds get people killed. Two is a crowd, for me.” But she stays one more day, and teaches you to read the coast from the bridge: the tides, the gulls, where the ships will have to come in. She leaves before you wake.',
          tr: 'Wren gülüyor, kırıcı olmadan. “Kalabalıklar insanları öldürür. Benim için iki kişi kalabalıktır.” Ama bir gün daha kalıyor ve sana köprüden kıyıyı okumayı öğretiyor: gelgitler, martılar, gemilerin nereye yanaşmak zorunda olacağı. Sen uyanmadan gidiyor.',
        },
        effect: {
          stats: { morale: 8, energy: -4 }, rel: { wren: 12 }, trust: { wren: 8 }, charState: { wren: 'ally' }, discover: ['evacZone'],
          learn: { en: 'Wren showed you where large ships can dock at the harbour.', tr: 'Wren sana büyük gemilerin limanda nereye yanaşabileceğini gösterdi.' },
        },
        visibleIf: { flags: ['wren_saved'] },
        requires: { minRel: { wren: 20 } },
        tags: ['trust'],
      },
      {
        id: 'apologise',
        text: { en: 'Tell her you are sorry you walked past', tr: 'Yanından geçip gittiğin için üzgün olduğunu söyle' },
        outcome: {
          en: 'Wren hears you out without moving. “I tore my scarf into bandages and walked to the river,” she says. “I lived. You don’t get credit for that.” Then, quieter: “But you said it. Most don’t.” She leaves without telling you where she is going.',
          tr: 'Wren seni kıpırdamadan dinliyor. “Atkımı sargı bezine çevirip nehre kadar yürüdüm,” diyor. “Yaşadım. Bunun için sana pay düşmez.” Sonra daha alçak sesle: “Ama söyledin. Çoğu söylemez.” Nereye gittiğini söylemeden gidiyor.',
        },
        effect: { stats: { morale: 2 }, rel: { wren: 8 }, charState: { wren: 'gone' } },
        visibleIf: { flags: ['wren_ignored'] },
        tags: ['trust'],
      },
      {
        id: 'nod_pass',
        text: { en: 'Nod to her and keep walking across the bridge', tr: 'Ona başınla selam ver ve köprüden geçmeye devam et' },
        outcome: {
          en: 'You nod. She nods back. Whatever there was to say stays on the bridge between you, hanging in the cold air above the canal. When you glance back from the far side, the railing is empty, and you feel the lack of something you never had.',
          tr: 'Başınla selam veriyorsun. O da selam veriyor. Söylenecek ne varsa aranızda, köprüde, kanalın üstündeki soğuk havada asılı kalıyor. Karşı taraftan dönüp baktığında korkuluk boş; hiç sahip olmadığın bir şeyin yokluğunu hissediyorsun.',
        },
        effect: { stats: { morale: -6 }, charState: { wren: 'gone' } },
        tags: ['independent'],
      },
    ],
  },
  {
    id: 'dl_silas_reckoning',
    category: 'delayed',
    title: { en: 'Accounts Settled', tr: 'Hesaplaşma' },
    text: {
      en: 'Word travels fast in a city without phones. By noon two people have told you that Silas Crane is asking about you under the arches of the flower market, about a deal that went sour, and about who owes whom. When you go to see for yourself, he is there in his camel coat, arranging batteries into towers, and he looks up as if he has been expecting you all morning. “Ah,” he says pleasantly. “The matter of our little misunderstanding.”',
      tr: 'Telefonsuz bir şehirde haber hızlı yayılır. Öğleye kadar iki kişi sana Silas Crane’in çiçek pazarının kemerleri altında seni sorduğunu söylüyor; kötü biten bir alışverişi ve kimin kime borçlu olduğunu. Kendi gözünle görmeye gittiğinde, deve tüyü paltosuyla orada, pilleri kuleler halinde diziyor; başını, sanki bütün sabah seni bekliyormuş gibi kaldırıyor. “Ah,” diyor hoş bir sesle. “Şu küçük yanlış anlaşılmamız meselesi.”',
    },
    scene: 'market_trade',
    chapters: ALL, minDay: 1, maxDay: 30, weight: 1,
    scheduledOnly: true,
    characters: ['silas'],
    conditions: { flags: ['silas_cheated'] },
    choices: [
      {
        id: 'confront',
        text: { en: 'Show his customers the cardboard soles he sold you', tr: 'Sana sattığı karton tabanları müşterilerine göster' },
        outcome: {
          en: 'You hold up the ruined boot in front of a dozen people. Silas’s smile does not move, but his eyes do. He hands you two towers of batteries “in apology,” loudly, so everyone hears. Quietly, he adds: “That was expensive. For both of us.”',
          tr: 'Mahvolmuş botu bir düzine insanın önünde havaya kaldırıyorsun. Silas’ın gülümsemesi kıpırdamıyor ama gözleri kıpırdıyor. “Özür olarak” iki kule pili, herkes duysun diye yüksek sesle sana veriyor. Alçak sesle ekliyor: “Bu pahalıya patladı. İkimize de.”',
        },
        effect: { addItems: { batteries: 3 }, stats: { morale: 8 }, rel: { silas: -10 } },
        visibleIf: { flags: ['sv_silas_fooled_you'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'Silas looks at the boot with polite confusion. “I’ve never seen it before in my life.” His customers believe him; he has fed them for a month. You leave to scattered laughter, the boot under your arm, angrier than when you came.',
            tr: 'Silas bota kibar bir şaşkınlıkla bakıyor. “Hayatımda ilk kez görüyorum.” Müşterileri ona inanıyor; bir aydır onları o besliyor. Dağınık kahkahalar arasında, bot koltuğunun altında, geldiğinden daha öfkeli ayrılıyorsun.',
          },
          effect: { stats: { morale: -8 }, rel: { silas: -15 } },
        },
        tags: ['risky'],
      },
      {
        id: 'repay',
        text: { en: 'Pay him back for the gravel tin, with interest', tr: 'Çakıllı konservenin borcunu faiziyle öde' },
        outcome: {
          en: 'You set a real tin on his blanket, and a second beside it. Silas looks at them for a long time. “Honesty,” he says, “is so rare these days that I hardly know what to charge for it.” He shakes your hand. The debt is closed, and so is the feud.',
          tr: 'Battaniyesinin üstüne gerçek bir konserve, yanına da ikincisini koyuyorsun. Silas uzun süre onlara bakıyor. “Dürüstlük,” diyor, “bugünlerde o kadar nadir ki ona ne fiyat biçeceğimi bilemiyorum.” Elini sıkıyor. Borç kapandı, husumet de.',
        },
        effect: { removeItems: { cannedFood: 2 }, stats: { morale: 6 }, rel: { silas: 20 }, trust: { silas: 10 }, setFlags: ['silas_deal'] },
        visibleIf: { flags: ['sv_silas_you_cheated'] },
        requires: { items: ['cannedFood'] },
        tags: ['trust'],
      },
      {
        id: 'new_deal',
        text: { en: 'Offer batteries for an honest trade on his radio board', tr: 'Radyo kartı için dürüst bir takasa pil teklif et' },
        outcome: {
          en: '“A fresh page,” Silas says, and seems to mean it. He weighs your batteries, then unwraps the grey board with the gold edge. “Real, this time. On my mother.” You check it against Ozan’s sketch. It matches. Strange, how a grudge can end in business.',
          tr: '“Temiz bir sayfa,” diyor Silas ve öyle görünüyor ki gerçekten öyle düşünüyor. Pillerini tartıyor, sonra altın kenarlı gri kartı açıyor. “Bu sefer gerçek. Annemin üstüne.” Ozan’ın krokisiyle karşılaştırıyorsun. Uyuşuyor. Bir kinin bir ticaretle bitmesi ne tuhaf.',
        },
        effect: { removeItems: { batteries: 2 }, addItems: { radioPart: 1 }, rel: { silas: 10 }, setFlags: ['silas_deal'] },
        visibleIf: { flags: ['radio_part_quest'], notItems: ['radioPart'] },
        requires: { items: ['batteries'] },
        tags: ['goal'],
      },
      {
        id: 'avoid',
        text: { en: 'Turn around and avoid the market for a while', tr: 'Arkanı dön ve bir süre pazardan uzak dur' },
        outcome: {
          en: 'You leave before he can say another word. For the next week you take the long way around the flower market, and every time you see a camel coat in a crowd your stomach drops. Silas, you suspect, is enjoying this.',
          tr: 'O bir kelime daha edemeden ayrılıyorsun. Ertesi hafta boyunca çiçek pazarının etrafından uzun yoldan dolaşıyor, kalabalıkta her deve tüyü palto gördüğünde miden düğümleniyor. Silas’ın bundan keyif aldığından şüpheleniyorsun.',
        },
        effect: { stats: { morale: -5 }, rel: { silas: -10 } },
        tags: ['independent'],
      },
    ],
  },
  {
    id: 'dl_marta_promise',
    category: 'delayed',
    title: { en: 'The Promise Comes Due', tr: 'Sözün Vadesi Doldu' },
    text: {
      en: 'Five days have passed. At the Lantern Camp gate the bus has been reinforced with corrugated iron, and Marta is waiting at the top of the ladder with her ledger open at your name. Behind her, the clinic tent is fuller than before; someone inside is coughing the same dry, endless cough you heard last time, only weaker. “You said medicine,” Marta says. Her voice is even. Her knuckles on the ledger are white. “Did you bring it?”',
      tr: 'Beş gün geçti. Fener Kampı’nın kapısındaki otobüs oluklu sacla güçlendirilmiş; Marta merdivenin tepesinde, defteri senin adının olduğu sayfada açık, bekliyor. Arkasındaki revir çadırı eskisinden kalabalık; içeride biri geçen sefer duyduğun o kuru, bitmeyen öksürükle öksürüyor, yalnızca daha güçsüz. “İlaç demiştin,” diyor Marta. Sesi sakin. Defteri tutan parmak eklemleri bembeyaz. “Getirdin mi?”',
    },
    scene: 'camp_gate',
    chapters: ALL, minDay: 1, maxDay: 30, weight: 1,
    scheduledOnly: true,
    location: 'camp',
    characters: ['marta'],
    conditions: { flags: ['promise_marta'], notFlags: ['promise_kept_marta', 'promise_broken_marta'] },
    choices: [
      {
        id: 'give_kit',
        text: { en: 'Hand her a full first-aid kit', tr: 'Ona eksiksiz bir ilk yardım çantası ver' },
        outcome: {
          en: 'Marta opens the kit on the bonnet of the bus and goes through it item by item. Then she closes it, climbs down and, to your surprise, hugs you, briefly and hard. Your name goes into the members’ column, and a brass lantern token into your hand.',
          tr: 'Marta çantayı otobüsün kaputunun üstünde açıp tek tek gözden geçiriyor. Sonra kapatıyor, aşağı iniyor ve seni şaşırtarak kısa ve sıkıca sarılıyor. Adın üyeler sütununa, pirinç bir fener jetonu da avucuna giriyor.',
        },
        effect: {
          removeItems: { firstAid: 1 }, addItems: { communityToken: 1 }, stats: { morale: 14 },
          setFlags: ['promise_kept_marta', 'camp_member', 'shelter_unlocked_camp'], helped: ['marta'],
          rel: { marta: 22 }, trust: { marta: 18 },
        },
        requires: { items: ['firstAid'] },
        tags: ['help', 'goal'],
      },
      {
        id: 'give_dressings',
        text: { en: 'Give her bandages and your painkillers', tr: 'Ona sargı bezlerini ve ağrı kesicilerini ver' },
        outcome: {
          en: 'It is not a hospital, but it is real. Marta counts the dressings and the tablets and nods slowly. “It’ll do for the boy’s fever and the burns.” She writes you into the ledger and gives you the token. “A promise kept is worth more than a full one.”',
          tr: 'Bir hastane değil ama gerçek. Marta pansumanları ve tabletleri sayıp ağır ağır başını sallıyor. “Çocuğun ateşine ve yanıklara yeter.” Seni deftere yazıp jetonu veriyor. “Tutulan bir söz, eksiksiz bir sözden daha değerlidir.”',
        },
        effect: {
          removeItems: { bandage: 1, painkillers: 1 }, addItems: { communityToken: 1 }, stats: { morale: 10 },
          setFlags: ['promise_kept_marta', 'camp_member', 'shelter_unlocked_camp'], helped: ['marta'],
          rel: { marta: 15 }, trust: { marta: 12 },
        },
        requires: { items: ['bandage', 'painkillers'] },
        tags: ['help', 'goal'],
      },
      {
        id: 'admit_failure',
        text: { en: 'Admit you have nothing to give her', tr: 'Ona verecek hiçbir şeyin olmadığını itiraf et' },
        outcome: {
          en: 'Marta does not shout. She draws a single line through your name, and that is worse. “I told them you were coming,” she says. “I told the boy’s mother.” She turns back toward the clinic tent. Nobody offers you soup this time.',
          tr: 'Marta bağırmıyor. Adının üstüne tek bir çizgi çekiyor ve bu daha kötü. “Onlara geleceğini söyledim,” diyor. “Çocuğun annesine söyledim.” Revir çadırına geri dönüyor. Bu sefer kimse sana çorba teklif etmiyor.',
        },
        effect: { stats: { morale: -10 }, setFlags: ['promise_broken_marta'], rel: { marta: -25 }, trust: { marta: -15 } },
        tags: ['independent'],
      },
    ],
  },
  {
    id: 'dl_novaks_gratitude',
    category: 'delayed',
    title: { en: 'What the Novaks Brought', tr: 'Novakların Getirdikleri' },
    text: {
      en: 'Emil Novak arrives mid-morning, leaning on his taped walking stick, with his granddaughter holding his free hand and carrying a folded drawing. Ana has found work at the camp kitchen, he explains; they have a tent now, and the little one has stopped waking at night. He has brought a canvas bag and his old toolbox. “Forty years a carpenter,” he says, looking critically at your doorframe. “Please. Let us give something back. It is good for the children to see.”',
      tr: 'Emil Novak öğleye doğru, bantlı bastonuna yaslanarak geliyor; boştaki elini torunu tutmuş, elinde katlanmış bir resim taşıyor. Ana kampın mutfağında iş bulmuş, diye anlatıyor; artık bir çadırları var ve küçük olan geceleri uyanmayı bırakmış. Yanında kanvas bir çanta ve eski alet kutusunu getirmiş. “Kırk yıl marangozluk,” diyor kapı kasana eleştirel bir gözle bakarak. “Lütfen. Bir şeyler geri verelim. Çocukların bunu görmesi iyi.”',
    },
    scene: 'apartment_window',
    chapters: ALL, minDay: 1, maxDay: 30, weight: 1,
    scheduledOnly: true,
    characters: ['novaks'],
    conditions: { flags: ['novaks_sheltered'] },
    choices: [
      {
        id: 'accept_repair',
        text: { en: 'Let Emil repair and strengthen your shelter', tr: 'Emil’in sığınağını onarıp sağlamlaştırmasına izin ver' },
        outcome: {
          en: 'Emil works slowly and perfectly, humming. He planes the door until it closes like a vault, braces the window frames and fixes a shelf you had stopped seeing. His granddaughter hands him nails one at a time. When they leave, your shelter feels built rather than found.',
          tr: 'Emil yavaş ve kusursuz çalışıyor, mırıldanarak. Kapıyı bir kasa gibi kapanana kadar rendeliyor, pencere kasalarını destekliyor ve görmeyi bıraktığın bir rafı onarıyor. Torunu ona çivileri tek tek uzatıyor. Gittiklerinde sığınağın bulunmuş değil, inşa edilmiş gibi.',
        },
        effect: { stats: { morale: 8 }, shelter: { condition: 22, safety: 10 }, rel: { novaks: 8 } },
        requires: { minRel: { novaks: 15 } },
        tags: ['safe'],
      },
      {
        id: 'accept_bag',
        text: { en: 'Accept the bag of supplies they saved for you', tr: 'Senin için ayırdıkları erzak çantasını kabul et' },
        outcome: {
          en: 'Inside: an emergency blanket from the camp’s stores, a bag of dried apricots and a jar of something Ana pickled herself. The drawing shows you, a house and a very large sun. You pin it to the wall. It is the best thing you own.',
          tr: 'İçinde: kampın deposundan bir acil durum battaniyesi, bir torba kuru kayısı ve Ana’nın kendi yaptığı bir kavanoz turşu. Resimde sen, bir ev ve kocaman bir güneş var. Onu duvara iğneliyorsun. Sahip olduğun en güzel şey.',
        },
        effect: { addItems: { blanket: 1, driedFruit: 2 }, stats: { morale: 12, food: 6 }, rel: { novaks: 6 } },
        tags: ['safe'],
      },
      {
        id: 'keep_it',
        text: { en: 'Tell them to keep it for the children', tr: 'Bunu çocuklar için saklamalarını söyle' },
        outcome: {
          en: 'Emil argues, then gives up and laughs. “Ana said you would say that.” They stay for tea instead, and the girl tells you a long, complicated story about a cat that lives at the camp. You do not get anything you can carry. You get the afternoon.',
          tr: 'Emil itiraz ediyor, sonra pes edip gülüyor. “Ana senin böyle diyeceğini söylemişti.” Bunun yerine çay içmeye kalıyorlar ve kız sana kampta yaşayan bir kedi hakkında uzun, karmaşık bir hikâye anlatıyor. Taşıyabileceğin hiçbir şey almıyorsun. Öğleden sonrayı alıyorsun.',
        },
        effect: { stats: { morale: 16 }, rel: { novaks: 14 }, trust: { novaks: 10 }, helped: ['novaks'] },
        tags: ['help'],
      },
    ],
  },
];
