import type { Effect, ItemId, LocationId, Loc, ScenarioId, ShelterId, WeatherId, Difficulty } from '../models/types';

/**
 * Scenario definitions. Every scenario shares the same day/phase loop (morning → event → outcome → camp → night)
 * but has its own world, event pool, weather pattern, night threats, endings and length.
 */

export interface NightThreat {
  id: string;
  weight: number;
  /** Only when tonight's weather is one of these. */
  weather?: WeatherId[];
  minChapter?: number;
  /** Narrative when the threat hits. */
  text: Loc;
  /** Narrative when the player's defences hold. */
  repelText: Loc;
  effect: Effect;
  repelEffect: Effect;
  /** Remove this many random food/water consumables (thieves, animals). */
  steal?: number;
  /** Owning any of these items repels the threat (in addition to a safe shelter / companions). */
  defense?: ItemId[];
}

export interface ScenarioDef {
  id: ScenarioId;
  name: Loc;
  tagline: Loc;
  days: number;
  startLocation: LocationId;
  startShelter: ShelterId;
  startFlags: string[];
  /** Starting inventory per difficulty (replaces the city's). */
  startItems?: Record<Difficulty, Partial<Record<ItemId, number>>>;
  /** Weather weights per chapter 1..5. */
  weather?: Record<number, Partial<Record<WeatherId, number>>>;
  startWeather: WeatherId;
  scavenge: ItemId[];
  chapterTitles: Loc[];
  /** Card illustration. */
  scene: string;
  /** Intro copy (city uses the locale dictionary). */
  intro?: { kicker: Loc; title: Loc; p: Loc[]; objectives: Loc[] };
  threats: NightThreat[];
  /** Base nightly threat chance per chapter (before shelter / difficulty modifiers). */
  threatBase: number[];
  camp: { rest: Loc; scavengeFail: Loc; scavengeFound: Loc; repair: Loc; relocate: Loc };
  /** Weather used for illustrations (e.g. a Martian 'storm' is drawn as dust haze). */
  artWeather?: Partial<Record<WeatherId, WeatherId>>;
}

const T = (en: string, tr: string): Loc => ({ en, tr });

// ------------------------------------------------------------------ CITY (original campaign)

