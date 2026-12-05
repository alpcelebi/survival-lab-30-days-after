import type { GameEvent } from '../../models/types';

/** Weather pressure events, chapters 4–5. Written by Agent 01-B. */
export const WEATHER_EVENTS: GameEvent[] = [
  {
    id: 'wx_storm', category: 'weather', chapters: [4, 5], minDay: 18, maxDay: 29, weight: 1.2,
    scene: 'storm_sky', conditions: { weather: ['storm', 'heavyRain'] },
    title: { en: 'The Great Storm', tr: 'Büyük Fırtına' },
    text: {
      en: 'The storm comes in off the sea like a freight train. By noon the sky is the colour of a bruise and the rain moves sideways. Roof tiles skate across the street. Your shelter shudders with every gust, and water finds the seams you thought you had sealed. Somewhere down the block a window bursts and someone screams, then laughs in relief. It is going to be a long night, and the storm has only just started.',
      tr: 'Fırtına denizden bir yük treni gibi geliyor. Öğlene doğru gökyüzü bir morluğun rengini alıyor ve yağmur yatay yağıyor. Çatı kiremitleri sokakta kayıyor. Sığınağın her rüzgâr darbesiyle sarsılıyor; su, kapattığını sandığın eklemleri buluyor. Sokağın aşağısında bir cam patlıyor, biri çığlık atıyor, sonra rahatlayarak gülüyor. Uzun bir gece olacak ve fırtına daha yeni başladı.',
    },
    choices: [
      {
        id: 'lash', tags: ['safe'], requires: { items: ['rope'] },
        text: { en: 'Lash the roof sheeting down with your rope', tr: 'Çatı örtüsünü halatınla sıkıca bağla' },
        outcome: { en: 'You work in the screaming wind until the sheeting is tied flat and your fingers have no feeling. It holds. Inside, the roar is still terrifying, but the floor stays dry and so do you.', tr: 'Örtü dümdüz bağlanana ve parmaklarında his kalmayana kadar çığlık atan rüzgârda çalışıyorsun. Dayanıyor. İçeride uğultu hâlâ korkunç ama zemin kuru kalıyor, sen de.' },
        effect: { stats: { energy: -10 }, shelter: { condition: 6, protection: 6 } },
      },
      {
        id: 'clinic', tags: ['help', 'risky'], visibleIf: { charStates: { nadia: ['met', 'ally', 'companion'] } },
        text: { en: 'Run to help board up Nadia’s clinic windows', tr: 'Nadia’nın klinik camlarını kapatmaya yardım etmek için koş' },
        outcome: { en: 'You reach the pharmacy as the big window starts to bow. Together you nail a door across it while patients hold the torch. Nadia doesn’t say thank you. She hands you a towel and the last cup of tea.', tr: 'Büyük cam esnemeye başladığında eczaneye varıyorsun. Hastalar feneri tutarken birlikte camın önüne bir kapı çakıyorsunuz. Nadia teşekkür etmiyor. Sana bir havlu ve son fincan çayı uzatıyor.' },
        effect: { stats: { energy: -14, morale: 8 }, shelter: { condition: -12 }, rel: { nadia: 12 }, helped: ['nadia'] },
        risk: { failChance: 0.3,
          outcome: { en: 'A flying sign catches you across the shoulder halfway there. You arrive bleeding, and the clinic is already boarded. Nadia patches you up, which is the opposite of what you meant to do.', tr: 'Yarı yolda uçan bir tabela omzuna çarpıyor. Kanlar içinde varıyorsun ve klinik zaten kapatılmış. Nadia seni sarıyor; niyet ettiğinin tam tersi.' },
          effect: { stats: { energy: -14, health: -12 }, shelter: { condition: -12 }, rel: { nadia: 6 } } },
      },
      {
        id: 'ride', tags: ['rest'],
        text: { en: 'Wrap up in the driest corner and ride it out', tr: 'En kuru köşeye sarın ve fırtınanın geçmesini bekle' },
        outcome: { en: 'You curl up with your supplies held against you and listen to the city being rearranged. By dawn the storm has moved on. Your shelter is battered, your nerves worse, but you are whole.', tr: 'Erzakını göğsüne bastırıp kıvrılıyor ve şehrin yeniden düzenlenişini dinliyorsun. Şafakta fırtına geçip gitmiş. Sığınağın hırpalanmış, sinirlerin daha da kötü ama bütünsün.' },
        effect: { stats: { morale: -6, energy: 4 }, shelter: { condition: -15 } },
      },
    ],
  },
  {
    id: 'wx_freezing', category: 'weather', chapters: [4, 5], minDay: 18, maxDay: 29, weight: 1.2,
    scene: 'cold_night', conditions: { weather: ['cold'] },
    title: { en: 'The Freezing Night', tr: 'Dondurucu Gece' },
    text: {
      en: 'The temperature drops all afternoon and keeps dropping after dark. Frost blooms on the inside of the windows. Your breath hangs in the air, and the water in your bottle has a skin of ice. You have been cold before this month, but this is different: a cold that gets into the joints and makes every thought slow. Through the wall you can hear neighbours moving furniture, looking for anything that will burn.',
      tr: 'Sıcaklık bütün öğleden sonra düşüyor ve karanlıktan sonra da düşmeye devam ediyor. Camların iç yüzünde kırağı çiçekleri açıyor. Nefesin havada asılı kalıyor; şişendeki suyun üstü buz tutmuş. Bu ay daha önce de üşüdün ama bu farklı: eklemlerine giren ve her düşünceyi ağırlaştıran bir soğuk. Duvarın ardından komşuların yanacak bir şey ararken mobilya sürüklediğini duyuyorsun.',
    },
    choices: [
      {
        id: 'blanket', tags: ['safe'], requires: { items: ['blanket'] },
        text: { en: 'Seal yourself in your foil blanket and sleep', tr: 'Folyo battaniyene sarın ve uyu' },
        outcome: { en: 'The blanket crinkles every time you breathe, and it is the best sound in the world. You sleep in stretches, warm at the core, and wake with stiff fingers but a clear head.', tr: 'Battaniye her nefeste hışırdıyor ve bu dünyanın en güzel sesi. Parça parça, içten ısınarak uyuyorsun; parmakların tutulmuş ama kafan berrak uyanıyorsun.' },
        effect: { stats: { energy: 8, morale: 2 } },
      },
      {
        id: 'burn', tags: ['risky'],
        text: { en: 'Break up furniture and light a fire indoors', tr: 'Mobilyaları kır ve içeride ateş yak' },
        outcome: { en: 'A chair and two shelves burn for most of the night in a metal bin by the cracked window. The smoke stings, but the warmth is real, and you thaw out slowly in its glow.', tr: 'Bir sandalye ve iki raf, çatlak pencerenin yanındaki metal bir kovada gecenin çoğunda yanıyor. Duman gözlerini yakıyor ama sıcaklık gerçek; onun ışığında yavaş yavaş çözülüyorsun.' },
        effect: { stats: { energy: 6, morale: 4 }, shelter: { condition: -10, comfort: -5 } },
        risk: { failChance: 0.25,
          outcome: { en: 'The fire spits and a curtain catches. You beat it out with your coat, coughing, and spend the rest of the night in a smoky, colder room than before, with a scorched sleeve to show for it.', tr: 'Ateş kıvılcım saçıyor ve bir perde tutuşuyor. Öksürerek ceketinle söndürüyorsun; gecenin geri kalanını öncekinden daha soğuk, dumanlı bir odada, kavrulmuş bir kolla geçiriyorsun.' },
          effect: { stats: { health: -8, morale: -6 }, shelter: { condition: -18 } } },
      },
      {
        id: 'huddle', tags: ['help', 'trust'],
        text: { en: 'Join the neighbours and share warmth in one room', tr: 'Komşulara katıl ve aynı odada sıcaklığı paylaş' },
        outcome: { en: 'Eleven people in one room, under every blanket in the building. Somebody hums. Somebody else snores. You give away a bottle of water and get back a night you will remember for the right reasons.', tr: 'Tek bir odada on bir kişi, binadaki bütün battaniyelerin altında. Biri mırıldanıyor. Bir başkası horluyor. Bir şişe su veriyor ve karşılığında doğru sebeplerle hatırlayacağın bir gece alıyorsun.' },
        effect: { stats: { energy: 4, morale: 8 }, removeItems: { waterBottle: 1 } },
      },
    ],
  },
  {
    id: 'wx_harbour_fog', category: 'weather', chapters: [4, 5], minDay: 19, maxDay: 29, weight: 1.2,
    scene: 'fog_street', conditions: { weather: ['fog'] },
    title: { en: 'Fog over the Harbour', tr: 'Limanın Üstünde Sis' },
    text: {
      en: 'A fog rolls up from the harbour so thick that the street lamps you pass look like ghosts of street lamps. Sound travels strangely: a ship’s horn, very low, from somewhere to the south; voices that seem close and are not. It is a dangerous day to be lost and a perfect day not to be seen. The harbour is out there in the grey, and so is everything people have been whispering about.',
      tr: 'Limandan öyle kalın bir sis yükseliyor ki yanından geçtiğin sokak lambaları sokak lambalarının hayaletlerine benziyor. Sesler tuhaf yayılıyor: güneyde bir yerden çok alçak bir gemi düdüğü; yakın gibi gelen ama olmayan sesler. Kaybolmak için tehlikeli, görünmemek için kusursuz bir gün. Liman orada, grinin içinde; insanların fısıldadığı her şey de öyle.',
    },
    choices: [
      {
        id: 'compass', tags: ['explore', 'goal'], requires: { items: ['compass'] },
        text: { en: 'Navigate by compass toward the ship’s horn', tr: 'Pusulayla gemi düdüğüne doğru yol bul' },
        outcome: { en: 'Needle steady, you walk south through the white until the fence looms out of it. Beyond, the dark bulk of a ship’s tender rocks at the Gate 3 berth. The horn sounds again, close enough to feel. They are already here.', tr: 'İbre sabit, beyazın içinden güneye yürüyorsun; ta ki çit sisin içinden belirene dek. Ardında, 3 numaralı kapının rıhtımında bir aktarma teknesinin koyu gövdesi sallanıyor. Düdük yeniden çalıyor; hissedecek kadar yakın. Zaten buradalar.' },
        effect: { stats: { energy: -10, morale: 8 }, setFlags: ['true_route'], clearFlags: ['false_route'], discover: ['evacZone'], learn: { en: 'In the fog you saw a ship’s tender already moored at Harbour Gate 3.', tr: 'Siste Liman 3 numaralı kapıda çoktan bağlanmış bir aktarma teknesi gördün.' } },
      },
      {
        id: 'blind', tags: ['risky', 'explore'],
        text: { en: 'Follow the sound blind through the fog', tr: 'Sesi izleyerek sisin içinde körlemesine ilerle' },
        outcome: { en: 'You follow the horn street by street and luck carries you to the harbour wall. You glimpse a moored boat and fresh numbers on the gates before the fog closes again. Enough to be sure.', tr: 'Düdüğü sokak sokak izliyorsun ve şans seni liman duvarına taşıyor. Sis yeniden kapanmadan bağlı bir tekne ve kapılardaki taze numaraları görüyorsun. Emin olmaya yetecek kadar.' },
        effect: { stats: { energy: -12 }, setFlags: ['true_route'], clearFlags: ['false_route'], discover: ['evacZone'] },
        risk: { failChance: 0.45,
          outcome: { en: 'Within an hour you have no idea where you are. You walk in circles until the fog thins at dusk and you find yourself three streets from where you started, chilled to the bone.', tr: 'Bir saat içinde nerede olduğuna dair hiçbir fikrin kalmıyor. Akşamüstü sis incelene kadar daireler çiziyorsun ve başladığın yerden üç sokak ötede, iliklerine kadar üşümüş buluyorsun kendini.' },
          effect: { stats: { energy: -16, morale: -6, health: -4 } } },
      },
      {
        id: 'stay', tags: ['rest', 'safe'],
        text: { en: 'Stay in and mend what needs mending', tr: 'İçeride kal ve onarılması gerekenleri onar' },
        outcome: { en: 'You spend the grey day patching your boots and sorting your pack. The ship’s horn sounds every hour, a reminder that the world beyond the fog is moving. Tomorrow you will move too.', tr: 'Gri günü botlarını yamayarak ve çantanı düzenleyerek geçiriyorsun. Gemi düdüğü her saat çalıyor; sisin ötesindeki dünyanın hareket ettiğini hatırlatıyor. Yarın sen de hareket edeceksin.' },
        effect: { stats: { energy: 8 }, shelter: { condition: 5 } },
      },
    ],
  },
  {
    id: 'wx_flash_flood', category: 'weather', chapters: [4, 5], minDay: 18, maxDay: 28, weight: 1,
    scene: 'flooded_street', location: 'riverside',
    title: { en: 'Flash Flood', tr: 'Ani Sel' },
    text: {
      en: 'You are by the river when the water changes its mind. Upstream, something gives way — a weir, a wall — and a brown surge comes down the channel, swallowing the steps and then the street. People run uphill clutching bags and children. A man on a car roof shouts for a rope. Your own route home lies through two streets that are filling fast, and more rain is coming tonight.',
      tr: 'Su fikrini değiştirdiğinde nehrin kıyısındasın. Yukarıda bir şey çöküyor, bir set ya da bir duvar, ve kahverengi bir dalga kanaldan aşağı inip önce basamakları, sonra sokağı yutuyor. İnsanlar çantalarına ve çocuklarına sarılarak yokuş yukarı koşuyor. Bir arabanın tavanındaki adam halat istiyor. Senin eve dönüş yolun hızla dolan iki sokaktan geçiyor ve bu gece daha fazla yağmur geliyor.',
    },
    choices: [
      {
        id: 'rope', tags: ['help'], requires: { items: ['rope'] },
        text: { en: 'Throw your rope to the man on the car', tr: 'Arabanın üstündeki adama halatını at' },
        outcome: { en: 'Your second throw lands across the roof. You and two strangers haul him through the current to a lamp post and then to the steps. He has nothing to give you but his name and a soaked packet of water purification tablets.', tr: 'İkinci atışın tavanın üstüne düşüyor. Sen ve iki yabancı onu akıntının içinden bir lamba direğine, sonra basamaklara çekiyorsunuz. Sana verebileceği tek şey adı ve sırılsıklam bir paket su arıtma tableti.' },
        effect: { stats: { energy: -12, morale: 12 }, addItems: { purifyTabs: 2 }, weather: 'heavyRain' },
      },
      {
        id: 'high', tags: ['safe'],
        text: { en: 'Get to high ground and wait it out', tr: 'Yüksek bir yere çık ve suyun çekilmesini bekle' },
        outcome: { en: 'You climb to a footbridge and watch the river take the street. Someone else throws the man a cable. By dusk the water drops enough to wade home, wet and cold, your boots full of silt.', tr: 'Bir yaya köprüsüne çıkıp nehrin sokağı yutmasını izliyorsun. Adama başka biri bir kablo atıyor. Akşama su, eve yürüyerek dönebileceğin kadar çekiliyor; ıslak, üşümüş, botların çamurla dolu.' },
        effect: { stats: { energy: -8, morale: -4 }, weather: 'heavyRain' },
      },
      {
        id: 'wade', tags: ['risky'],
        text: { en: 'Wade home now before it gets worse', tr: 'Daha kötüleşmeden hemen eve yürü' },
        outcome: { en: 'Waist-deep, leaning into the current, you make it through both streets and reach your door before the second surge. You are soaked through, but you are home, and your shelter is still yours.', tr: 'Bel hizasında, akıntıya yaslanarak iki sokağı da geçiyor ve ikinci dalgadan önce kapına varıyorsun. İliklerine kadar ıslaksın ama evdesin ve sığınağın hâlâ senin.' },
        effect: { stats: { energy: -10 }, shelter: { safety: 4 }, weather: 'heavyRain' },
        risk: { failChance: 0.4,
          outcome: { en: 'The current takes your feet and you lose your grip on your bag as you grab a railing. You drag yourself out further down, bruised and shaking. Some of what you carried is now the river’s.', tr: 'Akıntı ayaklarını alıyor; bir korkuluğa tutunurken çantanı bırakıyorsun. Kendini daha aşağıda, çürüklerle ve titreyerek dışarı çekiyorsun. Taşıdıklarının bir kısmı artık nehrin.' },
          effect: { stats: { energy: -14, health: -10, morale: -6 }, removeItems: { cannedFood: 1, waterBottle: 1 }, weather: 'heavyRain' } },
      },
    ],
  },
];
