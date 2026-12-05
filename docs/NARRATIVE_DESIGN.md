# Narrative Design — SURVIVAL LAB: 30 DAYS AFTER

This is the story bible and the content contract shared by every writer. Code contracts live in
`src/game/models/types.ts`. Everything here is fictional; nothing is real-world emergency advice.

## World

- **City:** Merrow (TR: Merrow), a fictional coastal metropolis. River (Merrow River) in the east, harbour in the south-east,
  Signal Hill with the broadcast mast in the north-east, old town in the west, industrial canal district in the east.
- **The Silence (TR: Sessizlik):** thirty days before the game starts, a cascading failure of the regional automated grid
  control system shut down power, communications and logistics across the region within hours. Nobody in the city knows why.
- **The broadcast:** a fragmented emergency message promises an organised evacuation "within thirty days". The first version
  everyone heard told people to gather at the **Central Transit Station**. That version is an *old automated loop*. The real,
  current evacuation point is the **Harbour evacuation zone** (`evacZone`), where ships will arrive on Day 30.
- **The hidden truth:** the Silence was triggered by an experimental automated grid-balancing system (codename **LANTERN-9**,
  TR: **FENER-9**) that isolated the region to protect the national grid. Engineers knew, and some of them had prepared a
  self-sufficient settlement in a northern valley called **Greenhollow** (TR: **Yeşilvadi**). Iris worked on LANTERN-9.
  A coincidence the camp does not know: Marta named the Lantern Camp after its oil lamps, not after the system.

## Tone

Grounded, humane, quietly cinematic. No gore, no cartoon villains. Everyone has understandable motives. Second person, present
tense ("You push the door open."). Turkish must read as natural, literary Turkish (not a literal translation): use "sen" form.
Event text: 60–120 words per language. Choice text: 4–14 words. Outcome text: 30–80 words. Avoid clinical mental-health
language for morale.

## Characters (ids are fixed — see `src/game/characters/characters.ts` for bios)

| id | Name | Role | Notes for writers |
|---|---|---|---|
| nadia | Nadia Voss | former paramedic, runs a clinic in Linden Pharmacy | the "retired emergency worker". Trades care for supplies. |
| teo | Teo Marsh | mechanic, Kiln Street Works | can fix the radio housing, vehicles, a boat engine. Never works for free. |
| wren | Wren | solitary traveler | the "injured traveler". Knows the coast road. Leaves if crowded. |
| marta | Marta Lind | Lantern Camp leader | cautious, counts every can. Membership requires proven contribution. |
| kai | Kai Arden (16) | searching for mother and sister | can become a companion. His family may be at the camp or the hospital. |
| silas | Silas Crane | trader | sells real and fake things. Sells an evacuation pass (real) and a station pass (useless). |
| ozan | Ozan Yel | radio technician at Signal Hill | needs a `radioPart` to repair the transmitter and decode the true signal. |
| iris | Iris Calder | ex-grid authority engineer | knows half the truth. Needs the hidden journal to complete it. |
| novaks | The Novak family | Ana, her father Emil, two children | "family searching for shelter". Vulnerable; key to the Guardian ending. |

Relationship scale: `rel` −100..100 (typical deltas ±5..±25). Trust 0..100 (deltas ±5..±20).
States: unknown → met → ally/companion, or estranged/hostile; missing, gone (left the city), safe (reached safety).

## Locations (ids)

residential (start; your apartment), grocery, pharmacy, school, hospital, industrial, station, rooftop, camp, evacZone,
radioTower, riverside. Use `effect.discover` to reveal a location, `event.location` / `effect.moveTo` to go there.

## Shelters

apartment (start), school, camp (only members), station, rooftop, workshop (needs shelterKey). Unlock a shelter with flag
`shelter_unlocked_<id>`; move in immediately with `effect.setShelter`. Shelter deltas: `effect.shelter: { condition: -15 }`.

## Key narrative flags (global contract — use exactly these names)

| Flag | Meaning | Set by |
|---|---|---|
| radio_first | heard the first broadcast | main_broadcast (Day 2) |
| false_route | believes the station is the evacuation point | main_broadcast / main_unreliable etc. |
| true_route | knows the harbour is the real evacuation point | main_radio_truth (radio repaired), Iris (trust), restored evac map |
| camp_member | accepted into Lantern Camp | main_camp_gates or a later camp event |
| promise_marta | promised Marta medicine/supplies | main_camp_gates |
| promise_kept_marta | kept that promise | an N1 event (chapter 2–3) |
| camp_banned | the camp closed its gate to you | failed promise / betrayal events |
| novaks_sheltered | gave the Novaks shelter | N1 family event |
| novaks_turned_away | turned them away | N1 family event |
| kai_companion | Kai travels with you | N1 |
| kai_family_found | Kai found his family | N1/N2 |
| wren_saved / wren_ignored | outcome of the injured traveler | N1 |
| silas_deal / silas_cheated | traded fairly / were cheated or cheated him | N1 |
| teo_ally | Teo agreed to work with you | N1 |
| radio_part_quest | Ozan asked for a radio component | main_tower (Day 10) |
| journal_found | found the hidden journal (item `journal`) | main_journal (Day 17) |
| truth_found | understood LANTERN-9 and Greenhollow | N2 (needs journal + Iris) |
| radio_repaired | transmitter repaired | main_radio_truth (Day 25, needs radioPart) |
| map_restored | evacuation map made legible | N2 |
| teo_vehicle | Teo prepared a vehicle/boat | N2 |
| final_evac / final_community / final_alone / final_guardian / final_newBeginning | final decision | main_departure (Day 30) only |

