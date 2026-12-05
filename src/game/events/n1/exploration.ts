import type { GameEvent } from '../../models/types';

/** N1 exploration events, part 1 (chapter 1–2 locations close to home). */
export const N1_EXPLORATION: GameEvent[] = [
  {
    id: 'ex_grocery',
    category: 'exploration',
    title: { en: 'FreshWay Market', tr: 'FreshWay Market' },
    text: {
      en: 'The automatic doors of FreshWay Market are frozen half open, and a shopping trolley has been wedged between them like a doorstop. Inside, the aisles were stripped in the first week; price tags still hang over empty shelves, promising two-for-one on things nobody will see again. But supermarkets are bigger than they look. There is a stockroom behind the swinging doors at the back, and a manager’s office upstairs with its blinds drawn and a heavy padlock on the handle.',
      tr: 'FreshWay Market’in otomatik kapıları yarı açık donup kalmış; aralarına kapı takozu gibi bir alışveriş arabası sıkıştırılmış. İçerideki reyonlar ilk hafta boşaltılmış; fiyat etiketleri hâlâ boş rafların üstünde sallanıyor, artık kimsenin göremeyeceği şeyler için ikinciye bedava vaat ediyor. Ama süpermarketler göründüğünden büyüktür. Arkadaki salınan kapıların ardında bir depo, üst katta da jaluzileri inik, kolunda ağır bir asma kilit olan bir müdür odası var.',
    },
    scene: 'grocery_interior',
    chapters: [1, 2], minDay: 1, maxDay: 9, weight: 3,
    location: 'grocery',
    choices: [
      {
        id: 'stockroom',
        text: { en: 'Search the dark stockroom behind the swinging doors', tr: 'Salınan kapıların ardındaki karanlık depoyu ara' },
        outcome: {
          en: 'Behind a collapsed pallet of cat litter you find what the looters missed: a split case of tinned soup and a shrink-wrapped pack of water bottles, two still intact. You carry them out past the empty tills feeling, absurdly, like you should pay.',
          tr: 'Devrilmiş bir kedi kumu paletinin arkasında yağmacıların gözden kaçırdığını buluyorsun: yırtılmış bir koli konserve çorba ve streçlenmiş bir paket su şişesi, ikisi hâlâ sağlam. Boş kasaların önünden onları taşırken saçma bir şekilde para ödemen gerekiyormuş gibi hissediyorsun.',
        },
        effect: { stats: { energy: -10 }, addItems: { cannedFood: 2, waterBottle: 1 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A tower of crates shifts as you pull at it and comes down across your forearm. You drag yourself free with one dented tin for your trouble and a bruise that turns purple before you reach home. The stockroom keeps the rest.',
            tr: 'Çektiğin kasa kulesi kayıyor ve ön kolunun üstüne yıkılıyor. Zahmetine karşılık bir ezik konserve ve eve varmadan morarmaya başlayan bir çürükle kendini kurtarıyorsun. Gerisini depo kendine saklıyor.',
          },
          effect: { stats: { energy: -10, health: -8 }, addItems: { cannedFood: 1 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'office',
        text: { en: 'Cut the padlock on the manager’s office', tr: 'Müdür odasındaki asma kilidi kes' },
        outcome: {
          en: 'The multitool’s saw takes ten patient minutes. Inside: a desk drawer of batteries confiscated from shoplifters, a first-aid shelf with a sealed box of water purification tablets, and a staff rota from the day everything stopped. You take the batteries and tablets and leave the rota.',
          tr: 'Çok amaçlı aletin testeresi on dakikalık sabırlı bir uğraş istiyor. İçeride: hırsızlardan el konmuş pillerle dolu bir masa çekmecesi, içinde kapalı bir kutu su arıtma tableti olan bir ilk yardım rafı ve her şeyin durduğu günün personel çizelgesi. Pilleri ve tabletleri alıp çizelgeyi bırakıyorsun.',
        },
        effect: { stats: { energy: -8 }, addItems: { batteries: 2, purifyTabs: 2 } },
        requires: { items: ['multitool'] },
        tags: ['explore'],
      },
      {
        id: 'quick_sweep',
        text: { en: 'Do a quick sweep of the aisles and leave', tr: 'Reyonlara hızlıca göz at ve çık' },
        outcome: {
          en: 'Under the checkout belts, where children used to drop things, you find an energy bar and a crumpled bag of dried apricots. It takes twenty minutes and nothing tries to fall on you. Some days that is the best trade there is.',
          tr: 'Kasa bantlarının altında, çocukların bir şeyler düşürdüğü yerde bir enerji barı ve buruşmuş bir torba kuru kayısı buluyorsun. Yirmi dakika sürüyor ve hiçbir şey üstüne düşmeye çalışmıyor. Bazı günler en iyi takas budur.',
        },
        effect: { stats: { energy: -4 }, addItems: { energyBar: 1, driedFruit: 1 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'ex_pharmacy',
    category: 'exploration',
    title: { en: 'The Tidy Pharmacy', tr: 'Düzenli Eczane' },
    text: {
      en: 'Linden Pharmacy has been looted like everywhere else, but someone has swept up the glass. The remaining shelves are labelled in careful marker: BANDAGES – CLINIC USE. PAINKILLERS – ASK. On the counter sits a hand-written note under a jar of boiled sweets: “Clinic Tuesdays and Thursdays. Bring what you can spare. Take only what you need. – N.V.” The back room door is ajar. Nobody is here today, but the place feels watched over, like a garden someone still tends.',
      tr: 'Ihlamur Eczanesi de her yer gibi yağmalanmış ama biri kırık camları süpürmüş. Kalan raflar özenle keçeli kalemle etiketlenmiş: SARGI BEZİ – REVİR İÇİN. AĞRI KESİCİ – SORUNUZ. Tezgâhta, bir kavanoz akide şekerinin altında el yazısı bir not var: “Revir salı ve perşembe. Ayırabildiğini getir. Yalnızca ihtiyacın olanı al. – N.V.” Arka odanın kapısı aralık. Bugün kimse yok ama burası, hâlâ biri tarafından bakılan bir bahçe gibi gözetleniyor hissi veriyor.',
    },
    scene: 'pharmacy_interior',
    chapters: [1, 2], minDay: 2, maxDay: 10, weight: 3,
    location: 'pharmacy',
    characters: ['nadia'],
    choices: [
      {
        id: 'take_needed',
        text: { en: 'Take only what you need, as the note asks', tr: 'Notun dediği gibi yalnızca ihtiyacın olanı al' },
        outcome: {
          en: 'You take one roll of bandage and a strip of painkillers from the shelf marked ASK, and write your initials on the note beneath N.V.’s, with the date. It feels like signing a guest book in a house where the owner is out.',
          tr: 'SORUNUZ yazan raftan bir rulo sargı bezi ve bir şerit ağrı kesici alıyor, notun altına N.V.’nin imzasının hemen altına baş harflerini ve tarihi yazıyorsun. Ev sahibinin dışarıda olduğu bir evde ziyaretçi defterini imzalamak gibi.',
        },
        effect: { stats: { energy: -4 }, addItems: { bandage: 1, painkillers: 1 }, rel: { nadia: 3 } },
        tags: ['safe'],
      },
      {
        id: 'leave_gift',
        text: { en: 'Leave a water bottle on the counter for the clinic', tr: 'Revir için tezgâha bir şişe su bırak' },
        outcome: {
          en: 'You set the bottle beside the jar of sweets and add a line to the note: “For the clinic.” It is a small thing, and it costs you. Walking home, you realise you want whoever N.V. is to know someone still plays by the rules.',
          tr: 'Şişeyi şeker kavanozunun yanına koyup nota bir satır ekliyorsun: “Revir için.” Küçük bir şey ve sana bir bedeli var. Eve yürürken, N.V. her kimse, birilerinin hâlâ kurallara uyduğunu bilmesini istediğini fark ediyorsun.',
        },
        effect: { removeItems: { waterBottle: 1 }, stats: { morale: 8 }, rel: { nadia: 10 }, trust: { nadia: 8 }, setFlags: ['ex_pharmacy_gift'], helped: ['nadia'] },
        requires: { items: ['waterBottle'] },
        tags: ['help'],
      },
      {
        id: 'clear_shelves',
        text: { en: 'Clear out the back room, clinic labels or not', tr: 'Revir etiketi olsun olmasın, arka odayı boşalt' },
        outcome: {
          en: 'In the back room, behind a curtain, is a real first-aid kit and a stack of dressings. You fill your bag. On the way out you pass the note and do not read it again. The sweets in the jar rattle as the door swings shut behind you.',
          tr: 'Arka odada, bir perdenin ardında gerçek bir ilk yardım çantası ve bir yığın pansuman var. Çantanı dolduruyorsun. Çıkarken notun önünden geçiyor ve onu bir daha okumuyorsun. Kapı arkandan kapanırken kavanozdaki şekerler tıngırdıyor.',
        },
        effect: { stats: { energy: -6, morale: -5 }, addItems: { firstAid: 1, bandage: 2 }, rel: { nadia: -15 }, trust: { nadia: -10 }, setFlags: ['ex_pharmacy_stole'] },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'ex_backpack',
    category: 'exploration',
    title: { en: 'The Backpack on the Bench', tr: 'Bankın Üstündeki Sırt Çantası' },
    text: {
      en: 'Linden Park has gone wild in a month: the lawns are knee-high and the fountain is green. On the bench by the bandstand sits a good hiking backpack, straps neatly buckled, as if its owner stepped away to tie a shoe. A luggage tag reads M. OKAFOR in tidy capitals. There is dew on the top flap; it has been here all night. Nobody is in sight, but a path of flattened grass leads toward the old boathouse.',
      tr: 'Ihlamur Parkı bir ayda vahşileşmiş: çimler diz boyu, fıskiye yemyeşil. Müzik köşkünün yanındaki bankta, kayışları düzgünce bağlanmış kaliteli bir sırt çantası duruyor; sanki sahibi ayakkabısını bağlamak için bir anlığına uzaklaşmış. Bagaj etiketinde düzgün büyük harflerle M. OKAFOR yazıyor. Üst kapakta çiy var; bütün gece burada kalmış. Görünürde kimse yok ama yatmış çimenlerden bir patika eski kayıkhaneye doğru uzanıyor.',
    },
    scene: 'park_overgrown',
    chapters: [1, 2], minDay: 2, maxDay: 10, weight: 2,
    choices: [
      {
        id: 'take_pack',
        text: { en: 'Take the backpack. Its owner is not coming back.', tr: 'Çantayı al. Sahibi geri gelmeyecek.' },
        outcome: {
          en: 'The pack fits as if it was made for you: padded straps, a hip belt, room for twice what you carry now. Inside is a water bottle and a letter you decide not to read. You leave the letter on the bench, weighed down with a stone.',
          tr: 'Çanta sanki senin için yapılmış gibi oturuyor: yastıklı kayışlar, bel kemeri, şimdi taşıdığının iki katına yer. İçinde bir su şişesi ve okumamaya karar verdiğin bir mektup var. Mektubu bir taşla bastırıp bankın üstüne bırakıyorsun.',
        },
        effect: { stats: { morale: -3 }, addItems: { backpack: 1, waterBottle: 1 }, setFlags: ['ex_backpack_opened'] },
        tags: ['selfish'],
      },
      {
        id: 'follow_trail',
        text: { en: 'Follow the flattened grass toward the boathouse', tr: 'Yatmış çimenleri kayıkhaneye kadar takip et' },
        outcome: {
          en: 'At the boathouse a grey-haired man is asleep in a rowing boat, wrapped in a raincoat. Mr. Okafor wakes, blinks, and laughs when you mention the bench. “I’d lose my head.” He insists you take his spare raincoat. “I always pack two. My wife made me.”',
          tr: 'Kayıkhanede kır saçlı bir adam bir sandalın içinde, bir yağmurluğa sarınmış uyuyor. Bay Okafor uyanıp gözlerini kırpıştırıyor, banktan söz edince gülüyor. “Kafamı bile unuturum.” Yedek yağmurluğunu alman için ısrar ediyor. “Hep iki tane alırım. Karım öyle alıştırdı.”',
        },
        effect: { stats: { energy: -6, morale: 10 }, addItems: { raincoat: 1 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The trail ends at the boathouse, empty but for a cold camping stove and a child’s drawing pinned to the wall. You wait until the light starts to fail. Nobody comes. When you return to the bench, the backpack is gone too.',
            tr: 'Patika, soğumuş bir kamp ocağı ve duvara iğnelenmiş bir çocuk resmi dışında boş olan kayıkhanede bitiyor. Işık sönmeye başlayana kadar bekliyorsun. Kimse gelmiyor. Banka döndüğünde sırt çantası da yok.',
          },
          effect: { stats: { energy: -8, morale: -5 } },
        },
        tags: ['help', 'risky', 'explore'],
      },
      {
        id: 'water_only',
        text: { en: 'Take only the water bottle from the side pocket', tr: 'Yan cepteki su şişesini al, gerisini bırak' },
        outcome: {
          en: 'You slip the bottle from the side pocket and buckle it shut again. If M. Okafor comes back, the pack will be here, a little lighter. It is a small theft with a clean conscience, or a clean theft with a small conscience. You are not sure which.',
          tr: 'Şişeyi yan cepten çekip cebi yeniden tokalıyorsun. M. Okafor geri dönerse, çanta biraz daha hafif ama burada olacak. Temiz vicdanlı küçük bir hırsızlık bu, ya da küçük vicdanlı temiz bir hırsızlık. Hangisi olduğundan emin değilsin.',
        },
        effect: { stats: { morale: 2 }, addItems: { waterBottle: 1 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'ex_school',
    category: 'exploration',
    title: { en: 'Northbridge School', tr: 'Northbridge Okulu' },
    text: {
      en: 'Northbridge School was a shelter in the first week; the gym floor is still covered with flattened cardboard and the outlines of a hundred sleeping bags. Then the families left for the station, and the building was simply abandoned. Classroom doors stand open on rows of small chairs and backpacks with cartoon zips. The heavy gym doors still close, the high windows are intact, and the caretaker’s keys hang in a glass box by the entrance. It could be a home again.',
      tr: 'Northbridge Okulu ilk hafta bir sığınaktı; spor salonunun zemini hâlâ yassılaşmış kartonlarla ve yüzlerce uyku tulumunun izleriyle kaplı. Sonra aileler istasyona gitti ve bina kendi haline bırakıldı. Sınıf kapıları küçük sandalye sıralarına ve çizgi film fermuarlı çantalara açık duruyor. Salonun ağır kapıları hâlâ kapanıyor, yüksek pencereler sağlam ve hademenin anahtarları girişteki camlı bir kutuda asılı. Burası yeniden bir yuva olabilir.',
    },
    scene: 'school_hall',
    chapters: [1, 2, 3], minDay: 3, maxDay: 14, weight: 3,
    location: 'school',
    conditions: { notFlags: ['shelter_unlocked_school'] },
    choices: [
      {
        id: 'secure_gym',
        text: { en: 'Spend the day securing the gym as a shelter', tr: 'Günü spor salonunu sığınak olarak sağlamlaştırmaya ver' },
        outcome: {
          en: 'You chain the side doors with the caretaker’s padlocks, stack vaulting boxes against the fire exit and drag gym mats into a corner under the high windows. By evening it is a place you could sleep in without listening for footsteps. You mark it on your map.',
          tr: 'Yan kapıları hademenin asma kilitleriyle zincirliyor, atlama sandıklarını yangın çıkışına yığıyor ve minderleri yüksek pencerelerin altındaki bir köşeye sürüklüyorsun. Akşam olduğunda, ayak seslerine kulak kabartmadan uyuyabileceğin bir yer olmuş. Haritana işaretliyorsun.',
        },
        effect: { stats: { energy: -14, morale: 6 }, setFlags: ['shelter_unlocked_school'] },
        tags: ['safe', 'goal'],
      },
      {
        id: 'search_classrooms',
        text: { en: 'Search the classrooms and the nurse’s office', tr: 'Sınıfları ve revir odasını ara' },
        outcome: {
          en: 'The nurse’s office yields a folded emergency blanket; a geography room gives you a laminated city map with every bus route on it. In a teacher’s drawer, a bag of dried apricots with a sticky note: “For emergencies. Not yours, Daniel.” You take them anyway.',
          tr: 'Revir odasından katlanmış bir acil durum battaniyesi çıkıyor; coğrafya sınıfı sana bütün otobüs hatlarının işli olduğu lamine bir şehir haritası veriyor. Bir öğretmenin çekmecesinde, üstünde yapışkan not olan bir torba kuru kayısı: “Acil durumlar için. Senin değil, Daniel.” Yine de alıyorsun.',
        },
        effect: { stats: { energy: -10 }, addItems: { blanket: 1, cityMap: 1, driedFruit: 1 } },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'A rotten stair in the science block gives way and you twist your knee badly. You limp out with only the emergency blanket from the nurse’s office, which you end up sitting on for an hour while the pain settles enough to walk.',
            tr: 'Fen binasındaki çürük bir basamak çöküyor ve dizini kötü burkuyorsun. Revir odasındaki acil durum battaniyesinden başka bir şey almadan topallayarak çıkıyorsun; ağrı yürüyebileceğin kadar dinene dek bir saat onun üstünde oturuyorsun.',
          },
          effect: { stats: { energy: -10, health: -8 }, addItems: { blanket: 1 } },
        },
        tags: ['explore', 'risky'],
      },
      {
        id: 'rope_move',
        text: { en: 'Rope the fire door shut and move in tonight', tr: 'Yangın kapısını halatla bağla ve bu gece taşın' },
        outcome: {
          en: 'You lash the fire door’s push bar to a radiator with your rope and carry what you can from home in two trips. By dark you are lying on a gym mat, listening to rain on the high windows. It is draughty and enormous and, for now, yours.',
          tr: 'Yangın kapısının itme kolunu halatınla bir kalorifere bağlıyor, evden taşıyabildiklerini iki seferde getiriyorsun. Hava karardığında bir minderin üstünde yatmış, yüksek pencerelere vuran yağmuru dinliyorsun. Cereyanlı ve kocaman ve şimdilik senin.',
        },
        effect: { stats: { energy: -12, morale: 8 }, setFlags: ['shelter_unlocked_school'], setShelter: 'school' },
        requires: { items: ['rope'] },
        tags: ['safe', 'goal'],
      },
      {
        id: 'mark_leave',
        text: { en: 'Note the building on your map and head home', tr: 'Binayı haritana not et ve eve dön' },
        outcome: {
          en: 'You walk the corridors once, counting exits, and leave everything as you found it. On the steps outside you write the school’s name on your wrist in pen. Somewhere to run to, if home stops being home. That alone helps.',
          tr: 'Koridorları bir kez dolaşıp çıkışları sayıyor ve her şeyi bulduğun gibi bırakıyorsun. Dışarıdaki basamaklarda okulun adını tükenmez kalemle bileğine yazıyorsun. Ev, ev olmaktan çıkarsa kaçabileceğin bir yer. Bu bile iyi geliyor.',
        },
        effect: { stats: { morale: 3 } },
        tags: ['safe'],
      },
    ],
  },
];
