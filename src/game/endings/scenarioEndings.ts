import type { EndingDef } from '../models/types';

/**
 * Endings of the island, blizzard and Mars scenarios. Evaluated in ascending priority within the scenario;
 * the last ending of each scenario has an empty condition and is the deterministic fallback.
 */
export const SCENARIO_ENDINGS: EndingDef[] = [
  // ---------------------------------------------------------------- Desert island
  {
    id: 'islandRaft', scenario: 'island', art: 'ending_islandRaft', priority: 11,
    conditions: { flags: ['final_isl_raft', 'raft_built', 'raft_sail'] },
    title: { en: 'Beyond the Reef', tr: 'Resifin Ötesinde' },
    text: {
      en: 'You pushed the raft through the surf at dawn, the sail made of fuselage fabric snapping in the wind. For three days there was nothing but blue, salt and the creak of rope. On the fourth morning a fishing boat crossed your path, and a stranger’s hands pulled you aboard. Nobody had found you. You found them. Years later you still keep a piece of that sail, folded in a drawer, because it reminds you that waiting is not the only way to be saved.',
      tr: 'Şafak vakti salı dalgaların arasından ittin; uçak gövdesinin kumaşından yapılmış yelken rüzgârda çırpındı. Üç gün boyunca maviden, tuzdan ve halat gıcırtısından başka bir şey yoktu. Dördüncü sabah bir balıkçı teknesi yolunu kesti ve bir yabancının elleri seni güverteye çekti. Seni kimse bulmadı. Sen onları buldun. Yıllar sonra o yelkenin bir parçasını hâlâ bir çekmecede katlanmış olarak saklıyorsun; çünkü sana kurtulmanın tek yolunun beklemek olmadığını hatırlatıyor.',
    },
    summary: { en: 'Launch the finished raft with a sail on Day 20.', tr: '20. günde yelkeni takılmış, tamamlanmış salı denize indir.' },
  },
  {
    id: 'islandRescue', scenario: 'island', art: 'ending_islandRescue', priority: 12,
    conditions: { flags: ['final_isl_signal', 'signal_fire'], anyFlags: ['radio_fixed', 'ship_seen'] },
    title: { en: 'Smoke on the Horizon', tr: 'Ufuktaki Duman' },
    text: {
      en: 'The signal fire roared on the cliffs and black smoke climbed into the sky like a finger pointing at you. Someone was already looking: they had heard your mayday, or remembered the strange flare from days before. By noon a coast guard ship was anchored in the lagoon and a boat was cutting through the reef. You stood on the sand where you had woken twenty days earlier, sunburned, thin and alive, and for the first time since the crash you let yourself cry.',
      tr: 'İşaret ateşi kayalıklarda gürledi ve kara duman gökyüzüne seni gösteren bir parmak gibi yükseldi. Biri zaten bakıyordu: imdat çağrını duymuşlardı ya da günler önceki o tuhaf işaret fişeğini hatırlamışlardı. Öğleye doğru bir sahil güvenlik gemisi lagüne demir attı ve bir bot resifi yararak geldi. Yirmi gün önce uyandığın kumun üstünde durdun; güneşten yanmış, zayıf ve hayattaydın. Kazadan beri ilk kez ağlamana izin verdin.',
    },
    summary: { en: 'Light the signal fire on Day 20 after repairing the radio or signalling the passing ship.', tr: 'Radyoyu onardıktan ya da geçen gemiye işaret verdikten sonra 20. günde işaret ateşini yak.' },
  },
  {
    id: 'islandCastaway', scenario: 'island', art: 'ending_islandCastaway', priority: 13,
    conditions: {},
    title: { en: 'Castaway', tr: 'Kazazede' },
    text: {
      en: 'The twentieth day came and went, and the sea stayed empty. You did not give up. You moved the signal stones, mended the roof again, and taught yourself the names of the stars. It took another month before a research vessel came to service the old weather station on the hill and found a sunburned stranger waiting by the door. They asked how you had survived. You did not know how to answer. One day at a time, you said. One choice at a time.',
      tr: 'Yirminci gün geldi geçti ve deniz boş kaldı. Pes etmedin. İşaret taşlarının yerini değiştirdin, çatıyı yine onardın ve kendine yıldızların adlarını öğrettin. Tepedeki eski hava istasyonunun bakımı için gelen bir araştırma gemisinin kapının yanında bekleyen güneş yanığı bir yabancı bulması bir ay daha sürdü. Nasıl hayatta kaldığını sordular. Ne cevap vereceğini bilemedin. Her seferinde bir gün, dedin. Her seferinde bir seçim.',
    },
    summary: { en: 'Survive the twenty days without a working way off the island.', tr: 'Adadan çıkmanın işe yarar bir yolu olmadan yirmi günü tamamla.' },
  },
  // ---------------------------------------------------------------- Blizzard
  {
    id: 'blizzardSafeZone', scenario: 'blizzard', art: 'ending_blizzardSafeZone', priority: 21,
    conditions: { flags: ['final_bz_march', 'route_known'], anyItems: ['snowshoes', 'compass'] },
    title: { en: 'Over the High Pass', tr: 'Yüksek Geçidin Ötesinde' },
    text: {
      en: 'You left before dawn, roped together, following the marks you had cut into the rocks days before. The wind tried to tear you off the ridge twice. Then the clouds split, and below you, in the next valley, the floodlights of the relief camp burned like a small city. Rescuers ran up the slope to meet you. Someone wrapped you in a foil blanket, someone pressed hot soup into your hands, and someone counted heads and said the most beautiful word you have ever heard: everyone.',
      tr: 'Şafaktan önce, birbirinize iple bağlı halde, günler önce kayalara kazıdığın işaretleri izleyerek yola çıktınız. Rüzgâr iki kez seni sırttan koparmaya çalıştı. Sonra bulutlar yarıldı ve aşağıda, bir sonraki vadide, yardım kampının projektörleri küçük bir şehir gibi yanıyordu. Kurtarıcılar sizi karşılamak için yokuşa koştu. Biri seni folyo bir battaniyeye sardı, biri ellerine sıcak çorba tutuşturdu ve biri kafa saydı ve duyduğun en güzel kelimeyi söyledi: herkes.',
    },
    summary: { en: 'March over the high pass on Day 20 knowing the route, with snowshoes or a compass.', tr: '20. günde güzergâhı bilerek, kar ayakkabısı ya da pusulayla yüksek geçidi aş.' },
  },
  {
    id: 'blizzardAirlift', scenario: 'blizzard', art: 'ending_blizzardAirlift', priority: 22,
    conditions: { flags: ['final_bz_signal', 'radio_contact'] },
    title: { en: 'Rotor Blades', tr: 'Pervane Sesi' },
    text: {
      en: 'The storm broke for six hours on the twentieth morning, exactly as the ranger radio had promised. You fired the flare into a sky so blue it hurt, and within minutes you heard it: the heavy, chopping heartbeat of a helicopter climbing up the valley. The pilot landed in the clearing you had stamped flat in the snow. As you lifted off, you looked down at the black specks of your camp and the wreck of the bus, already disappearing under fresh white, as if the mountain was erasing the evidence.',
      tr: 'Fırtına yirminci sabah, korucu telsizinin söylediği gibi tam altı saatliğine dindi. İşaret fişeğini canını yakacak kadar mavi bir gökyüzüne ateşledin ve dakikalar içinde duydun: vadiden tırmanan bir helikopterin ağır, kesik kesik kalp atışı. Pilot karda düzleştirdiğin açıklığa indi. Havalanırken aşağıya, kampının kara noktalarına ve otobüsün enkazına baktın; dağ kanıtları siliyormuş gibi şimdiden taze beyazın altında kayboluyorlardı.',
    },
    summary: { en: 'Signal for a helicopter on Day 20 after making radio contact.', tr: 'Telsiz bağlantısı kurduktan sonra 20. günde helikoptere işaret ver.' },
  },
  {
    id: 'blizzardThaw', scenario: 'blizzard', art: 'ending_blizzardThaw', priority: 23,
    conditions: {},
    title: { en: 'The Thaw', tr: 'Çözülme' },
    text: {
      en: 'You never made it over the pass. Instead you dug in, burned what you could, rationed what you had and listened to the wind for twenty nights. When the storm finally exhausted itself, a snowplough came grinding up the road from the south and found smoke rising from the gully. The driver stared at you for a long time before he spoke. People had stopped searching days ago. You had not stopped surviving. That turned out to be enough.',
      tr: 'Geçidi asla aşamadın. Onun yerine kazıp yerleştin, yakabildiğini yaktın, elindekini paylaştırdın ve yirmi gece boyunca rüzgârı dinledin. Fırtına sonunda kendini tükettiğinde, güneyden yol boyunca homurdanarak bir kar küreme aracı geldi ve dereden yükselen dumanı gördü. Şoför konuşmadan önce uzun süre sana baktı. İnsanlar günler önce aramayı bırakmıştı. Sen hayatta kalmayı bırakmamıştın. Bunun yeterli olduğu ortaya çıktı.',
    },
    summary: { en: 'Survive the twenty days without reaching the safe zone or making contact.', tr: 'Güvenli bölgeye ulaşmadan ya da bağlantı kurmadan yirmi günü tamamla.' },
  },
  // ---------------------------------------------------------------- Mars
  {
    id: 'marsAscent', scenario: 'mars', art: 'ending_marsAscent', priority: 31,
    conditions: { flags: ['final_mars_launch', 'mav_repaired', 'mav_fueled'] },
    title: { en: 'Ascent', tr: 'Yükseliş' },
    text: {
      en: 'The countdown was ORION’s voice, steady to the end. At zero the ascent vehicle shook as if it wanted to tear itself apart, and then the red ground fell away. Through the tiny window you watched the station shrink to a speck, the dust storm curling around the basin like a closing hand. In orbit, a supply tug that had been waiting for months answered your hail and adjusted course. The journey home would take seven months. You had fuel you had dug from ice with your own hands. You had time.',
      tr: 'Geri sayımı ORION’un sesi yaptı, sonuna kadar sakin. Sıfırda yükseliş aracı kendini parçalamak istiyormuş gibi sarsıldı ve sonra kızıl zemin uzaklaştı. Küçük pencereden istasyonun bir noktaya dönüşmesini izledin; toz fırtınası havzanın etrafında kapanan bir el gibi kıvrılıyordu. Yörüngede aylardır bekleyen bir ikmal römorkörü çağrına cevap verdi ve rotasını düzeltti. Eve yolculuk yedi ay sürecekti. Kendi ellerinle buzdan kazıdığın yakıtın vardı. Zamanın vardı.',
    },
    summary: { en: 'Launch the repaired and fuelled ascent vehicle on Sol 20.', tr: '20. Sol’de onarılmış ve yakıtı doldurulmuş yükseliş aracını fırlat.' },
  },
  {
    id: 'marsRescue', scenario: 'mars', art: 'ending_marsRescue', priority: 32,
    conditions: { flags: ['final_mars_ship', 'earth_contact'] },
    title: { en: 'Voices from Home', tr: 'Evden Gelen Sesler' },
    text: {
      en: 'The rescue lander came down on a column of fire exactly where Mission Control had promised, three kilometres from the station. You walked to it across the dust with your oxygen gauge in the red and a human voice in your helmet talking you the whole way. When the hatch opened, a stranger in a white suit put a gloved hand on your shoulder and said your name. Twenty sols of silence ended in a single word. You had kept the dish turning toward a blue dot, and the blue dot had answered.',
      tr: 'Kurtarma iniş aracı, Görev Kontrol’ün söz verdiği gibi istasyondan üç kilometre ötede bir ateş sütununun üstünde indi. Oksijen göstergen kırmızıda, kaskında bütün yol boyunca seninle konuşan bir insan sesiyle tozun içinden ona yürüdün. Kapak açıldığında beyaz giysili bir yabancı eldivenli elini omzuna koydu ve adını söyledi. Yirmi sol süren sessizlik tek bir kelimeyle bitti. Çanağı mavi bir noktaya çevirmeye devam etmiştin ve mavi nokta cevap vermişti.',
    },
    summary: { en: 'Meet the rescue lander on Sol 20 after restoring contact with Earth.', tr: 'Dünya ile bağlantıyı yeniden kurduktan sonra 20. Sol’de kurtarma aracını karşıla.' },
  },
  {
    id: 'marsLastLog', scenario: 'mars', art: 'ending_marsLastLog', priority: 33,
    conditions: {},
    title: { en: 'The Last Log', tr: 'Son Kayıt' },
    text: {
      en: 'Sol 20. You are still here. The window home opened and closed without you, but the greenhouse lamps are still burning and the oxygen still hisses through the vents. You record a log for whoever comes next: what failed, what held, which choices kept you breathing. Three months later a relay satellite picks up the station’s automated beacon, still faithfully broadcasting your recordings. The next crew will arrive knowing exactly how to survive here, because you did.',
      tr: '20. Sol. Hâlâ buradasın. Eve açılan pencere sen olmadan açılıp kapandı ama sera lambaları hâlâ yanıyor ve oksijen hâlâ havalandırmalardan tıslıyor. Sonra gelecek kişi için bir kayıt tutuyorsun: neyin bozulduğunu, neyin dayandığını, hangi seçimlerin seni nefes alır tuttuğunu. Üç ay sonra bir röle uydusu, kayıtlarını hâlâ sadakatle yayınlayan istasyonun otomatik işaretini yakalıyor. Bir sonraki ekip burada nasıl hayatta kalınacağını tam olarak bilerek gelecek, çünkü sen kaldın.',
    },
    summary: { en: 'Survive the twenty sols without leaving Mars.', tr: 'Mars’tan ayrılmadan yirmi solü tamamla.' },
  },
];
