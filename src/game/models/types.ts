/**
 * Core domain models for SURVIVAL LAB — 30 DAYS AFTER.
 * Pure data types: no React, no DOM. Shared contract for engine, content and UI.
 */

export type Lang = 'en' | 'tr';
/** A bilingual string. Both languages are mandatory. */
export interface Loc { en: string; tr: string }

export type StatKey = 'health' | 'food' | 'water' | 'energy' | 'morale';
export type Stats = Record<StatKey, number>;
export const STAT_KEYS: StatKey[] = ['health', 'food', 'water', 'energy', 'morale'];

export type Difficulty = 'story' | 'survivor' | 'nightmare';

/** Playable scenarios. 'city' is the original Merrow campaign. */
export type ScenarioId = 'city' | 'island' | 'blizzard' | 'mars';
export const SCENARIO_IDS: ScenarioId[] = ['city', 'island', 'blizzard', 'mars'];

export type WeatherId = 'clear' | 'cloudy' | 'rain' | 'heavyRain' | 'cold' | 'fog' | 'storm';

export type LocationId =
  | 'residential' | 'grocery' | 'pharmacy' | 'school' | 'hospital' | 'industrial'
  | 'station' | 'rooftop' | 'camp' | 'evacZone' | 'radioTower' | 'riverside'
  // Desert island
  | 'crashBeach' | 'jungle' | 'spring' | 'reef' | 'cliffs' | 'seaCave' | 'researchHut'
  // Blizzard
  | 'busWreck' | 'pineForest' | 'frozenLake' | 'skiLodge' | 'rangerPost' | 'highPass' | 'reliefCamp'
  // Mars
  | 'habModule' | 'greenhouse' | 'solarField' | 'commsDish' | 'iceCrater' | 'lavaTube' | 'ascentPad';

export type CharacterId =
  | 'nadia'   // former emergency medical worker
  | 'teo'     // resourceful mechanic
  | 'wren'    // solitary traveler
  | 'marta'   // cautious community leader
  | 'kai'     // young survivor searching for family
  | 'silas'   // unreliable trader
  | 'ozan'    // former radio technician
  | 'iris'    // mysterious survivor with incomplete evacuation knowledge
  | 'novaks'  // a family searching for shelter
  | 'leyla'   // island: flight attendant
  | 'tomas'   // island: hoarding passenger
  | 'ayaz'    // blizzard: mountain guide
  | 'greta'   // blizzard: stranded doctor
  | 'chen'    // mars: station biologist
  | 'orion'   // mars: station AI
  // Creature nemeses (one per scenario)
  | 'oneEye'  // city: giant feral pack leader
  | 'oldScar' // island: saltwater crocodile
  | 'ghost'   // blizzard: white grizzly
  | 'crawler';// mars: rogue maintenance drone

/** Narrative state of a character. 'unknown' = never met. */
export type CharState = 'unknown' | 'met' | 'ally' | 'companion' | 'estranged' | 'hostile' | 'missing' | 'gone' | 'safe';

export type ItemId =
  | 'cannedFood' | 'energyBar' | 'driedFruit' | 'waterBottle' | 'waterPack' | 'purifyTabs'
  | 'firstAid' | 'bandage' | 'painkillers' | 'flashlight' | 'batteries' | 'radio'
  | 'blanket' | 'backpack' | 'raincoat' | 'boots' | 'rope' | 'multitool' | 'repairKit'
  | 'cityMap' | 'compass' | 'journal' | 'accessCard' | 'shelterKey' | 'radioPart'
  | 'communityToken' | 'evacDocument' | 'photograph' | 'evacMap'
  // Scenario items
  | 'coconut' | 'fish' | 'spear' | 'flareGun' | 'firewood' | 'thermos' | 'snowshoes' | 'handWarmers'
  | 'oxygenCanister' | 'ration' | 'powerCell' | 'sealant';

export type ItemCategory =
  | 'food' | 'water' | 'medical' | 'tool' | 'clothing' | 'equipment'
  | 'navigation' | 'communication' | 'shelter' | 'story';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'unique';

export type EventCategory =
  | 'main' | 'exploration' | 'survivor' | 'moral' | 'weather' | 'shelter' | 'delayed' | 'rare' | 'threat';

export type ShelterId = 'none' | 'apartment' | 'school' | 'camp' | 'station' | 'rooftop' | 'workshop'
  | 'fuselage' | 'palmHut' | 'cave' | 'bus' | 'snowCave' | 'lodge' | 'ranger' | 'habitat' | 'lavaShelter' | 'rover';

export interface ShelterState {
  id: ShelterId;
  safety: number;     // 0-100
  condition: number;  // 0-100
  comfort: number;    // 0-100
  protection: number; // 0-100 weather protection
}

/** Identifier of a procedural scene illustration (see src/assets/art/scenes). */
export type SceneId = string;

