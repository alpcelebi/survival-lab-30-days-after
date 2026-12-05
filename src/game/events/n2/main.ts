import type { GameEvent } from '../../models/types';

/** Main milestones, chapters 3–4 (days 17–24). Written by Agent 01-B. */
export const MAIN_EARLY: GameEvent[] = [
  {
    id: 'main_journal', category: 'main', fixedDay: 17, minDay: 17, maxDay: 17, chapters: [3], weight: 1,
    scene: 'office_lobby', location: 'industrial', characters: [],
    title: { en: 'The Hidden Journal', tr: 'Gizli Günlük' },
    text: {
      en: 'A rumour has followed you for days: before the Silence, an engineer from the grid authority hid something in the annex behind the substation. Today you find the building. The lobby smells of wet carpet and scorched plastic, and the stairwell is dark. On the third floor one office is locked from the inside, its door swollen tight in the frame. Through the gap you see a drawer pulled half open and the corner of a notebook sealed in a freezer bag, as if someone meant to come back for it.',
      tr: 'Günlerdir peşini bırakmayan bir söylenti var: Sessizlik’ten önce şebeke idaresinden bir mühendis, trafo merkezinin arkasındaki ek binaya bir şey saklamış. Bugün o binayı buluyorsun. Lobiye ıslak halı ve yanık plastik kokusu sinmiş, merdiven boşluğu kapkaranlık. Üçüncü katta bir ofis içeriden kilitlenmiş, kapı nemden şişip kasaya oturmuş. Aralıktan yarıya kadar çekilmiş bir çekmece görüyorsun; içinde, buzdolabı poşetine sarılmış bir defterin köşesi. Sanki biri geri dönmeyi planlamış.',
    },
    choices: [
      {
        id: 'force', tags: ['risky', 'goal'],
        text: { en: 'Force the swollen door with your shoulder', tr: 'Şişmiş kapıyı omzunla zorla' },
        outcome: { en: 'The frame splinters on the third try and you stumble into the office. The notebook is dry inside its bag: grid diagrams, columns of numbers, and one word underlined twice — Greenhollow. Your shoulder throbs all the way home.', tr: 'Üçüncü denemede kasa çatırdıyor ve sendeleyerek içeri giriyorsun. Defter poşetin içinde kupkuru: şebeke çizimleri, sayı sütunları ve iki kez altı çizilmiş tek bir kelime — Yeşilvadi. Eve dönene kadar omzun zonkluyor.' },
        effect: { stats: { energy: -12, health: -4 }, addItems: { journal: 1 }, setFlags: ['journal_found'], learn: { en: 'The hidden journal mentions a place called Greenhollow and a system marked only with a lamp symbol.', tr: 'Gizli günlük Yeşilvadi adında bir yerden ve yalnızca bir fener simgesiyle gösterilen bir sistemden söz ediyor.' } },
        risk: { failChance: 0.3,
          outcome: { en: 'The door gives all at once and you fall hard against the desk, cutting your arm on a broken lamp. You still leave with the notebook, but it takes a long time to stop the bleeding.', tr: 'Kapı birden açılıyor ve masaya sertçe çarpıyorsun; kırık bir masa lambası kolunu kesiyor. Defteri yine de alıp çıkıyorsun ama kanamayı durdurmak uzun sürüyor.' },
          effect: { stats: { energy: -14, health: -12 }, addItems: { journal: 1 }, setFlags: ['journal_found'], learn: { en: 'The hidden journal mentions a place called Greenhollow and a system marked only with a lamp symbol.', tr: 'Gizli günlük Yeşilvadi adında bir yerden ve yalnızca bir fener simgesiyle gösterilen bir sistemden söz ediyor.' } } },
      },
      {
        id: 'hinges', tags: ['safe', 'goal'], requires: { anyItems: ['multitool', 'repairKit'] },
        text: { en: 'Take the door off its hinges with your tools', tr: 'Aletlerinle kapıyı menteşelerinden sök' },
        outcome: { en: 'Patience beats force. Pin by pin the door comes away, silent as a page turning. The notebook is waiting, dry and heavy with numbers, a valley sketched on its last page under the word Greenhollow.', tr: 'Sabır kaba kuvveti yeniyor. Pim pim söktüğün kapı, sayfa çevirir gibi sessizce yerinden çıkıyor. Defter seni bekliyor: kuru, sayılarla dolu, son sayfasında Yeşilvadi yazısının altına çizilmiş bir vadi.' },
        effect: { stats: { energy: -6 }, addItems: { journal: 1 }, setFlags: ['journal_found'], learn: { en: 'The hidden journal mentions a place called Greenhollow and a system marked only with a lamp symbol.', tr: 'Gizli günlük Yeşilvadi adında bir yerden ve yalnızca bir fener simgesiyle gösterilen bir sistemden söz ediyor.' } },
      },
      {
        id: 'iris', tags: ['trust', 'goal'],
        visibleIf: { charStates: { iris: ['met', 'ally', 'companion'] } }, requires: { minRel: { iris: 10 } },
        text: { en: 'Bring Iris here; she knows this building', tr: 'Iris’i buraya getir; bu binayı tanıyor' },
        outcome: { en: 'Iris walks the dark stairs without a torch. She opens the door with a staff code and goes very still when she sees the handwriting. “Tomas,” she says. “He worked on LANTERN-9 with me.” She will not say more today, but she asks to read it with you.', tr: 'Iris karanlık merdivenleri fenersiz çıkıyor. Kapıyı bir personel koduyla açıyor ve el yazısını görünce kaskatı kesiliyor. “Tomas,” diyor. “FENER-9’da benimle çalışıyordu.” Bugün daha fazlasını söylemeyecek ama günlüğü seninle birlikte okumak istiyor.' },
        effect: { stats: { energy: -8, morale: 4 }, addItems: { journal: 1 }, setFlags: ['journal_found', 'main_journal_iris'], rel: { iris: 10 }, trust: { iris: 10 }, schedule: [{ eventId: 'dl_journal_iris', inDays: 3 }], learn: { en: 'Iris recognised the journal: it belonged to a colleague who worked on LANTERN-9.', tr: 'Iris günlüğü tanıdı: FENER-9 üzerinde çalışmış bir meslektaşına ait.' } },
      },
      {
        id: 'downstairs', tags: ['safe'],
        text: { en: 'Leave the office alone and search the lower floors', tr: 'Ofise dokunma, alt katları ara' },
        outcome: { en: 'Something about the locked room feels like a grave, and you let it be. The ground-floor kitchen gives up a tin of food and a bottle of water. On your way out you look up at the third-floor window and wonder.', tr: 'Kilitli oda sana bir mezar gibi geliyor, dokunmuyorsun. Zemin kattaki mutfaktan bir konserve ve bir şişe su çıkıyor. Çıkarken başını kaldırıp üçüncü kattaki pencereye bakıyor, merak ediyorsun.' },
        effect: { stats: { energy: -6 }, addItems: { cannedFood: 1, waterBottle: 1 } },
      },
    ],
  },
  {
    id: 'main_evac_map', category: 'main', fixedDay: 18, minDay: 18, maxDay: 18, chapters: [4], weight: 1,
    scene: 'parking_garage', characters: [],
    title: { en: 'The Damaged Map', tr: 'Hasarlı Harita' },
    text: {
      en: 'On the lowest level of a flooded car park you find a civil defence van, its doors open and its cab stripped. Only one thing was left behind: an official evacuation map in a plastic sleeve that did not keep the water out. The printed routes have bled into blue clouds. One thick line runs south from the river and ends at a blot that could be the transit station or could be the harbour. Somebody once knew exactly where it went.',
      tr: 'Su basmış bir otoparkın en alt katında bir sivil savunma minibüsü buluyorsun; kapıları açık, kabini boşaltılmış. Geride tek bir şey bırakılmış: su geçirmesi gereken ama geçiren plastik bir kılıfın içinde resmî bir tahliye haritası. Basılı güzergâhlar mavi bulutlara dönüşmüş. Kalın bir çizgi nehirden güneye iniyor ve bir lekede bitiyor; o leke istasyon da olabilir, liman da. Bir zamanlar biri bu çizginin tam olarak nereye gittiğini biliyordu.',
    },
    choices: [
      {
        id: 'market', tags: ['explore'],
        text: { en: 'Take it as it is and ask around the market', tr: 'Olduğu gibi al, pazarda soruştur' },
        outcome: { en: 'You fold the map into your jacket. At the market, people lean over it and argue: a fisherman swears the blot is the harbour, a clerk insists it is the station. Somebody watches you a little too long as you leave.', tr: 'Haritayı katlayıp ceketinin içine koyuyorsun. Pazarda insanlar üzerine eğilip tartışıyor: bir balıkçı lekenin liman olduğuna yemin ediyor, bir memur istasyon olduğunda ısrarcı. Ayrılırken biri seni biraz fazla uzun süzüyor.' },
        effect: { stats: { energy: -4 }, addItems: { evacMap: 1 }, setFlags: ['evac_map_ambiguous'], schedule: [{ eventId: 'dl_map_rumour', inDays: 4 }] },
      },
      {
        id: 'teo', tags: ['trust', 'goal'],
        visibleIf: { charStates: { teo: ['met', 'ally', 'companion'] } }, requires: { minRel: { teo: 10 } },
        text: { en: 'Pay Teo to lift the ink with his solvents', tr: 'Mürekkebi çözücüleriyle kurtarması için Teo’ya ödeme yap' },
        outcome: { en: 'Teo grumbles about the price of solvent and takes your batteries anyway. Under his lamp the blue clouds draw back into lines. The thick route does not end at the station. It ends at Harbour Gate 3.', tr: 'Teo çözücünün pahalılığından yakınıyor ama pillerini yine de alıyor. Lambasının altında mavi bulutlar yeniden çizgilere dönüşüyor. Kalın güzergâh istasyonda bitmiyor. Liman 3 numaralı kapıda bitiyor.' },
        effect: { stats: { energy: -6, morale: 6 }, removeItems: { batteries: 1 }, addItems: { evacMap: 1 }, setFlags: ['map_restored', 'true_route'], clearFlags: ['false_route'], rel: { teo: 6 }, discover: ['evacZone'], learn: { en: 'The restored evacuation map shows the official route ending at Harbour Gate 3.', tr: 'Onarılan tahliye haritası resmî güzergâhın Liman 3 numaralı kapıda bittiğini gösteriyor.' } },
      },
      {
        id: 'ozan', tags: ['trust', 'goal'],
        visibleIf: { charStates: { ozan: ['met', 'ally', 'companion'] } }, requires: { minRel: { ozan: 10 } },
        text: { en: 'Climb to Ozan and match it to his charts', tr: 'Ozan’a çık, haritayı onun çizelgeleriyle karşılaştır' },
        outcome: { en: 'Ozan lays the map over his old relay charts. The grid references survive where the ink did not. He taps the coast with one finger. “Harbour. The station was the plan two weeks before they changed it.”', tr: 'Ozan haritayı eski röle çizelgelerinin üstüne seriyor. Mürekkebin kaybolduğu yerde koordinat ızgarası duruyor. Parmağıyla kıyıya vuruyor. “Liman. İstasyon, değiştirmeden iki hafta önceki plandı.”' },
        effect: { stats: { energy: -12 }, addItems: { evacMap: 1 }, setFlags: ['map_restored', 'true_route'], clearFlags: ['false_route'], rel: { ozan: 6 }, discover: ['evacZone', 'radioTower'], learn: { en: 'Ozan matched the map to relay charts: the route was changed from the station to the harbour.', tr: 'Ozan haritayı röle çizelgeleriyle eşleştirdi: güzergâh istasyondan limana değiştirilmiş.' } },
      },
      {
        id: 'careful', tags: ['risky', 'goal'],
        text: { en: 'Dry it yourself and trace the lines all night', tr: 'Kendin kurut, bütün gece çizgileri takip et' },
        outcome: { en: 'By candlelight you separate the soaked layers with a knife blade. Near dawn the coastline appears, and with it a small printed anchor where the route ends. The harbour. Your eyes ache, but you are sure.', tr: 'Mum ışığında ıslak katmanları bir bıçak ucuyla ayırıyorsun. Şafağa doğru kıyı şeridi beliriyor; güzergâhın bittiği yerde küçük, basılı bir çapa. Liman. Gözlerin sızlıyor ama artık eminsin.' },
        effect: { stats: { energy: -16, morale: 4 }, addItems: { evacMap: 1 }, setFlags: ['map_restored', 'true_route'], clearFlags: ['false_route'], discover: ['evacZone'], learn: { en: 'Under the water damage, the evacuation map marks an anchor at the harbour.', tr: 'Su hasarının altında tahliye haritası limanda bir çapa işaretliyor.' } },
        risk: { failChance: 0.4,
          outcome: { en: 'The paper tears along the fold just where the route ends. You keep what is left, but the crucial corner is pulp now. The night is gone, and you know no more than you did.', tr: 'Kâğıt, tam güzergâhın bittiği yerde kat yerinden yırtılıyor. Kalanı saklıyorsun ama o önemli köşe artık hamur. Gece bitti ve hâlâ eskisinden fazlasını bilmiyorsun.' },
          effect: { stats: { energy: -16, morale: -6 }, addItems: { evacMap: 1 }, setFlags: ['evac_map_ambiguous'] } },
      },
    ],
  },
  {
    id: 'main_conflicting', category: 'main', fixedDay: 21, minDay: 21, maxDay: 21, chapters: [4], weight: 1,
    scene: 'market_trade',
    title: { en: 'Two Voices on the Air', tr: 'Havada İki Ses' },
    text: {
      en: 'At the market crossroads, two radios are playing at once. One repeats the message everyone knows by heart: gather at Central Transit Station, organised evacuation within thirty days. The other is new and broken, a woman’s voice through static: “…harbour… gate three… day thirty, first light…” The crowd splits into two arguments. A man with a child on his shoulders turns to you, because you look like someone who has been walking the city. “Which one is real?”',
      tr: 'Pazar kavşağında iki radyo aynı anda çalıyor. Biri herkesin ezbere bildiği mesajı tekrarlıyor: Merkez İstasyonu’nda toplanın, otuz gün içinde düzenli tahliye. Diğeri yeni ve kesik kesik; parazitin içinden bir kadın sesi: “…liman… üç numaralı kapı… otuzuncu gün, gün ağarırken…” Kalabalık iki ayrı tartışmaya bölünüyor. Omzunda çocuğu olan bir adam sana dönüyor, çünkü şehri adım adım yürümüş birine benziyorsun. “Hangisi gerçek?”',
    },
    choices: [
      {
        id: 'station', tags: ['safe'],
        text: { en: 'Side with the station; everyone has heard it', tr: 'İstasyondan yana ol; herkes onu duydu' },
        outcome: { en: 'The familiar message wins the crowd, and there is comfort in that. The man nods, relieved to have one answer instead of two. The broken voice is turned off so people can hear themselves think.', tr: 'Tanıdık mesaj kalabalığı kazanıyor ve bunda bir rahatlık var. Adam başını sallıyor; iki cevap yerine tek cevabı olduğu için ferahlamış. Kesik ses kapatılıyor ki insanlar düşünebilsin.' },
        effect: { stats: { morale: 4 }, setFlags: ['false_route'] },
      },
      {
        id: 'wait', tags: ['independent'],
        text: { en: 'Admit you don’t know and keep listening', tr: 'Bilmediğini kabul et ve dinlemeye devam et' },
        outcome: { en: '“I don’t know yet,” you say, and the man’s face falls. You stay until dusk, catching fragments: a gate number, a time, nothing whole. Honesty costs you the crowd’s patience, but it costs you nothing you can’t take back.', tr: '“Henüz bilmiyorum,” diyorsun; adamın yüzü düşüyor. Akşama kadar kalıp kırıntılar topluyorsun: bir kapı numarası, bir saat, bütün hiçbir şey. Dürüstlük kalabalığın sabrına mal oluyor ama geri alamayacağın bir şeye değil.' },
        effect: { stats: { morale: -3, energy: -4 }, setFlags: ['main_conflicting_listened'] },
      },
      {
        id: 'iris', tags: ['trust', 'goal'],
        visibleIf: { charStates: { iris: ['met', 'ally', 'companion'] } }, requires: { minRel: { iris: 15 } },
        text: { en: 'Find Iris and ask which signal carries authority codes', tr: 'Iris’i bul, hangi sinyalin resmî kod taşıdığını sor' },
        outcome: { en: 'Iris listens to both with her eyes closed. “The loop has no handshake tone. It’s a dead recording. The harbour voice is live — I know that operator.” She says it quietly, and the man with the child hears every word.', tr: 'Iris ikisini de gözleri kapalı dinliyor. “Döngüde el sıkışma tonu yok. Ölü bir kayıt. Liman sesi canlı; o operatörü tanıyorum.” Bunu alçak sesle söylüyor ama çocuklu adam her kelimeyi duyuyor.' },
        effect: { stats: { morale: 6 }, setFlags: ['true_route'], clearFlags: ['false_route'], rel: { iris: 8 }, trust: { iris: 10 }, discover: ['evacZone'], learn: { en: 'Iris confirmed the station message is a dead automated loop; the harbour broadcast is live.', tr: 'Iris istasyon mesajının ölü bir otomatik döngü olduğunu, liman yayınının canlı olduğunu doğruladı.' } },
      },
      {
        id: 'record', tags: ['risky', 'goal'], requires: { items: ['radio', 'batteries'] },
        text: { en: 'Tune your own radio and compare the timestamps', tr: 'Kendi radyonu ayarla ve zaman damgalarını karşılaştır' },
        outcome: { en: 'You spend a battery chasing the faint harbour signal until it states the date — yesterday’s. The station loop, when it finally names a date, names one from before the Silence. The crowd goes quiet, then starts to pack.', tr: 'Bir pil harcayıp zayıf liman sinyalinin peşine düşüyorsun, ta ki tarihini söyleyene dek: dün. İstasyon döngüsü sonunda bir tarih söylediğinde, o tarih Sessizlik’ten öncesine ait. Kalabalık susuyor, sonra eşyalarını toplamaya başlıyor.' },
        effect: { stats: { energy: -6, morale: 6 }, removeItems: { batteries: 1 }, setFlags: ['true_route'], clearFlags: ['false_route'], discover: ['evacZone'], learn: { en: 'The harbour broadcast is dated after the Silence; the station loop predates it.', tr: 'Liman yayını Sessizlik’ten sonraya tarihli; istasyon döngüsü ondan önceye ait.' } },
        risk: { failChance: 0.35,
          outcome: { en: 'The battery dies with a sigh in the middle of the harbour message. The static swallows the date. People drift back toward the louder radio, and you are left holding a silent box.', tr: 'Pil, liman mesajının tam ortasında bir iç çekişle tükeniyor. Parazit tarihi yutuyor. İnsanlar yeniden daha yüksek sesli radyoya kayıyor; elinde sessiz bir kutuyla kalakalıyorsun.' },
          effect: { stats: { energy: -6, morale: -5 }, removeItems: { batteries: 1 } } },
      },
    ],
  },
  {
    id: 'main_station', category: 'main', fixedDay: 24, minDay: 24, maxDay: 24, chapters: [4], weight: 1,
    scene: 'station_platform', location: 'station',
    title: { en: 'The Empty Station', tr: 'Boş İstasyon' },
    text: {
      en: 'Central Transit Station is exactly where the broadcast promised, and nobody is here. No tents, no queues, no buses. Pigeons nest on the departure boards. A loudspeaker clicks every few minutes and the same calm voice tells you to remain at the station for organised evacuation. Faded posters show assembly points nobody assembled at. Beside the ticket hall, a steel staff door has a card reader that still glows a patient red.',
      tr: 'Merkez İstasyonu yayının söylediği yerde duruyor ve kimse yok. Ne çadır, ne kuyruk, ne otobüs. Güvercinler kalkış panolarına yuva yapmış. Hoparlör birkaç dakikada bir tıklıyor ve aynı sakin ses, düzenli tahliye için istasyonda beklemeni söylüyor. Solmuş afişler kimsenin toplanmadığı toplanma noktalarını gösteriyor. Bilet salonunun yanında, kart okuyucusu hâlâ sabırlı bir kırmızıyla yanan çelik bir personel kapısı var.',
    },
    choices: [
      {
        id: 'listen', tags: ['safe'],
        text: { en: 'Sit on the platform and listen to the loop', tr: 'Perona otur ve döngüyü dinle' },
        outcome: { en: 'You count the repetitions. On the eleventh, the voice reads out a date stamp: a week before the Silence. Nobody is coming here. Nobody ever was. It is a kind of grief, and a kind of relief. At least the roof is solid.', tr: 'Tekrarları sayıyorsun. On birincide ses bir tarih okuyor: Sessizlik’ten bir hafta öncesi. Buraya kimse gelmeyecek. Hiç gelmeyecekti. Bu bir tür yas, bir tür de ferahlık. En azından çatı sağlam.' },
        effect: { stats: { energy: 6, morale: -4 }, setFlags: ['station_empty', 'shelter_unlocked_station'], clearFlags: ['false_route'], learn: { en: 'The station broadcast is an automated loop recorded before the Silence. No evacuation is coming to the station.', tr: 'İstasyon yayını Sessizlik’ten önce kaydedilmiş otomatik bir döngü. İstasyona tahliye gelmeyecek.' } },
      },
      {
        id: 'compare', tags: ['goal'], requires: { discovered: ['evacZone'] },
        text: { en: 'Weigh the empty station against what you saw at the harbour', tr: 'Boş istasyonu limanda gördüklerinle tart' },
        outcome: { en: 'The harbour had fresh paint on the gate numbers, fuel drums, footprints. The station has pigeons and a dead recording. The two pictures fit together at last. When the day comes, you will not be standing here.', tr: 'Limanda kapı numaraları taze boyalıydı; yakıt varilleri, ayak izleri vardı. İstasyonda güvercinler ve ölü bir kayıt var. İki resim sonunda birbirine oturuyor. O gün geldiğinde burada durmayacaksın.' },
        effect: { stats: { morale: 6 }, setFlags: ['station_empty', 'true_route', 'shelter_unlocked_station'], clearFlags: ['false_route'], learn: { en: 'The station is abandoned; the evidence points to the harbour.', tr: 'İstasyon terk edilmiş; kanıtlar limanı gösteriyor.' } },
      },
      {
        id: 'staff', tags: ['explore', 'goal'], requires: { items: ['accessCard'] },
        text: { en: 'Swipe the access card at the staff door', tr: 'Giriş kartını personel kapısında okut' },
        outcome: { en: 'The reader blinks green. Inside: emergency crates nobody distributed, and a memo pinned to the wall. “All transit staff relocate to Harbour Gate 3. Station loop to be disabled.” Someone forgot the second part.', tr: 'Okuyucu yeşile dönüyor. İçeride kimsenin dağıtmadığı acil durum sandıkları ve duvara iğnelenmiş bir not: “Tüm ulaşım personeli Liman 3 numaralı kapıya geçecek. İstasyon döngüsü kapatılacak.” Biri ikinci kısmı unutmuş.' },
        effect: { stats: { energy: -4, morale: 8 }, addItems: { cannedFood: 2, waterPack: 1, batteries: 2, firstAid: 1 }, setFlags: ['station_empty', 'true_route', 'shelter_unlocked_station'], clearFlags: ['false_route'], discover: ['evacZone'], learn: { en: 'A staff memo at the station: all transit staff relocated to Harbour Gate 3.', tr: 'İstasyondaki personel notu: tüm ulaşım personeli Liman 3 numaralı kapıya taşındı.' } },
      },
      {
        id: 'tunnels', tags: ['explore', 'risky'],
        text: { en: 'Search the service tunnels for anything left behind', tr: 'Servis tünellerinde geride kalan bir şey ara' },
        outcome: { en: 'Your light finds a maintenance locker with a coil of rope and a tin of soup. The tunnels breathe cold air and silence, but nothing else moves. You climb back up to the loop’s calm voice.', tr: 'Fenerin bir bakım dolabını buluyor: bir kangal halat ve bir kutu çorba. Tüneller soğuk hava ve sessizlik soluyor, başka hiçbir şey kıpırdamıyor. Döngünün sakin sesine geri tırmanıyorsun.' },
        effect: { stats: { energy: -12 }, addItems: { rope: 1, cannedFood: 1 }, setFlags: ['station_empty'] },
        risk: { failChance: 0.35,
          outcome: { en: 'A loose grate shifts under your foot and you drop knee-deep into black water. You haul yourself out, soaked and bruised, with nothing to show for it but the cold.', tr: 'Ayağının altındaki gevşek bir ızgara kayıyor ve dizine kadar kara suya düşüyorsun. Sırılsıklam ve çürüklerle kendini dışarı çekiyorsun; elinde soğuktan başka bir şey yok.' },
          effect: { stats: { energy: -14, health: -10, morale: -4 }, setFlags: ['station_empty'] } },
      },
    ],
  },
];
