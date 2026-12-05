import type { GameEvent } from '../../models/types';

/** N1 main story milestones (chapters 1–3). */
export const N1_MAIN: GameEvent[] = [
  {
    id: 'main_wake',
    category: 'main',
    title: { en: 'The Damaged Apartment', tr: 'Hasarlı Daire' },
    text: {
      en: 'You wake on the living-room floor with plaster dust in your mouth. A month into the Silence, and last night the scaffolding next door finally gave way, cracking the ceiling above your bed. The window over the sink is a spiderweb of glass, the front door hangs crooked on one hinge, and the building is so quiet you can hear pigeons shifting on the roof. Your phone is a dead weight in your pocket. Somewhere downstairs a door bangs in the wind. Today has to start with something useful.',
      tr: 'Oturma odasının zemininde, ağzında sıva tozuyla uyanıyorsun. Sessizlik başlayalı bir ay oldu; dün gece yan binadaki iskele nihayet çöktü ve yatağının üstündeki tavanı çatlattı. Lavabonun üstündeki cam örümcek ağına dönmüş, giriş kapısı tek menteşesinde eğri duruyor ve bina öyle sessiz ki çatıda kıpırdanan güvercinleri duyabiliyorsun. Cebindeki telefon artık ölü bir ağırlık. Aşağıda bir yerde rüzgâr bir kapıyı çarpıp duruyor. Bugün işe yarar bir şeyle başlamalı.',
    },
    scene: 'apartment_damaged',
    chapters: [1], minDay: 1, maxDay: 1, fixedDay: 1, weight: 1,
    location: 'residential',
    choices: [
      {
        id: 'search_flat',
        text: { en: 'Turn the flat upside down for anything useful', tr: 'İşe yarar ne varsa bulmak için daireyi altüst et' },
        outcome: {
          en: 'Behind the cereal boxes you find a forgotten tin of beans, and in the hall cupboard, under winter boots, the coil of climbing rope from a hobby you gave up years ago. It is not much, but your hands stop shaking once they have something to hold.',
          tr: 'Mısır gevreği kutularının arkasında unutulmuş bir kutu fasulye, koridor dolabında da kışlık botların altında yıllar önce bıraktığın bir hobiden kalma tırmanma halatını buluyorsun. Pek bir şey değil ama ellerin tutacak bir şey bulunca titremeyi bırakıyor.',
        },
        effect: { stats: { energy: -6, morale: 3 }, addItems: { cannedFood: 1, rope: 1 } },
        tags: ['explore'],
      },
      {
        id: 'patch_home',
        text: { en: 'Rehang the door and tape the broken window', tr: 'Kapıyı yerine as, kırık camı bantla' },
        outcome: {
          en: 'You lever the door back onto its hinge with a butter knife and cover the cracked pane with cardboard and packing tape. The flat looks poorer for it, but tonight the wind will stay outside, and the door will close with a sound you can trust.',
          tr: 'Bir tereyağı bıçağıyla kapıyı menteşesine geri oturtuyor, çatlak camı karton ve koli bandıyla kapatıyorsun. Daire daha yoksul görünüyor ama bu gece rüzgâr dışarıda kalacak ve kapı, güvenebileceğin bir sesle kapanacak.',
        },
        effect: { stats: { energy: -8, morale: 4 }, shelter: { condition: 14, safety: 8 } },
        tags: ['safe'],
      },
      {
        id: 'knock_neighbours',
        text: { en: 'Climb the stairwell and knock on your neighbours’ doors', tr: 'Merdivenleri çık, komşularının kapılarını çal' },
        outcome: {
          en: 'Most doors stay shut. On the fifth floor, a woman you once nodded to in the lift passes you a folded city map through the gap above her chain. “I won’t need it,” she says. “Everything worth finding is marked.” Inked circles dot the market street.',
          tr: 'Kapıların çoğu kapalı kalıyor. Beşinci katta, asansörde selamlaştığın bir kadın zincirin üstündeki aralıktan katlanmış bir şehir haritası uzatıyor. “Bana lazım olmayacak,” diyor. “Bulunmaya değer ne varsa işaretli.” Çarşı caddesine mürekkeple halkalar çizilmiş.',
        },
        effect: { stats: { energy: -4, morale: 5 }, addItems: { cityMap: 1 }, discover: ['grocery', 'pharmacy'] },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'A stair rail comes away in your hand on the third landing and you go down hard, palm first onto broken glass. Nobody opens a door at the noise. You climb back to your flat wrapping your hand in a tea towel, feeling foolish and very alone.',
            tr: 'Üçüncü sahanlıkta tırabzan elinde kalıyor ve avucunun üstüne, kırık camların arasına sertçe düşüyorsun. Gürültüye kimse kapısını açmıyor. Elini bir mutfak bezine sararak dairene dönüyorsun; kendini aptal ve çok yalnız hissediyorsun.',
          },
          effect: { stats: { health: -8, morale: -3, energy: -4 } },
        },
        tags: ['risky', 'explore'],
      },
    ],
  },
  {
    id: 'main_broadcast',
    category: 'main',
    title: { en: 'The First Broadcast', tr: 'İlk Yayın' },
    text: {
      en: 'At dusk a voice crackles up the stairwell. In the lobby, the caretaker’s old shortwave radio sits on the mailboxes, its crank still warm from someone’s hand. Through hiss and static, a calm recorded woman repeats: “…regional emergency service. Evacuation will be organised within thirty days. All residents should gather at the Central Transit Station. Bring documents, water…” Then a tone, and the message begins again, identical down to the cough at the end. Three neighbours stand around it in coats, nobody speaking.',
      tr: 'Akşam karanlığında merdiven boşluğundan cızırtılı bir ses yükseliyor. Lobide, kapıcının eski kısa dalga radyosu posta kutularının üstünde duruyor; kolu hâlâ birinin elinden ılık. Hışırtı ve parazit arasında sakin, kayıtlı bir kadın sesi tekrarlıyor: “…bölgesel acil durum hizmeti. Otuz gün içinde tahliye düzenlenecektir. Tüm sakinlerin Merkez Aktarma İstasyonu’nda toplanması gerekmektedir. Belgelerinizi, suyunuzu…” Sonra bir sinyal sesi ve mesaj, sondaki öksürüğüne kadar aynısıyla yeniden başlıyor. Paltolu üç komşu radyonun başında, kimse konuşmuyor.',
    },
    scene: 'apartment_window',
    chapters: [1], minDay: 2, maxDay: 2, fixedDay: 2, weight: 1,
    location: 'residential',
    choices: [
      {
        id: 'memorise',
        text: { en: 'Write down every word and trust the station', tr: 'Her kelimeyi not al ve istasyona güven' },
        outcome: {
          en: 'You copy the message onto the back of an envelope and fold it into your wallet like a ticket. The Central Transit Station. Thirty days. For the first time in weeks there is a direction to face, and you sleep better than you have in a long time.',
          tr: 'Mesajı bir zarfın arkasına yazıp bilet gibi cüzdanına katlıyorsun. Merkez Aktarma İstasyonu. Otuz gün. Haftalardır ilk kez yüzünü dönebileceğin bir yön var ve uzun zamandır olmadığı kadar iyi uyuyorsun.',
        },
        effect: { stats: { morale: 10 }, setFlags: ['radio_first', 'false_route'], discover: ['station'] },
        tags: ['trust'],
      },
      {
        id: 'listen_loop',
        text: { en: 'Stay and listen to the loop until it repeats', tr: 'Kalıp döngüyü baştan sona dinle' },
        outcome: {
          en: 'You listen five times. On the fifth, under the static, you catch it: a date read out at the very start, almost swallowed. It is from the first night of the Silence. Whoever recorded this has not updated it since. The neighbours shrug. You cannot.',
          tr: 'Beş kez dinliyorsun. Beşincisinde, parazitin altında yakalıyorsun: en başta okunan, neredeyse yutulmuş bir tarih. Sessizliğin ilk gecesine ait. Bunu kaydeden her kimse, o günden beri güncellememiş. Komşular omuz silkiyor. Sen silkemiyorsun.',
        },
        effect: {
          stats: { energy: -4, morale: -3 }, setFlags: ['radio_first'], discover: ['station'],
          learn: { en: 'The station broadcast is an old recording from the first night of the Silence.', tr: 'İstasyon yayını, Sessizliğin ilk gecesinden kalma eski bir kayıt.' },
        },
        tags: ['independent'],
      },
      {
        id: 'take_radio',
        text: { en: 'Wait until the lobby empties, then take the radio', tr: 'Lobi boşalınca radyoyu al' },
        outcome: {
          en: 'When the last neighbour climbs the stairs, you tuck the radio under your coat with its spare cells. Nobody will miss it tonight. Tomorrow someone will. You tell yourself the caretaker left weeks ago, and you mostly believe it.',
          tr: 'Son komşu da merdivenleri çıkınca radyoyu yedek pilleriyle birlikte paltonun altına sokuyorsun. Bu gece kimse yokluğunu fark etmeyecek. Yarın biri edecek. Kapıcının haftalar önce gittiğini kendine söylüyorsun ve buna çoğunlukla inanıyorsun.',
        },
        effect: { stats: { morale: -2 }, addItems: { radio: 1, batteries: 1 }, setFlags: ['radio_first', 'false_route'], discover: ['station'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'Old Mr. Bexley from the ground floor is still sitting on the bottom step in the dark. “That belongs to all of us,” he says quietly. You put it back. The broadcast plays on, and you go upstairs with the station’s name ringing in your ears.',
            tr: 'Zemin kattaki yaşlı Bay Bexley karanlıkta hâlâ en alt basamakta oturuyor. “O hepimizin,” diyor alçak sesle. Radyoyu yerine bırakıyorsun. Yayın sürüyor; sen de kulaklarında istasyonun adı çınlayarak yukarı çıkıyorsun.',
          },
          effect: { stats: { morale: -6 }, setFlags: ['radio_first', 'false_route'], discover: ['station'] },
        },
        tags: ['selfish', 'risky'],
      },
    ],
  },
  {
    id: 'main_rooftop',
    category: 'main',
    title: { en: 'The View from Halden Tower', tr: 'Halden Kulesi’nden Manzara' },
    text: {
      en: 'The service door to Halden Tower’s roof is propped open with a fire extinguisher. Up here the wind smells of salt and wet concrete, and Merrow lies spread out like a map someone forgot to finish. To the south-west, oil lanterns flicker on the old sports field behind a ring of barricades. The glass hall of the Central Transit Station glints in the centre. North-east, on Signal Hill, the broadcast mast blinks a single red light. And far to the east, ships’ cranes stand still above the harbour.',
      tr: 'Halden Kulesi’nin çatısına çıkan servis kapısı bir yangın tüpüyle açık tutulmuş. Burada rüzgâr tuz ve ıslak beton kokuyor; Merrow, birinin bitirmeyi unuttuğu bir harita gibi önüne serili. Güneybatıda, eski spor sahasında barikatların ardında gaz lambaları titreşiyor. Merkezde Merkez Aktarma İstasyonu’nun cam salonu parlıyor. Kuzeydoğuda, Sinyal Tepesi’ndeki yayın direği tek bir kırmızı ışıkla yanıp sönüyor. Doğunun uzağında ise limanın üstünde gemi vinçleri kıpırtısız duruyor.',
    },
    scene: 'rooftop_view',
    chapters: [1], minDay: 5, maxDay: 5, fixedDay: 5, weight: 1,
    location: 'rooftop',
    choices: [
      {
        id: 'map_city',
        text: { en: 'Spend the whole afternoon mapping every landmark', tr: 'Bütün öğleden sonrayı her noktayı haritalamaya ver' },
        outcome: {
          en: 'You sketch until the light goes amber: the camp’s barricades, the station, the mast, the hospital’s dark windows, the river creeping over the eastern embankments. By the time you climb down your legs ache, but the city finally has edges you can name.',
          tr: 'Işık kehribar rengine dönene kadar çiziyorsun: kampın barikatları, istasyon, direk, hastanenin karanlık pencereleri, doğu setlerinin üstüne sızan nehir. Aşağı indiğinde bacakların sızlıyor ama şehrin artık adını koyabildiğin sınırları var.',
        },
        effect: { stats: { energy: -10, morale: 6 }, discover: ['camp', 'station', 'radioTower', 'hospital', 'riverside'] },
        tags: ['explore', 'goal'],
      },
      {
        id: 'signal_lanterns',
        text: { en: 'Flash a shaving mirror toward the lantern camp', tr: 'Fener kampına doğru bir tıraş aynasıyla işaret ver' },
        outcome: {
          en: 'You tilt the little mirror until it catches the sun. For a long minute nothing happens. Then, from the sports field, a lantern swings slowly left and right. Somebody saw you. You did not realise how badly you needed that until your eyes sting.',
          tr: 'Küçük aynayı güneşi yakalayana kadar eğiyorsun. Uzun bir dakika boyunca hiçbir şey olmuyor. Sonra spor sahasından bir fener yavaşça sağa sola sallanıyor. Biri seni gördü. Buna ne kadar ihtiyacın olduğunu ancak gözlerin yanınca anlıyorsun.',
        },
        effect: { stats: { morale: 12 }, discover: ['camp', 'station'], rel: { marta: 5 } },
        tags: ['trust'],
      },
      {
        id: 'rig_tank',
        text: { en: 'Use your rope to rig the roof tank as a hideout', tr: 'Halatınla çatı deposunu bir sığınağa dönüştür' },
        outcome: {
          en: 'You lash a tarp between the empty water tank and the lift housing and drop the rope down the ladder shaft as a quick way up. The tank still holds a few litres of rainwater. It is cold and exposed, but nobody else will think to look here.',
          tr: 'Boş su deposuyla asansör kulübesi arasına bir branda gerip halatı merdiven boşluğundan hızlı bir çıkış yolu olarak sarkıtıyorsun. Depoda hâlâ birkaç litre yağmur suyu var. Soğuk ve açıkta ama başka kimsenin aklına burayı aramak gelmez.',
        },
        effect: { stats: { energy: -8, water: 12 }, setFlags: ['shelter_unlocked_rooftop'], discover: ['camp', 'station'] },
        requires: { items: ['rope'] },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'main_camp_gates',
    category: 'main',
    title: { en: 'The Lantern Camp Gate', tr: 'Fener Kampı’nın Kapısı' },
    text: {
      en: 'The gate of the Lantern Camp is a bus turned sideways, with a ladder over the top. A woman in a grey cardigan and a high-visibility vest comes down to meet you, a clipboard under her arm. “Marta Lind,” she says. “We have forty-one people, nine days of food and one rule: everyone here gave something before they got something.” Behind her, children chase a deflated football between tents, and a man sorts tins into rows by date. She waits, pencil ready.',
      tr: 'Fener Kampı’nın kapısı, yan yatırılmış bir otobüs ve üstüne dayanmış bir merdivenden ibaret. Gri hırkalı, fosforlu yelekli bir kadın elinde bir dosyayla seni karşılamaya iniyor. “Marta Lind,” diyor. “Kırk bir kişiyiz, dokuz günlük yiyeceğimiz ve tek bir kuralımız var: burada herkes bir şey almadan önce bir şey verdi.” Arkasında çocuklar çadırların arasında sönük bir topun peşinden koşuyor, bir adam konserveleri tarihlerine göre sıralıyor. Marta kalemi hazır, bekliyor.',
    },
    scene: 'camp_gate',
    chapters: [2], minDay: 8, maxDay: 8, fixedDay: 8, weight: 1,
    location: 'camp',
    characters: ['marta'],
    choices: [
      {
        id: 'give_supplies',
        text: { en: 'Hand over a tin of food and a bottle of water', tr: 'Bir konserve ve bir şişe su teslim et' },
        outcome: {
          en: 'Marta turns the tin to read the date, then writes your name in neat capitals. She presses a brass token stamped with a lantern into your palm. “That gets you a cot, a meal and a vote. Lose it and you start again.” Someone hands you tea.',
          tr: 'Marta konservenin tarihini okumak için çeviriyor, sonra adını düzgün büyük harflerle yazıyor. Avucuna üstünde fener damgası olan pirinç bir jeton bırakıyor. “Bu sana bir yatak, bir öğün ve bir oy verir. Kaybedersen baştan başlarsın.” Biri eline bir çay tutuşturuyor.',
        },
        effect: {
          removeItems: { cannedFood: 1, waterBottle: 1 }, addItems: { communityToken: 1 }, stats: { morale: 10 },
          setFlags: ['camp_member', 'shelter_unlocked_camp'], rel: { marta: 15 }, trust: { marta: 10 }, helped: ['marta'],
        },
        requires: { items: ['cannedFood', 'waterBottle'] },
        tags: ['help', 'goal'],
      },
      {
        id: 'give_rations',
        text: { en: 'Pour a share of your own rations into the camp store', tr: 'Kendi erzağından bir payı kampın deposuna boşalt' },
        outcome: {
          en: 'You empty your bag onto her folding table: crackers, half a bag of rice, the water you were saving. Marta counts it twice, says it is enough, and gives you the brass lantern token. Your stomach will notice tonight. Your shoulders already feel lighter.',
          tr: 'Çantanı onun katlanır masasına boşaltıyorsun: krakerler, yarım torba pirinç, sakladığın su. Marta iki kez sayıyor, yeterli olduğunu söylüyor ve sana pirinç fener jetonunu veriyor. Midene bu gece belli olacak. Omuzların şimdiden hafiflemiş.',
        },
        effect: {
          stats: { food: -14, water: -10, morale: 6 }, addItems: { communityToken: 1 },
          setFlags: ['camp_member', 'shelter_unlocked_camp'], rel: { marta: 10 }, trust: { marta: 6 }, helped: ['marta'],
        },
        tags: ['help'],
      },
      {
        id: 'promise_medicine',
        text: { en: 'Promise to bring medicine for the camp’s sick', tr: 'Kamptaki hastalar için ilaç getireceğine söz ver' },
        outcome: {
          en: 'Marta looks at the clinic tent, where a boy is coughing behind the canvas. “Five days,” she says. “Bring real medicine and you’re in. Come back empty and don’t come back.” She feeds you anyway, a bowl of thin soup, because that is who she is.',
          tr: 'Marta, kanvasın ardında bir çocuğun öksürdüğü revir çadırına bakıyor. “Beş gün,” diyor. “Gerçek ilaç getirirsen içeridesin. Eli boş gelirsen hiç gelme.” Yine de sana bir kâse sulu çorba veriyor, çünkü o böyle biri.',
        },
        effect: { stats: { food: 8, morale: 3 }, setFlags: ['promise_marta'], rel: { marta: 5 }, trust: { marta: 5 }, schedule: [{ eventId: 'dl_marta_promise', inDays: 5 }] },
        tags: ['trust', 'goal'],
      },
      {
        id: 'walk_away',
        text: { en: 'Keep your supplies and stay on your own', tr: 'Malzemeni kendine sakla, tek başına kal' },
        outcome: {
          en: '“Your choice,” Marta says, without unkindness, and writes nothing down. You walk back along the fence with everything you came with. Behind you the lanterns are being lit one by one, and you do not look back more than twice.',
          tr: '“Senin seçimin,” diyor Marta, kırıcı olmadan, ve hiçbir şey yazmıyor. Getirdiğin her şeyle çit boyunca geri yürüyorsun. Arkanda fenerler tek tek yakılıyor; dönüp en fazla iki kez bakıyorsun.',
        },
        effect: { stats: { morale: -4 }, rel: { marta: -5 } },
        tags: ['independent'],
      },
    ],
  },
];
