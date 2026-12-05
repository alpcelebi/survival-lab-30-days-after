import type { GameEvent } from '../../models/types';

/** N1 shelter events. */
export const N1_SHELTER: GameEvent[] = [
  {
    id: 'sh_damaged',
    category: 'shelter',
    title: { en: 'Water Through the Ceiling', tr: 'Tavandan Sızan Su' },
    text: {
      en: 'You wake to a steady drip and a dark stain spreading across the ceiling of your shelter. Last night’s wind has lifted something on the roof, and every gust now pushes a little more rain inside. A strip of plaster has already come down by the window, and the corner where you keep your supplies smells of damp cardboard. It is not a disaster yet. But places like this do not fall down all at once; they fall down one ignored leak at a time.',
      tr: 'Düzenli bir damlama sesiyle ve sığınağının tavanına yayılan koyu bir lekeyle uyanıyorsun. Dün geceki rüzgâr çatıda bir şeyi kaldırmış ve her esinti içeriye biraz daha yağmur itiyor. Pencerenin yanında bir şerit sıva çoktan düşmüş, erzakını tuttuğun köşe nemli karton kokuyor. Henüz bir felaket değil. Ama böyle yerler bir anda çökmez; görmezden gelinen her sızıntıyla birer birer çöker.',
    },
    scene: 'apartment_damaged',
    chapters: [1, 2, 3], minDay: 3, maxDay: 17, weight: 2.5,
    conditions: { maxShelter: 45, shelterIds: ['apartment', 'school', 'rooftop', 'station', 'workshop', 'camp'] },
    choices: [
      {
        id: 'repair_kit',
        text: { en: 'Seal the roof properly with your repair kit', tr: 'Çatıyı onarım setinle düzgünce kapat' },
        outcome: {
          en: 'Sealant, brackets and a roll of heavy tape. You work on your knees in the wind for two hours, but when you climb back down the drip has stopped completely. That night you fall asleep to rain on a roof that keeps it where it belongs.',
          tr: 'Dolgu macunu, bağlantı parçaları ve bir rulo kalın bant. Rüzgârda iki saat dizlerinin üstünde çalışıyorsun ama aşağı indiğinde damlama tamamen durmuş. O gece yağmuru olması gereken yerde tutan bir çatının altında, yağmur sesiyle uyuyorsun.',
        },
        effect: { removeItems: { repairKit: 1 }, stats: { energy: -6, morale: 6 }, shelter: { condition: 30, protection: 8 } },
        requires: { items: ['repairKit'] },
        tags: ['safe'],
      },
      {
        id: 'patch_scraps',
        text: { en: 'Patch the leak with scrap plastic and boards', tr: 'Sızıntıyı hurda plastik ve tahtalarla yamala' },
        outcome: {
          en: 'You scavenge a shower curtain, some fence boards and a handful of nails and climb out onto the roof. The patch is ugly and will not last forever, but the drip slows to almost nothing. You move your supplies out of the wet corner just in case.',
          tr: 'Bir duş perdesi, birkaç çit tahtası ve bir avuç çivi bulup çatıya çıkıyorsun. Yama çirkin ve sonsuza dek dayanmayacak ama damlama neredeyse duruyor. Ne olur ne olmaz diye erzakını ıslak köşeden çekiyorsun.',
        },
        effect: { stats: { energy: -12 }, shelter: { condition: 16 } },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'A wet roof tile slides under your foot and you grab the gutter just in time. You get down with a wrenched wrist and a patch that blows half off by evening. The drip continues, a little slower, mocking you.',
            tr: 'Islak bir kiremit ayağının altında kayıyor ve oluğu son anda yakalıyorsun. Burkulmuş bir bilek ve akşama kadar yarısı uçup giden bir yamayla iniyorsun. Damlama biraz daha yavaş, seninle alay edercesine sürüyor.',
          },
          effect: { stats: { energy: -12, health: -7 }, shelter: { condition: 5 } },
        },
        tags: ['risky'],
      },
      {
        id: 'live_with_it',
        text: { en: 'Put a bucket under it and sleep in the dry corner', tr: 'Altına bir kova koy ve kuru köşede uyu' },
        outcome: {
          en: 'You set a saucepan under the drip and drag your bedding to the driest wall. The plink of water into metal becomes the clock you fall asleep to. The stain keeps spreading, slowly. You will have to deal with it eventually, just not today.',
          tr: 'Damlamanın altına bir tencere koyup yatağını en kuru duvara sürüklüyorsun. Metale düşen suyun tıngırtısı, uykuya daldığın saate dönüşüyor. Leke yavaşça yayılmaya devam ediyor. Er geç ilgilenmen gerekecek, sadece bugün değil.',
        },
        effect: { stats: { energy: 4, water: 4, morale: -4 }, shelter: { condition: -4, comfort: -4 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'sh_door',
    category: 'shelter',
    title: { en: 'Footsteps on the Landing', tr: 'Sahanlıkta Ayak Sesleri' },
    text: {
      en: 'Twice last night you heard footsteps stop outside your flat. Once, the handle turned slowly, all the way, and then let go. This morning there are muddy prints on the landing that are not yours and a scratch beside the lock, fresh and bright in the old paint. Your front door is ordinary pine with a cheap cylinder lock that a determined child could open. The building has emptied by half since the Silence, and those still here keep to themselves.',
      tr: 'Dün gece iki kez ayak seslerinin dairenin önünde durduğunu duydun. Bir keresinde kapı kolu sonuna kadar yavaşça döndü, sonra bırakıldı. Bu sabah sahanlıkta sana ait olmayan çamurlu izler ve kilidin yanında, eski boyanın üstünde parlak, taze bir çizik var. Giriş kapın, kararlı bir çocuğun açabileceği ucuz bir silindir kilitli sıradan bir çam kapı. Sessizlikten beri bina yarı yarıya boşaldı; kalanlar kendi hallerinde.',
    },
    scene: 'street_residential',
    chapters: [1, 2], minDay: 2, maxDay: 10, weight: 2.5,
    location: 'residential',
    conditions: { shelterIds: ['apartment'] },
    choices: [
      {
        id: 'reinforce',
        text: { en: 'Reinforce the hinges and frame with your multitool', tr: 'Menteşeleri ve kasayı çok amaçlı aletinle güçlendir' },
        outcome: {
          en: 'You swap the short hinge screws for long ones from the kitchen cabinets, bolt a steel bar across the inside and fit a door chain from the flat next door. When you test it with your shoulder, the whole wall seems to push back. Good.',
          tr: 'Kısa menteşe vidalarını mutfak dolaplarından sökülmüş uzunlarıyla değiştiriyor, içeriden çelik bir çubuk civatalıyor ve yandaki daireden alınmış bir kapı zinciri takıyorsun. Omzunla denediğinde bütün duvar seni geri itiyormuş gibi. Güzel.',
        },
        effect: { stats: { energy: -8, morale: 6 }, shelter: { safety: 15, condition: 8 } },
        requires: { items: ['multitool'] },
        tags: ['safe'],
      },
      {
        id: 'barricade',
        text: { en: 'Drag the wardrobe across the door each night', tr: 'Her gece gardırobu kapının önüne sürükle' },
        outcome: {
          en: 'The wardrobe is heavy, ugly and scrapes the floorboards raw, but once it is across the door nobody is getting in quietly. Getting out quickly is another matter. You sleep better, and your back complains about it every morning.',
          tr: 'Gardırop ağır, çirkin ve döşemeleri çizip kazıyor ama kapının önüne geçince kimse sessizce giremez. Hızlıca çıkmak ise başka mesele. Daha iyi uyuyorsun ve sırtın her sabah bundan şikâyet ediyor.',
        },
        effect: { stats: { energy: -12 }, shelter: { safety: 12, comfort: -8 } },
        tags: ['safe'],
      },
      {
        id: 'tin_alarm',
        text: { en: 'String empty tins across the landing as an alarm', tr: 'Sahanlığa alarm olarak boş konserve kutuları ger' },
        outcome: {
          en: 'You thread empty tins on fishing line and string them at ankle height across the landing. It will not stop anyone. But nobody will reach your door without the whole stairwell knowing, and that might be enough to make them choose another floor.',
          tr: 'Boş konserve kutularını misinaya dizip sahanlık boyunca ayak bileği hizasında geriyorsun. Kimseyi durdurmaz. Ama bütün merdiven boşluğu duymadan kimse kapına ulaşamaz ve bu, başka bir katı seçmelerine yetebilir.',
        },
        effect: { stats: { energy: -2, morale: 3 }, shelter: { safety: 6 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'sh_rainwater',
    category: 'shelter',
    title: { en: 'Rain on the Roof', tr: 'Çatıdaki Yağmur' },
    text: {
      en: 'It has been raining since dawn, steady and soft, the kind of rain that fills gutters without flooding them. On the flat roof of your building the water pools in a shallow lake around the old ventilation stacks, and runs off the edge in silver ropes. Every litre of it is a litre you will not have to find somewhere else. There is a broken water tank up there, a tangle of drainpipe, and a sheet of plastic flapping from someone’s abandoned balcony garden.',
      tr: 'Şafaktan beri yağmur yağıyor; düzenli ve yumuşak, olukları taşırmadan dolduran türden. Binanın düz çatısında su eski havalandırma bacalarının etrafında sığ bir göl oluşturuyor ve kenardan gümüş halatlar gibi akıyor. Her litresi, başka bir yerde aramak zorunda kalmayacağın bir litre. Yukarıda kırık bir su deposu, birbirine dolanmış bir yağmur borusu ve birinin terk edilmiş balkon bahçesinden sarkan, çırpınan bir naylon var.',
    },
    scene: 'rooftop_view',
    chapters: [1, 2, 3], minDay: 2, maxDay: 17, weight: 2,
    conditions: { weather: ['rain', 'heavyRain'] },
    choices: [
      {
        id: 'funnel',
        text: { en: 'Rig the plastic sheet into a funnel over buckets', tr: 'Naylonu kovaların üstüne bir huni gibi ger' },
        outcome: {
          en: 'You stretch the sheet between two vent stacks and weight its centre with a brick so it drains into a row of buckets. By afternoon they are brimming. You carry them down two at a time, arms burning, and fill every bottle you own.',
          tr: 'Naylonu iki baca arasına gerip ortasına bir tuğla koyuyor, böylece bir sıra kovaya akmasını sağlıyorsun. Öğleden sonra ağzına kadar dolmuşlar. Kolların yanarak onları ikişer ikişer aşağı taşıyor, sahip olduğun her şişeyi dolduruyorsun.',
        },
        effect: { stats: { water: 18, energy: -8 } },
        tags: ['safe'],
      },
      {
        id: 'purify',
        text: { en: 'Collect it and treat it with purification tablets', tr: 'Topla ve arıtma tabletleriyle temizle' },
        outcome: {
          en: 'Roof water tastes of tar and pigeons, but one tablet per bucket and an hour of patience make it something you can store. You fill two old bottles to keep and drink until your stomach sloshes. For once, water is not the thing you worry about.',
          tr: 'Çatı suyu katran ve güvercin tadında ama kova başına bir tablet ve bir saatlik sabır onu saklanabilir bir şeye dönüştürüyor. Saklamak için iki eski şişe dolduruyor, midene su çalkalanana kadar içiyorsun. Bir kereliğine su, endişelendiğin şey değil.',
        },
        effect: { removeItems: { purifyTabs: 1 }, addItems: { waterBottle: 2 }, stats: { water: 20, energy: -6 } },
        requires: { items: ['purifyTabs'] },
        tags: ['safe'],
      },
      {
        id: 'fix_tank',
        text: { en: 'Climb onto the old tank and reconnect the downpipe', tr: 'Eski depoya tırman ve yağmur borusunu yeniden bağla' },
        outcome: {
          en: 'Up on the slippery tank, you jam the broken downpipe back into its inlet with a strip of rubber. Within the hour it is filling. It will keep filling every time it rains. Water, delivered, for as long as you stay here.',
          tr: 'Kaygan deponun üstünde kırık yağmur borusunu bir lastik şeritle girişine geri sıkıştırıyorsun. Bir saat içinde dolmaya başlıyor. Her yağmurda dolmaya devam edecek. Burada kaldığın sürece kapına gelen su.',
        },
        effect: { stats: { water: 24, energy: -10, morale: 5 }, shelter: { comfort: 6 } },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'The tank lid is slick with algae. Your foot goes out from under you and you slide off the side, landing hard on the gravel roof. The downpipe stays broken. You collect what you can from the puddles and limp back inside.',
            tr: 'Depo kapağı yosundan kaygan. Ayağın kayıyor ve kenarından kayıp çakıllı çatıya sertçe düşüyorsun. Yağmur borusu kırık kalıyor. Su birikintilerinden toplayabildiğini toplayıp topallayarak içeri dönüyorsun.',
          },
          effect: { stats: { water: 6, energy: -10, health: -8 } },
        },
        tags: ['risky'],
      },
      {
        id: 'window_pot',
        text: { en: 'Just put a pot out on the window ledge', tr: 'Pencere pervazına bir tencere koymakla yetin' },
        outcome: {
          en: 'You set the biggest pot you have on the window ledge and go back to bed. By evening it holds a few precious litres. It is the laziest water you have ever collected, and it tastes exactly the same as the hard-won kind.',
          tr: 'Elindeki en büyük tencereyi pencere pervazına koyup yatağa dönüyorsun. Akşama birkaç kıymetli litre birikmiş. Bugüne kadar topladığın en tembel su ve zor kazanılanla tıpatıp aynı tadı veriyor.',
        },
        effect: { stats: { water: 7, energy: 4 } },
        tags: ['rest'],
      },
    ],
  },
  {
    id: 'sh_school_move',
    category: 'shelter',
    title: { en: 'A Gym Full of Echoes', tr: 'Yankılarla Dolu Bir Salon' },
    text: {
      en: 'You come back to Northbridge School to check on the gym you secured. The chains are untouched, the high windows still whole, and the afternoon light falls in long bars across the floor. It is drier than your current shelter and harder to break into, though colder and much too big for one person. In the staff room you find a cupboard of folding cots and a box of camping lanterns. Moving here would mean starting over, again. Staying means making do.',
      tr: 'Sağlamlaştırdığın spor salonunu kontrol etmek için Northbridge Okulu’na dönüyorsun. Zincirlere dokunulmamış, yüksek pencereler hâlâ sağlam ve öğleden sonra ışığı zemine uzun çubuklar halinde düşüyor. Şimdiki sığınağından daha kuru ve içeri girmesi daha zor; ama daha soğuk ve tek bir insan için fazlasıyla büyük. Öğretmenler odasında katlanır portatif yataklarla dolu bir dolap ve bir kutu kamp feneri buluyorsun. Buraya taşınmak yeniden, yine baştan başlamak demek. Kalmak ise idare etmek.',
    },
    scene: 'school_classroom',
    chapters: [2, 3], minDay: 6, maxDay: 17, weight: 2,
    location: 'school',
    conditions: { flags: ['shelter_unlocked_school'], shelterIds: ['apartment', 'rooftop', 'none'] },
    choices: [
      {
        id: 'move_in',
        text: { en: 'Move into the gym today', tr: 'Bugün spor salonuna taşın' },
        outcome: {
          en: 'It takes three trips with a borrowed shopping trolley. By night you have a cot under the high windows, a lantern on a vaulting box and your supplies in a locked equipment cage. The echo of your footsteps takes some getting used to.',
          tr: 'Ödünç alınmış bir alışveriş arabasıyla üç sefer sürüyor. Gece olduğunda yüksek pencerelerin altında bir portatif yatağın, bir atlama sandığının üstünde bir fenerin ve kilitli bir malzeme kafesinde erzakın var. Ayak seslerinin yankısına alışmak biraz zaman alacak.',
        },
        effect: { stats: { energy: -10, morale: 6 }, setShelter: 'school' },
        tags: ['safe'],
      },
      {
        id: 'move_with_novaks',
        text: { en: 'Move in, and bring the Novaks with you', tr: 'Taşın ve Novakları da yanında getir' },
        outcome: {
          en: 'Emil insists on carrying the heaviest box himself. The children claim the climbing ropes within minutes. With five people the gym stops echoing and starts to sound like somewhere people live. Ana hangs a curtain of blankets to give you a corner of your own.',
          tr: 'Emil en ağır kutuyu kendisi taşımakta ısrar ediyor. Çocuklar dakikalar içinde tırmanma halatlarını sahipleniyor. Beş kişiyle salon yankılanmayı bırakıp insanların yaşadığı bir yer gibi duyulmaya başlıyor. Ana sana kendine ait bir köşe olsun diye battaniyelerden bir perde asıyor.',
        },
        effect: { stats: { energy: -10, morale: 12 }, setShelter: 'school', rel: { novaks: 10 }, trust: { novaks: 8 }, helped: ['novaks'], charState: { novaks: 'safe' } },
        visibleIf: { flags: ['novaks_sheltered'], charStates: { novaks: ['ally', 'met'] } },
        tags: ['help'],
      },
      {
        id: 'take_cots',
        text: { en: 'Stay put, but carry the cots and lanterns home', tr: 'Yerinde kal ama yatakları ve fenerleri eve taşı' },
        outcome: {
          en: 'You drag two folding cots and a lantern back to your own shelter. It is a long, awkward walk, but that night you sleep off the floor for the first time in weeks, in warm light, in a place that is already yours.',
          tr: 'İki katlanır yatağı ve bir feneri kendi sığınağına sürüklüyorsun. Uzun, zahmetli bir yürüyüş ama o gece haftalardır ilk kez yerden yüksekte, sıcak bir ışıkta, zaten senin olan bir yerde uyuyorsun.',
        },
        effect: { stats: { energy: -8, morale: 4 }, shelter: { comfort: 12 } },
        tags: ['safe'],
      },
      {
        id: 'leave_as_is',
        text: { en: 'Check the chains and leave it for another day', tr: 'Zincirleri kontrol et ve başka bir güne bırak' },
        outcome: {
          en: 'You test every lock, close the gym doors gently, and walk home. It is good to know it is there. Some places are worth more as a promise than as a home, at least for now, and this one is still keeping its promise.',
          tr: 'Her kilidi deniyor, salon kapılarını yavaşça kapatıp eve yürüyorsun. Orada olduğunu bilmek iyi. Bazı yerler en azından şimdilik bir yuvadan çok bir vaat olarak değerlidir ve bu yer hâlâ sözünü tutuyor.',
        },
        effect: { stats: { morale: 3 } },
        tags: ['independent'],
      },
    ],
  },
];
