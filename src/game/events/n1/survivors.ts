import type { GameEvent } from '../../models/types';

/** N1 survivor encounters, part 1. */
export const N1_SURVIVORS: GameEvent[] = [
  {
    id: 'sv_stranded',
    category: 'survivor',
    title: { en: 'Stranded on the Overpass', tr: 'Üst Geçitte Mahsur' },
    text: {
      en: 'Where the ring road crosses Calder Avenue, a section of the overpass has dropped a metre, leaving a jagged step of concrete and rebar. On the upper side, a man in a courier’s jacket sits with one leg stretched out, his ankle swollen fat over his trainer. “Bram,” he calls down. “Delivery routes. I was trying to get to my sister’s.” He has been up there since yesterday. The only stairs are a kilometre back the way he came, and he cannot walk.',
      tr: 'Çevre yolunun Calder Bulvarı’nı kestiği yerde üst geçidin bir bölümü bir metre çökmüş, geride beton ve inşaat demirinden tırtıklı bir basamak bırakmış. Üst tarafta kurye ceketli bir adam bir bacağını uzatmış oturuyor; bileği spor ayakkabısının üstüne taşacak kadar şişmiş. “Bram,” diye sesleniyor. “Dağıtım hatları. Kız kardeşime gitmeye çalışıyordum.” Dünden beri orada. Tek merdiven, geldiği yönde bir kilometre geride ve yürüyemiyor.',
    },
    scene: 'highway_overpass',
    chapters: [1, 2], minDay: 2, maxDay: 10, weight: 2,
    choices: [
      {
        id: 'rope_rescue',
        text: { en: 'Anchor your rope and lower him down carefully', tr: 'Halatını sabitle ve onu dikkatle aşağı indir' },
        outcome: {
          en: 'You loop the rope around a lamp post and talk him down the gap, taking his weight on your shoulders at the bottom. He swears, laughs, and swears again. At the corner he squeezes your hand. “I owe you. I don’t forget a delivery address.”',
          tr: 'Halatı bir sokak lambasına dolayıp onu konuşarak boşluktan aşağı indiriyor, en altta ağırlığını omuzlarına alıyorsun. Küfrediyor, gülüyor, bir daha küfrediyor. Köşede elini sıkıyor. “Sana borçluyum. Ben bir teslimat adresini asla unutmam.”',
        },
        effect: { stats: { energy: -10, morale: 12 }, setFlags: ['sv_stranded_helped'], schedule: [{ eventId: 'dl_stranded_return', inDays: 5 }] },
        requires: { items: ['rope'] },
        tags: ['help'],
      },
      {
        id: 'climb_up',
        text: { en: 'Climb the broken edge and help him across', tr: 'Kırık kenara tırman ve karşıya geçmesine yardım et' },
        outcome: {
          en: 'You scramble up the rebar, wedge yourself into the gap and let him slide down your back like a sack of flour. It is ugly and slow and it works. He leans on you all the way to his sister’s street, promising to repay you.',
          tr: 'İnşaat demirlerine tırmanıp kendini boşluğa sıkıştırıyor ve onun bir un çuvalı gibi sırtından aşağı kaymasına izin veriyorsun. Çirkin ve yavaş ama işe yarıyor. Kız kardeşinin sokağına kadar sana yaslanıyor, borcunu ödeyeceğine söz veriyor.',
        },
        effect: { stats: { energy: -14, morale: 10 }, setFlags: ['sv_stranded_helped'], schedule: [{ eventId: 'dl_stranded_return', inDays: 6 }] },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'Halfway down the rebar shifts and you both fall the last metre onto the asphalt. Nothing breaks, but your hip and his pride are badly bruised. He limps off alone, muttering thanks without looking at you. You are not sure you helped at all.',
            tr: 'Yarı yolda inşaat demiri kayıyor ve son metreyi ikiniz birlikte asfalta düşerek iniyorsunuz. Bir şey kırılmıyor ama kalçan ve onun gururu fena berelenmiş. Sana bakmadan teşekkür mırıldanıp tek başına topallayarak uzaklaşıyor. Yardım edip etmediğinden emin değilsin.',
          },
          effect: { stats: { energy: -14, health: -12, morale: -5 } },
        },
        tags: ['help', 'risky'],
      },
      {
        id: 'toss_water',
        text: { en: 'Throw him water and point toward the stairs', tr: 'Ona su at ve merdivenleri göster' },
        outcome: {
          en: 'You lob your water up to him and shout directions to the stairs a kilometre back. He catches it, drinks half in one go and raises it to you like a toast. You will never know if he made it. You walk on lighter, and thirstier.',
          tr: 'Suyunu ona fırlatıp bir kilometre gerideki merdivenlerin yolunu bağırarak tarif ediyorsun. Yakalıyor, yarısını bir dikişte içiyor ve kadeh kaldırır gibi sana doğru kaldırıyor. Başarıp başaramadığını hiç öğrenemeyeceksin. Daha hafif ve daha susuz yürümeye devam ediyorsun.',
        },
        effect: { stats: { water: -10, morale: 4 } },
        tags: ['help', 'safe'],
      },
    ],
  },
  {
    id: 'sv_wren',
    category: 'survivor',
    title: { en: 'The Woman in the Alley', tr: 'Ara Sokaktaki Kadın' },
    text: {
      en: 'Behind the laundrette, under a dripping fire escape, a woman sits against the bins with her leg wrapped in a soaked scarf. Her rucksack is old army canvas; a route is drawn in biro along the inside of her forearm, from the eastern highway to the sea. “Glass,” she says, before you can ask. “Climbing a fence I shouldn’t have.” She does not ask for anything. Her name, she says, is Wren. The scarf is dark red and getting darker.',
      tr: 'Çamaşırhanenin arkasında, damlayan bir yangın merdiveninin altında bir kadın çöp kutularına yaslanmış oturuyor; bacağı sırılsıklam bir atkıyla sarılı. Sırt çantası eski bir ordu kanvası; ön kolunun iç yüzüne tükenmez kalemle doğu otoyolundan denize uzanan bir rota çizilmiş. Sen sormadan “Cam,” diyor. “Tırmanmamam gereken bir çite tırmanırken.” Hiçbir şey istemiyor. Adının Wren olduğunu söylüyor. Atkı koyu kırmızı ve giderek koyulaşıyor.',
    },
    scene: 'rain_alley',
    chapters: [1, 2], minDay: 3, maxDay: 10, weight: 2.5,
    characters: ['wren'],
    followUps: ['dl_wren_return'],
    choices: [
      {
        id: 'first_aid',
        text: { en: 'Open your first-aid kit and treat the wound properly', tr: 'İlk yardım çantanı aç ve yarayı düzgünce tedavi et' },
        outcome: {
          en: 'You clean the cut, close it with the strips from the kit and wrap it firmly. Wren watches your hands the whole time, as if memorising them. “Most people walk past,” she says. When she stands, she can bear weight. She thanks you once, and means it.',
          tr: 'Kesiği temizliyor, çantadaki bantlarla kapatıp sıkıca sarıyorsun. Wren bütün bu süre ellerini ezberliyormuş gibi izliyor. “Çoğu insan yanından geçip gider,” diyor. Ayağa kalktığında ağırlığını verebiliyor. Sana bir kez teşekkür ediyor ve gerçekten kastediyor.',
        },
        effect: {
          removeItems: { firstAid: 1 }, stats: { morale: 10 }, setFlags: ['wren_saved'], helped: ['wren'],
          rel: { wren: 20 }, trust: { wren: 15 }, schedule: [{ eventId: 'dl_wren_return', inDays: 6 }],
        },
        requires: { items: ['firstAid'] },
        tags: ['help'],
      },
      {
        id: 'bandage',
        text: { en: 'Bind the cut tightly with your bandage', tr: 'Kesiği sargı bezinle sıkıca bağla' },
        outcome: {
          en: 'It is not neat, but the bleeding slows and stops. Wren tests the leg, winces, and nods. She offers you a sip from a dented flask that turns out to be cold tea. “I’ll be gone tomorrow,” she says. “But I’ll remember the alley.”',
          tr: 'Düzgün değil ama kanama yavaşlayıp duruyor. Wren bacağını deniyor, yüzünü buruşturuyor ve başını sallıyor. Sana ezik bir mataradan bir yudum uzatıyor; soğuk çay çıkıyor. “Yarın gitmiş olurum,” diyor. “Ama bu sokağı unutmam.”',
        },
        effect: {
          removeItems: { bandage: 1 }, stats: { morale: 6 }, setFlags: ['wren_saved'], helped: ['wren'],
          rel: { wren: 12 }, trust: { wren: 8 }, schedule: [{ eventId: 'dl_wren_return', inDays: 6 }],
        },
        requires: { items: ['bandage'] },
        tags: ['help'],
      },
      {
        id: 'carry_to_nadia',
        text: { en: 'Half-carry her to the clinic at Linden Pharmacy', tr: 'Onu Ihlamur Eczanesi’ndeki revire yarı taşıyarak götür' },
        outcome: {
          en: 'It is a long, swaying walk with her arm over your neck. At the pharmacy a broad woman with grey hair and reading glasses takes one look and points to a chair. “Nadia,” she says. “Sit. You too, you look worse than she does.” Wren is stitched by dusk.',
          tr: 'Kolu boynunda, sallanarak yürünen uzun bir yol. Eczanede kır saçlı, okuma gözlüklü iri yarı bir kadın bir kez bakıyor ve bir sandalyeyi gösteriyor. “Nadia,” diyor. “Otur. Sen de otur, ondan beter görünüyorsun.” Akşam olmadan Wren’in yarası dikilmiş.',
        },
        effect: {
          stats: { energy: -14, morale: 8 }, setFlags: ['wren_saved'], helped: ['wren'], discover: ['pharmacy'],
          rel: { wren: 15, nadia: 6 }, trust: { wren: 10 }, schedule: [{ eventId: 'dl_wren_return', inDays: 7 }],
        },
        tags: ['help'],
      },
      {
        id: 'walk_on',
        text: { en: 'Wish her luck and keep walking', tr: 'Ona şans dile ve yürümeye devam et' },
        outcome: {
          en: 'She nods as if this is what she expected from the world. You hear her start to tear the scarf into strips as you turn the corner. The sound follows you all the way home, and for a long time after that.',
          tr: 'Dünyadan zaten bunu bekliyormuş gibi başını sallıyor. Köşeyi dönerken atkıyı şeritlere yırtmaya başladığını duyuyorsun. O ses eve kadar, ve ondan sonra da uzun süre peşini bırakmıyor.',
        },
        effect: { stats: { morale: -8 }, setFlags: ['wren_ignored'], rel: { wren: -15 }, schedule: [{ eventId: 'dl_wren_return', inDays: 8 }] },
        tags: ['selfish'],
      },
    ],
  },
  {
    id: 'sv_novaks',
    category: 'survivor',
    title: { en: 'A Family at the Door', tr: 'Kapıdaki Aile' },
    text: {
      en: 'It is nearly dark when they knock: a young woman with a toddler on her hip, a girl of seven holding her coat, and an old man leaning on a walking stick wrapped in tape. “Ana Novak,” the woman says. “This is my father, Emil. Our building burned. We only need one night somewhere with a door.” Emil apologises for the hour. The little girl is staring past you at the dim light inside, at the blanket on your chair, at the tin on the counter.',
      tr: 'Kapıyı çaldıklarında hava neredeyse kararmış: kucağında bir bebekle genç bir kadın, paltosunun eteğine tutunan yedi yaşında bir kız ve bantla sarılmış bir bastona dayanan yaşlı bir adam. “Ana Novak,” diyor kadın. “Bu babam, Emil. Binamız yandı. Sadece kapısı olan bir yerde bir gece istiyoruz.” Emil saatin geç olduğu için özür diliyor. Küçük kız senin arkandan içerideki loş ışığa, sandalyendeki battaniyeye, tezgâhtaki konserveye bakıyor.',
    },
    scene: 'street_residential',
    chapters: [1, 2, 3], minDay: 4, maxDay: 14, weight: 2.5,
    characters: ['novaks'],
    conditions: { notFlags: ['novaks_sheltered', 'novaks_turned_away'] },
    followUps: ['dl_novaks_gratitude'],
    choices: [
      {
        id: 'take_them_in',
        text: { en: 'Let them in and share what you have', tr: 'Onları içeri al ve neyin varsa paylaş' },
        outcome: {
          en: 'The flat is suddenly full: wet coats on every chair, a toddler asleep on your bed, Emil telling the girl a story in a low voice. Your supplies drop alarmingly. But when Ana says “thank you” at midnight, she says it like a prayer, and you sleep well.',
          tr: 'Daire birden doluyor: her sandalyede ıslak paltolar, yatağında uyuyan bir bebek, kıza alçak sesle masal anlatan Emil. Erzakın ürkütücü bir hızla azalıyor. Ama Ana gece yarısı “teşekkür ederim” dediğinde bunu bir dua gibi söylüyor ve sen iyi uyuyorsun.',
        },
        effect: {
          stats: { food: -12, water: -10, morale: 12 }, shelter: { comfort: -6 }, setFlags: ['novaks_sheltered'], helped: ['novaks'],
          rel: { novaks: 25 }, trust: { novaks: 15 }, charState: { novaks: 'ally' }, schedule: [{ eventId: 'dl_novaks_gratitude', inDays: 6 }],
        },
        tags: ['help'],
      },
      {
        id: 'school_gym',
        text: { en: 'Walk them to the school gym you secured', tr: 'Onları sağlamlaştırdığın okul spor salonuna götür' },
        outcome: {
          en: 'You lead them through dark streets to Northbridge School and show Emil how the chained doors work. The children run in circles on the gym mats until they drop. Ana presses your hands. “A whole building,” she says. “For us.” Your own cupboards stay full.',
          tr: 'Onları karanlık sokaklardan Northbridge Okulu’na götürüp Emil’e zincirli kapıların nasıl çalıştığını gösteriyorsun. Çocuklar yorgunluktan düşene kadar minderlerin üstünde daireler çizerek koşuyor. Ana ellerini sıkıyor. “Koca bir bina,” diyor. “Bizim için.” Senin dolapların dolu kalıyor.',
        },
        effect: {
          stats: { energy: -10, food: -4, morale: 10 }, setFlags: ['novaks_sheltered'], helped: ['novaks'], moveTo: 'school',
          rel: { novaks: 20 }, trust: { novaks: 12 }, charState: { novaks: 'ally' }, schedule: [{ eventId: 'dl_novaks_gratitude', inDays: 6 }],
        },
        requires: { flags: ['shelter_unlocked_school'] },
        tags: ['help'],
      },
      {
        id: 'food_directions',
        text: { en: 'Give them a tin and directions to Lantern Camp', tr: 'Onlara bir konserve ver ve Fener Kampı’nın yolunu tarif et' },
        outcome: {
          en: 'You press a tin into Emil’s hands and draw the way to the camp on the back of an envelope. Ana thanks you with the politeness of someone hiding disappointment. The door closes. You stand behind it for a while, listening to their footsteps fade down the stairs.',
          tr: 'Emil’in ellerine bir konserve tutuşturup kampın yolunu bir zarfın arkasına çiziyorsun. Ana hayal kırıklığını saklayan birinin nezaketiyle teşekkür ediyor. Kapı kapanıyor. Bir süre arkasında durup ayak seslerinin merdivenlerde kayboluşunu dinliyorsun.',
        },
        effect: { removeItems: { cannedFood: 1 }, stats: { morale: -2 }, helped: ['novaks'], rel: { novaks: 8 }, discover: ['camp'], setFlags: ['novaks_turned_away', 'sv_novaks_fed'] },
        requires: { items: ['cannedFood'] },
        tags: ['help', 'safe'],
      },
      {
        id: 'turn_away',
        text: { en: 'Tell them you have nothing to spare', tr: 'Ayırabileceğin hiçbir şey olmadığını söyle' },
        outcome: {
          en: 'Ana nods quickly, as if she has heard it many times tonight. Emil touches his cap. The girl looks at the tin on the counter one last time before her mother turns her gently away. Your supplies are untouched. The flat feels colder than before.',
          tr: 'Ana, bu gece bunu defalarca duymuş gibi hızla başını sallıyor. Emil şapkasına dokunuyor. Annesi onu nazikçe çevirmeden önce kız tezgâhtaki konserveye son bir kez bakıyor. Erzakına dokunulmadı. Daire eskisinden daha soğuk geliyor.',
        },
        effect: { stats: { morale: -10 }, setFlags: ['novaks_turned_away'], rel: { novaks: -20 } },
        tags: ['selfish'],
      },
    ],
  },
];