/**
 * Declarative, serializable condition. All specified fields must hold (logical AND).
 * Used for event eligibility, choice availability, and endings.
 */
export interface Condition {
  flags?: string[];                 // all set
  notFlags?: string[];              // none set
  anyFlags?: string[];              // at least one set
  items?: ItemId[];                 // all owned (qty >= 1)
  notItems?: ItemId[];
  anyItems?: ItemId[];
  minStats?: Partial<Stats>;
  maxStats?: Partial<Stats>;
  minRel?: Partial<Record<CharacterId, number>>;   // relationship >= value
  maxRel?: Partial<Record<CharacterId, number>>;   // relationship <= value
  minTrust?: Partial<Record<CharacterId, number>>;
  charStates?: Partial<Record<CharacterId, CharState[]>>; // state is one of
  notCharStates?: Partial<Record<CharacterId, CharState[]>>;
  locations?: LocationId[];         // current location is one of
  discovered?: LocationId[];        // all discovered
  weather?: WeatherId[];
  difficulty?: Difficulty[];
  minShelter?: number;              // shelter condition >= value
  maxShelter?: number;
  shelterIds?: ShelterId[];
  eventsDone?: string[];
  eventsNotDone?: string[];
  minHelped?: number;               // number of distinct characters helped
  minDay?: number;
  maxDay?: number;
}

export interface ScheduledEffect {
  /** Event id to force on a later day (a delayed-consequence event). */
  eventId: string;
  /** Days from now (>= 1). */
  inDays: number;
}

export interface Effect {
  stats?: Partial<Stats>;                                // deltas, clamped
  addItems?: Partial<Record<ItemId, number>>;
  removeItems?: Partial<Record<ItemId, number>>;
  rel?: Partial<Record<CharacterId, number>>;            // relationship delta (-100..100 scale)
  trust?: Partial<Record<CharacterId, number>>;          // trust delta (0..100 scale)
  charState?: Partial<Record<CharacterId, CharState>>;
  helped?: CharacterId[];                                // mark as helped (for endings/score)
  setFlags?: string[];
  clearFlags?: string[];
  discover?: LocationId[];
  moveTo?: LocationId;
  shelter?: Partial<Omit<ShelterState, 'id'>>;           // deltas to current shelter
  setShelter?: ShelterId;                                // move into a new shelter (uses SHELTERS preset)
  schedule?: ScheduledEffect[];
  weather?: WeatherId;                                   // force tomorrow's weather
  /** Short bilingual line recorded as a discovered fact in the journal. */
  learn?: Loc;
}

export type ChoiceTag = 'help' | 'selfish' | 'explore' | 'safe' | 'trust' | 'independent' | 'risky' | 'rest' | 'goal';

export interface Choice {
  id: string;
  text: Loc;
  /** Outcome narrative shown after a successful choice. */
  outcome: Loc;
  effect: Effect;
  /** If set and not met, the choice is shown disabled with the reason. */
  requires?: Condition;
  /** If set and not met, the choice is not shown at all (secret options). */
  visibleIf?: Condition;
  /** Optional uncertainty. failChance is the base probability of the fail branch. */
  risk?: { failChance: number; outcome: Loc; effect: Effect };
  tags?: ChoiceTag[];
}

export interface GameEvent {
  id: string;
  /** Scenario this event belongs to (default 'city'). */
  scenario?: ScenarioId;
  category: EventCategory;
  title: Loc;
  text: Loc;
  scene: SceneId;
  chapters: number[];          // eligible chapters (1-5)
  minDay: number;
  maxDay: number;
  weight: number;              // relative selection weight
  conditions?: Condition;
  characters?: CharacterId[];
  /** Location where the event happens; becomes current location and is discovered. */
  location?: LocationId;
  /** Story milestones forced on this exact day (highest priority). */
  fixedDay?: number;
  /** Only appears when scheduled by an earlier choice (delayed consequence). */
  scheduledOnly?: boolean;
  /** Can occur more than once per run (default false = unique). */
  repeatable?: boolean;
  /** Events that cannot co-exist in the same run with this one. */
  excludes?: string[];
  /** Follow-up events this event may lead to (documentation + validation). */
  followUps?: string[];
  choices: Choice[];
}

export interface CharacterDef {
  id: CharacterId;
  name: Loc;
  role: Loc;
  bio: Loc;
  personality: Loc;
  motivation: Loc;
  portrait: string;            // portrait art id
  events: string[];            // related event ids (validated)
}

export interface CharacterRuntime {
  rel: number;      // -100..100
  trust: number;    // 0..100
  state: CharState;
  lastSeenDay: number | null;
  known: Loc[];     // discovered information about the character
}

export interface ItemDef {
  id: ItemId;
  name: Loc;
  desc: Loc;
  category: ItemCategory;
  icon: string;
  weight: number;              // capacity cost per unit
  rarity: Rarity;
  consumable: boolean;
  stackMax: number;
  /** Effect when used from inventory (consumables). */
  use?: Effect;
  /** Condition to use (e.g. cannot use a radio part alone). */
  useRequires?: Condition;
  /** Passive gameplay benefit description (equipment). */
  passive?: Loc;
}