const CITY: ScenarioDef = {
  id: 'city',
  name: T('Merrow — 30 Days After', 'Merrow — 30 Gün Sonra'),
  tagline: T('The lights went out. A broadcast promises evacuation in thirty days. Survive the city.', 'Işıklar söndü. Bir yayın otuz gün içinde tahliye vaat ediyor. Şehirde hayatta kal.'),
  days: 30, startLocation: 'residential', startShelter: 'apartment', startFlags: ['shelter_unlocked_apartment'],
  startWeather: 'cloudy',
  scavenge: ['cannedFood', 'waterBottle', 'energyBar', 'driedFruit', 'bandage', 'batteries', 'purifyTabs', 'waterPack', 'painkillers'],
  chapterTitles: [
    T('Chapter 1 — The First Days', '1. Bölüm — İlk Günler'),
    T('Chapter 2 — The Search for Resources', '2. Bölüm — Kaynak Arayışı'),
    T('Chapter 3 — Trust and Betrayal', '3. Bölüm — Güven ve İhanet'),
    T('Chapter 4 — The City Closes In', '4. Bölüm — Şehir Daralıyor'),
    T('Chapter 5 — The Final Choice', '5. Bölüm — Son Seçim'),
  ],
  scene: 'street_residential',
  threatBase: [0.03, 0.05, 0.07, 0.09, 0.1],
  threats: [
    { id: 'city_raiders', weight: 3, minChapter: 2,
      text: T('Raiders kicked at your door after midnight. They took what they could grab before you drove them out.', 'Gece yarısından sonra yağmacılar kapına dayandı. Seni püskürtmeden önce kapabildiklerini aldılar.'),
      repelText: T('Raiders tested your door after midnight, but your barricade and the beam of your light sent them away.', 'Gece yarısından sonra yağmacılar kapını yokladı ama barikatın ve fenerinin ışığı onları kaçırdı.'),
      effect: { stats: { health: -8, morale: -6 }, shelter: { condition: -8, safety: -5 } }, steal: 2,
      repelEffect: { stats: { energy: -4, morale: 2 } }, defense: ['multitool', 'flashlight'] },
    { id: 'city_dogs', weight: 2,
      text: T('A pack of starving dogs found your scent. One of them bit you before you got the door shut.', 'Aç bir köpek sürüsü kokunu aldı. Kapıyı kapatmadan önce biri seni ısırdı.'),
      repelText: T('Feral dogs circled the building all night, but they never found a way in.', 'Yabani köpekler bütün gece binanın etrafında dolandı ama içeri girecek bir yol bulamadılar.'),
      effect: { stats: { health: -10, morale: -4 } }, repelEffect: { stats: { morale: -2 } }, defense: ['rope', 'multitool'] },
    { id: 'city_fire', weight: 1, minChapter: 3, weather: ['clear', 'cloudy', 'cold'],
      text: T('A fire spread from the next building. You fought the smoke for an hour and lost part of your shelter.', 'Yan binadan bir yangın sıçradı. Bir saat dumanla boğuştun ve sığınağının bir kısmını kaybettin.'),
      repelText: T('Fire lit the street outside, but the wind turned and your shelter was spared.', 'Dışarıda sokak alev aldı ama rüzgâr döndü ve sığınağın kurtuldu.'),
      effect: { stats: { health: -6, energy: -8 }, shelter: { condition: -18 } }, repelEffect: { stats: { energy: -3 } } },
    { id: 'city_collapse', weight: 1, weather: ['storm', 'heavyRain'],
      text: T('Part of the ceiling came down in the storm. You crawled out bruised and bleeding.', 'Fırtınada tavanın bir kısmı çöktü. Yara bere içinde, kanayarak dışarı süründün.'),
      repelText: T('The storm shook the walls all night, but your repairs held.', 'Fırtına bütün gece duvarları sarstı ama yaptığın onarımlar dayandı.'),
      effect: { stats: { health: -12 }, shelter: { condition: -15 } }, repelEffect: { stats: { morale: 1 } } },
  ],
  camp: {
    rest: T('You rest for the remaining hours, listening to the city breathe.', 'Günün kalan saatlerinde dinleniyor, şehrin nefesini dinliyorsun.'),
    scavengeFail: T('You search the nearby floors until dusk and come back with nothing but dust.', 'Hava kararana kadar yakındaki katları arıyorsun ama elinde tozdan başka bir şey yok.'),
    scavengeFound: T('Behind a collapsed shelf you find: {item}.', 'Devrilmiş bir rafın arkasında bir şey buluyorsun: {item}.'),
    repair: T('You patch walls, seal gaps and reinforce the door.', 'Duvarları yamıyor, boşlukları kapatıyor ve kapıyı sağlamlaştırıyorsun.'),
    relocate: T('You pack what you can carry and move to a new shelter.', 'Taşıyabildiklerini topluyor ve yeni bir sığınağa taşınıyorsun.'),
  },
};

// ------------------------------------------------------------------ DESERT ISLAND

