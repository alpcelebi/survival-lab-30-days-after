import type { GameEvent } from '../../models/types';

/** Exploration events, chapters 3–5. Written by Agent 01-B. */
export const EXPLORATION: GameEvent[] = [
  {
    id: 'ex_hospital_deep', category: 'exploration', chapters: [3, 4, 5], minDay: 12, maxDay: 28, weight: 1.1,
    scene: 'hospital_reception', location: 'hospital',
    title: { en: 'Deeper into St. Brann’s', tr: 'St. Brann’ın Derinliklerinde' },
    text: {
      en: 'You have walked past St. Brann’s Hospital a dozen times. Today you go further than the reception desk. Wheelchairs are lined up in the corridor as if waiting for patients who left in a hurry. Paper wristbands litter the floor. Somewhere above you a door bangs in the wind, slow and regular. A sign points down a dark stairwell to the stores, another up toward the wards, where the windows still have their blinds drawn against a sun nobody manages anymore.',
      tr: 'St. Brann Hastanesi’nin önünden belki on kez geçtin. Bugün kayıt masasından daha ileri gidiyorsun. Tekerlekli sandalyeler koridorda, aceleyle ayrılan hastaları bekliyormuş gibi sıralanmış. Yerde kâğıt bileklikler. Yukarıda bir yerde rüzgârın vurduğu bir kapı yavaş ve düzenli çarpıyor. Bir tabela karanlık bir merdivenden depolara iniyor, bir diğeri artık kimsenin yönetmediği bir güneşe karşı perdeleri hâlâ çekili koğuşlara çıkıyor.',
    },
    choices: [
      {
        id: 'stores', tags: ['explore'], requires: { items: ['flashlight'] },
        text: { en: 'Take your torch down to the basement stores', tr: 'Fenerinle bodrumdaki depolara in' },
        outcome: { en: 'The torch beam finds a cage of medical supplies that the looters missed because they never brought a light. You fill your pockets with dressings and a sealed kit, and climb back up feeling almost rich.', tr: 'Fenerin ışığı, yağmacıların hiç ışık getirmedikleri için gözden kaçırdığı tıbbi malzeme kafesini buluyor. Ceplerini sargılarla ve mühürlü bir çantayla dolduruyor, kendini neredeyse zengin hissederek yukarı çıkıyorsun.' },
        effect: { stats: { energy: -10 }, addItems: { firstAid: 1, bandage: 2 } },
      },
      {
        id: 'wards', tags: ['explore', 'risky'],
        text: { en: 'Climb to the wards and search the nurses’ stations', tr: 'Koğuşlara çık ve hemşire odalarını ara' },
        outcome: { en: 'The wards are eerie but untouched. In a nurses’ station you find painkillers, a bottle of water and a radio someone left switched off to save the batteries. You save them too.', tr: 'Koğuşlar ürkütücü ama dokunulmamış. Bir hemşire odasında ağrı kesici, bir şişe su ve pilleri korumak için kapalı bırakılmış bir radyo buluyorsun. Sen de pilleri koruyorsun.' },
        effect: { stats: { energy: -12 }, addItems: { painkillers: 1, waterBottle: 1, batteries: 2 } },
        risk: { failChance: 0.3,
          outcome: { en: 'A ceiling panel gives way as you pass under it, and plaster and wiring come down on your shoulder. You leave with a ringing head and nothing in your hands.', tr: 'Altından geçerken bir tavan paneli çöküyor; alçı ve kablolar omzuna iniyor. Başın çınlayarak ve elin boş çıkıyorsun.' },
          effect: { stats: { energy: -12, health: -12 } } },
      },
      {
        id: 'reception', tags: ['safe'],
        text: { en: 'Stay near the entrance and check the waiting rooms', tr: 'Girişe yakın kal ve bekleme salonlarını yokla' },
        outcome: { en: 'You find a vending machine someone already opened, and in its back corner two energy bars nobody could reach. Not much, but you are out before the light starts to fade.', tr: 'Birinin çoktan açtığı bir otomat buluyorsun; arka köşesinde kimsenin uzanamadığı iki enerji barı. Fazla değil ama ışık azalmadan, tek parça hâlinde dışarıdasın; bu şehirde bu da bir kazanç.' },
        effect: { stats: { energy: -5 }, addItems: { energyBar: 2 } },
      },
    ],
  },
  {
    id: 'ex_warehouse', category: 'exploration', chapters: [3, 4, 5], minDay: 12, maxDay: 28, weight: 1,
    scene: 'industrial_yard', location: 'industrial',
    title: { en: 'The Locked Warehouse', tr: 'Kilitli Depo' },
    text: {
      en: 'A logistics warehouse in the canal district still has its roller doors down and padlocked, which means one of two things: it is empty, or nobody has managed to get in. Through a gap you glimpse pallets wrapped in plastic. The roof has a row of skylights, one of them cracked. A loading bay at the back has a shutter bent upward at one corner, just wide enough for someone thin and stubborn. The yard around it is quiet, almost too quiet.',
      tr: 'Kanal bölgesindeki bir lojistik deposunun kepenkleri hâlâ inik ve asma kilitli; bu iki anlama gelir: ya boştur ya da kimse içeri girmeyi başaramamıştır. Bir aralıktan streçlenmiş paletler görüyorsun. Çatıda bir sıra tavan penceresi var, biri çatlak. Arkadaki yükleme rampasının kepengi bir köşeden yukarı bükülmüş; ince ve inatçı biri için yeterince geniş. Etraftaki avlu sessiz, neredeyse fazla sessiz.',
    },
    choices: [
      {
        id: 'skylight', tags: ['explore'], requires: { items: ['rope'] },
        text: { en: 'Anchor your rope and drop through the skylight', tr: 'Halatını bağla ve tavan penceresinden aşağı in' },
        outcome: { en: 'You lower yourself into a cathedral of shelving. Most pallets hold office chairs, but one is canned soup and another is bottled water. You haul up what you can carry and leave the rope knotted for the next person.', tr: 'Rafların oluşturduğu bir katedrale iniyorsun. Paletlerin çoğunda ofis sandalyesi var ama biri konserve çorba, diğeri şişe su. Taşıyabildiğin kadarını yukarı çekiyor, halatı bir sonraki kişi için bağlı bırakıyorsun.' },
        effect: { stats: { energy: -12 }, removeItems: { rope: 1 }, addItems: { cannedFood: 3, waterBottle: 2 } },
      },
      {
        id: 'bay', tags: ['explore', 'risky'],
        text: { en: 'Squeeze under the bent loading bay shutter', tr: 'Bükülmüş yükleme kepenginin altından sıkış' },
        outcome: { en: 'Metal scrapes your back and then you are inside. Near the bay you find a crate of energy bars and a roll of tape. You do not push your luck deeper into the dark.', tr: 'Metal sırtını sıyırıyor ve sonra içeridesin. Rampanın yanında bir kasa enerji barı ve bir rulo bant buluyorsun. Şansını karanlığın derinliklerinde zorlamıyorsun.' },
        effect: { stats: { energy: -10 }, addItems: { energyBar: 3, repairKit: 1 } },
        risk: { failChance: 0.35,
          outcome: { en: 'Halfway through, the shutter drops an inch and pins your coat. It takes long, frightening minutes to wriggle free, and you tear your arm doing it. You leave with nothing.', tr: 'Yarı yoldayken kepenk bir parmak iniyor ve ceketini sıkıştırıyor. Kurtulman uzun, korkutucu dakikalar alıyor ve bu sırada kolunu yırtıyorsun. Elin boş ayrılıyorsun.' },
          effect: { stats: { energy: -12, health: -10, morale: -4 } } },
      },
      {
        id: 'yard', tags: ['safe'],
        text: { en: 'Pick through the yard and the guard hut', tr: 'Avluyu ve bekçi kulübesini didikle' },
        outcome: { en: 'The guard hut has a kettle, a half-full jar of instant coffee and a dusty bottle of water. You sit for a moment in the guard’s chair and imagine a boring shift, which is a luxury now.', tr: 'Bekçi kulübesinde bir su ısıtıcı, yarısı dolu bir kavanoz hazır kahve ve tozlu bir şişe su var. Bekçinin sandalyesinde bir an oturup sıkıcı bir vardiya hayal ediyorsun; artık bu bile bir lüks.' },
        effect: { stats: { energy: -4, morale: 3 }, addItems: { waterBottle: 1 } },
      },
    ],
  },
  {
    id: 'ex_church', category: 'exploration', chapters: [3, 4, 5], minDay: 12, maxDay: 29, weight: 1,
    scene: 'ruined_church',
    title: { en: 'The Church of Names', tr: 'İsimler Kilisesi' },
    text: {
      en: 'St. Aldric’s lost half its roof in the first storm after the Silence. Now its walls are covered in names. People have written in chalk and marker and lipstick: who they are looking for, where they went, “Mum, we’re at the school.” Candles burn in the side chapel, which means someone tends them. Below the altar, a crypt door stands ajar. The air inside is cold and smells of stone and old wax.',
      tr: 'St. Aldric Kilisesi, Sessizlik’ten sonraki ilk fırtınada çatısının yarısını kaybetti. Şimdi duvarları isimlerle kaplı. İnsanlar tebeşirle, keçeli kalemle, rujla yazmış: kimi aradıklarını, nereye gittiklerini, “Anne, okuldayız.” Yan şapelde mumlar yanıyor, demek ki birileri onlarla ilgileniyor. Sunağın altında bir mahzen kapısı aralık duruyor. İçerideki hava soğuk; taş ve eski mum kokuyor.',
    },
    choices: [
      {
        id: 'write', tags: ['help', 'safe'],
        text: { en: 'Leave your name, and some food for the candle-keeper', tr: 'Adını yaz ve mumlara bakan kişiye biraz yiyecek bırak' },
        outcome: { en: 'You write your name under the others and leave a tin by the candles. It feels foolish and then it does not. When you turn to go, the wall looks less like a list of the lost and more like a map of people still trying.', tr: 'Adını diğerlerinin altına yazıyor, mumların yanına bir konserve bırakıyorsun. Önce saçma geliyor, sonra gelmiyor. Çıkmak için döndüğünde duvar kayıpların listesinden çok, hâlâ çabalayan insanların haritasına benziyor.' },
        effect: { stats: { morale: 10 }, removeItems: { cannedFood: 1 } },
      },
      {
        id: 'crypt', tags: ['explore', 'risky'],
        text: { en: 'Go down into the crypt', tr: 'Mahzene in' },
        outcome: { en: 'Someone used the crypt as a store and never came back. Behind a stack of hymn books you find a canvas bag: a brass compass, a pair of batteries and a note saying “for whoever needs north.”', tr: 'Biri mahzeni depo olarak kullanmış ve hiç dönmemiş. Bir yığın ilahi kitabının arkasında kanvas bir çanta buluyorsun: pirinç bir pusula, bir çift pil ve “kuzeye ihtiyacı olan kim ise” yazan bir not.' },
        effect: { stats: { energy: -10 }, addItems: { compass: 1, batteries: 2 } },
        risk: { failChance: 0.3,
          outcome: { en: 'The crypt steps are slick with damp and you fall the last few, hard. In the dark you find nothing but cold, and you limp back up into the grey light.', tr: 'Mahzen basamakları nemden kaygan; son birkaçından sertçe düşüyorsun. Karanlıkta soğuktan başka hiçbir şey bulamıyor, aksayarak gri ışığa geri çıkıyorsun.' },
          effect: { stats: { energy: -10, health: -10 } } },
      },
      {
        id: 'rest', tags: ['rest'],
        text: { en: 'Sit in the side chapel and rest awhile', tr: 'Yan şapelde otur ve biraz dinlen' },
        outcome: { en: 'The candlelight is warm and the silence here is a different kind of silence: chosen, not imposed. You close your eyes for an hour and wake feeling more like yourself.', tr: 'Mum ışığı sıcak ve buradaki sessizlik başka türlü bir sessizlik: dayatılmış değil, seçilmiş. Bir saatliğine gözlerini kapatıyor ve kendine daha çok benzeyerek uyanıyorsun.' },
        effect: { stats: { energy: 10, morale: 4 } },
      },
    ],
  },
  {
    id: 'ex_canal_lock', category: 'exploration', chapters: [3, 4, 5], minDay: 13, maxDay: 27, weight: 1,
    scene: 'canal_lock', location: 'riverside',
    title: { en: 'The Canal Lock', tr: 'Kanal Savağı' },
    text: {
      en: 'Where the canal meets the Merrow River, the old lock gates hold back a wall of brown water. The lock-keeper’s hut sits on the far side, its window unbroken and its door shut. Marine radios used to hang in huts like that, the kind with crystal modules. Between you and it there is only the narrow walkway on top of the gate, slick with moss, and the roar of water underneath. Downstream, the river path bends toward the harbour.',
      tr: 'Kanalın Merrow Nehri’yle buluştuğu yerde eski savak kapakları kahverengi bir su duvarını tutuyor. Savak bekçisinin kulübesi karşı yakada; camı kırılmamış, kapısı kapalı. Eskiden böyle kulübelerde kristal modüllü deniz telsizleri asılı dururdu. Seninle kulübe arasında yalnızca kapağın üstündeki yosunlu, dar yürüme yolu ve altındaki suyun gürültüsü var. Aşağıda nehir yolu limana doğru kıvrılıyor.',
    },
    choices: [
      {
        id: 'roped', tags: ['explore', 'goal'], requires: { items: ['rope'] },
        text: { en: 'Rope yourself to the rail and cross the gate', tr: 'Kendini korkuluğa halatla bağla ve kapağı geç' },
        outcome: { en: 'Step by step, clipped to the rail, you reach the hut. The marine radio is there, dead, but its transmitter module is intact in its housing. You wrap it in your scarf like something alive.', tr: 'Korkuluğa bağlı, adım adım kulübeye varıyorsun. Deniz telsizi orada; ölü ama verici modülü yuvasında sağlam. Onu canlı bir şeymiş gibi atkına sarıyorsun.' },
        effect: { stats: { energy: -12 }, addItems: { radioPart: 1 }, learn: { en: 'A marine radio module from the canal lock could fit Ozan’s transmitter.', tr: 'Kanal savağından alınan deniz telsizi modülü Ozan’ın vericisine uyabilir.' } },
      },
      {
        id: 'free', tags: ['explore', 'risky'],
        text: { en: 'Cross the slick walkway without a line', tr: 'Kaygan yolu bağsız geç' },
        outcome: { en: 'You cross with your arms out and your heart in your throat. In the hut, the marine radio’s module is intact. The return trip is somehow worse, but you make it.', tr: 'Kollarını açarak, kalbin ağzında karşıya geçiyorsun. Kulübede deniz telsizinin modülü sağlam. Dönüş yolu nedense daha kötü, suyun gürültüsü kulaklarını dolduruyor, ama başarıyorsun.' },
        effect: { stats: { energy: -14, morale: 4 }, addItems: { radioPart: 1 }, learn: { en: 'A marine radio module from the canal lock could fit Ozan’s transmitter.', tr: 'Kanal savağından alınan deniz telsizi modülü Ozan’ın vericisine uyabilir.' } },
        risk: { failChance: 0.45,
          outcome: { en: 'Your foot skids on the moss and you go into the water on the calm side of the gate. It is shallow enough to save you and cold enough to hurt. You crawl out on the near bank, shaking.', tr: 'Ayağın yosunda kayıyor ve kapağın durgun tarafındaki suya düşüyorsun. Seni kurtaracak kadar sığ, canını yakacak kadar soğuk. Titreyerek yakın kıyıya sürünüyorsun.' },
          effect: { stats: { energy: -18, health: -14, morale: -6 } } },
      },
      {
        id: 'towpath', tags: ['safe', 'explore'],
        text: { en: 'Follow the towpath downstream instead', tr: 'Bunun yerine çekme yolunu izleyerek akıntı yönüne yürü' },
        outcome: { en: 'The towpath runs along the river toward the harbour cranes. You fill a bottle at a clean outflow and see, far off, fresh white paint on the harbour fence. Somebody is getting that place ready.', tr: 'Çekme yolu nehir boyunca liman vinçlerine doğru uzanıyor. Temiz bir çıkış ağzından bir şişe dolduruyorsun ve uzakta, liman çitinde taze beyaz boya görüyorsun. Birileri orayı hazırlıyor.' },
        effect: { stats: { energy: -8 }, addItems: { waterBottle: 1 }, discover: ['evacZone'] },
      },
    ],
  },
  {
    id: 'ex_overpass', category: 'exploration', chapters: [3, 4, 5], minDay: 13, maxDay: 28, weight: 1,
    scene: 'highway_overpass',
    title: { en: 'The Overpass Lookout', tr: 'Üst Geçitten Gözetleme' },
    text: {
      en: 'The ring road overpass is a graveyard of cars, doors open, luggage spilled across six lanes. From its highest curve you can see half of Merrow: the camp’s smoke in the west, Signal Hill in the north, the harbour cranes against the grey sea. As evening comes, small lights appear at the harbour, moving in a slow pattern, too regular to be fires. The wind up here is fierce, and the cars might still hold something useful.',
      tr: 'Çevre yolu üst geçidi bir araba mezarlığı; kapılar açık, valizler altı şeride saçılmış. En yüksek kıvrımından Merrow’un yarısını görebiliyorsun: batıda kampın dumanı, kuzeyde Sinyal Tepesi, gri denize karşı liman vinçleri. Akşam olurken limanda küçük ışıklar beliriyor; ateş olamayacak kadar düzenli, yavaş bir örüntüyle hareket ediyorlar. Burada rüzgâr sert ve arabalarda hâlâ işe yarar bir şeyler olabilir.',
    },
    choices: [
      {
        id: 'bearing', tags: ['goal'], requires: { items: ['compass'] },
        text: { en: 'Take compass bearings on the moving lights', tr: 'Hareket eden ışıklara pusulayla kerteriz al' },
        outcome: { en: 'You take three bearings an hour apart and sketch them. The lights circle the same berth: Gate 3, by the shape of the cranes. Those are crews rehearsing a loading. Ships are coming to the harbour.', tr: 'Bir saat arayla üç kerteriz alıp çiziyorsun. Işıklar hep aynı rıhtımın etrafında dönüyor: vinçlerin biçimine bakılırsa 3 numaralı kapı. Bunlar yükleme provası yapan ekipler. Gemiler limana geliyor.' },
        effect: { stats: { energy: -8, morale: 6 }, setFlags: ['true_route'], clearFlags: ['false_route'], discover: ['evacZone'], learn: { en: 'From the overpass you saw crews rehearsing a loading at Harbour Gate 3.', tr: 'Üst geçitten Liman 3 numaralı kapıda yükleme provası yapan ekipleri gördün.' } },
      },
      {
        id: 'cars', tags: ['explore', 'risky'],
        text: { en: 'Search the abandoned cars before dark', tr: 'Hava kararmadan terk edilmiş arabaları ara' },
        outcome: { en: 'Glove boxes, boots, a child’s rucksack. You collect water, a bar of chocolate and a road atlas with the hills north of the city circled in pencil. Someone was planning a trip they never took.', tr: 'Torpidolar, bagajlar, bir çocuğun sırt çantası. Su, bir kalıp çikolata ve şehrin kuzeyindeki tepeleri kurşun kalemle çizilmiş bir yol atlası topluyorsun. Biri hiç çıkamadığı bir yolculuğu planlıyormuş.' },
        effect: { stats: { energy: -10 }, addItems: { waterBottle: 1, energyBar: 1, cityMap: 1 } },
        risk: { failChance: 0.25,
          outcome: { en: 'A car alarm, impossibly, still has power. It screams across the empty road, and you hear voices answer from below. You run, and leave everything you gathered on the asphalt.', tr: 'Bir araba alarmının, inanılmaz biçimde, hâlâ gücü var. Boş yolun üzerinde çığlık atıyor ve aşağıdan cevap veren sesler duyuyorsun. Kaçıyorsun; topladığın her şey asfaltta kalıyor.' },
          effect: { stats: { energy: -14, morale: -6 } } },
      },
      {
        id: 'watch', tags: ['safe'],
        text: { en: 'Just watch the city until the lights go out', tr: 'Işıklar sönene kadar sadece şehri izle' },
        outcome: { en: 'You sit with your back to a bus and watch. The harbour lights move and then stop. You can’t tell what they mean, but for the first time in weeks the city looks like it has a pulse.', tr: 'Sırtını bir otobüse yaslayıp izliyorsun. Liman ışıkları hareket ediyor, sonra duruyor. Ne anlama geldiklerini çözemiyorsun ama haftalardır ilk kez şehrin bir nabzı varmış gibi görünüyor.' },
        effect: { stats: { energy: -4, morale: 6 }, discover: ['evacZone'] },
      },
    ],
  },
  {
    id: 'ex_harbour_fence', category: 'exploration', chapters: [4, 5], minDay: 19, maxDay: 28, weight: 1.2,
    scene: 'harbor_evac', location: 'evacZone',
    title: { en: 'The Harbour Fence', tr: 'Liman Çiti' },
    text: {
      en: 'The harbour is fenced now, new wire on old posts, with numbers painted on the gates in fresh white: 1, 2, 3. Beyond the fence, people in reflective vests move between stacks of crates and a line of portable lights. Nobody announces anything. A single guard paces the outside of Gate 3 with a clipboard and the face of someone who has said “I can’t tell you” a thousand times today.',
      tr: 'Liman artık çitle çevrili; eski direklere yeni tel. Kapılarda taze beyaz boyayla numaralar var: 1, 2, 3. Çitin ardında yansıtıcı yelekli insanlar sandık yığınlarıyla seyyar lambalar arasında gidip geliyor. Kimse bir şey duyurmuyor. 3 numaralı kapının dışında elinde bir yazı altlığı olan tek bir nöbetçi dolaşıyor; yüzü, bugün bin kez “Söyleyemem” demiş birinin yüzü.',
    },
    choices: [
      {
        id: 'pass', tags: ['goal'], requires: { items: ['evacDocument'] },
        text: { en: 'Show the guard your evacuation pass', tr: 'Nöbetçiye tahliye belgeni göster' },
        outcome: { en: 'The guard reads the stamp twice and his shoulders drop a little. “This is real. Day 30, first light, here. Don’t be late and don’t bring more than you can carry.” It is the first official sentence anyone has said to you in a month.', tr: 'Nöbetçi mührü iki kez okuyor ve omuzları biraz gevşiyor. “Bu gerçek. Otuzuncu gün, şafakta, burada. Geç kalma ve taşıyabileceğinden fazlasını getirme.” Bir aydır biri sana ilk kez resmî bir cümle kuruyor.' },
        effect: { stats: { morale: 10, energy: -4 }, setFlags: ['true_route'], clearFlags: ['false_route'], learn: { en: 'A harbour guard confirmed it: evacuation from Gate 3 at first light on Day 30.', tr: 'Bir liman nöbetçisi doğruladı: tahliye otuzuncu gün şafakta 3 numaralı kapıdan.' } },
      },
      {
        id: 'scout', tags: ['explore', 'risky'],
        text: { en: 'Slip along the fence after dark and look closer', tr: 'Karanlık çökünce çit boyunca süzül ve yakından bak' },
        outcome: { en: 'Crouched in the shadow of a container, you read the stencils on the crates: blankets, water, “Boarding — Gate 3 — D30.” Nobody sees you. You walk home in the dark with the date burning in your head.', tr: 'Bir konteynerin gölgesine çömelip sandıklardaki şablon yazıları okuyorsun: battaniye, su, “Biniş — Kapı 3 — G30.” Kimse seni görmüyor. Tarih kafanda yanarak karanlıkta eve yürüyorsun.' },
        effect: { stats: { energy: -12 }, setFlags: ['true_route'], clearFlags: ['false_route'], learn: { en: 'Crates inside the harbour fence are marked “Boarding — Gate 3 — D30”.', tr: 'Liman çitinin içindeki sandıklarda “Biniş — Kapı 3 — G30” yazıyor.' } },
        risk: { failChance: 0.35,
          outcome: { en: 'A light swings toward you and a voice shouts. You run along the wire and tear your hand on it as you go. You saw nothing worth the blood, and now they will be watching the fence.', tr: 'Bir ışık sana doğru dönüyor ve bir ses bağırıyor. Tel boyunca koşarken elini yırtıyorsun. Gördüğün hiçbir şey o kana değmezdi; üstelik artık çiti daha dikkatli izleyecekler.' },
          effect: { stats: { energy: -14, health: -10, morale: -4 } } },
      },
      {
        id: 'ask', tags: ['safe'],
        text: { en: 'Ask the guard politely and wait for an answer', tr: 'Nöbetçiye kibarca sor ve cevap bekle' },
        outcome: { en: '“I can’t tell you,” he says, exactly as you expected. But he glances at the gate number while saying it, and you notice. It isn’t proof. It is a hint, and you file it away.', tr: '“Söyleyemem,” diyor, tam beklediğin gibi. Ama bunu söylerken gözü kapı numarasına kayıyor ve sen bunu fark ediyorsun. Kanıt değil. Bir ipucu; aklının bir köşesine yazıyorsun.' },
        effect: { stats: { energy: -4, morale: 2 }, setFlags: ['ex_harbour_hint'] },
      },
    ],
  },
  {
    id: 'ex_tower_storage', category: 'exploration', chapters: [3, 4, 5], minDay: 12, maxDay: 24, weight: 1,
    scene: 'radio_tower', location: 'radioTower', conditions: { notFlags: ['radio_repaired'] },
    title: { en: 'The Tower Storehouse', tr: 'Kule Deposu' },
    text: {
      en: 'At the foot of the broadcast mast, half hidden by gorse, stands a concrete storehouse you never noticed before. A steel cage door blocks the entrance, padlocked, and beyond it shelves of boxed spares wait in the dark. A ventilation grille near the roof has rusted loose at one corner. The wind on Signal Hill makes the whole mast sing, a low note that you feel in your teeth. Somewhere in those boxes there may be exactly what Ozan needs.',
      tr: 'Yayın direğinin dibinde, karaçalıların yarı yarıya gizlediği, daha önce hiç fark etmediğin beton bir depo duruyor. Girişi asma kilitli çelik bir kafes kapı kapatıyor; ardında, karanlıkta kutulu yedek parçalarla dolu raflar bekliyor. Çatıya yakın bir havalandırma ızgarası bir köşesinden paslanıp gevşemiş. Sinyal Tepesi’ndeki rüzgâr bütün direği şarkı söyletiyor; dişlerinde hissettiğin alçak bir nota. O kutuların birinde tam da Ozan’ın ihtiyaç duyduğu şey olabilir.',
    },
    choices: [
      {
        id: 'cut', tags: ['explore'], requires: { items: ['multitool'] },
        text: { en: 'Work the padlock open with your multitool', tr: 'Asma kilidi çok amaçlı aletinle aç' },
        outcome: { en: 'Twenty patient minutes later the shackle pops. Inside, most boxes hold cables and fuses, but one is labelled in Ozan’s hand: “TX crystal — spare.” Beside it, a pack of batteries.', tr: 'Yirmi sabırlı dakikanın ardından kilit açılıyor. İçerideki kutuların çoğunda kablo ve sigorta var ama biri Ozan’ın el yazısıyla etiketlenmiş: “Verici kristali — yedek.” Yanında bir paket pil.' },
        effect: { stats: { energy: -8 }, addItems: { radioPart: 1, batteries: 2 }, rel: { ozan: 4 } },
      },
      {
        id: 'vent', tags: ['explore', 'risky'],
        text: { en: 'Pry the loose grille and wriggle through', tr: 'Gevşek ızgarayı sök ve içeri kıvrılarak gir' },
        outcome: { en: 'You squeeze through and drop onto a shelf, which holds. In the gloom you find a box marked “TX crystal — spare” and a few loose batteries. Getting out is undignified but quick.', tr: 'Sıkışarak geçiyor ve bir rafın üstüne düşüyorsun; raf dayanıyor. Loş ışıkta “Verici kristali — yedek” yazan bir kutu ve birkaç pil buluyorsun. Çıkmak onursuz ama hızlı.' },
        effect: { stats: { energy: -14 }, addItems: { radioPart: 1, batteries: 1 } },
        risk: { failChance: 0.4,
          outcome: { en: 'The grille tears free and you fall with it, landing hard among the shelves. Your hip throbs. The boxes within reach hold only fuses, and you leave before anything else gives way.', tr: 'Izgara yerinden kopuyor ve onunla birlikte düşüp raflar arasına sertçe iniyorsun. Kalçan zonkluyor. Uzanabildiğin kutularda yalnızca sigorta var; başka bir şey çökmeden çıkıyorsun.' },
          effect: { stats: { energy: -16, health: -12 } } },
      },
      {
        id: 'outside', tags: ['safe'],
        text: { en: 'Search only the lean-to outside the cage', tr: 'Yalnızca kafesin dışındaki sundurmayı ara' },
        outcome: { en: 'Under a tarp you find a coil of rope and a battery someone dropped. You note the locked cage for later and head back down the hill before the wind gets worse.', tr: 'Bir brandanın altında bir kangal halat ve birinin düşürdüğü bir pil buluyorsun. Kilitli kafesi sonrası için aklına yazıyor, rüzgâr kötüleşmeden tepeden iniyorsun.' },
        effect: { stats: { energy: -5 }, addItems: { rope: 1, batteries: 1 } },
      },
    ],
  },
];
