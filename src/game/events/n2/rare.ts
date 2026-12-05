import type { GameEvent } from '../../models/types';

/** Rare events with strict conditions, chapters 4–5. Written by Agent 01-B. */
export const RARE: GameEvent[] = [
  {
    id: 'rare_iris_decode', category: 'rare', chapters: [4, 5], minDay: 18, maxDay: 29, weight: 1,
    scene: 'office_lobby', characters: ['iris'],
    conditions: { items: ['journal'], minRel: { iris: 20 }, charStates: { iris: ['met', 'ally', 'companion'] }, notFlags: ['truth_found'] },
    title: { en: 'The Cipher in the Margins', tr: 'Kenar Boşluklarındaki Şifre' },
    text: {
      en: 'Iris has been borrowing your journal in the evenings, one page at a time, and today she comes to you with a sheet of paper covered in her neat, slanted handwriting. The numbers in the margins were never measurements, she says. They are a cipher Tomas used for maintenance logs, and she has broken it. Her voice is very calm, which is how you know she is shaken. “You should hear this from me,” she says, “before you hear it from anyone else.”',
      tr: 'Iris birkaç akşamdır günlüğünü sayfa sayfa ödünç alıyordu; bugün düzgün, eğik el yazısıyla dolu bir kâğıtla geliyor. Kenar boşluklarındaki sayılar hiçbir zaman ölçüm değilmiş, diyor. Tomas’ın bakım kayıtları için kullandığı bir şifreymiş ve o şifreyi çözmüş. Sesi çok sakin; sarsıldığını buradan anlıyorsun. “Bunu başka birinden duymadan önce benden duymalısın,” diyor.',
    },
    choices: [
      {
        id: 'listen', tags: ['trust', 'goal'],
        text: { en: 'Sit with her and hear the whole of it', tr: 'Yanına otur ve hepsini dinle' },
        outcome: { en: 'LANTERN-9 isolated Merrow on purpose to keep the national grid alive. The engineers knew in advance, and some of them prepared Greenhollow, a valley in the north with seed stores and turbines. Iris helped build the system. She did not know about the valley. Now you both do.', tr: 'FENER-9, ulusal şebekeyi ayakta tutmak için Merrow’u bilerek yalıttı. Mühendisler bunu önceden biliyordu ve bazıları kuzeyde, tohum depoları ve türbinleri olan bir vadi hazırladı: Yeşilvadi. Iris sistemin kurulmasına yardım etti. Vadiden haberi yoktu. Artık ikiniz de biliyorsunuz.' },
        effect: { stats: { morale: 4, energy: -6 }, setFlags: ['truth_found'], rel: { iris: 12 }, trust: { iris: 12 }, charState: { iris: 'ally' }, helped: ['iris'], learn: { en: 'LANTERN-9, an experimental grid system, cut the region off to protect the national grid. Its engineers prepared a refuge in the northern valley of Greenhollow.', tr: 'Deneysel bir şebeke sistemi olan FENER-9, ulusal şebekeyi korumak için bölgeyi yalıttı. Mühendisleri kuzeydeki Yeşilvadi’de bir sığınak hazırlamıştı.' } },
      },
      {
        id: 'doubt', tags: ['independent'],
        text: { en: 'Ask how you can know she isn’t hiding something', tr: 'Bir şey saklamadığını nasıl bilebileceğini sor' },
        outcome: { en: 'Iris flinches, then hands you her sheet and the key to the cipher. “Check it yourself.” You spend the evening doing exactly that. It all holds. When you look up, she has gone, and the trust between you is thinner, but the truth is yours.', tr: 'Iris irkiliyor, sonra kâğıdını ve şifrenin anahtarını uzatıyor. “Kendin kontrol et.” Akşamı tam olarak bunu yaparak geçiriyorsun. Hepsi tutuyor. Başını kaldırdığında o gitmiş; aranızdaki güven incelmiş ama gerçek artık senin.' },
        effect: { stats: { energy: -12 }, setFlags: ['truth_found'], rel: { iris: -6 }, trust: { iris: -5 }, learn: { en: 'LANTERN-9, an experimental grid system, cut the region off to protect the national grid. Its engineers prepared a refuge in the northern valley of Greenhollow.', tr: 'Deneysel bir şebeke sistemi olan FENER-9, ulusal şebekeyi korumak için bölgeyi yalıttı. Mühendisleri kuzeydeki Yeşilvadi’de bir sığınak hazırlamıştı.' } },
      },
      {
        id: 'notyet', tags: ['safe'],
        text: { en: 'Tell her you aren’t ready to hear it yet', tr: 'Henüz duymaya hazır olmadığını söyle' },
        outcome: { en: 'Iris folds the paper and puts it in her coat. “When you’re ready,” she says, and means it. You spend the evening not thinking about it, which takes more energy than thinking would have.', tr: 'Iris kâğıdı katlayıp ceketine koyuyor. “Hazır olduğunda,” diyor ve gerçekten öyle demek istiyor. Akşamı bunu düşünmeyerek geçiriyorsun; bu, düşünmekten daha çok enerji alıyor.' },
        effect: { stats: { morale: -2 }, rel: { iris: 2 } },
      },
    ],
  },
  {
    id: 'rare_sailboat', category: 'rare', chapters: [4, 5], minDay: 19, maxDay: 28, weight: 0.8,
    scene: 'canal_lock', location: 'riverside', characters: ['teo'],
    conditions: { flags: ['teo_ally'], notFlags: ['teo_vehicle'] },
    title: { en: 'Teo’s Boat', tr: 'Teo’nun Teknesi' },
    text: {
      en: 'Teo whistles you over to the canal basin, grinning like a boy. Moored behind a coal barge is a small sailing boat with a cracked mast and an outboard motor he has been nursing back to life in secret. “It runs,” he says, “mostly.” It needs lashing, a new halyard, someone to hold the tiller while he swears at the engine. With it, the river and the coast are open, whatever the ships decide. He doesn’t ask you for help. He just hands you a spanner.',
      tr: 'Teo ıslık çalarak seni kanal havuzuna çağırıyor; bir çocuk gibi sırıtıyor. Bir kömür mavnasının arkasında, direği çatlak küçük bir yelkenli bağlı ve dıştan takma motorunu gizlice hayata döndürmeye çalışıyormuş. “Çalışıyor,” diyor, “çoğunlukla.” Bağlanması gerekiyor, yeni bir mandar, motora söverken dümeni tutacak biri. Onunla nehir ve kıyı açık; gemiler ne karar verirse versin. Senden yardım istemiyor. Sadece eline bir somun anahtarı tutuşturuyor.',
    },
    choices: [
      {
        id: 'rig', tags: ['help', 'goal'], requires: { anyItems: ['rope', 'repairKit'] },
        text: { en: 'Rig the mast with your gear and test her', tr: 'Direği kendi malzemenle donat ve tekneyi dene' },
        outcome: { en: 'You give up your gear and spend a long, oily day on the boat. At sunset the motor catches and the sail fills, and Teo steers her in a slow circle round the basin, laughing. “Ours,” he says. “If we need her.”', tr: 'Malzemeni veriyor ve uzun, yağlı bir günü teknede geçiriyorsun. Gün batarken motor çalışıyor, yelken doluyor ve Teo tekneyi gülerek havuzun etrafında yavaş bir daire çizdiriyor. “Bizim,” diyor. “Gerekirse.”' },
        effect: { stats: { energy: -14, morale: 10 }, removeItems: { rope: 1 }, setFlags: ['teo_vehicle'], rel: { teo: 12 }, trust: { teo: 10 }, helped: ['teo'] },
      },
      {
        id: 'engine', tags: ['risky'], requires: { items: ['batteries'] },
        text: { en: 'Give Teo batteries for the starter and hope', tr: 'Marş için Teo’ya pil ver ve umut et' },
        outcome: { en: 'Teo wires your batteries into the starter with a grunt of approval. Third try, the motor coughs into life. He slaps the hull and grins at you over the smoke. “Fine. You’re crew now. Don’t make me regret it.”', tr: 'Teo pillerini memnun bir homurtuyla marşa bağlıyor. Üçüncü denemede motor öksürerek canlanıyor. Dumanın ardından sana sırıtarak teknenin gövdesine vuruyor. “Tamam. Artık mürettebattansın. Beni pişman etme.”' },
        effect: { stats: { energy: -6, morale: 6 }, removeItems: { batteries: 2 }, setFlags: ['teo_vehicle'], rel: { teo: 8 } },
        risk: { failChance: 0.35,
          outcome: { en: 'The starter sparks, smokes and dies, taking your batteries with it. Teo stares at it in silence for a long time, then says it will take him another week. You both know there isn’t one.', tr: 'Marş kıvılcım saçıyor, tütüyor ve ölüyor; pillerin de onunla gidiyor. Teo uzun süre sessizce ona bakıyor, sonra bir hafta daha süreceğini söylüyor. İkiniz de o kadar vakit olmadığını biliyorsunuz.' },
          effect: { stats: { energy: -6, morale: -8 }, removeItems: { batteries: 2 }, rel: { teo: 2 } } },
      },
      {
        id: 'camp', tags: ['help', 'trust'],
        text: { en: 'Suggest the boat should carry the camp’s sick', tr: 'Teknenin kampın hastalarını taşımasını öner' },
        outcome: { en: 'Teo scowls, then thinks about it, then scowls harder because you are right. He will keep the boat ready for Marta’s sick and elderly on the thirtieth. Somewhere, a stubborn man has just become a generous one.', tr: 'Teo kaşlarını çatıyor, sonra düşünüyor, sonra haklı olduğun için daha da çatıyor. Teknesini otuzuncu gün Marta’nın hastaları ve yaşlıları için hazır tutacak. Bir yerlerde, inatçı bir adam az önce cömert birine dönüştü.' },
        effect: { stats: { morale: 8 }, rel: { teo: 4, marta: 10 }, trust: { marta: 6 } },
      },
    ],
  },
  {
    id: 'rare_seed_vault', category: 'rare', chapters: [4, 5], minDay: 19, maxDay: 29, weight: 0.7,
    scene: 'park_overgrown',
    conditions: { anyFlags: ['journal_found', 'truth_found'] },
    title: { en: 'The Seed Keeper', tr: 'Tohum Bekçisi' },
    text: {
      en: 'In the overgrown botanical garden, the old glasshouse is still standing, its panes green with moss. Inside, an old woman in a gardener’s apron is wrapping seed packets in wax paper at a potting bench. Her name is Hedda. She has kept the city’s seed bank alive since the Silence, she says, watering by hand. When you mention the word Greenhollow, she stops wrapping. “Ah,” she says. “So it’s real. They asked me to send them seeds, once.”',
      tr: 'Yabani otların sardığı botanik bahçede eski sera hâlâ ayakta; camları yosundan yeşil. İçeride, bahçıvan önlüklü yaşlı bir kadın bir saksı tezgâhında tohum paketlerini mumlu kâğıda sarıyor. Adı Hedda. Sessizlik’ten bu yana şehrin tohum bankasını elle sulayarak yaşatmış, diyor. Yeşilvadi kelimesini söylediğinde sarmayı bırakıyor. “Ah,” diyor. “Demek gerçekmiş. Bir zamanlar onlara tohum göndermemi istemişlerdi.”',
    },
    choices: [
      {
        id: 'help', tags: ['help'],
        text: { en: 'Spend the day helping her pack the seed bank', tr: 'Günü tohum bankasını paketlemesine yardım ederek geçir' },
        outcome: { en: 'Tomatoes, beans, apple pips, wheat. You wrap and label until your back aches. Hedda gives you a pouch of her best seeds and a jar of dried fruit. “For wherever you end up,” she says. “Things grow anywhere if somebody stays.”', tr: 'Domates, fasulye, elma çekirdeği, buğday. Belin ağrıyana kadar sarıp etiketliyorsun. Hedda sana en iyi tohumlarından bir kese ve bir kavanoz kuru meyve veriyor. “Nereye varırsan,” diyor. “Biri kalırsa her şey her yerde yetişir.”' },
        effect: { stats: { energy: -12, morale: 14 }, addItems: { driedFruit: 2 }, setFlags: ['rare_seeds_saved'], learn: { en: 'Hedda’s seed bank was meant for Greenhollow. A future needs more than a road: it needs something to plant.', tr: 'Hedda’nın tohum bankası Yeşilvadi için ayrılmıştı. Bir gelecek yoldan fazlasına ihtiyaç duyar: ekecek bir şeye.' } },
      },
      {
        id: 'route', tags: ['goal'], requires: { anyItems: ['evacMap', 'cityMap'] },
        text: { en: 'Ask her where they asked her to send the seeds', tr: 'Tohumları nereye göndermesini istediklerini sor' },
        outcome: { en: 'Hedda traces a road on your map with a soil-dark finger: north past the reservoir, over the ridge, into a valley with no name on any public map. “Three days on foot if your knees are better than mine.” She gives you her late husband’s compass.', tr: 'Hedda toprak kararmış parmağıyla haritanda bir yol çiziyor: barajın kuzeyinden, sırtın üstünden, hiçbir resmî haritada adı olmayan bir vadiye. “Dizlerin benimkinden iyiyse yayan üç gün.” Sana rahmetli kocasının pusulasını veriyor.' },
        effect: { stats: { morale: 6 }, addItems: { compass: 1 }, setFlags: ['rare_seed_route'], learn: { en: 'Hedda marked the road to Greenhollow: north past the reservoir, over the ridge.', tr: 'Hedda Yeşilvadi’ye giden yolu işaretledi: barajın kuzeyinden, sırtın üstünden.' } },
      },
      {
        id: 'leave', tags: ['safe'],
        text: { en: 'Thank her and leave her to her work', tr: 'Ona teşekkür et ve işine bırak' },
        outcome: { en: 'You leave Hedda among her seeds and walk out through the jungle of the garden. The glasshouse glows green behind you. It is the most hopeful thing you have seen in a month, and you carry the picture with you.', tr: 'Hedda’yı tohumlarının arasında bırakıp bahçenin ormanından yürüyerek çıkıyorsun. Sera arkanda yeşil yeşil parlıyor. Bir aydır gördüğün en umutlu şey ve o görüntüyü yanında taşıyorsun.' },
        effect: { stats: { morale: 6, energy: 2 } },
      },
    ],
  },
];
