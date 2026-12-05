import type { GameEvent } from '../../models/types';

/** Moral dilemmas, chapters 3–5. Written by Agent 01-B. */
export const MORAL: GameEvent[] = [
  {
    id: 'mo_two_lives', category: 'moral', chapters: [4], minDay: 18, maxDay: 23, weight: 1.2,
    scene: 'subway_entrance',
    title: { en: 'Two Voices in the Dark', tr: 'Karanlıkta İki Ses' },
    text: {
      en: 'A subway entrance has half collapsed after the night’s rain. Near the top of the stairs a young man is pinned by a fallen sign, conscious and calm, asking for help in a reasonable voice. Further down, where the tunnel floods, an old woman is stranded on a ledge, water creeping toward her feet. She is not shouting. She is praying. The concrete above you groans. You can tell, the way you can tell weather, that there is time to get one of them out.',
      tr: 'Gece yağan yağmurdan sonra bir metro girişi yarı yarıya çökmüş. Merdivenin başına yakın, devrilmiş bir tabelanın altında sıkışmış genç bir adam var; bilinci yerinde, sakin, makul bir sesle yardım istiyor. Daha aşağıda, tünelin su bastığı yerde yaşlı bir kadın bir çıkıntıda mahsur kalmış; su ayaklarına doğru sürünüyor. Bağırmıyor. Dua ediyor. Tependeki beton inliyor. Havayı sezer gibi seziyorsun: yalnızca birini çıkarmaya zaman var.',
    },
    choices: [
      {
        id: 'man', tags: ['help'],
        text: { en: 'Free the young man near the stairs', tr: 'Merdivenin yanındaki genç adamı kurtar' },
        outcome: { en: 'You lever the sign up with a pipe and he slides free, gasping. As you drag him into daylight, the lower tunnel gives a long, wet sigh and goes quiet. He grips your hand and asks your name. You give it.', tr: 'Tabelayı bir boruyla kaldırıyorsun ve adam nefes nefese kayarak kurtuluyor. Onu gün ışığına sürüklerken alt tünel uzun, ıslak bir iç çekişle susuyor. Elini sıkıyor ve adını soruyor. Söylüyorsun.' },
        effect: { stats: { energy: -12, morale: -6 }, setFlags: ['mo_two_lives_man'], schedule: [{ eventId: 'dl_rescue_aftermath', inDays: 3 }] },
      },
      {
        id: 'woman', tags: ['help', 'risky'],
        text: { en: 'Go down for the old woman in the water', tr: 'Sudaki yaşlı kadın için aşağı in' },
        outcome: { en: 'You wade down and carry her up on your back, light as a coat. Behind you the young man has worked himself half free; together you pull him the rest of the way. Luck, not judgement. You will take it.', tr: 'Suya girip onu sırtında, bir palto kadar hafif, yukarı taşıyorsun. Arkanda genç adam kendini yarı yarıya kurtarmış; birlikte onu da çekip çıkarıyorsunuz. Bu muhakeme değil, şans. Kabul ediyorsun.' },
        effect: { stats: { energy: -16, morale: 10 }, setFlags: ['mo_two_lives_woman'], schedule: [{ eventId: 'dl_rescue_aftermath', inDays: 3 }] },
        risk: { failChance: 0.4,
          outcome: { en: 'You reach her and carry her up, but when you turn back for the young man the stair ceiling has come down. You hear him knocking on the other side, then voices, then other rescuers. You don’t know how it ends.', tr: 'Ona ulaşıp yukarı taşıyorsun ama genç adam için döndüğünde merdiven tavanı çökmüş. Öbür taraftan onun vurduğunu duyuyorsun, sonra sesler, sonra başka kurtarıcılar. Nasıl bittiğini bilmiyorsun.' },
          effect: { stats: { energy: -18, morale: -8, health: -6 }, setFlags: ['mo_two_lives_woman'], schedule: [{ eventId: 'dl_rescue_aftermath', inDays: 3 }] } },
      },
      {
        id: 'both', tags: ['help', 'risky'], requires: { items: ['rope'] },
        text: { en: 'Throw her your rope, then work on the sign', tr: 'Kadına halatını at, sonra tabelayla uğraş' },
        outcome: { en: 'The old woman ties the rope around herself with knots from a lifetime of sailing. You haul her up the slope and then both of you lift the sign. Two people, one rope, nobody left behind.', tr: 'Yaşlı kadın halatı ömür boyu yelkenle geçmiş bir hayatın düğümleriyle beline bağlıyor. Onu yokuştan yukarı çekiyorsun, sonra ikiniz birlikte tabelayı kaldırıyorsunuz. İki insan, bir halat, geride kalan yok.' },
        effect: { stats: { energy: -18, morale: 14 }, removeItems: { rope: 1 }, setFlags: ['mo_two_lives_both'], schedule: [{ eventId: 'dl_rescue_aftermath', inDays: 3 }] },
        risk: { failChance: 0.3,
          outcome: { en: 'The rope snags on rebar and parts with a crack. You get the old woman up by hand, scraped and shaking, but the rope is gone and the stairs are collapsing. The young man is pulled out later by others.', tr: 'Halat bir inşaat demirine takılıp çatırtıyla kopuyor. Yaşlı kadını yara bere içinde, titreyerek elle çıkarıyorsun ama halat gitti ve merdivenler çöküyor. Genç adamı sonra başkaları çıkarıyor.' },
          effect: { stats: { energy: -18, health: -8, morale: 2 }, removeItems: { rope: 1 }, setFlags: ['mo_two_lives_woman'], schedule: [{ eventId: 'dl_rescue_aftermath', inDays: 3 }] } },
      },
    ],
  },
  {
    id: 'mo_broken_promise', category: 'moral', chapters: [3, 4], minDay: 15, maxDay: 24, weight: 2,
    scene: 'camp_gate', characters: ['marta'],
    conditions: { flags: ['promise_marta'], notFlags: ['promise_kept_marta', 'camp_banned'] },
    title: { en: 'The Debt at the Gate', tr: 'Kapıdaki Borç' },
    text: {
      en: 'Marta meets you at the camp gate with her ledger open. She does not raise her voice; she never does. “You promised us medicine. A child here has had a fever for four days. I told her mother it was coming.” The guards at the gate are pretending not to listen. Behind Marta, people you have shared fires with look at you and then look away. A promise in this city is a currency, and you have spent yours.',
      tr: 'Marta seni kamp kapısında, defteri açık karşılıyor. Sesini yükseltmiyor; hiç yükseltmez. “Bize ilaç sözü verdin. Burada dört gündür ateşi düşmeyen bir çocuk var. Annesine geleceğini söyledim.” Kapıdaki nöbetçiler dinlemiyormuş gibi yapıyor. Marta’nın arkasında, ateşini paylaştığın insanlar sana bakıp sonra başlarını çeviriyor. Bu şehirde bir söz bir para birimi ve sen seninkini harcadın.',
    },
    choices: [
      {
        id: 'kit', tags: ['help'], requires: { items: ['firstAid'] },
        text: { en: 'Hand over your first aid kit right now', tr: 'İlk yardım çantanı hemen teslim et' },
        outcome: { en: 'Marta opens the kit, checks it, and passes it to a woman who runs with it toward the tents. Only then does she look at you again. “Late,” she says, writing in the ledger. “But kept.”', tr: 'Marta çantayı açıyor, kontrol ediyor ve onu çadırlara doğru koşan bir kadına uzatıyor. Ancak ondan sonra sana yeniden bakıyor. “Geç,” diyor, deftere yazarken. “Ama tutuldu.”' },
        effect: { stats: { morale: 4 }, removeItems: { firstAid: 1 }, setFlags: ['promise_kept_marta'], rel: { marta: 10 }, trust: { marta: 8 }, helped: ['marta'] },
      },
      {
        id: 'labour', tags: ['help'],
        text: { en: 'Offer days of hard labour and half your food', tr: 'Günlerce ağır iş ve yiyeceğinin yarısını teklif et' },
        outcome: { en: 'You dig latrines, haul water and give up your rations until your ribs show. It is not medicine, but Marta trades your labour to Nadia for some. On the third night she nods to you at the fire. The debt is closed.', tr: 'Tuvalet çukuru kazıyor, su taşıyor, kaburgaların görünene kadar tayınından vazgeçiyorsun. Bu ilaç değil ama Marta emeğini Nadia’ya biraz ilaç karşılığında takas ediyor. Üçüncü gece ateşin başında sana başıyla selam veriyor. Borç kapandı.' },
        effect: { stats: { energy: -22, food: -14, morale: -4 }, setFlags: ['promise_kept_marta'], rel: { marta: 6 }, trust: { marta: 4 } },
      },
      {
        id: 'leave', tags: ['selfish'],
        text: { en: 'Tell her you did what you could, and leave', tr: 'Elinden geleni yaptığını söyle ve git' },
        outcome: { en: 'Marta closes the ledger very gently. “Then we’re done,” she says. The gate closes behind you with a sound you will hear for days. Your name has a line through it now, in careful ink.', tr: 'Marta defteri çok yavaşça kapatıyor. “O hâlde işimiz bitti,” diyor. Kapı arkandan, günlerce kulağında yankılanacak bir sesle kapanıyor. Adının üstünde artık özenli mürekkeple çizilmiş bir çizgi var.' },
        effect: { stats: { morale: -8 }, setFlags: ['camp_banned', 'promise_broken_marta'], rel: { marta: -25 }, trust: { marta: -20 }, charState: { marta: 'estranged' } },
      },
    ],
  },
  {
    id: 'mo_rations', category: 'moral', chapters: [3, 4], minDay: 12, maxDay: 24, weight: 1.4,
    scene: 'camp_interior', location: 'camp', characters: ['marta'],
    conditions: { notFlags: ['camp_banned'], discovered: ['camp'] },
    title: { en: 'Short Rations', tr: 'Kısılan Tayınlar' },
    text: {
      en: 'The Lantern Camp is running out of food faster than Marta’s ledger says it should. In the long tent, the old members and the newcomers are shouting at each other across a table of half-empty crates. The newcomers say they are fed last; the old members say they built this place. Marta stands between them, grey with exhaustion, and catches your eye. She needs someone outside the quarrel. Today, that might be you.',
      tr: 'Fener Kampı’nın yiyeceği, Marta’nın defterinin söylediğinden hızlı tükeniyor. Uzun çadırda eski üyelerle yeni gelenler yarı boş sandıklarla dolu bir masanın iki yanından birbirine bağırıyor. Yeni gelenler en son kendilerinin doyurulduğunu söylüyor; eskiler burayı kendilerinin kurduğunu. Marta aralarında duruyor; yorgunluktan rengi solmuş, gözü sana takılıyor. Kavganın dışından birine ihtiyacı var. Bugün o kişi sen olabilirsin.',
    },
    choices: [
      {
        id: 'give', tags: ['help'], requires: { items: ['cannedFood'] },
        text: { en: 'Put your own food on the table', tr: 'Kendi yiyeceğini masaya koy' },
        outcome: { en: 'You set your tins down in the middle of the table. The shouting stops, because it is hard to argue in front of a gift. Marta writes something in her ledger and, later, presses a brass lantern token into your hand. “Contribution,” she says. “That’s the rule.”', tr: 'Konservelerini masanın ortasına koyuyorsun. Bağırışlar kesiliyor, çünkü bir hediyenin önünde tartışmak zor. Marta defterine bir şey yazıyor ve sonra avucuna pirinç bir fener jetonu bırakıyor. “Katkı,” diyor. “Kural bu.”' },
        effect: { stats: { morale: 8 }, removeItems: { cannedFood: 2 }, addItems: { communityToken: 1 }, setFlags: ['camp_member'], rel: { marta: 12 }, trust: { marta: 10 }, helped: ['marta'] },
      },
      {
        id: 'token', tags: ['trust'], requires: { items: ['communityToken'] },
        text: { en: 'Show your lantern token and vouch for the newcomers', tr: 'Fener jetonunu göster ve yeni gelenlere kefil ol' },
        outcome: { en: 'You hold up the token and say the newcomers have carried water as far as anyone. The old members grumble, but they know what the token cost you. Marta’s shoulders loosen for the first time all day.', tr: 'Jetonu kaldırıp yeni gelenlerin de herkes kadar su taşıdığını söylüyorsun. Eskiler homurdanıyor ama jetonun sana neye mal olduğunu biliyorlar. Marta’nın omuzları bütün gün içinde ilk kez gevşiyor.' },
        effect: { stats: { morale: 6, energy: -4 }, setFlags: ['camp_member'], rel: { marta: 10 }, trust: { marta: 8 }, helped: ['marta'] },
      },
      {
        id: 'fair', tags: ['independent'],
        text: { en: 'Propose shares by need, not by seniority', tr: 'Kıdeme göre değil, ihtiyaca göre pay öner' },
        outcome: { en: 'Children and the sick first, then everyone equal. It is fair, and so it makes everybody a little unhappy. Marta adopts it on the spot. You notice two of the old members leaving the tent together, talking low.', tr: 'Önce çocuklar ve hastalar, sonra herkes eşit. Adil; bu yüzden herkesi biraz mutsuz ediyor. Marta bunu hemen kabul ediyor. Eski üyelerden ikisinin alçak sesle konuşarak çadırdan birlikte çıktığını fark ediyorsun.' },
        effect: { stats: { energy: -6, morale: 2 }, rel: { marta: 6 }, schedule: [{ eventId: 'dl_camp_conflict', inDays: 2 }] },
      },
      {
        id: 'out', tags: ['safe', 'selfish'],
        text: { en: 'Stay out of it; it isn’t your camp', tr: 'Karışma; burası senin kampın değil' },
        outcome: { en: 'You step back from the table and let them fight it out. Marta looks away from you and does not look back. By evening the camp has a new rule and a new resentment, and neither has your name on it.', tr: 'Masadan geri çekilip kavgayı onlara bırakıyorsun. Marta gözünü senden çeviriyor ve bir daha bakmıyor. Akşama kampın yeni bir kuralı ve yeni bir küskünlüğü var; ikisinde de senin adın yok.' },
        effect: { stats: { morale: -3 }, rel: { marta: -6 } },
      },
    ],
  },
  {
    id: 'mo_tell_camp', category: 'moral', chapters: [4, 5], minDay: 20, maxDay: 28, weight: 1.5,
    scene: 'campfire_night',
    conditions: { flags: ['truth_found'], notFlags: ['camp_banned'], discovered: ['camp'] },
    title: { en: 'What to Tell Them', tr: 'Onlara Ne Söylemeli' },
    text: {
      en: 'At the camp fire, someone wonders aloud why the Lantern Camp is called that, and everyone laughs: Marta and her oil lamps. You do not laugh. You know now that a system called LANTERN-9 switched off this city on purpose, and that a few people knew and built themselves a valley to run to. The fire crackles. People here have buried friends this month. The truth is in your pocket, and it is heavy.',
      tr: 'Kamp ateşinin başında biri, Fener Kampı’nın neden bu adı taşıdığını yüksek sesle merak ediyor ve herkes gülüyor: Marta ve gaz lambaları. Sen gülmüyorsun. Artık FENER-9 adlı bir sistemin bu şehri bile bile kapattığını ve birkaç kişinin bunu bilip kendine kaçacak bir vadi kurduğunu biliyorsun. Ateş çıtırdıyor. Buradaki insanlar bu ay dostlarını gömdü. Gerçek cebinde ve ağır.',
    },
    choices: [
      {
        id: 'everyone', tags: ['trust'],
        text: { en: 'Tell everyone at the fire what you know', tr: 'Ateşin başındaki herkese bildiklerini anlat' },
        outcome: { en: 'Silence first, then anger, then questions you can’t answer. Some people leave the fire. Others stay and ask to hear it again. Marta listens to the end, then says, “Thank you for not deciding for us.”', tr: 'Önce sessizlik, sonra öfke, sonra cevaplayamadığın sorular. Bazıları ateşten kalkıyor. Diğerleri kalıp yeniden dinlemek istiyor. Marta sonuna kadar dinliyor, sonra “Bizim yerimize karar vermediğin için teşekkürler,” diyor.' },
        effect: { stats: { morale: -4 }, setFlags: ['mo_told_camp'], rel: { marta: 8, iris: -5 }, trust: { marta: 12 } },
      },
      {
        id: 'marta', tags: ['trust'], requires: { minRel: { marta: 15 } },
        text: { en: 'Take Marta aside and tell only her', tr: 'Marta’yı kenara çek ve yalnızca ona anlat' },
        outcome: { en: 'Marta hears it out by the water barrels, her face unreadable. “People need the ships more than they need someone to hate,” she says at last. “I’ll tell them after.” You have given her a weight, and she thanks you for it.', tr: 'Marta su varillerinin yanında her şeyi dinliyor, yüzünden hiçbir şey okunmuyor. “İnsanların birinden nefret etmekten çok gemilere ihtiyacı var,” diyor sonunda. “Sonra anlatırım.” Ona bir yük verdin ve sana bunun için teşekkür ediyor.' },
        effect: { stats: { morale: 4 }, setFlags: ['mo_told_marta'], rel: { marta: 12 }, trust: { marta: 15 } },
      },
      {
        id: 'silent', tags: ['independent'],
        text: { en: 'Keep it to yourself for now', tr: 'Şimdilik kendine sakla' },
        outcome: { en: 'You laugh with the others, a beat late. The secret sits in your chest all night like a swallowed stone. When you tell Iris later that you kept quiet, she looks relieved and ashamed at the same time.', tr: 'Diğerleriyle birlikte, bir an geç gülüyorsun. Sır bütün gece göğsünde yutulmuş bir taş gibi duruyor. Daha sonra Iris’e sustuğunu söylediğinde, aynı anda hem rahatlamış hem utanmış görünüyor.' },
        effect: { stats: { morale: -6 }, rel: { iris: 6 } },
      },
    ],
  },
];