Writers may add local flags, prefixed by the event id (e.g. `ex_backpack_opened`). Helping a character must use
`effect.helped: ['id']` (counts for the Guardian ending and the score).

## Main story milestones (fixedDay events — 15)

| Day | id | Concept | Owner |
|---|---|---|---|
| 1 | main_wake | The damaged apartment | N1 |
| 2 | main_broadcast | The first emergency radio broadcast | N1 |
| 5 | main_rooftop | Rooftop observation point (discover camp, station) | N1 |
| 8 | main_camp_gates | Temporary survivor camp, meet Marta | N1 |
| 10 | main_tower | Broken communication device, meet Ozan, radio part quest | N1 |
| 11 | main_unreliable | Unreliable radio message, meet Iris | N1 |
| 14 | main_missing | A missing companion | N1 |
| 17 | main_journal | The hidden journal | N2 |
| 18 | main_evac_map | Damaged evacuation map | N2 |
| 21 | main_conflicting | Conflicting evacuation announcement | N2 |
| 24 | main_station | Abandoned transport station | N2 |
| 25 | main_radio_truth | Truth behind the radio messages (repair needs radioPart) | N2 |
| 27 | main_plan_change | Unexpected change in evacuation plans | N2 |
| 29 | main_eve | A community requesting the player's assistance / last night | N2 |
| 30 | main_departure | The final departure decision | N2 |

### Final decision contract (main_departure)

Choices (ids fixed):
- `go_evac` — head for the evacuation point → `setFlags: ['final_evac']` (always available).
- `stay_camp` — stay with Lantern Camp → `final_community`; `requires: { flags: ['camp_member'], notFlags: ['camp_banned'] }`.
- `stay_alone` — remain independent → `final_alone` (always available).
- `guard` — lead the vulnerable to safety → `final_guardian`; `requires: { minHelped: 4 }`.
- `north` — follow Iris to Greenhollow → `final_newBeginning`; `visibleIf: { flags: ['truth_found', 'radio_repaired'] }`,
  `requires: { minRel: { iris: 30 }, anyItems: ['compass', 'evacMap'] }`.
Outcome texts must not reveal the ending; the ending screen does that.

## Endings (resolved in this priority order — see `src/game/endings/endings.ts`)

1. **A New Beginning** — final_newBeginning + truth_found + radio_repaired + Iris rel ≥ 30 + compass or evacMap.
2. **The Guardian** — final_guardian + helped ≥ 4.
3. **The Evacuation** — final_evac + true_route.
4. **The Lost Signal** — final_evac without true_route (went to the station).
5. **The Community** — final_community + camp_member + not camp_banned + Marta rel ≥ 25.
6. **The Lone Survivor** — final_alone, or fallback.

## Event authoring rules

- Unique ids, prefix by category: `main_`, `ex_` exploration, `sv_` survivor, `mo_` moral, `wx_` weather, `sh_` shelter,
  `dl_` delayed, `rare_`, `fb_` fallback (repeatable).
- 2–4 choices (usually 3). Every choice has a real trade-off; no universally best option.
- Costs: exploring costs energy (−6..−18). Helping costs supplies. Risky choices use `risk.failChance` 0.2–0.5 with a
  real fail outcome and effect.
- Item-gated choices use `requires: { items: [...] }` so the UI shows "Requires: X".
- Delayed consequences: `effect.schedule: [{ eventId: 'dl_x', inDays: n }]` targeting a `scheduledOnly: true` event
  (category `delayed`). Delayed events should check that the context still makes sense with `conditions`.
- Rare events: low weight (0.5–1), strict conditions (items/flags/relationships).
- Weather events: `conditions.weather` with the matching weather, or force weather with `effect.weather`.
- Do not contradict: use `excludes` for mutually exclusive events, and `conditions.notFlags` for state.
- Scenes: only ids from the Scene list below.

## Scene ids (illustrations, procedural SVG)

apartment_damaged, apartment_window, street_residential, grocery_interior, pharmacy_interior, school_hall,
school_classroom, hospital_reception, industrial_yard, workshop_interior, station_platform, station_tunnel, rooftop_view,
camp_gate, camp_interior, harbor_evac, radio_tower, radio_room, flooded_street, storm_sky, fog_street, cold_night,
rain_alley, alley_encounter, bridge, park_overgrown, parking_garage, office_lobby, highway_overpass, campfire_night,
market_trade, basement_shelter, ruined_church, library_ruin, canal_lock, subway_entrance
