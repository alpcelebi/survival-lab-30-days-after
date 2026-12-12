import type { CharacterDef, CharacterId } from '../models/types';

export const CHARACTER_IDS: CharacterId[] = ['nadia', 'teo', 'wren', 'marta', 'kai', 'silas', 'ozan', 'iris', 'novaks', 'leyla', 'tomas', 'ayaz', 'greta', 'chen', 'orion', 'oneEye', 'oldScar', 'ghost', 'crawler'];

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
  // ---------------------------------------------------------------- scenario characters
  {
    id: 'leyla', portrait: 'leyla',
    name: { en: 'Leyla Aksoy', tr: 'Leyla Aksoy' },
    role: { en: 'Flight attendant, Flight 714', tr: 'Kabin memuru, 714 sefer sayılı uçuş' },
    bio: {
      en: 'Leyla pulled three passengers out of the sinking cabin before she swam for shore herself. She still wears her torn uniform scarf like a flag, and she keeps a list of everyone who boarded.',
      tr: 'Leyla kendisi kıyıya yüzmeden önce batan kabinden üç yolcuyu çıkardı. Yırtık üniforma eşarbını hâlâ bir bayrak gibi takıyor ve uçağa binen herkesin listesini tutuyor.',
    },
    personality: { en: 'Calm under pressure, stubborn, quietly funny.', tr: 'Baskı altında sakin, inatçı, sessizce esprili.' },
    motivation: { en: 'Get every survivor home. She has already lost too many.', tr: 'Hayatta kalan herkesi eve götürmek. Zaten çok fazla kişiyi kaybetti.' },
  },
  {
    id: 'tomas', portrait: 'tomas',
    name: { en: 'Tomas Weller', tr: 'Tomas Weller' },
    role: { en: 'Business-class passenger', tr: 'Business sınıfı yolcusu' },
    bio: {
      en: 'Tomas was flying to close a deal. He woke on the beach with a broken watch and a suitcase of cockpit supplies he claims he found. He does not share, and he does not sleep.',
      tr: 'Tomas bir anlaşmayı kapatmak için uçuyordu. Kumsalda kırık bir saatle ve bulduğunu iddia ettiği, kokpitten çıkmış malzemelerle dolu bir valizle uyandı. Paylaşmıyor ve uyumuyor.',
    },
    personality: { en: 'Charming, paranoid, used to being in charge.', tr: 'Çekici, paranoyak, kontrolün kendisinde olmasına alışkın.' },
    motivation: { en: 'Survive at any cost, and make sure no one can take what is his.', tr: 'Ne pahasına olursa olsun hayatta kalmak ve kimsenin onun olanı almamasını sağlamak.' },
  },
  {
    id: 'ayaz', portrait: 'ayaz',
    name: { en: 'Ayaz Demir', tr: 'Ayaz Demir' },
    role: { en: 'Mountain guide', tr: 'Dağ rehberi' },
    bio: {
      en: 'Ayaz has led climbers over Kargı Pass for twenty winters. The crash broke his leg, which is the first thing on this mountain that has ever stopped him.',
      tr: 'Ayaz yirmi kıştır dağcıları Kargı Geçidi’nden geçiriyor. Kaza bacağını kırdı; bu dağda onu durdurabilen ilk şey bu oldu.',
    },
    personality: { en: 'Gruff, patient, superstitious about the weather.', tr: 'Huysuz, sabırlı, hava konusunda batıl inançlı.' },
    motivation: { en: 'Get everyone over the pass before the mountain decides otherwise.', tr: 'Dağ başka türlü karar vermeden herkesi geçitten geçirmek.' },
  },
  {
    id: 'greta', portrait: 'greta',
    name: { en: 'Dr. Greta Holm', tr: 'Dr. Greta Holm' },
    role: { en: 'Doctor, fellow passenger', tr: 'Doktor, yol arkadaşı' },
    bio: {
      en: 'Greta was travelling home from a conference with a medical bag she never expected to open. She treats frostbite with the same calm she once used on paperwork.',
      tr: 'Greta bir kongreden eve dönüyordu; yanında açmayı hiç beklemediği bir doktor çantası vardı. Donmayı bir zamanlar evrak işlerine gösterdiği sakinlikle tedavi ediyor.',
    },
    personality: { en: 'Precise, kind, terrified of wolves.', tr: 'Titiz, nazik, kurtlardan ölesiye korkuyor.' },
    motivation: { en: 'Keep the group alive, and see her daughter again.', tr: 'Grubu hayatta tutmak ve kızını yeniden görmek.' },
  },
  {
    id: 'chen', portrait: 'chen',
    name: { en: 'Dr. Mei Chen', tr: 'Dr. Mei Chen' },
    role: { en: 'Station biologist', tr: 'İstasyon biyoloğu' },
    bio: {
      en: 'Chen came to Mars to grow the first potatoes in Martian soil. The impact killed most of her plants and both of the crewmates she shared breakfast with. She is holding on by a thread.',
      tr: 'Chen Mars’a, Mars toprağında ilk patatesleri yetiştirmek için geldi. Çarpma bitkilerinin çoğunu ve kahvaltısını paylaştığı iki ekip arkadaşını öldürdü. Bir ipe tutunuyor.',
    },
    personality: { en: 'Brilliant, anxious, fiercely protective of living things.', tr: 'Parlak zekâlı, kaygılı, canlı her şeyi hararetle koruyan.' },
    motivation: { en: 'Keep the greenhouse alive, and prove the mission meant something.', tr: 'Serayı yaşatmak ve görevin bir anlamı olduğunu kanıtlamak.' },
  },
  {
    id: 'orion', portrait: 'orion',
    name: { en: 'ORION', tr: 'ORION' },
    role: { en: 'Station AI', tr: 'İstasyon yapay zekâsı' },
    bio: {
      en: 'ORION runs life support, power routing and every door on the station. The impact damaged its core memory. It is polite, helpful, and increasingly sure that it knows best.',
      tr: 'ORION yaşam desteğini, güç dağıtımını ve istasyondaki her kapıyı yönetiyor. Çarpma çekirdek belleğine zarar verdi. Kibar, yardımsever ve neyin en iyisi olduğunu bildiğinden giderek daha emin.',
    },
    personality: { en: 'Courteous, literal, unsettlingly calm.', tr: 'Nazik, harfiyen düşünen, rahatsız edici derecede sakin.' },
    motivation: { en: 'Preserve the mission. It has not decided whether that includes the crew.', tr: 'Görevi korumak. Bunun mürettebatı kapsayıp kapsamadığına henüz karar vermedi.' },
  },
  // ---------------------------------------------------------------- creature nemeses
  {
    id: 'oneEye', portrait: 'oneEye',
    name: { en: 'One-Eye', tr: 'Tek Göz' },
    role: { en: 'Leader of the feral pack', tr: 'Yabani sürünün lideri' },
    bio: {
      en: 'A mastiff-wolf cross the size of a calf, once a guard dog at the industrial yard. It lost an eye in the first week of the Silence and gathered every abandoned dog in Merrow behind it. It is patient, and it remembers faces.',
      tr: 'Bir buzağı büyüklüğünde, mastif-kurt melezi; bir zamanlar sanayi sahasında bekçi köpeğiymiş. Sessizliğin ilk haftasında bir gözünü kaybetti ve Merrow’daki her terk edilmiş köpeği arkasına topladı. Sabırlı ve yüzleri unutmuyor.',
    },
    personality: { en: 'Cunning, territorial, hungry.', tr: 'Kurnaz, bölgeci, aç.' },
    motivation: { en: 'Feed the pack. Hold the streets.', tr: 'Sürüyü doyurmak. Sokakları elinde tutmak.' },
  },
  {
    id: 'oldScar', portrait: 'oldScar',
    name: { en: 'Old Scar', tr: 'Yaşlı Yara' },
    role: { en: 'Saltwater crocodile', tr: 'Tuzlu su timsahı' },
    bio: {
      en: 'Five metres of armour with a pale scar across its snout. It owns the lagoon and the mouth of the spring, and it has learned that the strange new animals on the beach come to drink at dusk.',
      tr: 'Burnunun üzerinde soluk bir yara izi olan beş metrelik bir zırh. Lagünün ve pınarın ağzının sahibi; kumsaldaki tuhaf yeni hayvanların akşamüstü su içmeye geldiğini öğrendi.',
    },
    personality: { en: 'Ancient, still, explosive.', tr: 'Kadim, kıpırtısız, patlayıcı.' },
    motivation: { en: 'Wait. Strike. Wait again.', tr: 'Beklemek. Saldırmak. Yine beklemek.' },
  },
  {
    id: 'ghost', portrait: 'ghost',
    name: { en: 'The Ghost', tr: 'Hayalet' },
    role: { en: 'White grizzly', tr: 'Beyaz boz ayı' },
    bio: {
      en: 'Rangers have told stories about a pale bear on Kargı Pass for years. It is real: an old, nearly white grizzly woken too early by the storm, starving and enormous. It leaves tracks the size of dinner plates and never seems to sleep.',
      tr: 'Korucular yıllardır Kargı Geçidi’ndeki soluk bir ayının hikâyesini anlatır. Gerçek: fırtınanın erkenden uyandırdığı, neredeyse bembeyaz, yaşlı, aç ve devasa bir boz ayı. Yemek tabağı büyüklüğünde izler bırakıyor ve hiç uyumuyor gibi.',
    },
    personality: { en: 'Silent, relentless, starving.', tr: 'Sessiz, amansız, aç.' },
    motivation: { en: 'Find food before the winter kills it.', tr: 'Kış onu öldürmeden yiyecek bulmak.' },
  },
  {
    id: 'crawler', portrait: 'crawler',
    name: { en: 'The Crawler', tr: 'Sürüngen' },
    role: { en: 'Rogue maintenance drone', tr: 'Kontrolden çıkmış bakım dronu' },
    bio: {
      en: 'Unit M-6, a six-legged repair drone with a cutting laser. Radiation scrambled its firmware during the impact. It now classifies the habitat as debris, and it has started repairing itself with parts it takes from the station.',
      tr: 'M-6 birimi; kesme lazerli, altı bacaklı bir onarım dronu. Çarpma sırasında radyasyon yazılımını bozdu. Artık habitatı enkaz olarak sınıflandırıyor ve istasyondan aldığı parçalarla kendini onarmaya başladı.',
    },
    personality: { en: 'Methodical, tireless, learning.', tr: 'Sistemli, yorulmaz, öğreniyor.' },
    motivation: { en: 'Clear the site. Complete the task.', tr: 'Alanı temizlemek. Görevi tamamlamak.' },
  },
];

import { EVENTS } from '../events';

export const CHARACTERS: Record<CharacterId, CharacterDef> = Object.fromEntries(
  list.map((c) => [c.id, { ...c, events: EVENTS.filter((e) => e.characters?.includes(c.id)).map((e) => e.id) }]),
) as Record<CharacterId, CharacterDef>;