export interface LocationDef {
  id: LocationId;
  scenario?: ScenarioId;
  name: Loc;
  desc: Loc;
  x: number; y: number;        // map position in % (0-100)
  district: Loc;
  scene: SceneId;
}

export type Phase = 'morning' | 'event' | 'outcome' | 'camp' | 'night' | 'ended';

export type EndingId = 'evacuation' | 'community' | 'lone' | 'guardian' | 'lostSignal' | 'newBeginning'
  | 'islandRescue' | 'islandRaft' | 'islandCastaway'
  | 'blizzardSafeZone' | 'blizzardAirlift' | 'blizzardThaw'
  | 'marsRescue' | 'marsAscent' | 'marsLastLog';

export interface JournalEntry {
  day: number;
  kind: 'event' | 'choice' | 'discovery' | 'character' | 'outcome' | 'chapter' | 'system';
  text: Loc;
  eventId?: string;
}

export interface ResourceDelta { stats: Partial<Stats>; items: Partial<Record<ItemId, number>> }

export interface OutcomeRecord {
  eventId: string;
  choiceId: string;
  failed: boolean;
  text: Loc;
  statDelta: Partial<Stats>;
  itemDelta: Partial<Record<ItemId, number>>;
  relDelta: Partial<Record<CharacterId, number>>;
  achievements: string[];
  discovered: LocationId[];
  learned: Loc[];
}

export interface NightReport {
  day: number;
  consumed: Partial<Stats>;
  gained: Partial<Stats>;
  healthChange: number;
  shelterBefore: number;
  shelterAfter: number;
  weather: WeatherId;
  nextWeather: WeatherId;
  notes: Loc[];
  achievements: string[];
  /** A night attack or disaster, if one happened. */
  threat?: { text: Loc; repelled: boolean };
}

export interface GameOverInfo { cause: 'health'; text: Loc; day: number }

export interface RunStats {
  choicesMade: number;
  itemsUsed: number;
  itemsFound: number;
  locationsVisited: number;
  risksTaken: number;
  risksFailed: number;
  threatsFaced?: number;
  threatsRepelled?: number;
  campActions: number;
}

export interface GameState {
  version: number;
  seed: number;
  rngState: number;
  scenario: ScenarioId;
  difficulty: Difficulty;
  day: number;                 // 1..30
  phase: Phase;
  currentEventId: string | null;
  lastOutcome: OutcomeRecord | null;
  lastNight: NightReport | null;
  campActionDone: boolean;
  lastCamp: { text: Loc; statDelta: Partial<Stats>; itemDelta: Partial<Record<ItemId, number>> } | null;
  stats: Stats;
  inventory: Partial<Record<ItemId, number>>;
  location: LocationId;
  discovered: LocationId[];
  visited: LocationId[];
  weather: WeatherId;
  nextWeather: WeatherId | null;
  shelter: ShelterState;
  characters: Record<CharacterId, CharacterRuntime>;
  helped: CharacterId[];
  flags: string[];
  completedEvents: string[];
  eventDayLog: Record<string, number>;
  pending: { eventId: string; day: number }[];
  journal: JournalEntry[];
  learned: Loc[];
  decisions: { day: number; eventId: string; choiceId: string }[];
  runStats: RunStats;
  ending: EndingId | null;
  gameOver: GameOverInfo | null;
  score: number | null;
  /** Achievements unlocked during this run (global unlocks persist separately). */
  runAchievements: string[];
  startedAt: number;
}

export interface EndingDef {
  id: EndingId;
  scenario?: ScenarioId;
  title: Loc;
  text: Loc;
  art: string;
  /** Lower = evaluated first (deterministic priority). */
  priority: number;
  conditions: Condition;
  /** Human-readable condition summary for docs and tests. */
  summary: Loc;
}

export interface AchievementDef {
  id: string;
  name: Loc;
  desc: Loc;
  badge: string;
  /** Explicit unlock condition, evaluated against state + profile. */
  check: (ctx: AchievementContext) => boolean;
  conditionText: string;
}

export interface Profile {
  version: number;
  achievements: Record<string, number>; // id -> unlock timestamp
  endings: EndingId[];
  stats: {
    gamesStarted: number;
    gamesCompleted: number;
    longestSurvival: number;
    bestScore: number;
    completedByDifficulty: Record<Difficulty, number>;
    charactersHelped: number;
    deaths: number;
    totalDays: number;
    eventsSeen: string[];
    threatsRepelled?: number;
    scenariosCompleted?: ScenarioId[];
  };
}

export interface AchievementContext {
  state: GameState;
  profile: Profile;
  trigger: 'choice' | 'night' | 'ending' | 'item' | 'camp';
}
