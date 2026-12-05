import type { CharacterDef, CharacterId } from '../models/types';

export const CHARACTER_IDS: CharacterId[] = ['nadia', 'teo', 'wren', 'marta', 'kai', 'silas', 'ozan', 'iris', 'novaks'];

const list: Omit<CharacterDef, 'events'>[] = [
  {
    id: 'nadia', portrait: 'nadia',
    name: { en: 'Nadia Voss', tr: 'Nadia Voss' },
    role: { en: 'Former paramedic', tr: 'Eski acil sağlık görevlisi' },
    bio: {
      en: 'Nadia spent twenty years on ambulance crews before her knees made her retire. When the Silence came she went back to work without being asked, running a quiet clinic out of a looted pharmacy.',
      tr: 'Nadia, dizleri onu emekliliğe zorlayana kadar yirmi yıl ambulans ekiplerinde çalıştı. Sessizlik başladığında kimse istemeden yeniden işe koyuldu ve yağmalanmış bir eczanede sessiz bir revir kurdu.',
    },
    personality: { en: 'Blunt, tireless, allergic to self-pity.', tr: 'Dobra, yorulmak bilmez, kendine acımaya tahammülü yok.' },
    motivation: { en: 'Keep as many people alive as her supplies allow, and decide who that is herself.', tr: 'Malzemesi yettiğince çok insanı hayatta tutmak ve bunun kim olacağına kendisi karar vermek.' },
  },
  {
    id: 'teo', portrait: 'teo',
    name: { en: 'Teo Marsh', tr: 'Teo Marsh' },
    role: { en: 'Resourceful mechanic', tr: 'Becerikli tamirci' },
    bio: {
      en: 'Teo ran a scooter repair shop in the industrial district and now lives inside it, surrounded by engines he cannot fuel. He can fix almost anything, but he trades his work, never gives it.',
      tr: 'Teo sanayi bölgesinde bir motosiklet tamirhanesi işletiyordu; şimdi yakıt bulamadığı motorların arasında orada yaşıyor. Neredeyse her şeyi tamir edebilir ama emeğini asla bedava vermez, takas eder.',
    },
    personality: { en: 'Practical, sarcastic, loyal once earned.', tr: 'Pratik, alaycı, güveni kazanılınca sadık.' },
    motivation: { en: 'Build a way out of the city that does not depend on anyone else’s promises.', tr: 'Kimsenin vaadine bağlı olmayan bir çıkış yolu inşa etmek.' },
  },
  {
    id: 'wren', portrait: 'wren',
    name: { en: 'Wren', tr: 'Wren' },
    role: { en: 'Solitary traveler', tr: 'Yalnız gezgin' },
    bio: {
      en: 'Wren walked into the city from the eastern highway with a map drawn on her forearm and no surname she is willing to share. She has seen what the towns outside look like and rarely talks about it.',
      tr: 'Wren şehre doğu otoyolundan, koluna çizilmiş bir haritayla ve söylemeye yanaşmadığı bir soyadıyla geldi. Dışarıdaki kasabaların ne halde olduğunu gördü ve bundan nadiren söz ediyor.',
    },
    personality: { en: 'Quiet, observant, distrustful of crowds.', tr: 'Sessiz, dikkatli, kalabalıklara güvenmez.' },
    motivation: { en: 'Reach the sea and keep moving; staying anywhere too long gets people killed.', tr: 'Denize ulaşmak ve yürümeye devam etmek; bir yerde fazla kalmak insanların ölümüne yol açar.' },
  },
  {
    id: 'marta', portrait: 'marta',
    name: { en: 'Marta Lind', tr: 'Marta Lind' },
    role: { en: 'Leader of the Lantern Camp', tr: 'Fener Kampı’nın lideri' },
    bio: {
      en: 'A former school principal, Marta organised forty strangers into the Lantern Camp on the old sports field. Every decision she makes is counted in cans and litres, and she has learned to say no.',
      tr: 'Eski bir okul müdürü olan Marta, kırk yabancıyı eski spor sahasında Fener Kampı’nda bir araya getirdi. Verdiği her karar konserve ve litreyle ölçülüyor; hayır demeyi öğrendi.',
    },
    personality: { en: 'Careful, principled, slow to trust.', tr: 'Temkinli, ilkeli, güvenmekte ağır.' },
    motivation: { en: 'Keep the camp fed and together, even if that means closing the gate.', tr: 'Kampı tok ve bir arada tutmak, kapıyı kapatmak anlamına gelse bile.' },
  },
  {
    id: 'kai', portrait: 'kai',
    name: { en: 'Kai Arden', tr: 'Kai Arden' },
    role: { en: 'Young survivor', tr: 'Genç hayatta kalan' },
    bio: {
      en: 'Sixteen and stubborn, Kai was separated from his mother and sister during the first night. He carries their photo and a list of every shelter he has already searched.',
      tr: 'On altı yaşında ve inatçı olan Kai, ilk gece annesinden ve kız kardeşinden ayrı düştü. Onların fotoğrafını ve aradığı her sığınağın listesini yanında taşıyor.',
    },
    personality: { en: 'Brave, impatient, secretly terrified.', tr: 'Cesur, sabırsız, için için korkmuş.' },
    motivation: { en: 'Find his family before the evacuation leaves without them.', tr: 'Tahliye onlarsız gitmeden ailesini bulmak.' },
  },
  {
    id: 'silas', portrait: 'silas',
    name: { en: 'Silas Crane', tr: 'Silas Crane' },
    role: { en: 'Trader of uncertain loyalties', tr: 'Sadakati belirsiz tüccar' },
    bio: {
      en: 'Silas sells whatever the city still has: batteries, rumours, papers with official stamps. Some of his goods are real. He always smiles, and he always remembers who owes him.',
      tr: 'Silas şehirde ne kaldıysa satıyor: piller, söylentiler, resmî mühürlü kâğıtlar. Mallarının bir kısmı gerçek. Hep gülümser ve kimin ona borçlu olduğunu asla unutmaz.',
    },
    personality: { en: 'Charming, calculating, never fully honest.', tr: 'Çekici, hesapçı, asla tamamen dürüst değil.' },
    motivation: { en: 'Profit now, a ticket out later, and no debts left behind.', tr: 'Şimdi kâr, sonra bir çıkış bileti ve geride hiç borç bırakmamak.' },
  },
  {
    id: 'ozan', portrait: 'ozan',
    name: { en: 'Ozan Yel', tr: 'Ozan Yel' },
    role: { en: 'Former radio technician', tr: 'Eski radyo teknisyeni' },
    bio: {
      en: 'Ozan maintained the transmitters on the hill for the city broadcaster. He stayed with his equipment when everyone left, convinced that the evacuation messages are real but being relayed wrongly.',
      tr: 'Ozan şehir yayın kuruluşunun tepedeki vericilerinin bakımını yapıyordu. Herkes gittiğinde ekipmanının başında kaldı; tahliye mesajlarının gerçek olduğuna ama yanlış aktarıldığına inanıyor.',
    },
    personality: { en: 'Obsessive, gentle, painfully honest.', tr: 'Takıntılı, nazik, acı verecek kadar dürüst.' },
    motivation: { en: 'Prove the signal is real and make sure people hear the correct one.', tr: 'Sinyalin gerçek olduğunu kanıtlamak ve insanların doğru olanı duymasını sağlamak.' },
  },
  {
    id: 'iris', portrait: 'iris',
    name: { en: 'Iris Calder', tr: 'Iris Calder' },
    role: { en: 'Survivor with half a secret', tr: 'Sırrın yarısını bilen kadın' },
    bio: {
      en: 'Iris worked for the regional grid authority and knows more about the Silence than she admits. She speaks of a northern valley and of plans made before the collapse, but her knowledge has gaps she cannot fill alone.',
      tr: 'Iris bölgesel şebeke idaresinde çalışıyordu ve Sessizlik hakkında itiraf ettiğinden fazlasını biliyor. Kuzeydeki bir vadiden ve çöküşten önce yapılan planlardan söz ediyor ama bilgisinde tek başına dolduramayacağı boşluklar var.',
    },
    personality: { en: 'Guarded, intelligent, carrying guilt.', tr: 'Ketum, zeki, suçluluk taşıyan biri.' },
    motivation: { en: 'Find the truth she helped bury, and someone she can trust with it.', tr: 'Gömülmesine yardım ettiği gerçeği bulmak ve onu emanet edebileceği birini.' },
  },
  {
    id: 'novaks', portrait: 'novaks',
    name: { en: 'The Novak family', tr: 'Novak ailesi' },
    role: { en: 'A family searching for shelter', tr: 'Sığınak arayan bir aile' },
    bio: {
      en: 'Ana Novak, her father Emil and her two young children lost their flat to a fire on the ninth day of the Silence. They move from doorway to doorway, polite and exhausted, asking for one safe night at a time.',
      tr: 'Ana Novak, babası Emil ve iki küçük çocuğu, Sessizliğin dokuzuncu gününde evlerini bir yangında kaybetti. Kapıdan kapıya dolaşıyorlar; kibar ve bitkinler, her seferinde yalnızca bir güvenli gece istiyorlar.',
    },
    personality: { en: 'Gracious, frightened, fiercely protective.', tr: 'Nazik, korkmuş, gözü kara koruyucu.' },
    motivation: { en: 'Keep the children safe until the evacuation, whatever it costs.', tr: 'Ne pahasına olursa olsun çocukları tahliyeye kadar güvende tutmak.' },
  },
];

import { EVENTS } from '../events';

export const CHARACTERS: Record<CharacterId, CharacterDef> = Object.fromEntries(
  list.map((c) => [c.id, { ...c, events: EVENTS.filter((e) => e.characters?.includes(c.id)).map((e) => e.id) }]),
) as Record<CharacterId, CharacterDef>;
