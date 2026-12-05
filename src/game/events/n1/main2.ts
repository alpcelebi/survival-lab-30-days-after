import type { GameEvent } from '../../models/types';

/** N1 main story milestones, part 2 (days 10–14). */
export const N1_MAIN_2: GameEvent[] = [
  {
    id: 'main_tower',
    category: 'main',
    title: { en: 'The Man on Signal Hill', tr: 'Sinyal Tepesi’ndeki Adam' },
    text: {
      en: 'The road up Signal Hill is lined with dead streetlights. At the top, inside a chain-link fence, the transmitter hut hums faintly, and a thin man in a fleece is soldering by the light of a car battery. “Ozan Yel,” he says, not looking up. “The messages are real. The evacuation is real. But this transmitter is relaying the wrong loop, and the modulator board is burned through.” He holds up a blackened circuit board. “I need a replacement. There are radio workshops at Kiln Street.”',
      tr: 'Sinyal Tepesi’ne çıkan yol sönük sokak lambalarıyla dolu. Tepede, tel örgünün içinde verici kulübesi hafifçe uğulduyor; polar giymiş zayıf bir adam bir araba aküsünün ışığında lehim yapıyor. “Ozan Yel,” diyor, başını kaldırmadan. “Mesajlar gerçek. Tahliye gerçek. Ama bu verici yanlış döngüyü yayıyor ve modülatör kartı yanıp delinmiş.” Kararmış bir devre kartını kaldırıyor. “Yenisine ihtiyacım var. Kiln Sokağı’nda radyo atölyeleri var.”',
    },
    scene: 'radio_tower',
    chapters: [2], minDay: 10, maxDay: 10, fixedDay: 10, weight: 1,
    location: 'radioTower',
    characters: ['ozan'],
    followUps: ['ex_kiln_salvage'],
    choices: [
      {
        id: 'promise_part',
        text: { en: 'Promise to search Kiln Street for the part', tr: 'Parça için Kiln Sokağı’nı arayacağına söz ver' },
        outcome: {
          en: 'Ozan draws the board’s outline on the back of your hand with a marker, then the street layout of Kiln Street Works beside it. “Teo Marsh has a shop there. He hoards everything with copper in it.” His handshake is shaky and grateful. You plan to go in two days.',
          tr: 'Ozan bir keçeli kalemle kartın taslağını elinin üstüne çiziyor, yanına da Kiln Sokağı Atölyeleri’nin sokak planını. “Teo Marsh’ın orada bir dükkânı var. İçinde bakır olan her şeyi biriktirir.” El sıkışı titrek ve minnettar. İki gün içinde gitmeyi planlıyorsun.',
        },
        effect: {
          stats: { energy: -6, morale: 6 }, setFlags: ['radio_part_quest'], discover: ['industrial'],
          rel: { ozan: 10 }, trust: { ozan: 8 }, schedule: [{ eventId: 'ex_kiln_salvage', inDays: 2 }],
        },
        tags: ['goal', 'help'],
      },
      {
        id: 'climb_mast',
        text: { en: 'Rope up and check the antenna feed for him', tr: 'Halatla direğe tırman, onun için anten bağlantısını kontrol et' },
        outcome: {
          en: 'Forty metres up, the wind tugs at you while you trace the cable to its connector. It is sound. Ozan whoops when you shout it down: only the board is broken, then. He sketches Kiln Street for you and names Teo Marsh, the mechanic, as the man to ask.',
          tr: 'Kırk metre yukarıda rüzgâr seni çekiştirirken kabloyu konnektörüne kadar takip ediyorsun. Sağlam. Aşağı bağırınca Ozan sevinçle haykırıyor: demek yalnızca kart bozuk. Sana Kiln Sokağı’nın krokisini çiziyor ve sorman gereken kişi olarak tamirci Teo Marsh’ın adını veriyor.',
        },
        effect: {
          stats: { energy: -12, morale: 8 }, setFlags: ['radio_part_quest'], discover: ['industrial'], helped: ['ozan'],
          rel: { ozan: 18 }, trust: { ozan: 12 }, schedule: [{ eventId: 'ex_kiln_salvage', inDays: 2 }],
          learn: { en: 'Ozan’s antenna is intact. Only the transmitter’s modulator board needs replacing.', tr: 'Ozan’ın anteni sağlam. Yalnızca vericinin modülatör kartı değiştirilmeli.' },
        },
        requires: { items: ['rope'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A rusted rung snaps under your boot and you swing on the rope, slamming your ribs into the mast. You climb down slowly, grey in the face. Ozan wraps you in his blanket, apologising, and still presses the hand-drawn map of Kiln Street into your pocket.',
            tr: 'Paslı bir basamak botunun altında kırılıyor ve halatta savrulup kaburgalarını direğe çarpıyorsun. Yüzün bembeyaz, yavaşça iniyorsun. Ozan özür dileyerek seni battaniyesine sarıyor ve yine de elle çizilmiş Kiln Sokağı haritasını cebine sıkıştırıyor.',
          },
          effect: { stats: { energy: -12, health: -12 }, setFlags: ['radio_part_quest'], discover: ['industrial'], rel: { ozan: 10 }, schedule: [{ eventId: 'ex_kiln_salvage', inDays: 3 }] },
        },
        tags: ['risky', 'help'],
      },
      {
        id: 'decline',
        text: { en: 'Tell him you cannot carry another promise', tr: 'Bir söz daha taşıyamayacağını söyle' },
        outcome: {
          en: 'Ozan nods as if he expected it. “Then remember the board,” he says, and turns back to his soldering. “If you ever pass Kiln Street, it’s a grey card with a gold edge.” On the walk down the hill, you find yourself repeating it anyway.',
          tr: 'Ozan bunu bekliyormuş gibi başını sallıyor. “O zaman kartı aklında tut,” diyor ve lehimine dönüyor. “Kiln Sokağı’ndan geçersen, altın kenarlı gri bir kart.” Tepeden inerken kendini yine de bunu tekrarlarken buluyorsun.',
        },
        effect: { stats: { morale: -3 }, setFlags: ['radio_part_quest'], discover: ['industrial'], rel: { ozan: -5 } },
        tags: ['independent'],
      },
    ],
  },
  {
    id: 'main_unreliable',
    category: 'main',
    title: { en: 'A Message Out of Step', tr: 'Ayak Uydurmayan Bir Mesaj' },
    text: {
      en: 'The ground floor of the old grid authority office is a lobby of overturned plants and dead screens. You came for shelter from the wind, but a radio is playing behind the reception desk, and it is not the station loop. A man’s voice, rushed, breaking up: “…disregard previous… not the station… harbour… day thirty…” Then static. A woman in a long coat steps out from behind a pillar. “Iris,” she says. “You heard it too. Most people don’t want to.”',
      tr: 'Eski şebeke idaresi binasının zemin katı, devrilmiş saksılar ve sönük ekranlarla dolu bir lobi. Rüzgârdan korunmak için girdin ama resepsiyon masasının arkasında bir radyo çalıyor ve bu istasyon döngüsü değil. Aceleci, kesik kesik bir erkek sesi: “…önceki duyuruyu dikkate… istasyon değil… liman… otuzuncu gün…” Sonra parazit. Uzun paltolu bir kadın bir sütunun arkasından çıkıyor. “Iris,” diyor. “Sen de duydun. Çoğu insan duymak istemiyor.”',
    },
    scene: 'office_lobby',
    chapters: [3], minDay: 11, maxDay: 11, fixedDay: 11, weight: 1,
    characters: ['iris'],
    choices: [
      {
        id: 'trust_iris',
        text: { en: 'Ask Iris what she knows, and believe her', tr: 'Iris’e ne bildiğini sor ve ona inan' },
        outcome: {
          en: 'Iris speaks carefully, like someone stepping between puddles. The station message was recorded before anything was decided, she says. The ships will come to the harbour. She will not say how she knows. But she draws the harbour terminal on a napkin, and her hand does not shake.',
          tr: 'Iris su birikintileri arasında yürür gibi dikkatle konuşuyor. İstasyon mesajı hiçbir şeye karar verilmeden önce kaydedilmiş, diyor. Gemiler limana gelecek. Bunu nereden bildiğini söylemiyor. Ama bir peçeteye liman terminalini çiziyor ve eli titremiyor.',
        },
        effect: {
          stats: { morale: 6 }, rel: { iris: 15 }, trust: { iris: 15 }, discover: ['evacZone'],
          setFlags: ['main_unreliable_harbour_hint'],
          learn: { en: 'Iris believes the ships will come to the harbour, not the station.', tr: 'Iris gemilerin istasyona değil limana geleceğine inanıyor.' },
        },
        tags: ['trust', 'goal'],
      },
      {
        id: 'stick_station',
        text: { en: 'The official broadcast said the station. Stick with it.', tr: 'Resmî yayın istasyon dedi. Ona bağlı kal.' },
        outcome: {
          en: '“A broken radio says broken things,” you tell her. Iris does not argue. She only looks tired, as if she has had this conversation many times. You leave with your certainty intact, and it keeps you warm on the walk home, mostly.',
          tr: '“Bozuk radyo bozuk şeyler söyler,” diyorsun ona. Iris tartışmıyor. Sadece yorgun görünüyor, sanki bu konuşmayı defalarca yapmış gibi. Kesinliğin bozulmadan çıkıp gidiyorsun ve eve dönüş yolunda seni çoğunlukla ısıtıyor.',
        },
        effect: { stats: { morale: 5 }, setFlags: ['false_route'], rel: { iris: -8 }, trust: { iris: -5 } },
        tags: ['independent'],
      },
      {
        id: 'press_her',
        text: { en: 'Ask her plainly what she did before the Silence', tr: 'Sessizlikten önce ne iş yaptığını açıkça sor' },
        outcome: {
          en: 'Iris is quiet for a long time. “I worked here,” she says at last. “Grid control. I helped build something that was supposed to keep the lights on.” She does not say more, but she writes the word harbour on your wrist and holds your eyes until you nod.',
          tr: 'Iris uzun süre susuyor. “Burada çalışıyordum,” diyor sonunda. “Şebeke kontrolü. Işıkların yanık kalması için bir şey kurmaya yardım ettim.” Daha fazlasını söylemiyor ama bileğine liman kelimesini yazıyor ve sen başını sallayana kadar gözlerini senden ayırmıyor.',
        },
        effect: {
          stats: { energy: -2 }, rel: { iris: 8 }, trust: { iris: 12 }, setFlags: ['main_unreliable_harbour_hint'],
          learn: { en: 'Iris worked in grid control and helped build something she will not name.', tr: 'Iris şebeke kontrolünde çalışmış ve adını söylemediği bir şeyin yapımına yardım etmiş.' },
        },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'Something closes in her face like a door. “That’s not your business,” she says, and walks out into the wind before you can apologise. The radio behind the desk has gone back to static. You are left with half a message and a lobby full of dead plants.',
            tr: 'Yüzünde bir şey kapı gibi kapanıyor. “Bu seni ilgilendirmez,” diyor ve sen özür dileyemeden rüzgârın içine çıkıp gidiyor. Masanın arkasındaki radyo yeniden parazite dönmüş. Elinde yarım bir mesaj ve ölü bitkilerle dolu bir lobi kalıyor.',
          },
          effect: { stats: { morale: -5 }, rel: { iris: -10 }, trust: { iris: -5 } },
        },
        tags: ['risky'],
      },
      {
        id: 'compare_signals',
        text: { en: 'Tune your own radio and compare the two signals', tr: 'Kendi radyonu ayarla ve iki sinyali karşılaştır' },
        outcome: {
          en: 'You burn a battery sweeping the dial. The station loop sits on the emergency band, clean and calm and weeks old. The harbour voice comes and goes on a frequency only a working transmitter could reach. Iris watches you listen, then nods once, as if you passed a test.',
          tr: 'Kadranı tararken bir pil harcıyorsun. İstasyon döngüsü acil durum bandında; temiz, sakin ve haftalarca eski. Liman sesi ise yalnızca çalışan bir vericinin ulaşabileceği bir frekansta gelip gidiyor. Iris dinleyişini izliyor, sonra sanki bir sınavı geçmişsin gibi bir kez başını sallıyor.',
        },
        effect: {
          removeItems: { batteries: 1 }, stats: { morale: 4 }, clearFlags: ['false_route'], setFlags: ['main_unreliable_harbour_hint'],
          rel: { iris: 12 }, trust: { iris: 15 }, discover: ['evacZone'],
          learn: { en: 'Two broadcasts exist: an old station loop, and a newer, weaker voice naming the harbour.', tr: 'İki yayın var: eski bir istasyon döngüsü ve limanı işaret eden daha yeni, daha zayıf bir ses.' },
        },
        requires: { items: ['radio', 'batteries'] },
        tags: ['goal'],
      },
    ],
  },
  {
    id: 'main_missing',
    category: 'main',
    title: { en: 'Chalk on the Stairwell', tr: 'Merdivendeki Tebeşir' },
    text: {
      en: 'The message is chalked on the stairwell wall in letters you have seen on a dozen doors this month: KAI ARDEN, 16. NOT BACK SINCE YESTERDAY. ST. AVEL HOSPITAL? A curled photo is taped beneath it: a boy with his sister on his shoulders. If Kai has been walking beside you, his bedroll is cold and his shoes are gone, and the list of shelters he carries is missing from its usual pocket. If not, he is a face you may have passed once. Either way, someone has to look.',
      tr: 'Mesaj merdiven duvarına, bu ay bir düzine kapıda gördüğün harflerle tebeşirle yazılmış: KAI ARDEN, 16. DÜNDEN BERİ DÖNMEDİ. ST. AVEL HASTANESİ? Altına kıvrılmış bir fotoğraf bantlanmış: omuzlarında kız kardeşini taşıyan bir oğlan. Kai yanında yürüyorsa, yatağı soğuk, ayakkabıları yok ve taşıdığı sığınak listesi her zamanki cebinde değil. Yürümüyorsa, belki bir kez yanından geçtiğin bir yüz. Her iki durumda da birinin onu araması gerek.',
    },
    scene: 'street_residential',
    chapters: [3], minDay: 14, maxDay: 14, fixedDay: 14, weight: 1,
    characters: ['kai'],
    choices: [
      {
        id: 'search_hospital',
        text: { en: 'Walk to St. Avel and search the dark wards', tr: 'St. Avel’e yürü ve karanlık koğuşları ara' },
        outcome: {
          en: 'You find him in the records room on the second floor, asleep on a pile of patient files, a torch dead in his hand. He was reading transfer lists by its last light. He is embarrassed, then furious, then he cries into your sleeve for a long minute. You walk back together.',
          tr: 'Onu ikinci kattaki arşiv odasında, hasta dosyalarından bir yığının üstünde uyurken buluyorsun; elinde sönmüş bir fener. Son ışığıyla nakil listelerini okuyormuş. Önce utanıyor, sonra öfkeleniyor, sonra uzun bir dakika boyunca koluna yüzünü gömüp ağlıyor. Birlikte dönüyorsunuz.',
        },
        effect: { stats: { energy: -14, morale: 8 }, moveTo: 'hospital', rel: { kai: 15 }, trust: { kai: 10 }, helped: ['kai'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'A ceiling panel gives way in the flooded east wing and catches your shoulder. You find Kai at last on the stairwell, but you are the one limping home, his arm under yours. He keeps saying sorry. Your shoulder will remind you of this for days.',
            tr: 'Su basmış doğu kanadında bir tavan paneli çöküp omzuna çarpıyor. Sonunda Kai’yi merdiven boşluğunda buluyorsun ama eve topallayarak dönen sensin; onun kolu senin koltuğunun altında. Durmadan özür diliyor. Omzun sana bunu günlerce hatırlatacak.',
          },
          effect: { stats: { energy: -14, health: -12, morale: 3 }, moveTo: 'hospital', rel: { kai: 18 }, trust: { kai: 10 }, helped: ['kai'] },
        },
        tags: ['help', 'risky', 'explore'],
      },
      {
        id: 'follow_arrows',
        text: { en: 'Follow his chalk arrows into the east wing by torchlight', tr: 'Fener ışığında tebeşir oklarını doğu kanadına kadar takip et' },
        outcome: {
          en: 'You know his habit: a small arrow on every corner he turns. Your torch finds them one after another, down to a stairwell where he sits with a twisted ankle. Beside him, a transfer sheet with his mother’s surname circled twice. “She was here,” he whispers. “She was alive.”',
          tr: 'Onun alışkanlığını biliyorsun: döndüğü her köşeye küçük bir ok. Fenerin onları birbiri ardına buluyor, ta ki bileği burkulmuş halde oturduğu bir merdiven boşluğuna kadar. Yanında, annesinin soyadının iki kez daire içine alındığı bir nakil listesi. “Buradaymış,” diye fısıldıyor. “Yaşıyormuş.”',
        },
        effect: {
          stats: { energy: -10, morale: 12 }, moveTo: 'hospital', rel: { kai: 20 }, trust: { kai: 15 }, helped: ['kai'],
          setFlags: ['main_missing_family_lead'],
          learn: { en: 'Kai’s mother was alive at St. Avel and was transferred elsewhere.', tr: 'Kai’nin annesi St. Avel’de hayattaymış ve başka bir yere nakledilmiş.' },
        },
        visibleIf: { flags: ['kai_companion'], charStates: { kai: ['companion'] } },
        requires: { items: ['flashlight'] },
        tags: ['help', 'goal'],
      },
      {
        id: 'camp_runners',
        text: { en: 'Ask Lantern Camp’s runners to search with you', tr: 'Fener Kampı’nın ulaklarından seninle aramalarını iste' },
        outcome: {
          en: 'Marta sends three teenagers with whistles and a hand-drawn grid of the district. By late afternoon one of them comes back with Kai in tow, sheepish and hungry. Marta notes the hours spent in her ledger without comment, which is her way of saying it mattered.',
          tr: 'Marta düdüklü üç genci ve mahallenin elle çizilmiş bir planını yolluyor. Öğleden sonra gençlerden biri peşinde mahcup ve aç bir Kai’yle dönüyor. Marta harcanan saatleri yorum yapmadan defterine yazıyor; bu, onun bunun önemli olduğunu söyleme biçimi.',
        },
        effect: { stats: { energy: -4, morale: 6 }, rel: { kai: 10, marta: 5 }, helped: ['kai'] },
        requires: { flags: ['camp_member'], notFlags: ['camp_banned'] },
        tags: ['help', 'trust'],
      },
      {
        id: 'let_go',
        text: { en: 'You cannot search the whole city. Let others look.', tr: 'Bütün şehri arayamazsın. Bırak başkaları baksın.' },
        outcome: {
          en: 'You rub out nothing and add nothing to the chalk. Two days later you hear he turned up at the camp gate, thin and silent. He does not come looking for you. The photograph stays taped to the stairwell wall until the rain takes it.',
          tr: 'Tebeşirden hiçbir şey silmiyor, hiçbir şey eklemiyorsun. İki gün sonra kamp kapısında zayıflamış ve suskun halde ortaya çıktığını duyuyorsun. Seni aramaya gelmiyor. Fotoğraf, yağmur onu alana dek merdiven duvarında bantlı kalıyor.',
        },
        effect: { stats: { morale: -8 }, rel: { kai: -12 }, clearFlags: ['kai_companion'], charState: { kai: 'met' } },
        tags: ['independent'],
      },
    ],
  },
];
