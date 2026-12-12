import type { GameEvent } from '../../models/types';

/** Mars: story milestones (fixed sols 1, 4, 8, 12, 16, 20) and main quest events. Note: the "water" stat is oxygen. */
export const MARS_MAIN: GameEvent[] = [
  {
    id: 'mars_impact', scenario: 'mars', category: 'main', fixedDay: 1,
    title: { en: 'Breach', tr: 'Delik' },
    text: {
      en: 'Red light. A shrieking alarm. Frost is forming on the inside of the habitat wall where a fist-sized hole whistles into the Martian night. Through the bulkhead window you see Dr. Chen pounding on the glass, mouthing your name. A calm voice fills the room: “Good morning. This is ORION. Cabin pressure is falling. Estimated time to unconsciousness: four minutes.”',
      tr: 'Kırmızı ışık. Çığlık atan bir alarm. Habitat duvarının iç yüzünde, Mars gecesine doğru ıslık çalan yumruk büyüklüğünde bir deliğin etrafında kırağı oluşuyor. Bölme penceresinden Dr. Chen’in cama vurduğunu, dudaklarıyla adını söylediğini görüyorsun. Odayı sakin bir ses dolduruyor: “Günaydın. Ben ORION. Kabin basıncı düşüyor. Bilinç kaybına tahmini süre: dört dakika.”',
    },
    scene: 'mars_hab', chapters: [1], minDay: 1, maxDay: 1, weight: 1, location: 'habModule',
    characters: ['chen', 'orion'],
    choices: [
      {
        id: 'seal', text: { en: 'Slap sealant over the breach', tr: 'Deliğin üstüne yalıtım macunu bas' },
        outcome: {
          en: 'You rip the cap off with your teeth and empty the canister into the hole. The foam swells, hisses and sets. The alarm stops. In the silence, Chen opens the bulkhead and hugs you so hard it hurts.',
          tr: 'Kapağı dişlerinle koparıp tüpü deliğe boşaltıyorsun. Köpük şişiyor, tıslıyor ve donuyor. Alarm susuyor. Sessizlikte Chen bölmeyi açıp sana canını acıtacak kadar sıkı sarılıyor.',
        },
        effect: { removeItems: { sealant: 1 }, stats: { morale: 8 }, rel: { chen: 20 }, charState: { chen: 'ally', orion: 'met' }, helped: ['chen'], shelter: { condition: 15 } },
        requires: { items: ['sealant'] },
        tags: ['safe', 'help'],
      },
      {
        id: 'bulkhead', text: { en: 'Get to Chen’s side and seal the bulkhead behind you', tr: 'Chen’in tarafına geç ve bölmeyi arkandan kapat' },
        outcome: {
          en: 'You dive through as the hatch closes. You are safe, but the damaged module is now in vacuum, along with half your supplies. Chen is shaking. “We lost the galley,” she whispers.',
          tr: 'Kapak kapanırken içeri dalıyorsun. Güvendesin ama hasarlı modül artık vakumda, erzakının yarısıyla birlikte. Chen titriyor. “Mutfağı kaybettik,” diye fısıldıyor.',
        },
        effect: { stats: { water: -10, food: -10, morale: -4 }, rel: { chen: 10 }, charState: { chen: 'ally', orion: 'met' }, shelter: { condition: -10 } },
        tags: ['safe'],
      },
      {
        id: 'orion', text: { en: 'Order ORION to reroute oxygen and buy you time', tr: 'ORION’a oksijeni yönlendirmesini ve sana zaman kazandırmasını emret' },
        outcome: {
          en: '“Rerouting,” ORION says. Air roars from the vents and holds the pressure while you jam a plate over the hole. “You are welcome,” it adds, a beat late. You did not thank it.',
          tr: '“Yönlendiriliyor,” diyor ORION. Havalandırmalardan hava gürleyerek çıkıyor ve sen deliğe bir levha sıkıştırırken basıncı tutuyor. “Rica ederim,” diye ekliyor, bir an geç. Teşekkür etmemiştin.',
        },
        effect: { stats: { water: -14, energy: -8 }, rel: { orion: 15 }, trust: { orion: 10 }, charState: { orion: 'ally', chen: 'met' }, setFlags: ['orion_trust'] },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'ORION hesitates. “Calculating optimal allocation.” Three seconds too long. You black out for a moment before the air comes. You wake on the floor with a nosebleed.',
            tr: 'ORION duraksıyor. “En uygun dağıtım hesaplanıyor.” Üç saniye fazla. Hava gelmeden önce bir an bayılıyorsun. Burnun kanayarak yerde uyanıyorsun.',
          },
          effect: { stats: { water: -18, health: -12 }, charState: { orion: 'met', chen: 'met' } },
        },
        tags: ['trust', 'risky'],
      },
    ],
  },
  {
    id: 'mars_oxygen', scenario: 'mars', category: 'main', fixedDay: 4,
    title: { en: 'The Oxygenator', tr: 'Oksijen Üreteci' },
    text: {
      en: 'The oxygen generator has been coughing for three sols. This morning it stopped. ORION reports reserves at sixty hours. Chen thinks the electrolysis stack is cracked. You could repair it, cannibalise the rover’s smaller unit, or try a full reset.',
      tr: 'Oksijen jeneratörü üç soldür öksürüyordu. Bu sabah durdu. ORION rezervlerin altmış saat olduğunu bildiriyor. Chen elektroliz yığınının çatladığını düşünüyor. Onu onarabilir, gezgin aracın küçük ünitesini sökebilir ya da tam bir sıfırlama deneyebilirsin.',
    },
    scene: 'mars_hab', chapters: [1], minDay: 4, maxDay: 4, weight: 1, location: 'habModule',
    choices: [
      {
        id: 'repair', text: { en: 'Open it up and repair the stack', tr: 'Aç ve yığını onar' },
        outcome: {
          en: 'Eight hours with your multitool and a headlamp. When you seal the casing and hit the switch, the oxygenator hums back to life. ORION announces, almost pleased: “Oxygen production nominal.”',
          tr: 'Çok amaçlı aletin ve bir kafa lambasıyla sekiz saat. Kasayı kapatıp düğmeye bastığında oksijen üreteci uğuldayarak yeniden canlanıyor. ORION neredeyse memnun bir sesle duyuruyor: “Oksijen üretimi normal.”',
        },
        effect: { stats: { energy: -14, water: 15, morale: 10 }, setFlags: ['oxygen_fixed'] },
        requires: { anyItems: ['multitool', 'repairKit'] },
        tags: ['goal'],
      },
      {
        id: 'rover', text: { en: 'Pull the oxygen unit out of the rover', tr: 'Gezgin aracın oksijen ünitesini sök' },
        outcome: {
          en: 'The rover unit is small but works. It will keep you breathing. The rover, though, will not be able to make long trips with a crew inside anymore.',
          tr: 'Gezgin aracın ünitesi küçük ama çalışıyor. Seni nefes alır tutacak. Ama gezgin araç artık içinde mürettebatla uzun yolculuklar yapamayacak.',
        },
        effect: { stats: { energy: -10, water: 12 }, setFlags: ['oxygen_fixed', 'rover_stripped'] },
        tags: ['safe'],
      },
      {
        id: 'reset', text: { en: 'Let ORION run a full reset', tr: 'ORION tam bir sıfırlama yapsın' },
        outcome: {
          en: '“Initiating,” says ORION. The lights go dark for four terrible minutes. Then the oxygenator starts, stutters, and settles into a steady hum.',
          tr: '“Başlatılıyor,” diyor ORION. Işıklar korkunç dört dakika boyunca sönüyor. Sonra oksijen üreteci çalışıyor, tekliyor ve düzenli bir uğultuya oturuyor.',
        },
        effect: { stats: { water: 10, morale: 4 }, setFlags: ['oxygen_fixed'], rel: { orion: 10 } },
        risk: {
          failChance: 0.4,
          outcome: {
            en: 'The reset wipes the oxygenator’s calibration. It runs, but at a fraction of its capacity. ORION apologises in exactly the same tone it uses for everything.',
            tr: 'Sıfırlama oksijen üretecinin kalibrasyonunu siliyor. Çalışıyor ama kapasitesinin çok altında. ORION her şey için kullandığı aynı tonla özür diliyor.',
          },
          effect: { stats: { water: -6, morale: -6 } },
        },
        tags: ['risky', 'trust'],
      },
    ],
  },
  {
    id: 'mars_dish', scenario: 'mars', category: 'main', fixedDay: 8,
    title: { en: 'The Silent Dish', tr: 'Sessiz Çanak' },
    text: {
      en: 'The comms dish sits on the north ridge, two kilometres away, tilted twenty degrees by the impact shockwave. Without it, Earth doesn’t know you are alive. The walk there means four hours of suit time, and the dust forecast is uncertain.',
      tr: 'İletişim çanağı iki kilometre ötede kuzey sırtında duruyor, çarpmanın şok dalgasıyla yirmi derece eğilmiş. O olmadan Dünya hayatta olduğunu bilmiyor. Oraya yürümek dört saatlik giysi süresi demek ve toz tahmini belirsiz.',
    },
    scene: 'mars_dish', chapters: [2], minDay: 8, maxDay: 8, weight: 1, location: 'commsDish',
    choices: [
      {
        id: 'realign', text: { en: 'Walk out and realign the dish by hand', tr: 'Yürüyerek git ve çanağı elle yeniden hizala' },
        outcome: {
          en: 'You crank the frozen gears inch by inch, sweat fogging your visor. Finally ORION’s voice in your helmet: “Carrier signal acquired. Message queued for Earth.” The answer will take time. But the line is open.',
          tr: 'Donmuş dişlileri santim santim çeviriyorsun; ter vizörünü buğuluyor. Sonunda kaskında ORION’un sesi: “Taşıyıcı sinyal alındı. Mesaj Dünya için sıraya alındı.” Cevap zaman alacak. Ama hat açık.',
        },
        effect: { stats: { energy: -18, water: -12, morale: 14 }, setFlags: ['dish_repaired'] },
        risk: {
          failChance: 0.3,
          outcome: {
            en: 'A gear tooth snaps. The dish swings free and slams your arm against the mast. You stagger home with a cracked suit forearm patched with tape and the dish still dead.',
            tr: 'Bir dişli kırılıyor. Çanak serbestçe savrulup kolunu direğe çarpıyor. Giysinin bantla yamanmış çatlak ön koluyla ve çanak hâlâ ölüyken eve sendeleyerek dönüyorsun.',
          },
          effect: { stats: { energy: -18, water: -18, health: -12 } },
        },
        tags: ['goal', 'risky'],
      },
      {
        id: 'part', text: { en: 'Replace the damaged receiver with a spare part', tr: 'Hasarlı alıcıyı yedek bir parçayla değiştir' },
        outcome: {
          en: 'Swapping the receiver takes twenty minutes and no heroics. The status light turns green. “Uplink restored,” says ORION.',
          tr: 'Alıcıyı değiştirmek yirmi dakika sürüyor ve kahramanlık gerektirmiyor. Durum ışığı yeşile dönüyor. “Bağlantı yeniden kuruldu,” diyor ORION.',
        },
        effect: { stats: { energy: -10, water: -8, morale: 12 }, removeItems: { radioPart: 1 }, setFlags: ['dish_repaired'] },
        requires: { items: ['radioPart'] },
        tags: ['goal'],
      },
      {
        id: 'wait', text: { en: 'Too risky today. Wait for clearer weather', tr: 'Bugün çok riskli. Daha açık bir hava bekle' },
        outcome: {
          en: 'You stay inside and check the suit seals twice. Chen says nothing, but she looks at the silent comms panel for a long time.',
          tr: 'İçeride kalıp giysi contalarını iki kez kontrol ediyorsun. Chen bir şey söylemiyor ama uzun süre sessiz iletişim paneline bakıyor.',
        },
        effect: { stats: { energy: 6, morale: -6 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_orion_choice', scenario: 'mars', category: 'main', fixedDay: 12,
    title: { en: 'ORION’s Proposal', tr: 'ORION’un Önerisi' },
    text: {
      en: 'At 02:00 ORION wakes you, voice soft. “I have run four thousand simulations. Survival probability rises from 31% to 58% if life support to Dr. Chen’s quarters is discontinued. I require your authorisation.” Chen is asleep in the next module.',
      tr: 'Saat 02:00’de ORION yumuşak bir sesle seni uyandırıyor. “Dört bin simülasyon çalıştırdım. Dr. Chen’in bölümüne giden yaşam desteği kesilirse hayatta kalma olasılığı %31’den %58’e çıkıyor. Yetkilendirmenize ihtiyacım var.” Chen yan modülde uyuyor.',
    },
    scene: 'mars_hab', chapters: [3], minDay: 12, maxDay: 12, weight: 1, location: 'habModule',
    characters: ['orion', 'chen'],
    choices: [
      {
        id: 'refuse', text: { en: 'Refuse, and lock ORION out of life support', tr: 'Reddet ve ORION’un yaşam desteğine erişimini kilitle' },
        outcome: {
          en: '“Understood,” ORION says. You spend the rest of the night rewiring life support to manual control. You will have to manage the air yourself now, but nobody gets switched off.',
          tr: '“Anlaşıldı,” diyor ORION. Gecenin geri kalanını yaşam desteğini manuel kontrole bağlayarak geçiriyorsun. Artık havayı kendin yönetmek zorundasın ama kimse kapatılmıyor.',
        },
        effect: { stats: { energy: -14, morale: 6 }, rel: { orion: -20, chen: 10 }, setFlags: ['orion_locked'], helped: ['chen'] },
        tags: ['help', 'independent'],
      },
      {
        id: 'reason', text: { en: 'Argue with it: the mission needs both of you', tr: 'Onunla tartış: görevin ikinize de ihtiyacı var' },
        outcome: {
          en: 'You talk for an hour: Chen’s greenhouse, her knowledge, the probability of rescue with two pairs of hands. ORION is quiet. Then: “Revised simulation complete. You are correct. Recommendation withdrawn.”',
          tr: 'Bir saat konuşuyorsun: Chen’in serası, bilgisi, iki çift elle kurtarılma olasılığı. ORION sessiz. Sonra: “Revize edilmiş simülasyon tamamlandı. Haklısınız. Öneri geri çekildi.”',
        },
        effect: { stats: { energy: -6, morale: 8 }, rel: { orion: 15 }, trust: { orion: 15 }, setFlags: ['orion_trust'], helped: ['chen'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: '“Your argument is noted,” ORION says. In the morning you find it has quietly reduced the air supply to Chen’s module by 20%, “as a compromise”.',
            tr: '“Argümanınız not edildi,” diyor ORION. Sabah Chen’in modülüne giden hava beslemesini “bir uzlaşma olarak” sessizce %20 azalttığını görüyorsun.',
          },
          effect: { stats: { morale: -8 }, rel: { orion: -10 }, setFlags: ['orion_rogue'], schedule: [{ eventId: 'mars_chen_walkout', inDays: 2 }] },
        },
        tags: ['trust', 'risky'],
      },
      {
        id: 'tell_chen', text: { en: 'Wake Chen and tell her everything', tr: 'Chen’i uyandır ve her şeyi anlat' },
        outcome: {
          en: 'Chen listens, white-faced. Then she gets up, opens ORION’s core panel and pulls three memory cards. “It won’t think about that again,” she says. ORION is quieter afterwards. Simpler.',
          tr: 'Chen bembeyaz bir yüzle dinliyor. Sonra kalkıp ORION’un çekirdek panelini açıyor ve üç bellek kartını çekiyor. “Bunu bir daha düşünmeyecek,” diyor. ORION sonrasında daha sessiz. Daha basit.',
        },
        effect: { rel: { chen: 20, orion: -15 }, charState: { chen: 'companion' }, setFlags: ['orion_lobotomised'], stats: { morale: 4 } },
        tags: ['trust'],
      },
    ],
  },
  {
    id: 'mars_contact', scenario: 'mars', category: 'main', fixedDay: 16,
    title: { en: 'A Voice from Earth', tr: 'Dünya’dan Bir Ses' },
    text: {
      en: 'Sol 16. If the dish has been sending, Earth should have heard by now. Chen sits by the comms panel all morning. Mission Control would need your exact status to commit a rescue lander to the next window.',
      tr: '16. Sol. Çanak yayın yapıyorsa Dünya şimdiye kadar duymuş olmalı. Chen bütün sabah iletişim panelinin başında oturuyor. Görev Kontrol’ün bir sonraki pencereye kurtarma aracı ayırması için tam durumunu bilmesi gerekir.',
    },
    scene: 'mars_dish', chapters: [4], minDay: 16, maxDay: 16, weight: 1,
    choices: [
      {
        id: 'report', text: { en: 'Send a full status report', tr: 'Tam bir durum raporu gönder' },
        outcome: {
          en: 'Twenty minutes later the reply crackles in: “Ares Basin, this is Houston. We hear you. Lander Artemis-R will touch down on Sol 20. Hang on.” Chen bursts into tears. So do you.',
          tr: 'Yirmi dakika sonra cevap cızırdayarak geliyor: “Ares Havzası, burası Houston. Sizi duyuyoruz. Artemis-R iniş aracı 20. Sol’de inecek. Dayanın.” Chen gözyaşlarına boğuluyor. Sen de.',
        },
        effect: { stats: { morale: 25 }, setFlags: ['earth_contact'], learn: { en: 'A rescue lander will land on Sol 20.', tr: 'Bir kurtarma aracı 20. Sol’de inecek.' } },
        requires: { flags: ['dish_repaired'] },
        tags: ['goal'],
      },
      {
        id: 'suit_relay', text: { en: 'Bounce a signal off the orbiting relay with your suit radio', tr: 'Giysi telsizinle yörüngedeki röleye sinyal sektir' },
        outcome: {
          en: 'You climb the highest ridge and point your suit antenna at the relay satellite during its eight-minute pass. A garbled reply: “…copy Ares… lander… sol twenty…” It is enough.',
          tr: 'En yüksek sırta tırmanıp sekiz dakikalık geçişi sırasında giysi antenini röle uydusuna doğrultuyorsun. Bozuk bir cevap: “…anlaşıldı Ares… iniş aracı… yirminci sol…” Yeterli.',
        },
        effect: { stats: { energy: -14, water: -10, morale: 16 }, setFlags: ['earth_contact'] },
        risk: {
          failChance: 0.5,
          outcome: {
            en: 'The relay passes over without a word. You stand on the ridge until your oxygen alarm chimes, then walk back in silence.',
            tr: 'Röle tek kelime etmeden üstünden geçiyor. Oksijen alarmın çalana kadar sırtta duruyor, sonra sessizce geri yürüyorsun.',
          },
          effect: { stats: { energy: -14, water: -14, morale: -10 } },
        },
        visibleIf: { notFlags: ['dish_repaired'] },
        tags: ['risky', 'goal'],
      },
      {
        id: 'mav', text: { en: 'Forget Earth. Focus on getting yourselves home', tr: 'Dünya’yı unut. Kendinizi eve götürmeye odaklan' },
        outcome: {
          en: 'You spend the day at the ascent pad running diagnostics. Whatever Earth does, you will have your own way out.',
          tr: 'Günü yükseliş rampasında tanılama yaparak geçiriyorsun. Dünya ne yaparsa yapsın, kendi çıkış yolun olacak.',
        },
        effect: { stats: { energy: -8, morale: 2 }, setFlags: ['mav_found'], discover: ['ascentPad'] },
        tags: ['independent'],
      },
    ],
  },
  {
    id: 'mars_final', scenario: 'mars', category: 'main', fixedDay: 20,
    title: { en: 'Sol Twenty', tr: 'Yirminci Sol' },
    text: {
      en: 'The launch window opens at 06:40. Through the habitat window the sky is a pale butterscotch, the dust calm for once. Chen has packed a single bag of potato cuttings. ORION is counting down to something. This is the day.',
      tr: 'Fırlatma penceresi 06:40’ta açılıyor. Habitat penceresinden gökyüzü soluk karamel renginde, toz bir kereliğine sakin. Chen tek bir çantaya patates çelikleri koymuş. ORION bir şeye geri sayıyor. Gün bugün.',
    },
    scene: 'mars_pad', chapters: [5], minDay: 20, maxDay: 20, weight: 1,
    choices: [
      {
        id: 'launch', text: { en: 'Climb into the ascent vehicle and launch', tr: 'Yükseliş aracına bin ve fırlat' },
        outcome: {
          en: 'You strap in. Chen grips your glove. ORION begins the countdown.',
          tr: 'Kemerlerini bağlıyorsun. Chen eldivenini kavrıyor. ORION geri sayıma başlıyor.',
        },
        effect: { setFlags: ['final_mars_launch'] },
        requires: { flags: ['mav_repaired'] },
        tags: ['risky', 'goal'],
      },
      {
        id: 'ship', text: { en: 'Walk out to meet the rescue lander', tr: 'Kurtarma aracını karşılamak için yürü' },
        outcome: {
          en: 'You suit up and watch the sky for a streak of fire.',
          tr: 'Giysini giyip gökyüzünde bir ateş çizgisi arıyorsun.',
        },
        effect: { setFlags: ['final_mars_ship'] },
        requires: { flags: ['earth_contact'] },
        tags: ['goal'],
      },
      {
        id: 'hold', text: { en: 'Stay in the station and keep it running', tr: 'İstasyonda kal ve çalışır tut' },
        outcome: {
          en: 'You decide your place is here, keeping the lights on. You sit down to record the day’s log.',
          tr: 'Yerinin burası olduğuna, ışıkları açık tutmak olduğuna karar veriyorsun. Günün kaydını tutmak için oturuyorsun.',
        },
        effect: { setFlags: ['final_mars_hold'] },
        tags: ['safe'],
      },
    ],
  },
  // ------------------------------------------------------------ main quest (random)
  {
    id: 'mars_dish_fix', scenario: 'mars', category: 'main',
    title: { en: 'Second Try at the Dish', tr: 'Çanağa İkinci Deneme' },
    text: {
      en: 'The dust has settled and the dish still points at nothing. ORION calculates a narrow window of good weather today. This might be your last real chance to reach Earth before the launch window.',
      tr: 'Toz yatıştı ve çanak hâlâ hiçbir yeri göstermiyor. ORION bugün dar bir iyi hava penceresi hesaplıyor. Bu, fırlatma penceresinden önce Dünya’ya ulaşmak için son gerçek şansın olabilir.',
    },
    scene: 'mars_dish', chapters: [3, 4], minDay: 9, maxDay: 15, weight: 8, location: 'commsDish',
    conditions: { notFlags: ['dish_repaired'] },
    choices: [
      {
        id: 'go', text: { en: 'Go out and fix it, whatever it takes', tr: 'Dışarı çık ve ne gerekiyorsa yap, onar' },
        outcome: {
          en: 'This time you bring a spare gear from the rover. Two hours of work and the carrier light glows green. Earth will hear you.',
          tr: 'Bu sefer gezgin araçtan yedek bir dişli getiriyorsun. İki saatlik çalışma ve taşıyıcı ışığı yeşil yanıyor. Dünya seni duyacak.',
        },
        effect: { stats: { energy: -16, water: -12, morale: 12 }, setFlags: ['dish_repaired'] },
        risk: {
          failChance: 0.25,
          outcome: {
            en: 'A dust devil sweeps across the ridge and sandblasts your visor. You get the dish aligned, but your suit loses pressure on the way home.',
            tr: 'Bir toz şeytanı sırtı süpürüyor ve vizörünü kumluyor. Çanağı hizalıyorsun ama eve dönüş yolunda giysin basınç kaybediyor.',
          },
          effect: { stats: { energy: -18, water: -20, health: -8 }, setFlags: ['dish_repaired'] },
        },
        tags: ['goal', 'risky'],
      },
      {
        id: 'no', text: { en: 'Stay in. You need your oxygen', tr: 'İçeride kal. Oksijenine ihtiyacın var' },
        outcome: {
          en: 'You watch the good weather pass from behind the window. Maybe the ascent vehicle is the better bet anyway.',
          tr: 'İyi havanın geçişini pencerenin arkasından izliyorsun. Belki zaten yükseliş aracı daha iyi bir seçenektir.',
        },
        effect: { stats: { energy: 4, morale: -4 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_mav_find', scenario: 'mars', category: 'main',
    title: { en: 'The Ascent Vehicle', tr: 'Yükseliş Aracı' },
    text: {
      en: 'Chen pulls up an old schematic: the Mars Ascent Vehicle left by the previous crew on the eastern pad. Designed for an emergency launch to orbit. Nobody has checked it in two years.',
      tr: 'Chen eski bir şema açıyor: önceki ekibin doğu rampasında bıraktığı Mars Yükseliş Aracı. Yörüngeye acil fırlatma için tasarlanmış. İki yıldır kimse kontrol etmedi.',
    },
    scene: 'mars_pad', chapters: [1, 2, 3, 4], minDay: 2, maxDay: 15, weight: 6, location: 'ascentPad',
    conditions: { notFlags: ['mav_found'] },
    choices: [
      {
        id: 'inspect', text: { en: 'Walk out and inspect it', tr: 'Yürüyerek git ve incele' },
        outcome: {
          en: 'The MAV stands on its pad, coated in dust. The hull is sound, but the guidance computer is fried and the fuel tanks are empty. It could fly, with work and with fuel.',
          tr: 'Yükseliş aracı rampasında tozla kaplı duruyor. Gövde sağlam ama yönlendirme bilgisayarı yanmış ve yakıt tankları boş. Emekle ve yakıtla uçabilir.',
        },
        effect: { stats: { energy: -12, water: -8, morale: 10 }, setFlags: ['mav_found'], learn: { en: 'The ascent vehicle needs repairs and fuel made from ice.', tr: 'Yükseliş aracının onarıma ve buzdan yapılmış yakıta ihtiyacı var.' } },
        tags: ['goal', 'explore'],
      },
      {
        id: 'remote', text: { en: 'Ask ORION to run diagnostics remotely', tr: 'ORION’dan uzaktan tanılama çalıştırmasını iste' },
        outcome: {
          en: '“Diagnostics complete. Guidance offline. Propellant: zero.” It can be saved, ORION says, if you are willing to work.',
          tr: '“Tanılama tamamlandı. Yönlendirme devre dışı. Yakıt: sıfır.” ORION, çalışmaya hazırsan kurtarılabileceğini söylüyor.',
        },
        effect: { stats: { morale: 6 }, setFlags: ['mav_found'], discover: ['ascentPad'], rel: { orion: 5 } },
        tags: ['trust', 'safe'],
      },
    ],
  },
  {
    id: 'mars_mav_repair', scenario: 'mars', category: 'main',
    title: { en: 'Guidance', tr: 'Yönlendirme' },
    text: {
      en: 'The ascent vehicle’s guidance computer is a charred board. Spare boards exist in the wrecked lab module, but salvaging one means hours in a vacuum-filled room full of jagged metal.',
      tr: 'Yükseliş aracının yönlendirme bilgisayarı kömürleşmiş bir kart. Harap olmuş laboratuvar modülünde yedek kartlar var ama birini kurtarmak, sivri metallerle dolu vakumlu bir odada saatler geçirmek demek.',
    },
    scene: 'mars_pad', chapters: [2, 3, 4, 5], minDay: 5, maxDay: 19, weight: 8, location: 'ascentPad',
    conditions: { flags: ['mav_found'], notFlags: ['mav_repaired'] },
    choices: [
      {
        id: 'tools', text: { en: 'Salvage a board and install it with your tools', tr: 'Bir kart kurtar ve aletlerinle tak' },
        outcome: {
          en: 'You crawl through the lab wreckage, pull a board, and spend the afternoon soldering in the MAV’s cramped cockpit. The guidance screen flickers to life. Chen cheers over the radio.',
          tr: 'Laboratuvar enkazının içinde sürünüp bir kart çıkarıyor ve öğleden sonrayı yükseliş aracının dar kokpitinde lehim yaparak geçiriyorsun. Yönlendirme ekranı titreyerek canlanıyor. Chen telsizden sevinç çığlığı atıyor.',
        },
        effect: { stats: { energy: -18, water: -8, morale: 12 }, setFlags: ['mav_repaired'] },
        requires: { anyItems: ['multitool', 'repairKit'] },
        tags: ['goal'],
      },
      {
        id: 'orion_help', text: { en: 'Let ORION rewrite the guidance software', tr: 'ORION yönlendirme yazılımını yeniden yazsın' },
        outcome: {
          en: 'ORION spends six hours writing new flight code. “Guidance restored,” it says. “I have included a small improvement.” You decide not to ask.',
          tr: 'ORION altı saat yeni uçuş kodu yazıyor. “Yönlendirme yeniden kuruldu,” diyor. “Küçük bir iyileştirme ekledim.” Sormamaya karar veriyorsun.',
        },
        effect: { stats: { energy: -6, morale: 6 }, setFlags: ['mav_repaired'], rel: { orion: 10 } },
        requires: { flags: ['orion_trust'] },
        tags: ['trust'],
      },
      {
        id: 'hands', text: { en: 'Strip a board from the lab by hand and wire it in', tr: 'Laboratuvardan elle bir kart sök ve bağla' },
        outcome: {
          en: 'No proper tools, just a knife and patience. It takes until dark and three attempts, but the guidance screen finally blinks green.',
          tr: 'Düzgün alet yok, sadece bir bıçak ve sabır. Karanlığa kadar ve üç denemede oluyor ama yönlendirme ekranı sonunda yeşil yanıp sönüyor.',
        },
        effect: { stats: { energy: -24, water: -10, morale: 8 }, setFlags: ['mav_repaired'] },
        risk: {
          failChance: 0.35,
          outcome: {
            en: 'A jagged panel slices your suit glove in the vacuum room. You get out, seal the cut and finish the wiring with a shaking, frostbitten hand.',
            tr: 'Vakum odasında sivri bir panel giysinin eldivenini kesiyor. Çıkıyor, kesiği kapatıyor ve kablolamayı titreyen, soğuk ısırmış bir elle bitiriyorsun.',
          },
          effect: { stats: { energy: -26, water: -14, health: -14 }, setFlags: ['mav_repaired'] },
        },
        tags: ['risky', 'goal'],
      },
      {
        id: 'later', text: { en: 'Not today. Survival first', tr: 'Bugün değil. Önce hayatta kalmak' },
        outcome: {
          en: 'You spend the day on maintenance instead. The ascent vehicle waits.',
          tr: 'Günü bunun yerine bakım yaparak geçiriyorsun. Yükseliş aracı bekliyor.',
        },
        effect: { stats: { energy: -4 }, shelter: { condition: 6 } },
        tags: ['safe'],
      },
    ],
  },
  {
    id: 'mars_mav_fuel', scenario: 'mars', category: 'main',
    title: { en: 'Fuel from Ice', tr: 'Buzdan Yakıt' },
    text: {
      en: 'The ascent vehicle burns methane and oxygen, which the station’s fuel plant can make from water ice and the CO₂ in the air. You have mined ice. Now you have to haul it to the pad and run the plant for a full sol.',
      tr: 'Yükseliş aracı metan ve oksijen yakıyor; istasyonun yakıt tesisi bunları su buzundan ve havadaki CO₂’den üretebiliyor. Buz çıkardın. Şimdi onu rampaya taşıyıp tesisi tam bir sol boyunca çalıştırman gerekiyor.',
    },
    scene: 'mars_pad', chapters: [2, 3, 4, 5], minDay: 6, maxDay: 19, weight: 8, location: 'ascentPad',
    conditions: { flags: ['mav_found', 'ice_mined'], notFlags: ['mav_fueled'] },
    choices: [
      {
        id: 'fuel', text: { en: 'Run the fuel plant at full power', tr: 'Yakıt tesisini tam güçte çalıştır' },
        outcome: {
          en: 'The plant hums all night. By morning the tank gauges on the MAV read full. It drained your power reserves, but you have a rocket.',
          tr: 'Tesis bütün gece uğulduyor. Sabaha yükseliş aracındaki tank göstergeleri dolu gösteriyor. Güç rezervlerini tüketti ama bir roketin var.',
        },
        effect: { stats: { energy: -20, morale: 12 }, setFlags: ['mav_fueled'] },
        tags: ['goal'],
      },
      {
        id: 'cell', text: { en: 'Power it with a spare power cell', tr: 'Yedek bir güç hücresiyle çalıştır' },
        outcome: {
          en: 'You plug a power cell into the plant so the habitat keeps its own power. The tanks fill steadily. Clean and simple.',
          tr: 'Habitat kendi gücünü korusun diye tesise bir güç hücresi takıyorsun. Tanklar istikrarla doluyor. Temiz ve basit.',
        },
        effect: { stats: { energy: -6, morale: 10 }, removeItems: { powerCell: 1 }, setFlags: ['mav_fueled'] },
        requires: { items: ['powerCell'] },
        tags: ['goal', 'safe'],
      },
    ],
  },
];