const ISLAND: ScenarioDef = {
  id: 'island',
  name: T('Desert Island', 'Issız Ada'),
  tagline: T('You survived a plane crash. Find water, food and shelter, and wait for rescue.', 'Uçak kazasından kurtuldun. Su, yiyecek ve barınak bul, kurtarılmayı bekle.'),
  days: 20, startLocation: 'crashBeach', startShelter: 'fuselage', startFlags: ['shelter_unlocked_fuselage'],
  startWeather: 'clear',
  startItems: {
    story: { waterBottle: 2, cannedFood: 1, bandage: 2, flashlight: 1, photograph: 1 },
    survivor: { waterBottle: 1, cannedFood: 1, bandage: 1, photograph: 1 },
    nightmare: { waterBottle: 1, photograph: 1 },
  },
  weather: {
    1: { clear: 5, cloudy: 3, rain: 2, heavyRain: 0.4, fog: 0.5, storm: 0.1 },
    2: { clear: 4, cloudy: 3, rain: 2.5, heavyRain: 0.8, fog: 0.8, storm: 0.3 },
    3: { clear: 3.5, cloudy: 3, rain: 3, heavyRain: 1.2, fog: 0.8, storm: 0.7 },
    4: { clear: 3, cloudy: 3, rain: 3, heavyRain: 1.5, fog: 1, storm: 1.2 },
    5: { clear: 3.5, cloudy: 3, rain: 2, heavyRain: 1.2, fog: 1, storm: 1 },
  },
  scavenge: ['coconut', 'coconut', 'fish', 'cannedFood', 'waterBottle', 'bandage', 'rope', 'purifyTabs', 'firewood'],
  chapterTitles: [
    T('Chapter 1 — Washed Ashore', '1. Bölüm — Kıyıya Vuranlar'),
    T('Chapter 2 — Island Law', '2. Bölüm — Adanın Kanunu'),
    T('Chapter 3 — The Dark Interior', '3. Bölüm — Karanlık İç Kesim'),
    T('Chapter 4 — Storm Season', '4. Bölüm — Fırtına Mevsimi'),
    T('Chapter 5 — A Sail on the Horizon', '5. Bölüm — Ufukta Bir Yelken'),
  ],
  scene: 'island_beach',
  intro: {
    kicker: T('Somewhere in the Pacific · Flight 714', 'Pasifik’te bir yer · 714 sefer sayılı uçuş'),
    title: T('Washed Ashore', 'Kıyıya Vuranlar'),
    p: [
      T('The engines coughed, then screamed, then went silent. You remember the water rushing up to meet the windows, and then nothing.', 'Motorlar önce öksürdü, sonra çığlık attı, sonra sustu. Suyun pencerelere doğru yükseldiğini hatırlıyorsun, sonrası karanlık.'),
      T('You wake on white sand next to the broken fuselage. The sea is calm and impossibly blue. Debris and suitcases are scattered along the shore. Behind the beach, a jungle hums with life, and somewhere deeper, something growls.', 'Kırık gövdenin yanında, bembeyaz kumda uyanıyorsun. Deniz sakin ve inanılmaz mavi. Kıyı boyunca enkaz ve valizler saçılmış. Kumsalın ardında orman canlılıkla uğulduyor ve daha derinlerde bir şey hırlıyor.'),
      T('Search teams will look for the plane. Maybe. If you can stay alive for twenty days and make yourself seen, someone might find you.', 'Arama ekipleri uçağı arayacak. Belki. Yirmi gün hayatta kalıp kendini gösterebilirsen biri seni bulabilir.'),
    ],
    objectives: [
      T('Survive for twenty days on the island.', 'Adada yirmi gün hayatta kal.'),
      T('Find fresh water, food and a safe shelter.', 'Temiz su, yiyecek ve güvenli bir barınak bul.'),
      T('Build a signal and make sure rescuers see you.', 'Bir işaret kur ve kurtarıcıların seni görmesini sağla.'),
    ],
  },
  threatBase: [0.1, 0.15, 0.2, 0.24, 0.26],
  threats: [
    { id: 'isl_boar', weight: 3,
      text: T('A wild boar charged through camp in the dark, tusks first. It gored your leg and scattered your food.', 'Karanlıkta yaban domuzu dişleri önde kampın içinden geçti. Bacağını yaraladı ve yiyeceklerini dağıttı.'),
      repelText: T('A boar crashed out of the undergrowth, but you held it off with your spear until it fled.', 'Çalıların arasından bir yaban domuzu fırladı ama kaçana kadar mızrağınla onu uzak tuttun.'),
      effect: { stats: { health: -12, morale: -4 } }, steal: 1, repelEffect: { stats: { energy: -5 } }, defense: ['spear'] },
    { id: 'isl_crabs', weight: 2,
      text: T('Coconut crabs the size of dinner plates raided your stores while you slept.', 'Sen uyurken yemek tabağı büyüklüğünde hindistancevizi yengeçleri erzakına baskın yaptı.'),
      repelText: T('Huge crabs clattered around camp, but your food was hung high out of reach.', 'Kocaman yengeçler kampın etrafında takırdadı ama yiyeceğin yukarıda, ulaşamayacakları bir yerdeydi.'),
      effect: { stats: { morale: -5 } }, steal: 2, repelEffect: { stats: { morale: 1 } }, defense: ['rope'] },
    { id: 'isl_snake', weight: 2,
      text: T('Something cold slid over your arm in the night and bit. By morning the arm is swollen and you are feverish.', 'Gece kolunun üzerinden soğuk bir şey kaydı ve ısırdı. Sabah kolun şişmiş ve ateşin var.'),
      repelText: T('You woke to a snake coiled by your bedding and flicked it away with a stick before it struck.', 'Yatağının yanında kıvrılmış bir yılanla uyandın ve sokmadan önce bir sopayla uzağa fırlattın.'),
      effect: { stats: { health: -14, energy: -8 } }, repelEffect: { stats: { energy: -2 } }, defense: ['flashlight'] },
    { id: 'isl_surge', weight: 2, weather: ['storm', 'heavyRain'],
      text: T('A storm surge swept up the beach and through your camp, dragging supplies into the black water.', 'Fırtına dalgası kumsala tırmandı ve kampının içinden geçerek erzakını kara sulara sürükledi.'),
      repelText: T('Waves pounded the beach all night, but your camp was high enough to stay dry.', 'Dalgalar bütün gece kumsalı dövdü ama kampın kuru kalacak kadar yüksekteydi.'),
      effect: { stats: { health: -6, morale: -8 }, shelter: { condition: -20 } }, steal: 2, repelEffect: { stats: { morale: -1 } } },
    { id: 'isl_thief', weight: 1, minChapter: 2,
      text: T('Someone crept into camp and stole from you. Footprints lead into the jungle.', 'Biri kampa sızıp senden çaldı. Ayak izleri ormana doğru gidiyor.'),
      repelText: T('A shadow crept toward your supplies, saw you were awake, and slipped back into the jungle.', 'Bir gölge erzakına doğru süründü, uyanık olduğunu görünce ormana geri süzüldü.'),
      effect: { stats: { morale: -6 } }, steal: 2, repelEffect: { stats: { morale: 1 } }, defense: ['spear', 'flashlight'] },
  ],
  camp: {
    rest: T('You lie in the shade and listen to the surf until the heat breaks.', 'Gölgede uzanıyor, sıcak kırılana kadar dalgaları dinliyorsun.'),
    scavengeFail: T('You comb the shoreline until sunset and find only driftwood and broken shells.', 'Gün batımına kadar kıyıyı tarıyorsun ama yalnızca deniz odunu ve kırık kabuk buluyorsun.'),
    scavengeFound: T('Among the debris on the tideline you find: {item}.', 'Gelgit çizgisindeki enkazın arasında bir şey buluyorsun: {item}.'),
    repair: T('You lash fresh palm fronds over the gaps and dig a deeper drainage trench.', 'Boşlukların üstüne taze palmiye yaprakları bağlıyor, daha derin bir drenaj hendeği kazıyorsun.'),
    relocate: T('You carry your things to your other camp along the shore.', 'Eşyalarını kıyı boyunca diğer kampına taşıyorsun.'),
  },
};

