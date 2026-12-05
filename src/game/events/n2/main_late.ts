import type { GameEvent } from '../../models/types';

/** Main milestones, chapter 5 (days 25–30). Written by Agent 01-B. */
const TRUTH_LEARN = {
  en: 'LANTERN-9, an experimental grid system, cut the region off to protect the national grid. Its engineers prepared a refuge in the northern valley of Greenhollow.',
  tr: 'Deneysel bir şebeke sistemi olan FENER-9, ulusal şebekeyi korumak için bölgeyi yalıttı. Mühendisleri kuzeydeki Yeşilvadi’de bir sığınak hazırlamıştı.',
};

export const MAIN_LATE: GameEvent[] = [
  {
    id: 'main_radio_truth', category: 'main', fixedDay: 25, minDay: 25, maxDay: 25, chapters: [5], weight: 1,
    scene: 'radio_room', location: 'radioTower', characters: ['ozan'],
    title: { en: 'What the Radio Knows', tr: 'Radyonun Bildikleri' },
    text: {
      en: 'Signal Hill is all wind and wire. In the transmitter room Ozan has the main panel open like a ribcage, every lead labelled in his small, careful hand. One socket is empty. “Without the crystal module I can only listen to ghosts,” he says. “With it, I can ask them questions — and the harbour can answer.” He glances at your bag, then at the mast swaying outside the window. “Whatever you brought, today is the day to use it.”',
      tr: 'Sinyal Tepesi rüzgârdan ve telden ibaret. Verici odasında Ozan ana paneli bir göğüs kafesi gibi açmış; her kablo onun küçük, özenli el yazısıyla etiketli. Bir yuva boş. “Kristal modül olmadan yalnızca hayaletleri dinleyebilirim,” diyor. “Onunla onlara soru sorabilirim; liman da cevap verebilir.” Önce çantana, sonra pencerenin dışında sallanan direğe bakıyor. “Ne getirdiysen, kullanma günü bugün.”',
    },
    choices: [
      {
        id: 'repair', tags: ['goal', 'help'], requires: { items: ['radioPart'] },
        text: { en: 'Hand Ozan the radio component and help him fit it', tr: 'Radyo parçasını Ozan’a ver ve takmasına yardım et' },
        outcome: { en: 'The module clicks home. The panel lights amber, then green. Ozan speaks a call sign into the dark and, after a long minute, the harbour answers: ships at Gate 3, first light, Day 30. He laughs like a man who has been holding his breath for a month.', tr: 'Modül yerine oturuyor. Panel önce kehribar, sonra yeşil yanıyor. Ozan karanlığa bir çağrı işareti söylüyor ve uzun bir dakikanın ardından liman cevap veriyor: gemiler 3 numaralı kapıda, otuzuncu gün, şafakta. Bir aydır nefesini tutan biri gibi gülüyor.' },
        effect: { stats: { morale: 12, energy: -6 }, removeItems: { radioPart: 1 }, setFlags: ['radio_repaired', 'true_route'], clearFlags: ['false_route'], rel: { ozan: 20 }, trust: { ozan: 15 }, charState: { ozan: 'ally' }, helped: ['ozan'], discover: ['evacZone'], learn: { en: 'The repaired transmitter reached the harbour: ships will dock at Gate 3 at first light on Day 30.', tr: 'Onarılan verici limana ulaştı: gemiler otuzuncu gün şafakta 3 numaralı kapıya yanaşacak.' } },
      },
      {
        id: 'repair_truth', tags: ['goal', 'trust'],
        visibleIf: { items: ['radioPart', 'journal'], charStates: { iris: ['met', 'ally', 'companion'] } },
        text: { en: 'Fit the module, then feed it the journal’s codes', tr: 'Modülü tak, sonra günlükteki kodları ver' },
        outcome: { en: 'After the harbour answers, Ozan keys in the journal’s numbers. A hidden engineering channel opens: logs from LANTERN-9, the system that cut Merrow off to save the wider grid, and coordinates for Greenhollow. You think of Iris. She deserves to hear this from you.', tr: 'Liman cevap verdikten sonra Ozan günlükteki sayıları giriyor. Gizli bir mühendislik kanalı açılıyor: daha geniş şebekeyi kurtarmak için Merrow’u kesip atan FENER-9 sisteminin kayıtları ve Yeşilvadi’nin koordinatları. Aklına Iris geliyor. Bunu senden duymayı hak ediyor.' },
        effect: { stats: { morale: 10, energy: -8 }, removeItems: { radioPart: 1 }, setFlags: ['radio_repaired', 'true_route', 'truth_found'], clearFlags: ['false_route'], rel: { ozan: 20, iris: 10 }, trust: { ozan: 15, iris: 10 }, charState: { ozan: 'ally' }, helped: ['ozan'], discover: ['evacZone'], learn: TRUTH_LEARN },
      },
      {
        id: 'silas', tags: ['risky', 'selfish'], visibleIf: { notItems: ['radioPart'] }, requires: { items: ['batteries', 'cannedFood'] },
        text: { en: 'Send for Silas and pay his price for a module', tr: 'Silas’ı çağırt ve bir modül için istediğini öde' },
        outcome: { en: 'Silas arrives by noon, smiling, and takes two batteries and two tins for a module wrapped in a sock. It is genuine. Ozan fits it, the harbour answers, and the room fills with the sound of the future arriving.', tr: 'Silas öğlene doğru gülümseyerek geliyor; bir çoraba sarılı modül için iki pil ve iki konserve alıyor. Parça gerçek. Ozan takıyor, liman cevap veriyor ve oda geleceğin gelişinin sesiyle doluyor.' },
        effect: { stats: { morale: 8 }, removeItems: { batteries: 2, cannedFood: 2 }, setFlags: ['radio_repaired', 'true_route'], clearFlags: ['false_route'], rel: { ozan: 12, silas: 5 }, charState: { ozan: 'ally' }, helped: ['ozan'], discover: ['evacZone'], learn: { en: 'The repaired transmitter reached the harbour: ships will dock at Gate 3 at first light on Day 30.', tr: 'Onarılan verici limana ulaştı: gemiler otuzuncu gün şafakta 3 numaralı kapıya yanaşacak.' } },
        risk: { failChance: 0.3,
          outcome: { en: 'The module Silas sells you is a cleverly painted fake. Ozan turns it over once and sets it down without a word. By the time you look up, Silas is already halfway down the hill with your goods.', tr: 'Silas’ın sattığı modül ustaca boyanmış bir sahte. Ozan onu bir kez çeviriyor ve tek kelime etmeden bırakıyor. Başını kaldırdığında Silas malınla tepenin yarısına inmiş bile.' },
          effect: { stats: { morale: -10 }, removeItems: { batteries: 2, cannedFood: 2 }, rel: { silas: -20 }, setFlags: ['silas_cheated'] } },
      },
      {
        id: 'climb', tags: ['risky'], visibleIf: { notItems: ['radioPart'] },
        text: { en: 'Climb the mast and realign the dish by hand', tr: 'Direğe tırman ve çanağı elle hizala' },
        outcome: { en: 'Halfway up, the wind tries to peel you off the ladder. You shift the dish a hand’s width and Ozan shouts up through the hatch: he can hear the harbour now. He cannot talk back, but listening is enough to know where to go.', tr: 'Yarı yolda rüzgâr seni merdivenden sökmeye çalışıyor. Çanağı bir karış kaydırıyorsun ve Ozan kapaktan bağırıyor: artık limanı duyabiliyor. Cevap veremiyor ama nereye gidileceğini bilmek için dinlemek yetiyor.' },
        effect: { stats: { energy: -18, morale: 6 }, setFlags: ['true_route'], clearFlags: ['false_route'], rel: { ozan: 8 }, discover: ['evacZone'], learn: { en: 'A realigned dish caught the harbour signal: evacuation from Gate 3 on Day 30.', tr: 'Hizalanan çanak liman sinyalini yakaladı: tahliye otuzuncu gün 3 numaralı kapıdan.' } },
        risk: { failChance: 0.45,
          outcome: { en: 'A gust tears your grip loose and you slide a full storey down the ladder before you catch a rung. Your hands are raw and your ankle burns. The dish has not moved at all.', tr: 'Bir rüzgâr darbesi tutuşunu koparıyor ve bir basamağı yakalayana kadar merdivenden bir kat aşağı kayıyorsun. Ellerin yara bere içinde, bileğin yanıyor. Çanak yerinden kıpırdamamış.' },
          effect: { stats: { energy: -20, health: -14, morale: -6 } } },
      },
      {
        id: 'leave', tags: ['safe', 'independent'],
        text: { en: 'Leave Ozan to his ghosts and walk back down', tr: 'Ozan’ı hayaletleriyle bırak ve tepeden aşağı yürü' },
        outcome: { en: 'You tell Ozan you have nothing to give him today. He nods and turns back to his dead panel without a word. The walk down Signal Hill is long, and the mast keeps humming its one low note behind you.', tr: 'Ozan’a bugün ona verecek hiçbir şeyin olmadığını söylüyorsun. Başını sallıyor ve tek kelime etmeden ölü paneline dönüyor. Sinyal Tepesi’nden iniş uzun sürüyor; direk arkanda o tek, alçak notayı mırıldanmaya devam ediyor.' },
        effect: { stats: { energy: 4, morale: -4 }, rel: { ozan: -5 } },
      },
    ],
  },
  {
    id: 'main_plan_change', category: 'main', fixedDay: 27, minDay: 27, maxDay: 27, chapters: [5], weight: 1,
    scene: 'camp_gate',
    title: { en: 'The Plan Changes', tr: 'Plan Değişiyor' },
    text: {
      en: 'The news comes at dawn through a relay of shouting voices, the way all news comes now. The ships will not wait for noon on Day 30 — they will load at first light and leave when they are full. Capacity is fixed. Families with children board first; people travelling alone wait for a second window that nobody can promise. Within an hour, the streets are full of people counting each other. You can feel the city deciding who it will leave behind.',
      tr: 'Haber şafakta, birbirine bağıran seslerden oluşan bir zincirle geliyor; artık bütün haberler böyle geliyor. Gemiler otuzuncu gün öğleni beklemeyecek: gün ağarırken yükleme yapıp doldukları anda ayrılacaklar. Kapasite sabit. Önce çocuklu aileler biniyor; yalnız yolculuk edenler kimsenin söz veremediği ikinci bir dalgayı bekleyecek. Bir saat içinde sokaklar birbirini sayan insanlarla doluyor. Şehrin kimi geride bırakacağına karar verdiğini hissedebiliyorsun.',
    },
    choices: [
      {
        id: 'spread', tags: ['help'],
        text: { en: 'Carry the details street to street before rumours do', tr: 'Ayrıntıları söylentilerden önce sokak sokak taşı' },
        outcome: { en: 'You repeat the same three facts until your voice is gone: first light, families first, no luggage. Panic needs vagueness to grow, and you give it none. At the camp gate, Marta listens, nods once and sends her runners after you.', tr: 'Sesin kısılana kadar aynı üç gerçeği tekrarlıyorsun: gün ağarırken, önce aileler, bagaj yok. Panik büyümek için belirsizliğe ihtiyaç duyar; sen ona hiç bırakmıyorsun. Kamp kapısında Marta dinliyor, bir kez başını sallıyor ve koşucularını peşinden gönderiyor.' },
        effect: { stats: { energy: -12, morale: 5 }, rel: { marta: 8 }, trust: { marta: 6 } },
      },
      {
        id: 'novaks', tags: ['help'],
        visibleIf: { notCharStates: { novaks: ['unknown', 'gone', 'safe'] } },
        text: { en: 'Help the Novaks pack food and water for the queue', tr: 'Novak’ların kuyruk için yiyecek ve su hazırlamasına yardım et' },
        outcome: { en: 'Ana Novak has no papers and two children who will not stop asking questions. You give her a tin and a bottle and show Emil how to pack light. “Families first,” Ana repeats, as if saying it could make it true for them.', tr: 'Ana Novak’ın hiç belgesi yok, soru sormayı bırakmayan iki çocuğu var. Ona bir konserve ve bir şişe veriyor, Emil’e hafif toplanmayı gösteriyorsun. “Önce aileler,” diye tekrarlıyor Ana, söylemek onlar için de gerçek kılabilirmiş gibi.' },
        effect: { stats: { energy: -6, morale: 6 }, removeItems: { cannedFood: 1, waterBottle: 1 }, rel: { novaks: 15 }, trust: { novaks: 10 }, helped: ['novaks'] },
      },
      {
        id: 'kai', tags: ['help', 'trust'],
        visibleIf: { notCharStates: { kai: ['unknown', 'gone', 'safe'] } },
        text: { en: 'Promise Kai you will find him a place aboard', tr: 'Kai’ye gemide ona bir yer bulacağına söz ver' },
        outcome: { en: 'Kai is sixteen, travelling alone by the harbour’s definition, and he knows it. You tell him he is travelling with you now. He pretends not to care, then follows you everywhere for the rest of the day.', tr: 'Kai on altı yaşında ve limanın tanımına göre yalnız yolculuk ediyor; bunu biliyor. Ona artık seninle yolculuk ettiğini söylüyorsun. Umursamıyormuş gibi yapıyor, sonra günün geri kalanında her yerde peşinden geliyor.' },
        effect: { stats: { morale: 4, energy: -4 }, rel: { kai: 12 }, trust: { kai: 10 }, helped: ['kai'], charState: { kai: 'companion' } },
      },
      {
        id: 'self', tags: ['selfish', 'rest'],
        text: { en: 'Look after yourself: pack, eat, sleep early', tr: 'Kendine bak: toplan, ye, erken uyu' },
        outcome: { en: 'You close the door on the shouting and sort your bag twice. The food sits heavy and the sleep comes thin, full of counting. When you wake, you are stronger, and the city has made its arrangements without you.', tr: 'Bağrışlara kapıyı kapatıp çantanı iki kez düzenliyorsun. Yemek ağır oturuyor, uyku sayılarla dolu ve ince geliyor. Uyandığında daha güçlüsün; şehir ise düzenini sensiz kurmuş.' },
        effect: { stats: { energy: 14, food: 4, morale: -4 } },
      },
    ],
  },
  {
    id: 'main_eve', category: 'main', fixedDay: 29, minDay: 29, maxDay: 29, chapters: [5], weight: 1,
    scene: 'campfire_night',
    title: { en: 'The Last Night', tr: 'Son Gece' },
    text: {
      en: 'On the last night, people come looking for you. Marta’s runners need hands to carry water and the sick to the meeting point before dawn. The old residents of the Kiln Street block, three of them past eighty, cannot walk far and are too proud to ask twice. Somewhere a child is crying because she cannot take her books. Everyone is tired. Everyone has one more night of strength left, and you have to decide where yours goes.',
      tr: 'Son gece insanlar seni aramaya geliyor. Marta’nın koşucuları, şafaktan önce suyu ve hastaları buluşma noktasına taşımak için ele ihtiyaç duyuyor. Kiln Sokağı blokunun yaşlı sakinleri, üçü seksenini geçmiş, uzağa yürüyemiyor ve iki kez rica edemeyecek kadar gururlu. Bir yerde bir çocuk kitaplarını götüremeyeceği için ağlıyor. Herkes yorgun. Herkesin bir gecelik gücü kaldı ve seninkinin nereye gideceğine karar vermelisin.',
    },
    choices: [
      {
        id: 'camp', tags: ['help', 'trust'], requires: { notFlags: ['camp_banned'] },
        text: { en: 'Work through the night with Marta’s people', tr: 'Bütün gece Marta’nın insanlarıyla çalış' },
        outcome: { en: 'You carry water until your arms shake and share your last tin at the fire. Near midnight Marta presses a brass washer stamped with a lantern into your palm. “You’re one of us,” she says, “whatever you decide.”', tr: 'Kolların titreyene kadar su taşıyor, son konserveni ateşin başında paylaşıyorsun. Gece yarısına doğru Marta avucuna üzerinde fener damgası olan pirinç bir pul bırakıyor. “Bizdensin,” diyor, “ne karar verirsen ver.”' },
        effect: { stats: { energy: -14, morale: 8 }, removeItems: { cannedFood: 1, waterBottle: 1 }, addItems: { communityToken: 1 }, setFlags: ['camp_member'], rel: { marta: 12 }, trust: { marta: 10 }, helped: ['marta'] },
      },
      {
        id: 'kiln', tags: ['help'],
        text: { en: 'Help the Kiln Street elders pack and plan', tr: 'Kiln Sokağı’nın yaşlılarına toplanmada ve planda yardım et' },
        outcome: { en: 'Teo is already there, swearing at a broken pram he is turning into a cart. Together you rig it with a bandage-padded seat. The oldest woman calls you both “useless boys” and kisses your cheeks anyway.', tr: 'Teo zaten orada; bozuk bir bebek arabasını arabaya çevirirken küfrediyor. Birlikte ona sargıyla yastıklanmış bir oturak yapıyorsunuz. En yaşlı kadın ikinize de “işe yaramaz çocuklar” diyor ve yine de yanaklarınızdan öpüyor.' },
        effect: { stats: { energy: -12, morale: 10 }, removeItems: { bandage: 1 }, rel: { teo: 10 }, helped: ['teo'] },
      },
      {
        id: 'novaks', tags: ['help'],
        visibleIf: { notCharStates: { novaks: ['unknown', 'gone', 'safe'] } },
        text: { en: 'Sit with the Novak children so Ana can sleep', tr: 'Ana uyuyabilsin diye Novak çocuklarının yanında otur' },
        outcome: { en: 'You tell the children a story about a city that went quiet and then learned to sing again. They fall asleep before the end. Ana sleeps for the first time in days. Emil keeps watch beside you without a word.', tr: 'Çocuklara sessizleşen ve sonra yeniden şarkı söylemeyi öğrenen bir şehrin hikâyesini anlatıyorsun. Sonu gelmeden uyuyorlar. Ana günlerdir ilk kez uyuyor. Emil tek kelime etmeden yanında nöbet tutuyor.' },
        effect: { stats: { energy: -6, morale: 8 }, rel: { novaks: 12 }, helped: ['novaks'] },
      },
      {
        id: 'rest', tags: ['rest', 'selfish'],
        text: { en: 'Turn them away gently and rest for tomorrow', tr: 'Onları nazikçe geri çevir ve yarın için dinlen' },
        outcome: { en: 'You say no as kindly as you can, and some of them understand. Sleep comes in pieces, interrupted by footsteps passing your door all night. In the morning your legs are ready, even if your heart is not.', tr: 'Olabildiğince nazik bir sesle hayır diyorsun; bazıları anlıyor. Uyku parça parça geliyor, bütün gece kapının önünden geçen ayak sesleriyle bölünüyor. Sabah bacakların hazır, kalbin olmasa da.' },
        effect: { stats: { energy: 16, morale: -5 }, rel: { marta: -3 } },
      },
    ],
  },
  {
    id: 'main_departure', category: 'main', fixedDay: 30, minDay: 30, maxDay: 30, chapters: [5], weight: 1,
    scene: 'bridge',
    title: { en: 'Day Thirty', tr: 'Otuzuncu Gün' },
    text: {
      en: 'The thirtieth morning comes up grey and very still. From the bridge you can see smoke from the camp’s cooking fires, the dark line of the harbour, the empty station roof, and far to the north the hills where the road disappears. Everything you have carried, traded and promised for a month has brought you to this railing. Nobody is coming to tell you what to do. For the first time since the Silence, the choice is entirely yours.',
      tr: 'Otuzuncu sabah gri ve çok sessiz doğuyor. Köprüden kampın ocaklarından yükselen dumanı, limanın koyu çizgisini, boş istasyon çatısını ve çok uzakta, kuzeyde yolun kaybolduğu tepeleri görebiliyorsun. Bir ay boyunca taşıdığın, takas ettiğin, söz verdiğin her şey seni bu korkuluğa getirdi. Sana ne yapacağını söylemeye kimse gelmeyecek. Sessizlik’ten bu yana ilk kez, seçim tamamen senin.',
    },
    choices: [
      {
        id: 'go_evac', tags: ['goal'],
        text: { en: 'Head for the evacuation point', tr: 'Tahliye noktasına yönel' },
        outcome: { en: 'You shoulder your bag and walk toward the place you believe the ships will come. Others fall into step around you, strangers sharing the same hope. You do not look back at the bridge until it is too far to see.', tr: 'Çantanı omzuna alıp gemilerin geleceğine inandığın yere doğru yürüyorsun. Etrafında başkaları da sana ayak uyduruyor; aynı umudu paylaşan yabancılar. Köprü görünmeyecek kadar uzaklaşana dek arkana bakmıyorsun.' },
        effect: { setFlags: ['final_evac'] },
      },
      {
        id: 'stay_camp', tags: ['trust'],
        requires: { flags: ['camp_member'], notFlags: ['camp_banned'] },
        text: { en: 'Stay with the Lantern Camp', tr: 'Fener Kampı’nda kal' },
        outcome: { en: 'You walk back to the camp gate instead of away from it. Marta looks up from her ledger, sees your face, and writes your name on tomorrow’s work rota without asking. Somebody hands you a cup of something hot.', tr: 'Kamp kapısından uzaklaşmak yerine ona doğru yürüyorsun. Marta defterinden başını kaldırıyor, yüzünü görüyor ve sormadan adını yarının iş çizelgesine yazıyor. Biri eline sıcak bir şeyle dolu bir bardak tutuşturuyor.' },
        effect: { setFlags: ['final_community'] },
      },
      {
        id: 'stay_alone', tags: ['independent'],
        text: { en: 'Remain in the city on your own terms', tr: 'Şehirde kendi bildiğin gibi kal' },
        outcome: { en: 'You watch the crowds flow in every direction and feel no pull toward any of them. The city is broken, but you know its stairwells and its rain now. You turn back toward the streets you have learned by heart.', tr: 'Kalabalıkların her yöne aktığını izliyorsun ve hiçbirine çekilmiyorsun. Şehir kırık ama artık merdiven boşluklarını ve yağmurunu biliyorsun. Ezbere öğrendiğin sokaklara geri dönüyorsun.' },
        effect: { setFlags: ['final_alone'] },
      },
      {
        id: 'guard', tags: ['help'],
        requires: { minHelped: 4 },
        text: { en: 'Gather the vulnerable and lead them out yourself', tr: 'Savunmasızları topla ve onları kendin götür' },
        outcome: { en: 'You go door to door one last time: the old, the young, the ones who were told to wait for a second window. They come out slowly, trusting you because you came for them before. You set the pace for the slowest.', tr: 'Son bir kez kapı kapı dolaşıyorsun: yaşlılar, çocuklar, ikinci dalgayı beklemeleri söylenenler. Yavaşça dışarı çıkıyorlar; sana güveniyorlar çünkü daha önce de onlar için gelmiştin. Adımlarını en yavaş olana göre ayarlıyorsun.' },
        effect: { setFlags: ['final_guardian'] },
      },
      {
        id: 'north', tags: ['goal', 'trust'],
        visibleIf: { flags: ['truth_found', 'radio_repaired'] },
        requires: { minRel: { iris: 30 }, anyItems: ['compass', 'evacMap'] },
        text: { en: 'Follow Iris north toward Greenhollow', tr: 'Iris’in peşinden kuzeye, Yeşilvadi’ye git' },
        outcome: { en: 'Iris is waiting where the north road leaves the city, a pack on her back and the journal in her hands. She does not ask whether you are sure. You check your bearing once, and the two of you start walking.', tr: 'Iris, kuzey yolunun şehirden ayrıldığı yerde, sırtında çantası ve elinde günlükle bekliyor. Emin olup olmadığını sormuyor. Yönünü bir kez kontrol ediyorsun ve ikiniz yürümeye başlıyorsunuz.' },
        effect: { setFlags: ['final_newBeginning'] },
      },
    ],
  },
];
