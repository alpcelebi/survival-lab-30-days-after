# Event Catalog

Generated from `src/game/events` by `scripts/generate-event-catalog.ts` — do not edit by hand.

- Total events: **84** (81 unique + 3 repeatable fallbacks)
- Total choices: **286**
- By category (unique): main 15 · exploration 15 · survivor 13 · moral 8 · weather 8 · shelter 7 · delayed 10 · rare 5

Columns: gated = choices with requirements/visibility conditions; risky = choices with an uncertain outcome; schedules = delayed events this event can schedule.

| id | category | title (EN / TR) | chapters | days | weight | characters | location | choices | gated | risky | schedules |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `main_wake` | main | The Damaged Apartment / Hasarlı Daire | 1 | **1** | 1 |  | residential | 3 | 0 | 1 |  |
| `main_broadcast` | main | The First Broadcast / İlk Yayın | 1 | **2** | 1 |  | residential | 3 | 0 | 1 |  |
| `main_rooftop` | main | The View from Halden Tower / Halden Kulesi’nden Manzara | 1 | **5** | 1 |  | rooftop | 3 | 1 | 0 |  |
| `main_camp_gates` | main | The Lantern Camp Gate / Fener Kampı’nın Kapısı | 2 | **8** | 1 | marta | camp | 4 | 1 | 0 | `dl_marta_promise` |
| `main_tower` | main | The Man on Signal Hill / Sinyal Tepesi’ndeki Adam | 2 | **10** | 1 | ozan | radioTower | 3 | 1 | 1 | `ex_kiln_salvage` |
| `main_unreliable` | main | A Message Out of Step / Ayak Uydurmayan Bir Mesaj | 3 | **11** | 1 | iris |  | 4 | 1 | 1 |  |
| `main_missing` | main | Chalk on the Stairwell / Merdivendeki Tebeşir | 3 | **14** | 1 | kai |  | 4 | 2 | 1 |  |
| `ex_grocery` | exploration | FreshWay Market / FreshWay Market | 1,2 | 1–9 | 3 |  | grocery | 3 | 1 | 1 |  |
| `ex_pharmacy` | exploration | The Tidy Pharmacy / Düzenli Eczane | 1,2 | 2–10 | 3 | nadia | pharmacy | 3 | 1 | 0 |  |
| `ex_backpack` | exploration | The Backpack on the Bench / Bankın Üstündeki Sırt Çantası | 1,2 | 2–10 | 2 |  |  | 3 | 0 | 1 |  |
| `ex_school` | exploration | Northbridge School / Northbridge Okulu | 1,2,3 | 3–14 | 3 |  | school | 4 | 1 | 1 |  |
| `ex_hospital` | exploration | St. Avel Reception / St. Avel Kabul Salonu | 2,3 | 6–17 | 2 |  | hospital | 3 | 1 | 1 |  |
| `ex_garage` | exploration | Level Minus Two / Eksi İkinci Kat | 2,3 | 6–16 | 2 |  |  | 3 | 1 | 1 |  |
| `ex_library` | exploration | The Merrow Library / Merrow Kütüphanesi | 2,3 | 7–17 | 2 |  |  | 3 | 1 | 1 |  |
| `ex_kiln_salvage` | exploration (scheduled) | Copper at Kiln Street / Kiln Sokağı’nda Bakır | 2,3,4 | 10–24 | 1 | teo | industrial | 4 | 1 | 1 |  |
| `sv_stranded` | survivor | Stranded on the Overpass / Üst Geçitte Mahsur | 1,2 | 2–10 | 2 |  |  | 3 | 1 | 1 | `dl_stranded_return` |
| `sv_wren` | survivor | The Woman in the Alley / Ara Sokaktaki Kadın | 1,2 | 3–10 | 2.5 | wren |  | 4 | 2 | 0 | `dl_wren_return` |
| `sv_novaks` | survivor | A Family at the Door / Kapıdaki Aile | 1,2,3 | 4–14 | 2.5 | novaks |  | 4 | 2 | 0 | `dl_novaks_gratitude` |
| `sv_silas` | survivor | The Smiling Trader / Gülümseyen Tüccar | 2,3 | 6–16 | 2.5 | silas |  | 4 | 1 | 2 | `dl_silas_reckoning` |
| `sv_nadia` | survivor | The Clinic at Linden / Ihlamur’daki Revir | 1,2,3 | 3–15 | 2.5 | nadia | pharmacy | 5 | 3 | 0 |  |
| `sv_teo` | survivor | The Mechanic of Kiln Street / Kiln Sokağı’nın Tamircisi | 2,3 | 6–16 | 2.5 | teo | industrial | 5 | 3 | 0 |  |
| `sv_kai` | survivor | The Boy with the List / Listeli Çocuk | 1,2,3 | 3–13 | 2.5 | kai |  | 4 | 1 | 0 |  |
| `mo_cache` | moral | Whose Cache? / Kimin Zulası? | 2,3 | 6–16 | 2 |  |  | 4 | 0 | 1 |  |
| `mo_camp_shortage` | moral | Nine Days Become Four / Dokuz Gün Dörde İniyor | 2,3 | 9–17 | 2 | marta | camp | 4 | 2 | 1 |  |
| `mo_looter_child` | moral | Small Hands / Küçük Eller | 1,2,3 | 2–15 | 2 |  |  | 3 | 1 | 1 |  |
| `mo_neighbour` | moral | Flat 4B / 4B Numaralı Daire | 1,2 | 2–9 | 2 |  | residential | 4 | 1 | 1 |  |
| `wx_flood` | weather | The River Comes Up the Street / Nehir Sokağa Çıkıyor | 1,2,3 | 3–17 | 2 |  | riverside | 3 | 1 | 1 |  |
| `wx_thunderstorm` | weather | A Wall of Cloud / Bir Bulut Duvarı | 1,2,3 | 2–17 | 2 |  |  | 3 | 0 | 1 |  |
| `wx_fog` | weather | Voices in the Fog / Siste Sesler | 1,2,3 | 1–17 | 2 |  |  | 3 | 1 | 1 |  |
| `wx_cold` | weather | The First Hard Frost / İlk Sert Ayaz | 2,3,4 | 6–22 | 2 |  |  | 4 | 2 | 1 |  |
| `sh_damaged` | shelter | Water Through the Ceiling / Tavandan Sızan Su | 1,2,3 | 3–17 | 2.5 |  |  | 3 | 1 | 1 |  |
| `sh_door` | shelter | Footsteps on the Landing / Sahanlıkta Ayak Sesleri | 1,2 | 2–10 | 2.5 |  | residential | 3 | 1 | 0 |  |
| `sh_rainwater` | shelter | Rain on the Roof / Çatıdaki Yağmur | 1,2,3 | 2–17 | 2 |  |  | 4 | 1 | 1 |  |
| `sh_school_move` | shelter | A Gym Full of Echoes / Yankılarla Dolu Bir Salon | 2,3 | 6–17 | 2 |  | school | 4 | 1 | 0 |  |
| `dl_stranded_return` | delayed (scheduled) | A Delivery for You / Sana Bir Teslimat | 1,2,3,4,5 | 1–30 | 1 |  |  | 3 | 0 | 0 |  |
| `dl_wren_return` | delayed (scheduled) | Wren on the Bridge / Köprüdeki Wren | 1,2,3,4,5 | 1–30 | 1 | wren |  | 4 | 3 | 0 |  |
| `dl_silas_reckoning` | delayed (scheduled) | Accounts Settled / Hesaplaşma | 1,2,3,4,5 | 1–30 | 1 | silas |  | 4 | 3 | 1 |  |
| `dl_marta_promise` | delayed (scheduled) | The Promise Comes Due / Sözün Vadesi Doldu | 1,2,3,4,5 | 1–30 | 1 | marta | camp | 3 | 2 | 0 |  |
| `dl_novaks_gratitude` | delayed (scheduled) | What the Novaks Brought / Novakların Getirdikleri | 1,2,3,4,5 | 1–30 | 1 | novaks |  | 3 | 1 | 0 |  |
| `rare_frequency` | rare | The Frequency Between Stations / İstasyonlar Arasındaki Frekans | 2,3,4 | 6–22 | 0.8 |  |  | 3 | 1 | 0 |  |
| `rare_dog` | rare | A Dog Named Nobody / Adı Hiç Kimse Olan Köpek | 1,2,3 | 3–17 | 1 |  |  | 3 | 0 | 1 |  |
| `fb_quiet_church` | exploration (fallback) | A Quiet Day at St. Brannoc’s / St. Brannoc’ta Sakin Bir Gün | 1,2,3,4,5 | 1–30 | 1 |  |  | 3 | 0 | 0 |  |
| `fb_canal_fishing` | exploration (fallback) | Lines at the Canal Lock / Kanal Savağında Oltalar | 1,2,3,4,5 | 1–30 | 1 |  |  | 3 | 0 | 0 |  |
| `main_journal` | main | The Hidden Journal / Gizli Günlük | 3 | **17** | 1 |  | industrial | 4 | 2 | 1 | `dl_journal_iris` |
| `main_evac_map` | main | The Damaged Map / Hasarlı Harita | 4 | **18** | 1 |  |  | 4 | 2 | 1 | `dl_map_rumour` |
| `main_conflicting` | main | Two Voices on the Air / Havada İki Ses | 4 | **21** | 1 |  |  | 4 | 2 | 1 |  |
| `main_station` | main | The Empty Station / Boş İstasyon | 4 | **24** | 1 |  | station | 4 | 2 | 1 |  |
| `main_radio_truth` | main | What the Radio Knows / Radyonun Bildikleri | 5 | **25** | 1 | ozan | radioTower | 5 | 4 | 2 |  |
| `main_plan_change` | main | The Plan Changes / Plan Değişiyor | 5 | **27** | 1 |  |  | 4 | 2 | 0 |  |
| `main_eve` | main | The Last Night / Son Gece | 5 | **29** | 1 |  |  | 4 | 2 | 0 |  |
| `main_departure` | main | Day Thirty / Otuzuncu Gün | 5 | **30** | 1 |  |  | 5 | 3 | 0 |  |
| `ex_hospital_deep` | exploration | Deeper into St. Brann’s / St. Brann’ın Derinliklerinde | 3,4,5 | 12–28 | 1.1 |  | hospital | 3 | 1 | 1 |  |
| `ex_warehouse` | exploration | The Locked Warehouse / Kilitli Depo | 3,4,5 | 12–28 | 1 |  | industrial | 3 | 1 | 1 |  |
| `ex_church` | exploration | The Church of Names / İsimler Kilisesi | 3,4,5 | 12–29 | 1 |  |  | 3 | 0 | 1 |  |
| `ex_canal_lock` | exploration | The Canal Lock / Kanal Savağı | 3,4,5 | 13–27 | 1 |  | riverside | 3 | 1 | 1 |  |
| `ex_overpass` | exploration | The Overpass Lookout / Üst Geçitten Gözetleme | 3,4,5 | 13–28 | 1 |  |  | 3 | 1 | 1 |  |
| `ex_harbour_fence` | exploration | The Harbour Fence / Liman Çiti | 4,5 | 19–28 | 1.2 |  | evacZone | 3 | 1 | 1 |  |
| `ex_tower_storage` | exploration | The Tower Storehouse / Kule Deposu | 3,4,5 | 12–24 | 1 |  | radioTower | 3 | 1 | 1 |  |
| `sv_nadia_favor` | survivor | Nadia’s Favour / Nadia’nın Ricası | 3,4,5 | 12–27 | 1.2 | nadia | pharmacy | 3 | 1 | 1 |  |
| `sv_wren_return` | survivor | Wren Comes Back / Wren Geri Dönüyor | 4,5 | 18–28 | 1.3 | wren |  | 4 | 2 | 0 |  |
| `sv_novaks_return` | survivor | The Novaks Again / Yine Novaklar | 3,4,5 | 13–27 | 1.3 | novaks |  | 3 | 1 | 0 |  |
| `sv_silas_pass` | survivor | Silas Has Papers / Silas’ta Belge Var | 4,5 | 18–25 | 1.2 | silas |  | 4 | 2 | 0 | `dl_silas_pass` |
| `sv_kai_family` | survivor | A Name on the Board / Tahtadaki İsim | 3,4,5 | 13–28 | 1.4 | kai |  | 3 | 1 | 1 |  |
| `sv_iris_rooftop` | survivor | Iris on the Roof / Çatıdaki Iris | 3,4,5 | 12–27 | 1.3 | iris |  | 3 | 1 | 1 |  |
| `mo_two_lives` | moral | Two Voices in the Dark / Karanlıkta İki Ses | 4 | 18–23 | 1.2 |  |  | 3 | 1 | 2 | `dl_rescue_aftermath` |
| `mo_broken_promise` | moral | The Debt at the Gate / Kapıdaki Borç | 3,4 | 15–24 | 2 | marta |  | 3 | 1 | 0 |  |
| `mo_rations` | moral | Short Rations / Kısılan Tayınlar | 3,4 | 12–24 | 1.4 | marta | camp | 4 | 2 | 0 | `dl_camp_conflict` |
| `mo_tell_camp` | moral | What to Tell Them / Onlara Ne Söylemeli | 4,5 | 20–28 | 1.5 |  |  | 3 | 1 | 0 |  |
| `wx_storm` | weather | The Great Storm / Büyük Fırtına | 4,5 | 18–29 | 1.2 |  |  | 3 | 2 | 1 |  |
| `wx_freezing` | weather | The Freezing Night / Dondurucu Gece | 4,5 | 18–29 | 1.2 |  |  | 3 | 1 | 1 |  |
| `wx_harbour_fog` | weather | Fog over the Harbour / Limanın Üstünde Sis | 4,5 | 19–29 | 1.2 |  |  | 3 | 1 | 1 |  |
| `wx_flash_flood` | weather | Flash Flood / Ani Sel | 4,5 | 18–28 | 1 |  | riverside | 3 | 1 | 1 |  |
| `sh_failing` | shelter | The Walls Give In / Duvarlar Pes Ediyor | 3,4,5 | 12–28 | 1.5 |  |  | 3 | 1 | 1 |  |
| `sh_raided` | shelter | Someone Was Here / Biri Buradaydı | 3,4,5 | 13–28 | 1 |  |  | 3 | 0 | 1 |  |
| `sh_workshop` | shelter | The Steel Door / Çelik Kapı | 3,4,5 | 12–28 | 1.6 |  | industrial | 3 | 1 | 0 |  |
| `dl_journal_iris` | delayed (scheduled) | Iris Reads the Journal / Iris Günlüğü Okuyor | 3,4,5 | 18–29 | 1 | iris |  | 3 | 0 | 0 |  |
| `dl_map_rumour` | delayed (scheduled) | The Man Who Saw the Map / Haritayı Gören Adam | 4,5 | 19–29 | 1 |  |  | 3 | 1 | 1 |  |
| `dl_rescue_aftermath` | delayed (scheduled) | A Knock at the Door / Kapıdaki Tıkırtı | 4,5 | 19–29 | 1 |  |  | 3 | 1 | 0 |  |
| `dl_camp_conflict` | delayed (scheduled) | The Quarrel Returns / Kavga Geri Dönüyor | 3,4,5 | 14–29 | 1 | marta |  | 3 | 0 | 1 |  |
| `dl_silas_pass` | delayed (scheduled) | The Pass in the Light / Işıktaki Belge | 4,5 | 19–29 | 1 |  |  | 3 | 1 | 0 |  |
| `rare_iris_decode` | rare | The Cipher in the Margins / Kenar Boşluklarındaki Şifre | 4,5 | 18–29 | 1 | iris |  | 3 | 0 | 0 |  |
| `rare_sailboat` | rare | Teo’s Boat / Teo’nun Teknesi | 4,5 | 19–28 | 0.8 | teo | riverside | 3 | 2 | 1 |  |
| `rare_seed_vault` | rare | The Seed Keeper / Tohum Bekçisi | 4,5 | 19–29 | 0.7 |  |  | 3 | 1 | 0 |  |
| `fb_quiet_blocks` | exploration (fallback) | A Quiet Day / Sessiz Bir Gün | 1,2,3,4,5 | 1–30 | 0.3 |  |  | 3 | 0 | 1 |  |