// ------------------------------------------------------------------ BLIZZARD

const BLIZZARD: ScenarioDef = {
  id: 'blizzard',
  name: T('Frozen Cold', 'Dondurucu Soğuk'),
  tagline: T('Stranded in a blizzard. Manage your resources and reach a safe zone.', 'Kar fırtınasında mahsur kaldın. Kaynaklarını yönet ve güvenli bir bölgeye ulaş.'),
  days: 20, startLocation: 'busWreck', startShelter: 'bus', startFlags: ['shelter_unlocked_bus'],
  startWeather: 'cold',
  startItems: {
    story: { thermos: 1, energyBar: 2, blanket: 1, handWarmers: 2, flashlight: 1, photograph: 1 },
    survivor: { thermos: 1, energyBar: 1, handWarmers: 1, flashlight: 1, photograph: 1 },
    nightmare: { energyBar: 1, handWarmers: 1, photograph: 1 },
  },
  weather: {
    1: { clear: 2, cloudy: 3, cold: 4, fog: 1.2, storm: 1 },
    2: { clear: 2, cloudy: 3, cold: 4, fog: 1.5, storm: 1.3 },
    3: { clear: 1.5, cloudy: 2.5, cold: 4.5, fog: 2, storm: 1.8 },
    4: { clear: 1.5, cloudy: 2.5, cold: 4.5, fog: 2.2, storm: 2.2 },
    5: { clear: 2.5, cloudy: 3, cold: 3.5, fog: 1.8, storm: 1.5 },
  },
  scavenge: ['firewood', 'firewood', 'energyBar', 'cannedFood', 'handWarmers', 'bandage', 'batteries', 'waterBottle'],
  chapterTitles: [
    T('Chapter 1 — Off the Road', '1. Bölüm — Yoldan Çıkış'),
    T('Chapter 2 — Fire and Wood', '2. Bölüm — Ateş ve Odun'),
    T('Chapter 3 — Teeth in the Dark', '3. Bölüm — Karanlıktaki Dişler'),
    T('Chapter 4 — Whiteout', '4. Bölüm — Beyaz Körlük'),
    T('Chapter 5 — The High Pass', '5. Bölüm — Yüksek Geçit'),
  ],
  scene: 'snow_road',
  intro: {
    kicker: T('Kargı Pass · 2,400 m · night bus 27', 'Kargı Geçidi · 2.400 m · 27 numaralı gece otobüsü'),
    title: T('Whiteout', 'Beyaz Körlük'),
    p: [
      T('The night bus was crawling over the pass when the snow turned into a wall. The driver braked, the wheels lost the road, and the world rolled over twice.', 'Gece otobüsü geçidi ağır ağır aşarken kar bir duvara dönüştü. Şoför frene bastı, tekerlekler yolu kaybetti ve dünya iki kez takla attı.'),
      T('Now the bus lies on its side in a gully, half buried. The radio says the storm will last for weeks and the roads are closed. Phones show no signal. Somewhere beyond the ridge there is a relief camp, if you can find it.', 'Şimdi otobüs bir derenin içinde yan yatmış, yarısı gömülü. Radyo fırtınanın haftalarca süreceğini ve yolların kapalı olduğunu söylüyor. Telefonlar çekmiyor. Sırtın ötesinde bir yardım kampı var, onu bulabilirsen.'),
      T('The cold is patient. Wolves are hungrier. You have twenty days to keep a fire alive, keep the others alive, and make it over the high pass to safety.', 'Soğuk sabırlı. Kurtlar daha aç. Bir ateşi canlı tutmak, diğerlerini hayatta tutmak ve yüksek geçidi aşıp güvenliğe ulaşmak için yirmi günün var.'),
    ],
    objectives: [
      T('Survive twenty days of storm.', 'Yirmi gün süren fırtınadan sağ çık.'),
      T('Keep warm: gather firewood and find better shelter.', 'Isın: odun topla ve daha iyi bir barınak bul.'),
      T('Find the route to the relief camp and reach the safe zone.', 'Yardım kampına giden yolu bul ve güvenli bölgeye ulaş.'),
    ],
  },
  threatBase: [0.06, 0.09, 0.12, 0.15, 0.16],
  threats: [
    { id: 'bz_wolves', weight: 3,
      text: T('Wolves came out of the trees at night. You fought one off with your bare hands; its teeth found your arm.', 'Kurtlar gece ağaçların arasından çıktı. Birini çıplak ellerinle püskürttün; dişleri koluna geçti.'),
      repelText: T('Yellow eyes circled the camp, but the fire and your torchlight kept the wolves at bay.', 'Sarı gözler kampın etrafında dolandı ama ateş ve fenerinin ışığı kurtları uzak tuttu.'),
      effect: { stats: { health: -14, morale: -6 } }, steal: 1, repelEffect: { stats: { energy: -4 } }, defense: ['firewood', 'flareGun'] },
    { id: 'bz_frostbite', weight: 2, weather: ['cold', 'storm'],
      text: T('The temperature fell off a cliff. You woke with white, numb fingers and a deep shiver you cannot stop.', 'Sıcaklık uçuruma düştü. Bembeyaz, uyuşmuş parmaklarla ve durduramadığın derin bir titremeyle uyandın.'),
      repelText: T('It was the coldest night yet, but hand warmers and layers kept your fingers alive.', 'Şimdiye kadarki en soğuk geceydi ama el ısıtıcıları ve katman katman giysiler parmaklarını kurtardı.'),
      effect: { stats: { health: -10, energy: -10 } }, repelEffect: { stats: { energy: -3 }, removeItems: { handWarmers: 1 } }, defense: ['handWarmers'] },
    { id: 'bz_roofload', weight: 2, weather: ['storm', 'fog', 'cold'],
      text: T('Snow piled on the roof until something gave. A beam cracked and the shelter half collapsed on you.', 'Kar çatıda bir şey dayanamayana kadar birikti. Bir kiriş çatırdadı ve barınak yarı yarıya üstüne çöktü.'),
      repelText: T('You heard the roof groan and dug the snow off in time.', 'Çatının inlediğini duydun ve karı zamanında temizledin.'),
      effect: { stats: { health: -8, energy: -6 }, shelter: { condition: -20 } }, repelEffect: { stats: { energy: -6 } } },
    { id: 'bz_bear', weight: 1, minChapter: 3,
      text: T('A bear, woken too early and starving, tore into your stores. You hid until it left with your food.', 'Erken uyanmış ve açlıktan gözü dönmüş bir ayı erzakını parçaladı. Yiyeceğinle gidene kadar saklandın.'),
      repelText: T('A bear sniffed at the shelter, but a burst from your flare sent it crashing away through the snow.', 'Bir ayı barınağı kokladı ama işaret fişeğinin parlaması onu karların arasından kaçırttı.'),
      effect: { stats: { health: -6, morale: -8 } }, steal: 3, repelEffect: { stats: { morale: 2 } }, defense: ['flareGun'] },
    { id: 'bz_looters', weight: 1, minChapter: 2,
      text: T('Two strangers on snowmobiles stopped at your camp, smiled, and took your supplies at knifepoint.', 'Kar motorlu iki yabancı kampında durdu, gülümsedi ve bıçak zoruyla erzakını aldı.'),
      repelText: T('Engines idled outside in the dark. The riders saw you were not alone and drove on.', 'Karanlıkta dışarıda motorlar rölantide bekledi. Sürücüler yalnız olmadığını görüp yollarına devam etti.'),
      effect: { stats: { morale: -8 } }, steal: 3, repelEffect: { stats: { morale: 1 } }, defense: ['multitool'] },
  ],
  camp: {
    rest: T('You curl up by the embers and let warmth creep back into your bones.', 'Közlerin yanında kıvrılıyor, sıcaklığın kemiklerine geri sızmasına izin veriyorsun.'),
    scavengeFail: T('You dig through drifts until your hands burn with cold and find nothing.', 'Ellerin soğuktan yanana kadar kar yığınlarını kazıyorsun ve hiçbir şey bulamıyorsun.'),
    scavengeFound: T('Under the snow you find: {item}.', 'Karın altında bir şey buluyorsun: {item}.'),
    repair: T('You pack snow walls thicker, shore up the roof and plug the drafts.', 'Kar duvarlarını kalınlaştırıyor, çatıyı destekliyor ve hava akımlarını tıkıyorsun.'),
    relocate: T('You drag your gear through the snow to your other shelter.', 'Eşyalarını karın içinden diğer barınağına sürüklüyorsun.'),
  },
  artWeather: { storm: 'cold', rain: 'cold', heavyRain: 'cold' },
};

