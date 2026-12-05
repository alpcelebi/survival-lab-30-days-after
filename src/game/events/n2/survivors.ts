import type { GameEvent } from '../../models/types';

/** Survivor events, chapters 3–5. Written by Agent 01-B. */
export const SURVIVORS: GameEvent[] = [
  {
    id: 'sv_nadia_favor', category: 'survivor', chapters: [3, 4, 5], minDay: 12, maxDay: 27, weight: 1.2,
    scene: 'pharmacy_interior', location: 'pharmacy', characters: ['nadia'],
    conditions: { minRel: { nadia: 15 }, charStates: { nadia: ['met', 'ally', 'companion'] } },
    title: { en: 'Nadia’s Favour', tr: 'Nadia’nın Ricası' },
    text: {
      en: 'Nadia closes the pharmacy door behind you and does not offer you tea, which is how you know it is serious. A diabetic boy at her clinic has three days of medicine left. There is a cooler of it at the old surgery on Weir Lane, but the lane flooded last week and the ground floor is under water. “I wouldn’t ask a stranger,” she says. “I’m asking you.” Her hands are steady. Her voice is not.',
      tr: 'Nadia arkandan eczanenin kapısını kapatıyor ve sana çay ikram etmiyor; işin ciddi olduğunu buradan anlıyorsun. Kliniğindeki şeker hastası bir çocuğun üç günlük ilacı kalmış. Weir Sokağı’ndaki eski muayenehanede bir soğutucu dolusu var ama sokak geçen hafta su altında kaldı, zemin kat suyun altında. “Bir yabancıdan istemezdim,” diyor. “Senden istiyorum.” Elleri sakin. Sesi değil.',
    },
    choices: [
      {
        id: 'wade', tags: ['help', 'risky'],
        text: { en: 'Wade into the flooded surgery for the cooler', tr: 'Soğutucu için su basmış muayenehaneye dal' },
        outcome: { en: 'The water is chest-high and black, but the cooler floats right where Nadia said. You push it home ahead of you like a raft. Nadia hugs you, wet as you are, and presses a sealed kit into your hands.', tr: 'Su göğüs hizasında ve simsiyah ama soğutucu tam Nadia’nın dediği yerde yüzüyor. Onu bir sal gibi önünde iterek geri getiriyorsun. Nadia sırılsıklam hâlinle sana sarılıyor ve eline mühürlü bir çanta tutuşturuyor.' },
        effect: { stats: { energy: -16, morale: 10 }, addItems: { firstAid: 1 }, rel: { nadia: 15 }, trust: { nadia: 15 }, helped: ['nadia'], charState: { nadia: 'ally' } },
        risk: { failChance: 0.35,
          outcome: { en: 'Something sharp under the water opens your leg and you have to turn back without the cooler. Nadia stitches you herself, silent and furious with herself, and sends someone else at first light.', tr: 'Suyun altındaki keskin bir şey bacağını yarıyor ve soğutucu olmadan geri dönmek zorunda kalıyorsun. Nadia seni kendisi dikiyor; sessiz ve kendine öfkeli. Şafakta başka birini gönderiyor.' },
          effect: { stats: { energy: -16, health: -14 }, rel: { nadia: 6 } } },
      },
      {
        id: 'kit', tags: ['help'], requires: { items: ['firstAid'] },
        text: { en: 'Give Nadia your own first aid kit to trade', tr: 'Takas etmesi için Nadia’ya kendi ilk yardım çantanı ver' },
        outcome: { en: 'Your kit is worth a lot to the right trader. Nadia knows one who has insulin and no bandages. She takes the kit, closes her eyes for a second, and says thank you twice.', tr: 'Çantan doğru tüccar için çok değerli. Nadia’nın tanıdığı birinde insülin var ama sargı yok. Çantayı alıyor, bir saniyeliğine gözlerini kapatıyor ve iki kez teşekkür ediyor.' },
        effect: { stats: { morale: 6 }, removeItems: { firstAid: 1 }, rel: { nadia: 12 }, trust: { nadia: 10 }, helped: ['nadia'] },
      },
      {
        id: 'refuse', tags: ['selfish', 'safe'],
        text: { en: 'Tell her you can’t risk it this close to the end', tr: 'Sona bu kadar yakınken bu riski alamayacağını söyle' },
        outcome: { en: 'Nadia nods as if she expected it, which is worse than anger. “Of course,” she says, and opens the door for you. You hear her already asking someone else before you reach the corner.', tr: 'Nadia bunu bekliyormuş gibi başını sallıyor; bu öfkeden daha kötü. “Elbette,” diyor ve kapıyı sana açıyor. Köşeye varmadan onun başka birine sormaya başladığını duyuyorsun.' },
        effect: { stats: { morale: -6 }, rel: { nadia: -10 }, trust: { nadia: -8 } },
      },
    ],
  },
  {
    id: 'sv_wren_return', category: 'survivor', chapters: [4, 5], minDay: 18, maxDay: 28, weight: 1.3,
    scene: 'rain_alley', characters: ['wren'],
    conditions: { flags: ['wren_saved'], notCharStates: { wren: ['gone', 'hostile'] } },
    title: { en: 'Wren Comes Back', tr: 'Wren Geri Dönüyor' },
    text: {
      en: 'You almost don’t recognise her: Wren walks without a limp now, a scarf over her mouth against the rain. She has been down the coast road and back. “I owe you,” she says, as if the words taste strange. “So here’s what I saw. Boats in the bay, waiting. Crews at the harbour practising with ropes and lights. Gate three.” She looks at the crowded street behind you and is already half turned to leave.',
      tr: 'Onu neredeyse tanımıyorsun: Wren artık aksamadan yürüyor, yağmura karşı ağzına bir atkı sarmış. Kıyı yolundan gidip dönmüş. “Sana borçluyum,” diyor; kelimelerin tadı tuhafmış gibi. “Gördüklerimi anlatayım. Koyda bekleyen tekneler. Limanda halatlar ve ışıklarla prova yapan ekipler. Üç numaralı kapı.” Arkandaki kalabalık sokağa bakıyor ve şimdiden yarı yarıya gitmek üzere dönmüş.',
    },
    choices: [
      {
        id: 'listen', tags: ['trust', 'goal'],
        text: { en: 'Thank her and ask about the coast road', tr: 'Ona teşekkür et ve kıyı yolunu sor' },
        outcome: { en: 'Wren draws the harbour in the wet dust of a car bonnet: the gates, the berths, the way the guards walk. Then she is gone, as quietly as she came. You trust her drawing more than any broadcast.', tr: 'Wren bir arabanın kaputundaki ıslak toza limanı çiziyor: kapılar, rıhtımlar, nöbetçilerin yürüyüşü. Sonra geldiği gibi sessizce gidiyor. Onun çizimine herhangi bir yayından daha çok güveniyorsun.' },
        effect: { stats: { morale: 6 }, setFlags: ['true_route'], clearFlags: ['false_route'], rel: { wren: 6 }, discover: ['evacZone'], learn: { en: 'Wren saw boats in the bay and crews rehearsing at Harbour Gate 3.', tr: 'Wren koyda bekleyen tekneler ve Liman 3 numaralı kapıda prova yapan ekipler gördü.' } },
      },
      {
        id: 'share', tags: ['help'], requires: { items: ['cannedFood'] },
        text: { en: 'Share your food for her road north', tr: 'Kuzey yolu için yiyeceğini onunla paylaş' },
        outcome: { en: 'Wren takes the tin with a nod that means more than thanks. In return she presses her brass compass into your hand. “I know the way by heart now. You don’t.” She tells you about Gate 3 before she goes.', tr: 'Wren konserveyi teşekkürden fazlasını anlatan bir baş selamıyla alıyor. Karşılığında pirinç pusulasını avucuna bırakıyor. “Ben yolu artık ezbere biliyorum. Sen bilmiyorsun.” Gitmeden önce sana 3 numaralı kapıyı anlatıyor.' },
        effect: { stats: { morale: 8 }, removeItems: { cannedFood: 1 }, addItems: { compass: 1 }, setFlags: ['true_route'], clearFlags: ['false_route'], rel: { wren: 12 }, helped: ['wren'], discover: ['evacZone'] },
      },
      {
        id: 'stay', tags: ['trust'], requires: { minRel: { wren: 20 } },
        text: { en: 'Ask her to stay until the thirtieth', tr: 'Otuzuncu güne kadar kalmasını iste' },
        outcome: { en: 'Wren looks at you for a long time. “Until the thirtieth,” she says. “Not a day longer.” She sleeps somewhere near your shelter, invisible but there, and the nights feel shorter for it.', tr: 'Wren uzun uzun sana bakıyor. “Otuzuncu güne kadar,” diyor. “Bir gün bile fazla değil.” Sığınağının yakınında bir yerde uyuyor; görünmez ama orada. Geceler bu yüzden daha kısa geliyor.' },
        effect: { stats: { morale: 10 }, rel: { wren: 10 }, trust: { wren: 10 }, charState: { wren: 'ally' }, shelter: { safety: 10 } },
      },
      {
        id: 'doubt', tags: ['independent'],
        text: { en: 'Tell her the radio says the station', tr: 'Ona radyonun istasyonu söylediğini anlat' },
        outcome: { en: 'Wren shrugs. “Radios say a lot of things.” She doesn’t argue and she doesn’t draw you anything. By the time you think to ask what she meant, she is a small figure at the end of the street.', tr: 'Wren omuz silkiyor. “Radyolar çok şey söyler.” Tartışmıyor, sana bir şey de çizmiyor. Ne demek istediğini sormak aklına geldiğinde, sokağın sonunda küçük bir siluet olmuş bile.' },
        effect: { stats: { morale: -2 }, rel: { wren: -4 } },
      },
    ],
  },
  {
    id: 'sv_novaks_return', category: 'survivor', chapters: [3, 4, 5], minDay: 13, maxDay: 27, weight: 1.3,
    scene: 'alley_encounter', characters: ['novaks'],
    conditions: { flags: ['novaks_turned_away'], notCharStates: { novaks: ['gone', 'safe'] }, notFlags: ['sv_novaks_return_amends'] },
    title: { en: 'The Novaks Again', tr: 'Yine Novaklar' },
    text: {
      en: 'In an alley behind the bakery you hear a voice you know. Ana Novak is crouched beside a pram loaded with blankets, her father Emil leaning on the wall, both children asleep on the bundle. They found a cellar after you turned them away, she says, and the rain took it two nights ago. She does not ask you for anything. She just tells you, the way you tell a stranger about the weather, and waits to see what kind of person you are now.',
      tr: 'Fırının arkasındaki bir ara sokakta tanıdık bir ses duyuyorsun. Ana Novak battaniyelerle yüklü bir bebek arabasının yanına çömelmiş; babası Emil duvara yaslanmış, iki çocuk bohçanın üstünde uyuyor. Onları geri çevirdikten sonra bir bodrum bulmuşlar, diyor; yağmur iki gece önce orayı da almış. Senden hiçbir şey istemiyor. Sadece anlatıyor, bir yabancıya havadan söz eder gibi, ve şimdi nasıl biri olduğunu görmeyi bekliyor.',
    },
    choices: [
      {
        id: 'shelter', tags: ['help'],
        text: { en: 'Bring them back to your shelter this time', tr: 'Bu kez onları sığınağına götür' },
        outcome: { en: 'It is crowded, and the children wake every hour, and your supplies drain faster. But Emil fixes your door hinge without being asked, and Ana looks at you differently now. The past is not undone. It is answered.', tr: 'Kalabalık; çocuklar her saat uyanıyor, erzakın daha hızlı tükeniyor. Ama Emil istenmeden kapının menteşesini onarıyor ve Ana sana artık farklı bakıyor. Geçmiş silinmiyor. Ona cevap veriliyor.' },
        effect: { stats: { food: -8, water: -6, morale: 10 }, shelter: { comfort: -10, condition: 6 }, rel: { novaks: 20 }, trust: { novaks: 15 }, helped: ['novaks'], setFlags: ['novaks_sheltered', 'sv_novaks_return_amends'] },
      },
      {
        id: 'supplies', tags: ['help'], requires: { items: ['cannedFood', 'waterBottle'] },
        text: { en: 'Give them food, water and directions to the school', tr: 'Onlara yiyecek, su ver ve okula giden yolu tarif et' },
        outcome: { en: 'You hand over a tin and a bottle and draw them a route to the school gym, where families are sleeping on mats. Ana squeezes your wrist. “Thank you for coming back,” she says, though they were the ones who did.', tr: 'Bir konserve ve bir şişe uzatıp onlara okul spor salonuna, ailelerin minderlerde uyuduğu yere giden yolu çiziyorsun. Ana bileğini sıkıyor. “Geri döndüğün için teşekkürler,” diyor, oysa dönenler onlardı.' },
        effect: { stats: { morale: 6 }, removeItems: { cannedFood: 1, waterBottle: 1 }, rel: { novaks: 14 }, helped: ['novaks'], setFlags: ['sv_novaks_return_amends'] },
      },
      {
        id: 'again', tags: ['selfish'],
        text: { en: 'Wish them luck and walk on', tr: 'Onlara iyi şanslar dile ve yürümeye devam et' },
        outcome: { en: 'Ana nods slowly, as if confirming something. Emil does not look up. You tell yourself there was nothing you could do, and you almost believe it by the time you reach your door.', tr: 'Ana bir şeyi doğrular gibi yavaşça başını sallıyor. Emil başını kaldırmıyor. Kendine yapabileceğin hiçbir şey olmadığını söylüyorsun ve kapına vardığında buna neredeyse inanıyorsun.' },
        effect: { stats: { morale: -8 }, rel: { novaks: -10 }, charState: { novaks: 'estranged' } },
      },
    ],
  },
  {
    id: 'sv_silas_pass', category: 'survivor', chapters: [4, 5], minDay: 18, maxDay: 25, weight: 1.2,
    scene: 'market_trade', characters: ['silas'],
    conditions: { notCharStates: { silas: ['hostile', 'gone'] } },
    title: { en: 'Silas Has Papers', tr: 'Silas’ta Belge Var' },
    text: {
      en: 'Silas has set up under a striped awning at the market, and today he is not selling tins. He is selling paper. Two kinds, he says, spreading them on a crate: a stamped evacuation pass, “very scarce, very real,” and a cheaper station boarding slip printed on glossy card. “Everyone wants a ticket out,” he says. “I just make sure the right people get them.” His smile is warm and his eyes are counting what you carry.',
      tr: 'Silas pazarda çizgili bir tentenin altına tezgâh kurmuş ve bugün konserve satmıyor. Kâğıt satıyor. İki çeşit, diyor ve onları bir kasanın üstüne yayıyor: mühürlü bir tahliye belgesi, “çok az, çok gerçek”, ve parlak kartona basılmış daha ucuz bir istasyon biniş fişi. “Herkes bir çıkış bileti istiyor,” diyor. “Ben sadece doğru insanların almasını sağlıyorum.” Gülümsemesi sıcak, gözleri taşıdıklarını sayıyor.',
    },
    choices: [
      {
        id: 'buy', tags: ['goal'], requires: { items: ['batteries', 'cannedFood'] },
        text: { en: 'Pay his full price for the stamped pass', tr: 'Mühürlü belge için istediği tam fiyatı öde' },
        outcome: { en: 'Two batteries and two tins change hands. Silas folds the pass into an envelope with surprising care. “Keep it dry and keep it quiet,” he says. You walk away feeling lighter and poorer at once.', tr: 'İki pil ve iki konserve el değiştiriyor. Silas belgeyi şaşırtıcı bir özenle bir zarfa katlıyor. “Kuru tut, sessiz tut,” diyor. Hem hafiflemiş hem fakirleşmiş hissederek uzaklaşıyorsun.' },
        effect: { removeItems: { batteries: 2, cannedFood: 2 }, addItems: { evacDocument: 1 }, rel: { silas: 6 }, setFlags: ['silas_deal'], schedule: [{ eventId: 'dl_silas_pass', inDays: 2 }] },
      },
      {
        id: 'friend', tags: ['trust'], visibleIf: { flags: ['silas_deal'] }, requires: { items: ['cannedFood'] },
        text: { en: 'Remind Silas you dealt fairly with him before', tr: 'Silas’a daha önce onunla dürüst alışveriş yaptığını hatırlat' },
        outcome: { en: 'Silas laughs. “A memory for faces and a memory for debts. Fine.” One tin, and the pass is yours. “Don’t tell anyone my prices go down,” he says. “It would ruin me.”', tr: 'Silas gülüyor. “Hem yüzleri hem borçları unutmayan biri. Peki.” Bir konserve ve belge senin. “Fiyatlarımın düştüğünü kimseye söyleme,” diyor. “Beni mahveder.”' },
        effect: { removeItems: { cannedFood: 1 }, addItems: { evacDocument: 1 }, rel: { silas: 8 }, schedule: [{ eventId: 'dl_silas_pass', inDays: 2 }] },
      },
      {
        id: 'slip', tags: ['risky'],
        text: { en: 'Buy the cheap station slip for a bandage', tr: 'Ucuz istasyon fişini bir sargı bezine al' },
        outcome: { en: 'The glossy card has a train on it and a stamp that looks official if you don’t look closely. It costs you a bandage. It also gives you something to hold on to, which may be the whole point.', tr: 'Parlak kartonun üstünde bir tren ve yakından bakmazsan resmî görünen bir mühür var. Sana bir sargı bezine mal oluyor. Ama tutunacak bir şey de veriyor; belki de bütün mesele bu.' },
        effect: { stats: { morale: 6 }, removeItems: { bandage: 1 }, setFlags: ['false_route', 'sv_silas_station_slip'] },
      },
      {
        id: 'walk', tags: ['independent', 'safe'],
        text: { en: 'Walk away from paper promises', tr: 'Kâğıttan vaatlere sırtını dön' },
        outcome: { en: 'Silas shrugs and turns his smile on the next customer. You keep your batteries and your doubts. Whatever gets you out of this city, you suspect it will not be bought under an awning.', tr: 'Silas omuz silkiyor ve gülümsemesini bir sonraki müşteriye çeviriyor. Pillerini de şüphelerini de koruyorsun. Seni bu şehirden ne çıkaracaksa, bir tente altında satın alınmayacağından şüpheleniyorsun.' },
        effect: { stats: { morale: 2 }, rel: { silas: -3 } },
      },
    ],
  },
  {
    id: 'sv_kai_family', category: 'survivor', chapters: [3, 4, 5], minDay: 13, maxDay: 28, weight: 1.4,
    scene: 'school_classroom', characters: ['kai'],
    conditions: { notCharStates: { kai: ['unknown', 'gone', 'safe'] }, notFlags: ['kai_family_found'] },
    title: { en: 'A Name on the Board', tr: 'Tahtadaki İsim' },
    text: {
      en: 'Kai finds you with chalk dust on his sleeves and a look you have not seen on him before. In a classroom at the school, families have written their names on the blackboard. Third row from the bottom: “Lena Arden — moved to St. Brann’s with Mum, east wing.” His sister’s handwriting. The note is nine days old. The hospital is across the river, and the bridge that way has been closed by people nobody wants to argue with.',
      tr: 'Kai kollarında tebeşir tozu ve onda daha önce hiç görmediğin bir bakışla seni buluyor. Okuldaki bir sınıfta aileler isimlerini kara tahtaya yazmış. Alttan üçüncü sıra: “Lena Arden — annemle St. Brann’a geçtik, doğu kanadı.” Kız kardeşinin el yazısı. Not dokuz günlük. Hastane nehrin karşısında ve o taraftaki köprüyü, kimsenin tartışmak istemediği insanlar kapatmış.',
    },
    choices: [
      {
        id: 'cross', tags: ['help', 'risky'],
        text: { en: 'Cross the river with him today', tr: 'Bugün onunla nehri geç' },
        outcome: { en: 'You go the long way, over a rail bridge and through a flooded underpass. In the east wing a girl screams Kai’s name, and then there are three people holding each other and you are standing in the doorway, unnecessary and perfectly happy.', tr: 'Uzun yoldan, bir demiryolu köprüsünün üstünden ve su basmış bir alt geçidin içinden gidiyorsunuz. Doğu kanadında bir kız Kai’nin adını haykırıyor; sonra birbirine sarılan üç kişi var ve sen kapıda, gereksiz ve tamamen mutlu duruyorsun.' },
        effect: { stats: { energy: -16, morale: 14 }, setFlags: ['kai_family_found'], rel: { kai: 20 }, trust: { kai: 15 }, helped: ['kai'], discover: ['hospital'] },
        risk: { failChance: 0.3,
          outcome: { en: 'The underpass is deeper than it looked and you are forced back, soaked and freezing, as the light fails. Kai doesn’t speak on the way home. You promise him tomorrow, and you see he doesn’t quite believe it.', tr: 'Alt geçit göründüğünden derin; ışık sönerken sırılsıklam ve donarak geri dönmek zorunda kalıyorsunuz. Kai eve dönüş yolunda konuşmuyor. Ona yarın için söz veriyorsun ve buna tam inanmadığını görüyorsun.' },
          effect: { stats: { energy: -18, health: -8, morale: -6 }, rel: { kai: 4 } } },
      },
      {
        id: 'marta', tags: ['help', 'trust'], requires: { minRel: { marta: 10 }, notFlags: ['camp_banned'] },
        text: { en: 'Ask Marta to send word through the camp’s runners', tr: 'Marta’dan kampın koşucularıyla haber göndermesini iste' },
        outcome: { en: 'Marta writes a note in her careful capitals and sends it with a runner who knows the bridge guards. By evening a reply comes back: they are safe, they are waiting, come tomorrow. Kai reads it twelve times.', tr: 'Marta özenli büyük harfleriyle bir not yazıp onu köprü bekçilerini tanıyan bir koşucuyla gönderiyor. Akşama doğru cevap geliyor: güvendeler, bekliyorlar, yarın gelin. Kai notu on iki kez okuyor.' },
        effect: { stats: { morale: 10 }, setFlags: ['kai_family_found'], rel: { kai: 15, marta: 4 }, helped: ['kai'] },
      },
      {
        id: 'later', tags: ['safe'],
        text: { en: 'Tell him to wait until the evacuation', tr: 'Ona tahliyeye kadar beklemesini söyle' },
        outcome: { en: '“They’ll be at the harbour,” you say. “Everyone will.” It is reasonable and it lands like a slap. Kai wipes the chalk off his hands and goes quiet in a way that worries you all evening.', tr: '“Limanda olacaklar,” diyorsun. “Herkes orada olacak.” Mantıklı ama bir tokat gibi iniyor. Kai ellerindeki tebeşiri siliyor ve bütün akşam seni endişelendiren bir şekilde susuyor.' },
        effect: { stats: { energy: 4, morale: -4 }, rel: { kai: -10 } },
      },
    ],
  },
  {
    id: 'sv_iris_rooftop', category: 'survivor', chapters: [3, 4, 5], minDay: 12, maxDay: 27, weight: 1.3,
    scene: 'rooftop_view', characters: ['iris'],
    conditions: { charStates: { iris: ['met', 'ally', 'companion'] }, minRel: { iris: 0 } },
    title: { en: 'Iris on the Roof', tr: 'Çatıdaki Iris' },
    text: {
      en: 'You find Iris on a rooftop at dusk, looking at the dark city as if she is reading it. “Every one of those buildings used to report to a screen I could see,” she says without turning. “Load, temperature, faults. I helped design the system that watched them.” She is quiet for a while. “My old notes are in the substation control room. I’ve been too much of a coward to go back alone.” She does not quite ask. She waits to see whether you will offer.',
      tr: 'Iris’i akşamüstü bir çatıda buluyorsun; karanlık şehre okuyormuş gibi bakıyor. “Bu binaların her biri eskiden benim görebildiğim bir ekrana rapor verirdi,” diyor arkasını dönmeden. “Yük, sıcaklık, arızalar. Onları izleyen sistemin tasarımına yardım ettim.” Bir süre susuyor. “Eski notlarım trafo merkezinin kontrol odasında. Tek başıma geri dönemeyecek kadar korkağım.” Tam olarak istemiyor. Teklif edip etmeyeceğini görmek için bekliyor.',
    },
    choices: [
      {
        id: 'go', tags: ['help', 'risky', 'trust'],
        text: { en: 'Walk with her to the substation control room', tr: 'Onunla trafo merkezinin kontrol odasına yürü' },
        outcome: { en: 'The control room is dark and smells of burnt dust. Iris finds her notebook under a fallen monitor and holds it for a long moment. On the way back she tells you her real job title, and the name of a project she is not ready to explain.', tr: 'Kontrol odası karanlık ve yanık toz kokuyor. Iris defterini devrilmiş bir monitörün altında buluyor ve uzun bir an elinde tutuyor. Dönüş yolunda sana gerçek unvanını ve henüz açıklamaya hazır olmadığı bir projenin adını söylüyor.' },
        effect: { stats: { energy: -12, morale: 6 }, rel: { iris: 12 }, trust: { iris: 12 }, helped: ['iris'], charState: { iris: 'ally' }, learn: { en: 'Iris was a grid authority engineer. She mentioned a project she called LANTERN-9, and would say no more.', tr: 'Iris şebeke idaresinde mühendismiş. FENER-9 adında bir projeden söz etti ve fazlasını söylemedi.' } },
        risk: { failChance: 0.3,
          outcome: { en: 'Someone has made a camp in the substation and does not want visitors. You leave quickly, with a bruised arm and without the notes. Iris thanks you anyway, and seems to mean it more than if you had succeeded.', tr: 'Biri trafo merkezine yerleşmiş ve ziyaretçi istemiyor. Kolunda bir morlukla ve notlar olmadan hızla çıkıyorsunuz. Iris yine de teşekkür ediyor ve başarsaydınız olacağından daha içten görünüyor.' },
          effect: { stats: { energy: -12, health: -8 }, rel: { iris: 8 }, trust: { iris: 6 } } },
      },
      {
        id: 'share', tags: ['trust'], requires: { items: ['cannedFood'] },
        text: { en: 'Open a tin, sit beside her and just listen', tr: 'Bir konserve aç, yanına otur ve sadece dinle' },
        outcome: { en: 'You eat cold beans from the tin and pass it back and forth. Iris talks about load curves and night shifts and the colleague who used to bring her coffee. You don’t understand half of it. She doesn’t need you to.', tr: 'Konserveden soğuk fasulyeyi yiyip elden ele geçiriyorsunuz. Iris yük eğrilerinden, gece vardiyalarından, ona kahve getiren meslektaşından söz ediyor. Yarısını anlamıyorsun. Anlamana ihtiyacı yok.' },
        effect: { stats: { morale: 6 }, removeItems: { cannedFood: 1 }, rel: { iris: 10 }, trust: { iris: 8 } },
      },
      {
        id: 'distrust', tags: ['independent'],
        text: { en: 'Tell her the grid people owe this city answers', tr: 'Şebekecilerin bu şehre cevap borçlu olduğunu söyle' },
        outcome: { en: 'Iris nods as though you had struck her and she had expected it. “Yes,” she says. “We do.” She leaves the rooftop before you. You were not wrong, but the evening feels colder than it did.', tr: 'Iris, sanki ona vurmuşsun ve bunu bekliyormuş gibi başını sallıyor. “Evet,” diyor. “Borçluyuz.” Çatıdan senden önce ayrılıyor. Haksız değildin ama akşam öncekinden daha soğuk geliyor.' },
        effect: { stats: { morale: -2 }, rel: { iris: -10 }, trust: { iris: -6 } },
      },
    ],
  },
];
