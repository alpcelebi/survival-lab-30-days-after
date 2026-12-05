import type { GameEvent } from '../../models/types';

/** Delayed consequences (scheduledOnly), chapters 3–5. Written by Agent 01-B. */
const TRUTH_LEARN = {
  en: 'LANTERN-9, an experimental grid system, cut the region off to protect the national grid. Its engineers prepared a refuge in the northern valley of Greenhollow.',
  tr: 'Deneysel bir şebeke sistemi olan FENER-9, ulusal şebekeyi korumak için bölgeyi yalıttı. Mühendisleri kuzeydeki Yeşilvadi’de bir sığınak hazırlamıştı.',
};

export const DELAYED: GameEvent[] = [
  {
    id: 'dl_journal_iris', category: 'delayed', scheduledOnly: true, chapters: [3, 4, 5], minDay: 18, maxDay: 29, weight: 1,
    scene: 'library_ruin', characters: ['iris'],
    conditions: { items: ['journal'], charStates: { iris: ['met', 'ally', 'companion'] }, notFlags: ['truth_found'] },
    title: { en: 'Iris Reads the Journal', tr: 'Iris Günlüğü Okuyor' },
    text: {
      en: 'Iris finds you at dusk in the reading room of the ruined library, where the roof is open to the sky and the shelves are swollen with rain. She has not slept, she says. She keeps thinking about Tomas’s handwriting. “I know half of what’s in there,” she says, nodding at the journal. “I was afraid of the other half. I’m less afraid now.” She sits across the table from you, her hands folded, and waits for you to decide how much she gets to see.',
      tr: 'Iris seni akşamüstü yıkık kütüphanenin okuma salonunda buluyor; çatı gökyüzüne açık, raflar yağmurdan şişmiş. Uyumadığını söylüyor. Aklı Tomas’ın el yazısında. “Orada yazanların yarısını biliyorum,” diyor, günlüğü başıyla göstererek. “Öbür yarısından korkuyordum. Artık daha az korkuyorum.” Masanın karşısına oturuyor, ellerini kavuşturuyor ve ne kadarını görmesine izin vereceğine karar vermeni bekliyor.',
    },
    choices: [
      {
        id: 'together', tags: ['trust', 'goal'],
        text: { en: 'Read it together, page by page, through the night', tr: 'Bütün gece birlikte, sayfa sayfa oku' },
        outcome: { en: 'By candlelight the numbers become a story. LANTERN-9 did not fail; it did what it was built to do, cutting Merrow off to save the grid. And Tomas and others built a refuge in the north: Greenhollow. Iris cries once, quietly, and then keeps reading.', tr: 'Mum ışığında sayılar bir hikâyeye dönüşüyor. FENER-9 arızalanmadı; yapıldığı şeyi yaptı ve şebekeyi kurtarmak için Merrow’u kesip attı. Tomas ve diğerleri de kuzeyde bir sığınak kurdu: Yeşilvadi. Iris bir kez, sessizce ağlıyor, sonra okumaya devam ediyor.' },
        effect: { stats: { energy: -10, morale: 4 }, setFlags: ['truth_found'], rel: { iris: 10 }, trust: { iris: 12 }, charState: { iris: 'ally' }, helped: ['iris'], learn: TRUTH_LEARN },
      },
      {
        id: 'give', tags: ['trust'],
        text: { en: 'Let her take the journal and read it alone', tr: 'Günlüğü alıp tek başına okumasına izin ver' },
        outcome: { en: 'Iris holds the journal against her chest and leaves without a word. She comes back at dawn with red eyes and tells you everything: LANTERN-9, the isolation, the valley called Greenhollow. Then she returns the journal. “It’s yours. You found it.”', tr: 'Iris günlüğü göğsüne bastırıp tek kelime etmeden gidiyor. Şafakta gözleri kızarmış dönüyor ve sana her şeyi anlatıyor: FENER-9, yalıtım, Yeşilvadi denen vadi. Sonra günlüğü geri veriyor. “Senin. Sen buldun.”' },
        effect: { stats: { energy: 6 }, setFlags: ['truth_found'], rel: { iris: 15 }, trust: { iris: 18 }, charState: { iris: 'ally' }, learn: TRUTH_LEARN },
      },
      {
        id: 'withhold', tags: ['independent'],
        text: { en: 'Keep the last pages back until you trust her', tr: 'Ona güvenene kadar son sayfaları sakla' },
        outcome: { en: 'You show her the diagrams and keep the last pages folded. Iris notices, of course. She doesn’t argue. “That’s fair,” she says, and it sounds like it costs her something. She leaves knowing less than she hoped.', tr: 'Ona çizimleri gösteriyor, son sayfaları katlı tutuyorsun. Iris elbette fark ediyor. Tartışmıyor. “Bu adil,” diyor ve bu ona bir şeye mal oluyormuş gibi geliyor. Umduğundan daha az şey bilerek gidiyor.' },
        effect: { stats: { morale: -2 }, rel: { iris: -6 }, trust: { iris: -5 } },
      },
    ],
  },
  {
    id: 'dl_map_rumour', category: 'delayed', scheduledOnly: true, chapters: [4, 5], minDay: 19, maxDay: 29, weight: 1,
    scene: 'parking_garage',
    conditions: { items: ['evacMap'], notFlags: ['map_restored'] },
    title: { en: 'The Man Who Saw the Map', tr: 'Haritayı Gören Adam' },
    text: {
      en: 'A man in a harbour authority fleece falls into step beside you in the car park ramp. He saw your map at the market, he says, and he has been looking for you since. He worked the evacuation planning office before the Silence. “That blot is a printing error and a flood,” he says. “I can tell you where the line goes.” He glances at your bag. People do not give anything away for free anymore, and he is not pretending otherwise.',
      tr: 'Liman idaresi poları giymiş bir adam, otopark rampasında yanına gelip seninle adım adım yürümeye başlıyor. Haritanı pazarda görmüş, diyor, o günden beri seni arıyormuş. Sessizlik’ten önce tahliye planlama ofisinde çalışmış. “O leke bir baskı hatası ve bir sel,” diyor. “Çizginin nereye gittiğini söyleyebilirim.” Çantana göz atıyor. Artık kimse bir şeyi bedavaya vermiyor ve o da öyleymiş gibi yapmıyor.',
    },
    choices: [
      {
        id: 'pay', tags: ['goal'], requires: { items: ['cannedFood'] },
        text: { en: 'Pay him a tin to mark the route', tr: 'Güzergâhı işaretlemesi için ona bir konserve ver' },
        outcome: { en: 'He takes a pencil and redraws the bled line with the confidence of someone who drew it the first time. It ends at the harbour, Gate 3, with a tiny anchor. “Station was plan A,” he says. “Plan A drowned.”', tr: 'Bir kalem alıp dağılmış çizgiyi onu ilk kez çizen birinin güveniyle yeniden çiziyor. Limanda, 3 numaralı kapıda, minicik bir çapayla bitiyor. “İstasyon A planıydı,” diyor. “A planı boğuldu.”' },
        effect: { removeItems: { cannedFood: 1 }, setFlags: ['map_restored', 'true_route'], clearFlags: ['false_route', 'evac_map_ambiguous'], discover: ['evacZone'], learn: { en: 'A former planning clerk redrew the map’s route: it ends at Harbour Gate 3.', tr: 'Eski bir planlama memuru haritadaki güzergâhı yeniden çizdi: Liman 3 numaralı kapıda bitiyor.' } },
      },
      {
        id: 'talk', tags: ['risky', 'trust'],
        text: { en: 'Let him explain, but keep a hand on the map', tr: 'Anlatmasına izin ver ama elini haritadan çekme' },
        outcome: { en: 'He talks freely once he sees you won’t pay: harbour, Gate 3, first light. He seems almost glad to tell someone. When he leaves, you check your bag twice. Everything is still there.', tr: 'Ödemeyeceğini görünce rahatça anlatıyor: liman, 3 numaralı kapı, şafak. Birine anlatabildiği için neredeyse memnun görünüyor. Gittiğinde çantanı iki kez kontrol ediyorsun. Her şey yerinde.' },
        effect: { setFlags: ['map_restored', 'true_route'], clearFlags: ['false_route', 'evac_map_ambiguous'], discover: ['evacZone'] },
        risk: { failChance: 0.35,
          outcome: { en: 'Mid-sentence, he snatches the map and runs down the ramp. You chase him two levels and lose him in the dark. The map is gone, and so is whatever he really knew.', tr: 'Cümlesinin ortasında haritayı kapıp rampadan aşağı koşuyor. İki kat boyunca peşinden koşuyor ve karanlıkta onu kaybediyorsun. Harita gitti; gerçekte ne bildiyse o da.' },
          effect: { stats: { energy: -10, morale: -8 }, removeItems: { evacMap: 1 } } },
      },
      {
        id: 'refuse', tags: ['safe', 'independent'],
        text: { en: 'Refuse politely and walk the other way', tr: 'Kibarca reddet ve öbür yöne yürü' },
        outcome: { en: 'He shrugs and lets you go. The map stays in your jacket, still ambiguous, still yours. You can’t shake the thought that you just walked away from the one person who could read it.', tr: 'Omuz silkip gitmene izin veriyor. Harita ceketinde kalıyor; hâlâ belirsiz, hâlâ senin. Onu okuyabilecek tek kişiden az önce uzaklaştığın düşüncesinden kurtulamıyorsun.' },
        effect: { stats: { morale: -3 } },
      },
    ],
  },
  {
    id: 'dl_rescue_aftermath', category: 'delayed', scheduledOnly: true, chapters: [4, 5], minDay: 19, maxDay: 29, weight: 1,
    scene: 'street_residential',
    conditions: { anyFlags: ['mo_two_lives_man', 'mo_two_lives_woman', 'mo_two_lives_both'] },
    title: { en: 'A Knock at the Door', tr: 'Kapıdaki Tıkırtı' },
    text: {
      en: 'Three days after the subway, someone knocks on your door and says your name. It is someone you pulled out of the collapse, washed and steadier now, with a cloth bag in their hands. They have asked around until they found you. They say they used to work in the harbour office, before. They say they do not know how to thank someone for their life, so they brought what they had and the only thing they know that might matter.',
      tr: 'Metrodan üç gün sonra biri kapını çalıyor ve adını söylüyor. Çöküntüden çıkardığın insanlardan biri; yıkanmış, artık daha sakin, elinde bez bir torba. Seni bulana kadar sormuş. Eskiden liman ofisinde çalıştığını söylüyor. Birine hayatı için nasıl teşekkür edileceğini bilmediğini, o yüzden elinde ne varsa ve önemli olabilecek bildiği tek şeyi getirdiğini söylüyor.',
    },
    choices: [
      {
        id: 'info', tags: ['goal'],
        text: { en: 'Ask what they know about the evacuation', tr: 'Tahliye hakkında ne bildiğini sor' },
        outcome: { en: '“Not the station,” they say at once. “The harbour. Gate 3. My old supervisor is running the lists. First light on the thirtieth.” They grip your hand. “Be there. Please be there.”', tr: '“İstasyon değil,” diyor hemen. “Liman. 3 numaralı kapı. Eski amirim listeleri yönetiyor. Otuzunda şafakta.” Elini sıkıyor. “Orada ol. Lütfen orada ol.”' },
        effect: { stats: { morale: 8 }, setFlags: ['true_route'], clearFlags: ['false_route'], discover: ['evacZone'], learn: { en: 'A former harbour office worker you rescued: evacuation from Gate 3 at first light on Day 30.', tr: 'Kurtardığın eski bir liman ofisi çalışanı: tahliye otuzuncu gün şafakta 3 numaralı kapıdan.' } },
      },
      {
        id: 'gift', tags: ['selfish'],
        text: { en: 'Accept the food and water they brought', tr: 'Getirdiği yiyecek ve suyu kabul et' },
        outcome: { en: 'Inside the bag are two tins, a bottle of water and a packet of dried apricots, which you have not seen in weeks. They insist. You accept. It is strange how good it feels to be repaid.', tr: 'Torbanın içinde iki konserve, bir şişe su ve haftalardır görmediğin bir paket kuru kayısı var. Israr ediyor. Kabul ediyorsun. Karşılık görmenin bu kadar iyi hissettirmesi tuhaf.' },
        effect: { stats: { morale: 6 }, addItems: { cannedFood: 2, waterBottle: 1, driedFruit: 1 } },
      },
      {
        id: 'forward', tags: ['help'], requires: { notFlags: ['camp_banned'] },
        text: { en: 'Ask them to help at the Lantern Camp instead', tr: 'Bunun yerine Fener Kampı’na yardım etmesini iste' },
        outcome: { en: 'They go to the camp with their bag and their two good hands, and tell Marta who sent them. That evening a runner brings you a message from her, just two words: “Good trade.”', tr: 'Torbası ve iki sağlam eliyle kampa gidiyor ve Marta’ya onu kimin gönderdiğini söylüyor. O akşam bir koşucu sana ondan bir mesaj getiriyor; yalnızca iki kelime: “İyi takas.”' },
        effect: { stats: { morale: 8 }, rel: { marta: 8 }, trust: { marta: 6 } },
      },
    ],
  },
  {
    id: 'dl_camp_conflict', category: 'delayed', scheduledOnly: true, chapters: [3, 4, 5], minDay: 14, maxDay: 29, weight: 1,
    scene: 'camp_gate', characters: ['marta'],
    conditions: { notFlags: ['camp_banned'] },
    title: { en: 'The Quarrel Returns', tr: 'Kavga Geri Dönüyor' },
    text: {
      en: 'The rationing rule you proposed has held for two days. On the third, a group of old members blocks the store tent and says they will not hand out another can until the newcomers do the night watches. The newcomers say they already do. Voices rise. Someone shoves someone. Marta is at the clinic with a sick child, and the runner who fetches you is twelve years old and very frightened.',
      tr: 'Önerdiğin paylaşım kuralı iki gün dayandı. Üçüncü gün bir grup eski üye erzak çadırının önünü kesiyor ve yeni gelenler gece nöbetlerini tutana kadar bir konserve bile dağıtmayacaklarını söylüyor. Yeni gelenler zaten tuttuklarını söylüyor. Sesler yükseliyor. Biri birini itiyor. Marta hasta bir çocukla klinikte; seni çağırmaya gelen koşucu on iki yaşında ve çok korkmuş.',
    },
    choices: [
      {
        id: 'mediate', tags: ['help', 'risky'],
        text: { en: 'Step between them and talk them down', tr: 'Aralarına gir ve onları yatıştır' },
        outcome: { en: 'You stand in the gap and talk until they are tired of shouting. A rota for the watches, written on the tent wall in charcoal. When Marta returns, she reads it, then writes your name on the camp roll beneath it.', tr: 'Boşluğa geçip onlar bağırmaktan yorulana kadar konuşuyorsun. Nöbetler için kömürle çadır duvarına yazılmış bir çizelge. Marta döndüğünde okuyor, sonra altına kamp listesine senin adını yazıyor.' },
        effect: { stats: { energy: -10, morale: 6 }, setFlags: ['camp_member'], rel: { marta: 12 }, trust: { marta: 10 }, helped: ['marta'] },
        risk: { failChance: 0.3,
          outcome: { en: 'An elbow catches you in the face as the crowd surges. The fight burns out on its own in the end, but you are the one with the split lip, and nobody remembers what you were trying to say.', tr: 'Kalabalık dalgalanırken bir dirsek yüzüne geliyor. Kavga sonunda kendi kendine sönüyor ama yarılmış dudak senin ve kimse ne söylemeye çalıştığını hatırlamıyor.' },
          effect: { stats: { energy: -10, health: -8, morale: -4 }, rel: { marta: 4 } } },
      },
      {
        id: 'watch', tags: ['help'],
        text: { en: 'Volunteer to take tonight’s watch yourself', tr: 'Bu geceki nöbeti kendin tutmaya gönüllü ol' },
        outcome: { en: 'You take the cold watch from midnight to dawn so that nobody has to win the argument. It works. People are calmer for having something to be grateful for, and you are very, very tired.', tr: 'Kimsenin tartışmayı kazanmasına gerek kalmasın diye gece yarısından şafağa kadar soğuk nöbeti sen tutuyorsun. İşe yarıyor. İnsanlar minnet duyacak bir şeyleri olduğu için daha sakin; sen ise çok, çok yorgunsun.' },
        effect: { stats: { energy: -18, morale: 4 }, rel: { marta: 8 } },
      },
      {
        id: 'leave', tags: ['safe'],
        text: { en: 'Send the runner back for Marta and stay away', tr: 'Koşucuyu Marta’ya geri gönder ve uzak dur' },
        outcome: { en: 'Marta deals with it, as she always does, with a quiet voice and a closed ledger. Later she hears you were sent for and did not come. She does not mention it, which is how you know she noticed.', tr: 'Marta her zamanki gibi sakin bir ses ve kapalı bir defterle durumu hallediyor. Sonra seni çağırdıklarını ve gelmediğini duyuyor. Bundan hiç bahsetmiyor; fark ettiğini buradan anlıyorsun.' },
        effect: { stats: { morale: -4 }, rel: { marta: -6 } },
      },
    ],
  },
  {
    id: 'dl_silas_pass', category: 'delayed', scheduledOnly: true, chapters: [4, 5], minDay: 19, maxDay: 29, weight: 1,
    scene: 'apartment_window',
    conditions: { items: ['evacDocument'] },
    title: { en: 'The Pass in the Light', tr: 'Işıktaki Belge' },
    text: {
      en: 'You take Silas’s pass out by the window to look at it properly in daylight. The stamp is embossed, not printed; the paper has a watermark of an anchor. In small type at the bottom: “Valid for boarding at Harbour Gate 3.” As you turn it over, someone calls up from the street. A father with a little girl on his hip has heard you have a pass. He is offering everything in his bag for it.',
      tr: 'Silas’ın belgesini gün ışığında iyice bakmak için pencerenin önüne çıkarıyorsun. Mühür basılmış değil, kabartma; kâğıtta bir çapa filigranı var. Altta küçük harflerle: “Liman 3 numaralı kapıdan biniş için geçerlidir.” Belgeyi çevirirken sokaktan biri sesleniyor. Kucağında küçük bir kız olan bir baba, sende bir belge olduğunu duymuş. Karşılığında çantasındaki her şeyi teklif ediyor.',
    },
    choices: [
      {
        id: 'keep', tags: ['goal', 'selfish'],
        text: { en: 'Keep the pass; the anchor tells you where to go', tr: 'Belgeyi sakla; çapa sana nereye gideceğini söylüyor' },
        outcome: { en: 'You shake your head at the window and the father walks on without arguing, which is worse. The pass goes back into its envelope. At least now you know for certain: the harbour, Gate 3.', tr: 'Pencereden başını sallıyorsun ve baba tartışmadan yürüyüp gidiyor; bu daha kötü. Belge zarfına geri dönüyor. En azından artık kesin biliyorsun: liman, 3 numaralı kapı.' },
        effect: { stats: { morale: -2 }, setFlags: ['true_route'], clearFlags: ['false_route'], discover: ['evacZone'], learn: { en: 'Silas’s evacuation pass is genuine: valid for boarding at Harbour Gate 3.', tr: 'Silas’ın tahliye belgesi gerçek: Liman 3 numaralı kapıdan biniş için geçerli.' } },
      },
      {
        id: 'novaks', tags: ['help'], visibleIf: { notCharStates: { novaks: ['unknown', 'gone', 'safe'] } },
        text: { en: 'Give the pass to the Novaks instead', tr: 'Belgeyi bunun yerine Novaklara ver' },
        outcome: { en: 'You think of Ana with no papers. You find her that afternoon and press the envelope into her hand. She reads “Harbour Gate 3” aloud and then cannot say anything else at all.', tr: 'Hiç belgesi olmayan Ana’yı düşünüyorsun. O öğleden sonra onu bulup zarfı eline tutuşturuyorsun. “Liman 3 numaralı kapı” yazısını yüksek sesle okuyor ve sonra hiçbir şey söyleyemiyor.' },
        effect: { stats: { morale: 12, energy: -6 }, removeItems: { evacDocument: 1 }, setFlags: ['true_route'], clearFlags: ['false_route'], rel: { novaks: 20 }, trust: { novaks: 15 }, helped: ['novaks'] },
      },
      {
        id: 'father', tags: ['help'],
        text: { en: 'Go down and give it to the father', tr: 'Aşağı in ve belgeyi babaya ver' },
        outcome: { en: 'He tries to give you his whole bag. You take a single bottle of water so he can feel it was a trade. The little girl waves at you until they turn the corner. Your hands are empty and strangely light.', tr: 'Bütün çantasını vermeye çalışıyor. Bir takas olduğunu hissedebilsin diye yalnızca bir şişe su alıyorsun. Küçük kız köşeyi dönene kadar sana el sallıyor. Ellerin boş ve tuhaf biçimde hafif.' },
        effect: { stats: { morale: 10 }, removeItems: { evacDocument: 1 }, addItems: { waterBottle: 1 }, setFlags: ['true_route'], clearFlags: ['false_route'] },
      },
    ],
  },
];