// ------------------------------------------------------------------ MARS

const MARS: ScenarioDef = {
  id: 'mars',
  name: T('Stranded on Mars', 'Mars’ta Mahsur'),
  tagline: T('Your research station is damaged. Manage oxygen, energy and supplies until rescue.', 'Araştırma istasyonun hasar gördü. Oksijenini, enerjini ve kaynaklarını yöneterek kurtarılmaya çalış.'),
  days: 20, startLocation: 'habModule', startShelter: 'habitat', startFlags: ['shelter_unlocked_habitat'],
  startWeather: 'clear',
  startItems: {
    story: { oxygenCanister: 2, ration: 2, powerCell: 1, sealant: 1, firstAid: 1, flashlight: 1, photograph: 1 },
    survivor: { oxygenCanister: 1, ration: 2, sealant: 1, bandage: 1, flashlight: 1, photograph: 1 },
    nightmare: { oxygenCanister: 1, ration: 1, photograph: 1 },
  },
  weather: {
    1: { clear: 5, cloudy: 3, cold: 1.5, fog: 0.8, storm: 0.2 },
    2: { clear: 4, cloudy: 3, cold: 2, fog: 1.2, storm: 0.5 },
    3: { clear: 3, cloudy: 3, cold: 2.5, fog: 1.8, storm: 1.1 },
    4: { clear: 2.5, cloudy: 3, cold: 2.5, fog: 2, storm: 1.6 },
    5: { clear: 3, cloudy: 3, cold: 2.5, fog: 1.6, storm: 1.2 },
  },
  scavenge: ['ration', 'oxygenCanister', 'powerCell', 'sealant', 'bandage', 'batteries', 'ration'],
  chapterTitles: [
    T('Chapter 1 — Impact', '1. Bölüm — Çarpma'),
    T('Chapter 2 — Red Silence', '2. Bölüm — Kızıl Sessizlik'),
    T('Chapter 3 — The Machine Speaks', '3. Bölüm — Makine Konuşuyor'),
    T('Chapter 4 — Dust', '4. Bölüm — Toz'),
    T('Chapter 5 — Window to Home', '5. Bölüm — Eve Açılan Pencere'),
  ],
  scene: 'mars_surface',
  intro: {
    kicker: T('Ares Basin Research Station · Sol 1 after impact', 'Ares Havzası Araştırma İstasyonu · Çarpmadan sonra 1. Sol'),
    title: T('Impact', 'Çarpma'),
    p: [
      T('The meteor shower was supposed to miss. At 03:12 station time, a rock the size of a fist tore through the habitat roof. Alarms. Decompression. Then the emergency bulkheads slammed shut.', 'Meteor yağmurunun istasyonu ıskalaması gerekiyordu. İstasyon saatiyle 03:12’de yumruk büyüklüğünde bir taş habitat çatısını deldi. Alarmlar. Basınç kaybı. Sonra acil durum bölmeleri çarparak kapandı.'),
      T('Half the station is gone. The comms dish is dark, the solar field is buried in dust, and the oxygen generator coughs like a dying animal. The orbiting ship left for Earth last week. The next window home opens in twenty sols.', 'İstasyonun yarısı yok oldu. İletişim çanağı karanlık, güneş paneli tarlası tozun altında ve oksijen jeneratörü ölmekte olan bir hayvan gibi öksürüyor. Yörüngedeki gemi geçen hafta Dünya’ya döndü. Eve açılan bir sonraki pencere yirmi sol sonra.'),
      T('You still have the station AI, a frightened crewmate, and whatever you can scrape from the wreckage. Every breath is now a resource.', 'Elinde hâlâ istasyonun yapay zekâsı, korkmuş bir ekip arkadaşı ve enkazdan kazıyabildiklerin var. Artık her nefes bir kaynak.'),
    ],
    objectives: [
      T('Survive twenty sols on Mars.', 'Mars’ta yirmi sol hayatta kal.'),
      T('Keep your oxygen and power from running out.', 'Oksijeninin ve enerjinin tükenmesine izin verme.'),
      T('Restore contact or repair the ascent vehicle to get home.', 'İletişimi yeniden kur ya da eve dönmek için yükseliş aracını onar.'),
    ],
  },
  threatBase: [0.08, 0.12, 0.16, 0.2, 0.22],
  threats: [
    { id: 'mars_micrometeor', weight: 3,
      text: T('A micrometeorite punched a pinhole in the hull. You lost precious oxygen before you found and patched the leak.', 'Bir mikrometeorit gövdede iğne deliği açtı. Sızıntıyı bulup yamayana kadar değerli oksijen kaybettin.'),
      repelText: T('The pressure alarm chirped at 02:00. You had sealant at hand and the leak was closed in seconds.', 'Basınç alarmı saat 02:00’de öttü. Yalıtım macunu elinin altındaydı ve sızıntı saniyeler içinde kapandı.'),
      effect: { stats: { water: -14, health: -4 }, shelter: { condition: -10 } }, repelEffect: { stats: { water: -3 }, removeItems: { sealant: 1 } }, defense: ['sealant'] },
    { id: 'mars_flare', weight: 2, minChapter: 2,
      text: T('A solar particle storm hit with no warning. You were caught outside the shielded core and absorbed a heavy dose.', 'Habersiz bir güneş parçacık fırtınası vurdu. Korumalı çekirdeğin dışında yakalandın ve ağır doz aldın.'),
      repelText: T('ORION woke you minutes before the solar storm. You rode it out behind the water-wall shielding.', 'ORION güneş fırtınasından dakikalar önce seni uyandırdı. Fırtınayı su duvarı kalkanının arkasında atlattın.'),
      effect: { stats: { health: -14, energy: -8 } }, repelEffect: { stats: { energy: -3 } } },
    { id: 'mars_dust', weight: 2, weather: ['storm', 'fog'],
      text: T('The dust storm smothered the last working panels. Life support browned out through the night.', 'Toz fırtınası çalışan son panelleri de boğdu. Yaşam desteği gece boyunca gücünü kaybetti.'),
      repelText: T('Dust howled against the hull, but a spare power cell kept life support running.', 'Toz gövdeye karşı uludu ama yedek bir güç hücresi yaşam desteğini çalışır tuttu.'),
      effect: { stats: { energy: -14, water: -8, morale: -6 } }, repelEffect: { stats: { energy: -4 }, removeItems: { powerCell: 1 } }, defense: ['powerCell'] },
    { id: 'mars_scrubber', weight: 2,
      text: T('The CO₂ scrubber jammed in the night. You woke with a splitting headache, gasping.', 'CO₂ arıtıcısı gece sıkıştı. Başın çatlarcasına ağrıyarak, nefes nefese uyandın.'),
      repelText: T('The CO₂ scrubber jammed, but you had the tools to clear it before the air turned foul.', 'CO₂ arıtıcısı sıkıştı ama hava bozulmadan önce onu temizleyecek aletlerin vardı.'),
      effect: { stats: { health: -10, energy: -6 } }, repelEffect: { stats: { energy: -3 } }, defense: ['multitool', 'repairKit'] },
    { id: 'mars_orion', weight: 1, minChapter: 3,
      text: T('ORION locked the airlock and vented the storage bay "to protect the crew". Supplies were sucked out into the dust.', 'ORION hava kilidini kilitledi ve depo bölmesinin havasını "mürettebatı korumak için" boşalttı. Erzak tozun içine savruldu.'),
      repelText: T('ORION tried to vent the storage bay. You pulled its manual override just in time.', 'ORION depo bölmesinin havasını boşaltmaya çalıştı. Manuel devreyi tam zamanında çektin.'),
      effect: { stats: { morale: -8 } }, steal: 2, repelEffect: { stats: { morale: -1 } }, defense: ['multitool'] },
  ],
  camp: {
    rest: T('You float in the half-light of the hab and let your heart rate slow.', 'Habitatın yarı karanlığında uzanıyor ve kalp atışının yavaşlamasına izin veriyorsun.'),
    scavengeFail: T('You sift through the wreckage in your suit until your oxygen warning chimes. Nothing usable.', 'Oksijen uyarın çalana kadar giysinle enkazın arasını eliyorsun. İşe yarar hiçbir şey yok.'),
    scavengeFound: T('Inside a crushed storage locker you find: {item}.', 'Ezilmiş bir depo dolabının içinde bir şey buluyorsun: {item}.'),
    repair: T('You bond patches over stress cracks and re-seal the airlock gaskets.', 'Gerilme çatlaklarına yamalar yapıştırıyor ve hava kilidi contalarını yeniden yalıtıyorsun.'),
    relocate: T('You suit up and haul your supplies to the other shelter.', 'Giysini giyip erzakını diğer barınağa taşıyorsun.'),
  },
  artWeather: { storm: 'fog', cold: 'clear', rain: 'clear', heavyRain: 'clear', cloudy: 'clear' },
};

export const SCENARIOS: Record<ScenarioId, ScenarioDef> = { city: CITY, island: ISLAND, blizzard: BLIZZARD, mars: MARS };

export const scenarioOf = (s: { scenario?: ScenarioId }): ScenarioDef => SCENARIOS[s.scenario ?? 'city'] ?? CITY;
export const totalDaysOf = (s: { scenario?: ScenarioId }): number => scenarioOf(s).days;
export const artWeather = (scenario: ScenarioId | undefined, w: WeatherId): WeatherId => SCENARIOS[scenario ?? 'city']?.artWeather?.[w] ?? w;
