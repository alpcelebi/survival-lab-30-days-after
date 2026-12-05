import type { GameEvent } from '../../models/types';

/** N1 moral dilemmas: no correct answer, only trade-offs. */
export const N1_MORAL: GameEvent[] = [
  {
    id: 'mo_cache',
    category: 'moral',
    title: { en: 'Whose Cache?', tr: 'Kimin Zulası?' },
    text: {
      en: 'In the basement of a closed bakery, two groups face each other across a stack of crates: an elderly couple, the Petrovs, who say they found it yesterday, and three young men from the tower blocks who say they hid it there in the first week and have the receipt to prove it. Water packs, purification tablets, a coil of rope, tins. Voices are rising. Everyone turns to you when you come down the stairs, as if a stranger might be fair.',
      tr: 'Kapanmış bir fırının bodrumunda iki grup bir sandık yığınının iki yanında karşı karşıya: dün bulduklarını söyleyen yaşlı bir çift, Petrovlar, ve onu ilk hafta oraya sakladıklarını söyleyen, kanıtlamak için fişi de olan apartman bloklarından üç genç adam. Su paketleri, arıtma tabletleri, bir kangal halat, konserveler. Sesler yükseliyor. Merdivenlerden indiğinde herkes sana dönüyor; sanki bir yabancı adil olabilirmiş gibi.',
    },
    scene: 'basement_shelter',
    chapters: [2, 3], minDay: 6, maxDay: 16, weight: 2,
    choices: [
      {
        id: 'side_couple',
        text: { en: 'Side with the old couple who found it', tr: 'Onu bulan yaşlı çiftin tarafını tut' },
        outcome: {
          en: '“Finding is keeping, these days,” you say, and the young men leave, kicking the door on the way out. Mrs. Petrov gives you a water pack and a strip of tablets with shaking hands. You wonder whose children the receipt was for.',
          tr: '“Bugünlerde bulan alır,” diyorsun; genç adamlar çıkarken kapıyı tekmeleyerek gidiyor. Bayan Petrov titreyen ellerle sana bir su paketi ve bir şerit tablet veriyor. O fişin kimin çocukları için olduğunu merak ediyorsun.',
        },
        effect: { stats: { morale: -3 }, addItems: { waterPack: 1, purifyTabs: 1 } },
        tags: ['help'],
      },
      {
        id: 'side_youths',
        text: { en: 'Side with the young men who hid it', tr: 'Onu saklayan genç adamların tarafını tut' },
        outcome: {
          en: 'The receipt is real, and so is the effort. The Petrovs climb the stairs slowly, Mr. Petrov’s hand on the rail. The youngest of the three, embarrassed, gives you the rope and a tin. “For being fair,” he says. It does not feel fair.',
          tr: 'Fiş gerçek, emek de öyle. Petrovlar merdivenleri yavaşça çıkıyor, Bay Petrov’un eli tırabzanda. Üçünün en küçüğü utanarak sana halatı ve bir konserve veriyor. “Adil olduğun için,” diyor. Adil gibi gelmiyor.',
        },
        effect: { stats: { morale: -4 }, addItems: { rope: 1, cannedFood: 1 } },
        tags: ['independent'],
      },
      {
        id: 'split',
        text: { en: 'Insist they split it down the middle', tr: 'Ortadan bölüşmeleri için ısrar et' },
        outcome: {
          en: 'It takes an hour and a lot of patience, but the crates get divided by count, tin by tin. Nobody is happy. Nobody is hurt. Both sides grudgingly give you a share for your trouble, and you climb out into daylight feeling older.',
          tr: 'Bir saat ve bolca sabır gerekiyor ama sandıklar teker teker, konserve konserve sayılarak bölüşülüyor. Kimse mutlu değil. Kimse de incinmiyor. İki taraf da zahmetin için gönülsüzce sana bir pay veriyor; gün ışığına daha yaşlanmış hissederek çıkıyorsun.',
        },
        effect: { stats: { energy: -8, morale: 6 }, addItems: { purifyTabs: 1, cannedFood: 1 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'Halfway through the count, someone shoves someone, a crate goes over and water packs burst on the concrete. In the scramble you take an elbow to the face. Everyone leaves with less than they came for, you included.',
            tr: 'Sayımın ortasında biri birini itiyor, bir sandık devriliyor ve su paketleri betonun üstünde patlıyor. Kargaşada yüzüne bir dirsek yiyorsun. Herkes geldiğinden daha azıyla ayrılıyor, sen de dahil.',
          },
          effect: { stats: { energy: -8, health: -6, morale: -6 } },
        },
        tags: ['risky', 'trust'],
      },
      {
        id: 'walk_out',
        text: { en: 'This is not your fight. Go back upstairs.', tr: 'Bu senin kavgan değil. Yukarı geri çık.' },
        outcome: {
          en: 'You raise your hands and back up the stairs. Behind you the argument resumes, louder. You do not wait to hear how it ends. On the street the air is cold and clean, and you tell yourself that walking away is also a choice.',
          tr: 'Ellerini kaldırıp merdivenlerden geri çekiliyorsun. Arkanda tartışma daha yüksek sesle yeniden başlıyor. Nasıl bittiğini duymak için beklemiyorsun. Sokakta hava soğuk ve temiz; uzaklaşmanın da bir seçim olduğunu kendine söylüyorsun.',
        },
        effect: { stats: { morale: -2 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mo_camp_shortage',
    category: 'moral',
    title: { en: 'Nine Days Become Four', tr: 'Dokuz Gün Dörde İniyor' },
    text: {
      en: 'Marta finds you at the Lantern Camp fence with her ledger open. A storeroom tent flooded overnight; half the rice is ruined. “Forty-one mouths and four days of food,” she says. “And twelve more people at the gate this morning, including two babies.” She has two choices and hates both: cut everyone’s rations by half, or close the gate to newcomers until a supply run comes back. “You’re not one of us yet,” she adds, “or maybe you are. Either way, you see it clearly. Tell me.”',
      tr: 'Marta seni Fener Kampı’nın çitinin yanında, defteri açık halde buluyor. Bir depo çadırını gece su basmış; pirincin yarısı mahvolmuş. “Kırk bir boğaz ve dört günlük yiyecek,” diyor. “Bir de bu sabah kapıda, aralarında iki bebek olan on iki kişi daha.” İki seçeneği var ve ikisinden de nefret ediyor: herkesin payını yarıya indirmek ya da bir erzak seferi dönene kadar kapıyı yeni gelenlere kapatmak. “Henüz bizden değilsin,” diye ekliyor, “ya da belki öylesin. Her durumda net görüyorsun. Söyle bana.”',
    },
    scene: 'camp_interior',
    chapters: [2, 3], minDay: 9, maxDay: 17, weight: 2,
    location: 'camp',
    characters: ['marta'],
    conditions: { discovered: ['camp'], notFlags: ['camp_banned'] },
    choices: [
      {
        id: 'donate',
        text: { en: 'Put your own food and water into the store', tr: 'Kendi yiyeceğini ve suyunu depoya koy' },
        outcome: {
          en: 'You set a tin and a bottle on her ledger. It will not fix four days, but it buys an argument’s worth of time. Marta writes your name in the members’ column without asking and presses a brass lantern token into your hand. “Contribution is contribution.”',
          tr: 'Defterinin üstüne bir konserve ve bir şişe koyuyorsun. Dört günü kurtarmaz ama bir tartışmalık zaman kazandırır. Marta sormadan adını üyeler sütununa yazıyor ve eline pirinç bir fener jetonu bastırıyor. “Katkı katkıdır.”',
        },
        effect: {
          removeItems: { cannedFood: 1, waterBottle: 1 }, addItems: { communityToken: 1 }, stats: { morale: 8 },
          setFlags: ['camp_member', 'shelter_unlocked_camp'], helped: ['marta'], rel: { marta: 15 }, trust: { marta: 10 },
        },
        requires: { items: ['cannedFood', 'waterBottle'] },
        tags: ['help'],
      },
      {
        id: 'cut_rations',
        text: { en: 'Halve everyone’s rations and keep the gate open', tr: 'Herkesin payını yarıya indir ve kapıyı açık tut' },
        outcome: {
          en: 'Marta announces it at supper. There is shouting, then silence, then a woman from the new group starts to cry with relief. The camp will be hungry and whole. Marta looks ten years older and nods to you once across the fire.',
          tr: 'Marta bunu akşam yemeğinde açıklıyor. Önce bağırışlar, sonra sessizlik, sonra yeni gruptan bir kadın rahatlamayla ağlamaya başlıyor. Kamp aç ama bütün kalacak. Marta on yaş yaşlanmış görünüyor ve ateşin karşısından sana bir kez başını sallıyor.',
        },
        effect: { stats: { morale: 4, food: -4 }, rel: { marta: 6 }, trust: { marta: 6 }, setFlags: ['mo_camp_open_gate'] },
        tags: ['help'],
      },
      {
        id: 'close_gate',
        text: { en: 'Close the gate until the supply run returns', tr: 'Erzak seferi dönene kadar kapıyı kapat' },
        outcome: {
          en: 'Marta takes the ladder down from the bus herself. The twelve at the gate are given bread and directions to the school and the station. Inside, the camp eats a full supper in a strange, careful quiet. Nobody looks toward the gate. You do.',
          tr: 'Marta merdiveni otobüsten kendisi indiriyor. Kapıdaki on iki kişiye ekmek ve okulla istasyonun yolu veriliyor. İçeride kamp, tuhaf ve temkinli bir sessizlik içinde doyurucu bir akşam yemeği yiyor. Kimse kapıya bakmıyor. Sen bakıyorsun.',
        },
        effect: { stats: { morale: -10, food: 4 }, rel: { marta: 8 }, trust: { marta: 8 }, setFlags: ['mo_camp_closed_gate'] },
        tags: ['selfish'],
      },
      {
        id: 'supply_run',
        text: { en: 'Ask Marta for volunteers and lead a scavenging run', tr: 'Marta’dan gönüllü iste ve bir arama seferine öncülük et' },
        outcome: {
          en: 'You take four volunteers and a handcart to the warehouses by the canal. By dusk you are back with sacks of lentils from a collapsed loading bay. Nobody has to choose tonight. Marta writes your name twice in her ledger, underlined.',
          tr: 'Dört gönüllü ve bir el arabasıyla kanal kenarındaki depolara gidiyorsun. Akşam olduğunda çökmüş bir yükleme rampasından çıkarılmış çuvallarca mercimekle dönüyorsun. Bu gece kimsenin seçim yapması gerekmiyor. Marta adını defterine iki kez, altını çizerek yazıyor.',
        },
        effect: { stats: { energy: -14, food: 6, morale: 8 }, helped: ['marta'], rel: { marta: 12 }, trust: { marta: 10 }, discover: ['industrial'] },
        requires: { minRel: { marta: 10 } },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'The loading bay is already being stripped by another group, and they are not in a sharing mood. You retreat with a cut lip and an empty handcart. Marta says nothing. That night she halves the rations anyway, and the gate stays open.',
            tr: 'Yükleme rampasını başka bir grup çoktan boşaltıyor ve paylaşacak havada değiller. Patlamış bir dudak ve boş bir el arabasıyla geri çekiliyorsun. Marta bir şey demiyor. O gece yine de payları yarıya indiriyor ve kapı açık kalıyor.',
          },
          effect: { stats: { energy: -14, health: -8, morale: -4 }, rel: { marta: 4 } },
        },
        tags: ['help', 'risky'],
      },
    ],
  },
  {
    id: 'mo_looter_child',
    category: 'moral',
    title: { en: 'Small Hands', tr: 'Küçük Eller' },
    text: {
      en: 'You set your bag down for one minute to tie a bootlace outside the dry cleaner’s. When you look up, a girl of about ten is running for the alley with your water bottle, her bare heels flashing. She is fast, but she is limping, and she glances back once with a face that is more frightened than you are angry. Somewhere ahead, the alley bends toward the ruins of St. Brannoc’s church, where smoke from a small fire is rising.',
      tr: 'Kuru temizlemecinin önünde bir bağcık bağlamak için çantanı bir dakikalığına yere bırakıyorsun. Başını kaldırdığında on yaşlarında bir kız elinde su şişenle, çıplak topukları parlayarak ara sokağa koşuyor. Hızlı ama topallıyor ve dönüp bir kez bakıyor; yüzü, senin kızgın olduğundan daha korkmuş. İleride ara sokak, küçük bir ateşten duman yükselen St. Brannoc kilisesinin yıkıntılarına doğru kıvrılıyor.',
    },
    scene: 'alley_encounter',
    chapters: [1, 2, 3], minDay: 2, maxDay: 15, weight: 2,
    conditions: { items: ['waterBottle'] },
    choices: [
      {
        id: 'let_go',
        text: { en: 'Let her go. It is only water.', tr: 'Bırak gitsin. Sadece su.' },
        outcome: {
          en: 'You watch her vanish around the bend and finish tying your lace. It is only water, you tell yourself, and you have a long walk ahead with less of it. Still, there is something almost like relief in not having chased a child.',
          tr: 'Kıvrımda kaybolmasını izleyip bağcığını bağlamayı bitiriyorsun. Sadece su, diyorsun kendine; önünde uzun bir yol var ve artık daha az suyun. Yine de bir çocuğu kovalamamış olmakta rahatlamaya benzer bir şey var.',
        },
        effect: { removeItems: { waterBottle: 1 }, stats: { water: -4, morale: 3 } },
        tags: ['safe'],
      },
      {
        id: 'chase',
        text: { en: 'Run after her and get it back', tr: 'Peşinden koş ve geri al' },
        outcome: {
          en: 'You catch her at the church wall. She drops the bottle and covers her head, as if she expects to be hit. You pick it up. Neither of you says anything. When you leave, you can feel her watching you, and the bottle feels heavier than it should.',
          tr: 'Onu kilisenin duvarında yakalıyorsun. Şişeyi bırakıp, vurulmayı bekliyormuş gibi başını kapatıyor. Şişeyi alıyorsun. İkiniz de bir şey söylemiyorsunuz. Giderken onun seni izlediğini hissediyorsun; şişe olması gerekenden daha ağır geliyor.',
        },
        effect: { stats: { energy: -8, morale: -6 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'She knows these alleys and you do not. You trip on a drainage grate and go down on both knees, and by the time you are up she is gone. You walk back to your bag with scraped hands and nothing to show for it.',
            tr: 'O bu ara sokakları biliyor, sen bilmiyorsun. Bir rögar ızgarasına takılıp iki dizinin üstüne düşüyorsun; kalktığında o çoktan gitmiş. Sıyrılmış ellerle, eli boş çantana dönüyorsun.',
          },
          effect: { removeItems: { waterBottle: 1 }, stats: { energy: -8, health: -5, morale: -4 } },
        },
        tags: ['selfish', 'risky'],
      },
      {
        id: 'follow',
        text: { en: 'Follow her quietly to see where she goes', tr: 'Nereye gittiğini görmek için onu sessizce takip et' },
        outcome: {
          en: 'In the roofless nave of St. Brannoc’s, an old woman lies on a pew under coats while the girl holds the bottle to her lips. They both freeze when they see you. You leave a tin beside the pew and the water where it is. The girl does not thank you. She does not need to.',
          tr: 'St. Brannoc’un çatısız neflerinde yaşlı bir kadın paltoların altında bir sıranın üstünde yatıyor, kız da şişeyi onun dudaklarına tutuyor. Seni görünce ikisi de donup kalıyor. Sıranın yanına bir konserve bırakıyor, suyu da olduğu yerde bırakıyorsun. Kız teşekkür etmiyor. Etmesine gerek yok.',
        },
        effect: { removeItems: { waterBottle: 1, cannedFood: 1 }, stats: { energy: -6, morale: 14 }, setFlags: ['mo_looter_child_helped'] },
        requires: { items: ['cannedFood'] },
        tags: ['help'],
      },
    ],
  },
  {
    id: 'mo_neighbour',
    category: 'moral',
    title: { en: 'Flat 4B', tr: '4B Numaralı Daire' },
    text: {
      en: 'Mr. Halloran in 4B is eighty-one and has not opened his door since the Silence began. You can hear him through it: a radio murmuring, a cough that goes on too long, slippers shuffling. Notes slid under his door come back unanswered. Today the cough is worse, and there is a smell from the gap under the door, stale and sweet. His flat also has the building’s only working rooftop tank connection, and the shared pipe valve is right there in the hallway, under your hand.',
      tr: '4B’deki Bay Halloran seksen bir yaşında ve Sessizlik başladığından beri kapısını açmadı. Kapının ardından onu duyabiliyorsun: mırıldanan bir radyo, fazla uzun süren bir öksürük, sürünen terlikler. Kapısının altından atılan notlar cevapsız kalıyor. Bugün öksürük daha kötü ve kapının altındaki aralıktan bayat, tatlımsı bir koku geliyor. Binanın çalışan tek çatı deposu bağlantısı da onun dairesinde ve ortak borunun vanası tam orada, koridorda, elinin altında.',
    },
    scene: 'apartment_window',
    chapters: [1, 2], minDay: 2, maxDay: 9, weight: 2,
    location: 'residential',
    choices: [
      {
        id: 'force_door',
        text: { en: 'Open the lock with your multitool and check on him', tr: 'Kilidi çok amaçlı aletinle aç ve onu kontrol et' },
        outcome: {
          en: 'Mr. Halloran is in his armchair, feverish and furious, wrapped in his late wife’s raincoat. You open windows, make him drink, sit until the fever breaks a little. Before you go, he presses the raincoat on you. “She’d have liked you. Nosy.”',
          tr: 'Bay Halloran koltuğunda, ateşler içinde ve öfkeli, rahmetli karısının yağmurluğuna sarınmış. Pencereleri açıyor, ona su içiriyor, ateşi biraz düşene kadar yanında oturuyorsun. Gitmeden önce yağmurluğu sana tutuşturuyor. “Seni severdi. Meraklı.”',
        },
        effect: { stats: { energy: -8, water: -6, morale: 10 }, addItems: { raincoat: 1 }, setFlags: ['mo_neighbour_saved'] },
        requires: { items: ['multitool'] },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'The door gives, and a walking cane comes swinging out of the dark. Mr. Halloran thinks you are a looter. It takes a bruised forearm and ten minutes of talking before he lets you in to bring water. He does not thank you, but he drinks.',
            tr: 'Kapı açılıyor ve karanlıktan bir baston savrularak geliyor. Bay Halloran seni yağmacı sanıyor. Su getirmen için içeri girmene izin vermeden önce morarmış bir ön kol ve on dakikalık konuşma gerekiyor. Teşekkür etmiyor ama içiyor.',
          },
          effect: { stats: { energy: -8, water: -6, health: -5, morale: 4 }, setFlags: ['mo_neighbour_saved'] },
        },
        tags: ['help', 'risky'],
      },
      {
        id: 'leave_water',
        text: { en: 'Leave water and soup at his door every evening', tr: 'Her akşam kapısına su ve çorba bırak' },
        outcome: {
          en: 'You leave a cup of water and some soup on a tray by his door and knock twice. An hour later the tray is inside and the door is shut again. The next evening there is a note on the empty cup: “Too much salt. Thank you.”',
          tr: 'Kapısının önüne bir tepsiyle bir bardak su ve biraz çorba bırakıp iki kez vuruyorsun. Bir saat sonra tepsi içeride, kapı yine kapalı. Ertesi akşam boş bardağın üstünde bir not var: “Tuzu fazla. Teşekkürler.”',
        },
        effect: { stats: { water: -8, food: -6, morale: 8 }, setFlags: ['mo_neighbour_cared'] },
        tags: ['help'],
      },
      {
        id: 'open_valve',
        text: { en: 'Divert his tank supply to your flat through the valve', tr: 'Vana ile onun deposundaki suyu kendi dairene çevir' },
        outcome: {
          en: 'The valve turns stiffly and water gurgles into your pipes for the first time in weeks. You fill every pot you own. Through the wall you hear Mr. Halloran’s tap cough and sputter, then nothing. His radio keeps murmuring. You do not knock.',
          tr: 'Vana zorlukla dönüyor ve haftalardır ilk kez borularına su guruldayarak akıyor. Sahip olduğun her tencereyi dolduruyorsun. Duvarın ardından Bay Halloran’ın musluğunun öksürüp tısladığını, sonra sustuğunu duyuyorsun. Radyosu mırıldanmaya devam ediyor. Kapısını çalmıyorsun.',
        },
        effect: { stats: { water: 22, morale: -12 }, setFlags: ['mo_neighbour_water_taken'] },
        tags: ['selfish'],
      },
      {
        id: 'leave_be',
        text: { en: 'He wants to be left alone. Respect that.', tr: 'Yalnız bırakılmak istiyor. Buna saygı göster.' },
        outcome: {
          en: 'You slide one more note under his door with your flat number on it and go back upstairs. Some people want to face things their own way. That night you lie awake listening to the cough through the floor, counting the gaps between.',
          tr: 'Kapısının altından üstünde daire numaran yazılı bir not daha kaydırıp yukarı çıkıyorsun. Bazı insanlar her şeyle kendi bildiği gibi yüzleşmek ister. O gece uyanık yatıp yerden gelen öksürüğü dinliyor, aralarındaki sessizlikleri sayıyorsun.',
        },
        effect: { stats: { morale: -4 } },
        tags: ['independent'],
      },
    ],
  },
];
