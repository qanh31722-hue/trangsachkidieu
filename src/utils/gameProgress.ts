import { PLAYER_NAME_STORAGE_KEY } from './playerName';

export const STORY_PROGRESS_STORAGE_KEY = 'tskd_story_progress_v1';
export const VIDEO_PROGRESS_STORAGE_KEY = 'tskd_video_progress_v1';
export const ADVENTURE_PROGRESS_STORAGE_KEY = 'tskd_adventure_progress_v1';

export type BarVinegarChoice = 'vinegar' | 'syrup' | 'water' | 'oil' | 'sugar';
export type BarStomachChoice = 'candy' | 'cola' | 'nahco3' | 'medicine' | 'lemon';
export type IntroMinhChoice = 'struggle' | 'curious';
export type IntroMomChoice = 'experiment' | 'review';
export type Ch2OutfitId = 'uniform' | 'ranger' | 'knight';

export interface SavedStoryProgress {
  activeChapterIndex: number;
  ch13Idx: number;
  ch13Solved: boolean[];
  ch13PenaltyCount: number;
  ch14SceneView: 'nap' | 'wake';
  ch15SceneView: 'shelf' | 'portal';
  introMorningReady: boolean;
  introMinhChoice: IntroMinhChoice | null;
  introMomChoice: IntroMomChoice | null;
  introFormulaTapped: boolean;
  introCh4DragDone: boolean;
  introEnergyDecoded: boolean;
  introQuestAccepted: boolean;
  introBookTouched: boolean;
  ch10OpenedLetters: boolean[];
  ch10DescalerSolved: boolean;
  ch11StomachSolved: boolean;
  ch2BookClaimed: boolean;
  ch2QuizSolved: boolean[];
  ch2SwampCleared: boolean;
  ch2Outfit: Ch2OutfitId | null;
  ch2PurchasedOutfits: Ch2OutfitId[];
}

export interface SavedVideoProgress {
  currentTime: number;
  vaultOpenedLetters: boolean[];
  barChoicePicked: BarVinegarChoice | null;
  barChoiceSolved: boolean;
  barChoiceDismissed: boolean;
  barStomachPicked: BarStomachChoice | null;
  barStomachSolved: boolean;
  barStomachDismissed: boolean;
  videoQuizSolved: boolean[];
  videoQuizDismissed: Record<number, boolean>;
  videoKnowledgePenalty: number;
  nameGateDismissed: boolean;
  introMorningReady: boolean;
  introMinhChoice: IntroMinhChoice | null;
  introMomChoice: IntroMomChoice | null;
  introFormulaTapped: boolean;
  introCh4DragDone: boolean;
  introEnergyDecoded: boolean;
  introBookTouched: boolean;
  ch2BookClaimed: boolean;
  ch2QuizSolved: boolean[];
  ch2SwampCleared: boolean;
  ch2Outfit: Ch2OutfitId | null;
  ch2PurchasedOutfits: Ch2OutfitId[];
}

export type SavedAdventureScene =
  | 'natri-cafe'
  | 'storage-vault'
  | 'kettle-reward'
  | 'afternoon-lemonade'
  | 'evening-bedroom'
  | 'morning-challenge';

export type SavedLetterId =
  | 'letter-1'
  | 'letter-2'
  | 'letter-3'
  | 'letter-4'
  | 'letter-5';

export interface SavedAdventureProgress {
  scene: SavedAdventureScene;
  cafeStep: number;
  selectedSpot: SavedLetterId;
  unlockedLetters: Record<SavedLetterId, boolean>;
  gold: number;
  knowledge: number;
  inventory: string[];
  challengePoints: number;
  gearAngles: [number, number, number];
  distillPull: number;
  litmusRed: boolean;
  kettleCleaned: boolean;
  miceRewardClaimed: boolean;
  cupItems: { lemon: boolean; sugar: boolean; ice: boolean };
  cupStirred: boolean;
  lemonadeServed: boolean;
  inKitchenShelf: boolean;
  stomachHealed: boolean;
  inBedroom: boolean;
  nightLetterOpened: boolean;
  morningStage: 'envelope' | 'quiz' | 'rainbow-key' | 'portal-return';
  morningQuestionIdx: number;
  morningSolved: boolean[];
  morningGiftClaimed: boolean;
}

export const DEFAULT_STORY_PROGRESS: SavedStoryProgress = {
  activeChapterIndex: 0,
  ch13Idx: 0,
  ch13Solved: [false, false, false, false],
  ch13PenaltyCount: 0,
  ch14SceneView: 'nap',
  ch15SceneView: 'shelf',
  introMorningReady: false,
  introMinhChoice: null,
  introMomChoice: null,
  introFormulaTapped: false,
  introCh4DragDone: false,
  introEnergyDecoded: false,
  introQuestAccepted: false,
  introBookTouched: false,
  ch10OpenedLetters: [false, false, false, false, false],
  ch10DescalerSolved: false,
  ch11StomachSolved: false,
  ch2BookClaimed: false,
  ch2QuizSolved: [false, false, false, false, false, false, false],
  ch2SwampCleared: false,
  ch2Outfit: null,
  ch2PurchasedOutfits: ['uniform'],
};

export const DEFAULT_VIDEO_PROGRESS: SavedVideoProgress = {
  currentTime: 0,
  vaultOpenedLetters: [false, false, false, false, false],
  barChoicePicked: null,
  barChoiceSolved: false,
  barChoiceDismissed: false,
  barStomachPicked: null,
  barStomachSolved: false,
  barStomachDismissed: false,
  videoQuizSolved: [false, false, false, false],
  videoQuizDismissed: {},
  videoKnowledgePenalty: 0,
  nameGateDismissed: false,
  introMorningReady: false,
  introMinhChoice: null,
  introMomChoice: null,
  introFormulaTapped: false,
  introCh4DragDone: false,
  introEnergyDecoded: false,
  introBookTouched: false,
  ch2BookClaimed: false,
  ch2QuizSolved: [false, false, false, false, false, false, false],
  ch2SwampCleared: false,
  ch2Outfit: null,
  ch2PurchasedOutfits: ['uniform'],
};

export const DEFAULT_ADVENTURE_PROGRESS: SavedAdventureProgress = {
  scene: 'natri-cafe',
  cafeStep: 0,
  selectedSpot: 'letter-1',
  unlockedLetters: {
    'letter-1': false,
    'letter-2': false,
    'letter-3': false,
    'letter-4': false,
    'letter-5': false,
  },
  gold: 0,
  knowledge: 20,
  inventory: [],
  challengePoints: 0,
  gearAngles: [90, 180, 270],
  distillPull: 0,
  litmusRed: false,
  kettleCleaned: false,
  miceRewardClaimed: false,
  cupItems: { lemon: false, sugar: false, ice: false },
  cupStirred: false,
  lemonadeServed: false,
  inKitchenShelf: false,
  stomachHealed: false,
  inBedroom: false,
  nightLetterOpened: false,
  morningStage: 'envelope',
  morningQuestionIdx: 0,
  morningSolved: [false, false, false, false],
  morningGiftClaimed: false,
};

function safeReadJson<T>(key: string): Partial<T> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Partial<T>) : null;
  } catch {
    return null;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota/privacy errors
  }
}

function normalizeBoolArray(arr: unknown, length: number): boolean[] {
  if (!Array.isArray(arr)) return Array.from({ length }, () => false);
  return Array.from({ length }, (_, idx) => Boolean(arr[idx]));
}

function normalizePurchasedOutfits(arr: unknown): Ch2OutfitId[] {
  const valid: Ch2OutfitId[] = ['uniform'];
  if (Array.isArray(arr)) {
    for (const item of arr) {
      if ((item === 'ranger' || item === 'knight') && !valid.includes(item)) {
        valid.push(item);
      }
    }
  }
  return valid;
}

export function loadStoryProgress(maxChapterIndex = 20): SavedStoryProgress {
  const raw = safeReadJson<SavedStoryProgress>(STORY_PROGRESS_STORAGE_KEY);
  if (!raw) return { ...DEFAULT_STORY_PROGRESS };

  const activeIdx =
    typeof raw.activeChapterIndex === 'number' && Number.isFinite(raw.activeChapterIndex)
      ? Math.max(0, Math.min(maxChapterIndex, Math.floor(raw.activeChapterIndex)))
      : 0;
  const ch13Idx =
    typeof raw.ch13Idx === 'number' && Number.isFinite(raw.ch13Idx)
      ? Math.max(0, Math.min(3, Math.floor(raw.ch13Idx)))
      : 0;

  const ch2Outfit: Ch2OutfitId | null =
    raw.ch2Outfit === 'uniform' || raw.ch2Outfit === 'ranger' || raw.ch2Outfit === 'knight'
      ? raw.ch2Outfit
      : null;
  const purchased = normalizePurchasedOutfits(raw.ch2PurchasedOutfits);
  if (ch2Outfit && !purchased.includes(ch2Outfit)) {
    purchased.push(ch2Outfit);
  }

  return {
    activeChapterIndex: activeIdx,
    ch13Idx,
    ch13Solved: normalizeBoolArray(raw.ch13Solved, 4),
    ch13PenaltyCount:
      typeof raw.ch13PenaltyCount === 'number' && raw.ch13PenaltyCount >= 0
        ? Math.floor(raw.ch13PenaltyCount)
        : 0,
    ch14SceneView: raw.ch14SceneView === 'wake' ? 'wake' : 'nap',
    ch15SceneView: raw.ch15SceneView === 'portal' ? 'portal' : 'shelf',
    introMorningReady: Boolean(raw.introMorningReady),
    introMinhChoice:
      raw.introMinhChoice === 'struggle' || raw.introMinhChoice === 'curious'
        ? raw.introMinhChoice
        : null,
    introMomChoice:
      raw.introMomChoice === 'experiment' || raw.introMomChoice === 'review'
        ? raw.introMomChoice
        : null,
    introFormulaTapped: Boolean(raw.introFormulaTapped),
    introCh4DragDone: Boolean(raw.introCh4DragDone),
    introEnergyDecoded: Boolean(raw.introEnergyDecoded),
    introQuestAccepted: Boolean(raw.introQuestAccepted),
    introBookTouched: Boolean(raw.introBookTouched),
    ch10OpenedLetters: normalizeBoolArray(raw.ch10OpenedLetters, 5),
    ch10DescalerSolved: Boolean(raw.ch10DescalerSolved),
    ch11StomachSolved: Boolean(raw.ch11StomachSolved),
    ch2BookClaimed: Boolean(raw.ch2BookClaimed),
    ch2QuizSolved: normalizeBoolArray(raw.ch2QuizSolved, 7),
    ch2SwampCleared: Boolean(raw.ch2SwampCleared),
    ch2Outfit,
    ch2PurchasedOutfits: purchased,
  };
}

export function saveStoryProgress(progress: SavedStoryProgress): void {
  safeWriteJson(STORY_PROGRESS_STORAGE_KEY, progress);
}

export function loadVideoProgress(): SavedVideoProgress {
  const raw = safeReadJson<SavedVideoProgress>(VIDEO_PROGRESS_STORAGE_KEY);
  if (!raw) return { ...DEFAULT_VIDEO_PROGRESS };

  const currentTime =
    typeof raw.currentTime === 'number' && Number.isFinite(raw.currentTime) && raw.currentTime >= 0
      ? raw.currentTime
      : 0;

  const dismissedMap: Record<number, boolean> = {};
  if (raw.videoQuizDismissed && typeof raw.videoQuizDismissed === 'object') {
    for (const [k, v] of Object.entries(raw.videoQuizDismissed)) {
      const n = Number(k);
      if (Number.isInteger(n) && v === true) {
        dismissedMap[n] = true;
      }
    }
  }

  return {
    currentTime,
    vaultOpenedLetters: normalizeBoolArray(raw.vaultOpenedLetters, 5),
    barChoicePicked: raw.barChoicePicked ?? null,
    barChoiceSolved: Boolean(raw.barChoiceSolved),
    barChoiceDismissed: Boolean(raw.barChoiceDismissed),
    barStomachPicked: raw.barStomachPicked ?? null,
    barStomachSolved: Boolean(raw.barStomachSolved),
    barStomachDismissed: Boolean(raw.barStomachDismissed),
    videoQuizSolved: normalizeBoolArray(raw.videoQuizSolved, 4),
    videoQuizDismissed: dismissedMap,
    videoKnowledgePenalty:
      typeof raw.videoKnowledgePenalty === 'number' && raw.videoKnowledgePenalty >= 0
        ? Math.floor(raw.videoKnowledgePenalty)
        : 0,
    nameGateDismissed: Boolean(raw.nameGateDismissed),
    introMorningReady: Boolean(raw.introMorningReady),
    introMinhChoice:
      raw.introMinhChoice === 'struggle' || raw.introMinhChoice === 'curious'
        ? raw.introMinhChoice
        : null,
    introMomChoice:
      raw.introMomChoice === 'experiment' || raw.introMomChoice === 'review'
        ? raw.introMomChoice
        : null,
    introFormulaTapped: Boolean(raw.introFormulaTapped),
    introCh4DragDone: Boolean(raw.introCh4DragDone),
    introEnergyDecoded: Boolean(raw.introEnergyDecoded),
    introBookTouched: Boolean(raw.introBookTouched),
    ch2BookClaimed: Boolean(raw.ch2BookClaimed),
    ch2QuizSolved: normalizeBoolArray(raw.ch2QuizSolved, 7),
    ch2SwampCleared: Boolean(raw.ch2SwampCleared),
    ch2Outfit:
      raw.ch2Outfit === 'uniform' || raw.ch2Outfit === 'ranger' || raw.ch2Outfit === 'knight'
        ? raw.ch2Outfit
        : null,
    ch2PurchasedOutfits: (() => {
      const purchased = normalizePurchasedOutfits(raw.ch2PurchasedOutfits);
      if (
        (raw.ch2Outfit === 'ranger' || raw.ch2Outfit === 'knight') &&
        !purchased.includes(raw.ch2Outfit)
      ) {
        purchased.push(raw.ch2Outfit);
      }
      return purchased;
    })(),
  };
}

export function saveVideoProgress(progress: SavedVideoProgress): void {
  safeWriteJson(VIDEO_PROGRESS_STORAGE_KEY, progress);
}

export function hasMeaningfulVideoProgress(p: SavedVideoProgress): boolean {
  return (
    p.currentTime > 0.25 ||
    p.vaultOpenedLetters.some(Boolean) ||
    p.barChoiceSolved ||
    p.barStomachSolved ||
    p.videoQuizSolved.some(Boolean) ||
    p.videoKnowledgePenalty > 0 ||
    p.nameGateDismissed ||
    p.introMorningReady ||
    p.introMinhChoice !== null ||
    p.introMomChoice !== null ||
    p.introFormulaTapped ||
    p.introCh4DragDone ||
    p.introEnergyDecoded ||
    p.introBookTouched ||
    p.ch2BookClaimed ||
    p.ch2QuizSolved.some(Boolean) ||
    p.ch2SwampCleared ||
    p.ch2Outfit !== null ||
    p.ch2PurchasedOutfits.some((id) => id !== 'uniform')
  );
}

export function loadAdventureProgress(): SavedAdventureProgress {
  const raw = safeReadJson<SavedAdventureProgress>(ADVENTURE_PROGRESS_STORAGE_KEY);
  if (!raw) return { ...DEFAULT_ADVENTURE_PROGRESS };

  const validScenes: SavedAdventureScene[] = [
    'natri-cafe',
    'storage-vault',
    'kettle-reward',
    'afternoon-lemonade',
    'evening-bedroom',
    'morning-challenge',
  ];
  const validLetters: SavedLetterId[] = [
    'letter-1',
    'letter-2',
    'letter-3',
    'letter-4',
    'letter-5',
  ];
  const validMorningStages = ['envelope', 'quiz', 'rainbow-key', 'portal-return'] as const;

  const unlocked: Record<SavedLetterId, boolean> = {
    'letter-1': Boolean(raw.unlockedLetters?.['letter-1']),
    'letter-2': Boolean(raw.unlockedLetters?.['letter-2']),
    'letter-3': Boolean(raw.unlockedLetters?.['letter-3']),
    'letter-4': Boolean(raw.unlockedLetters?.['letter-4']),
    'letter-5': Boolean(raw.unlockedLetters?.['letter-5']),
  };

  const rawAngles = Array.isArray(raw.gearAngles) ? raw.gearAngles : [90, 180, 270];
  const gearAngles: [number, number, number] = [
    typeof rawAngles[0] === 'number' ? rawAngles[0] : 90,
    typeof rawAngles[1] === 'number' ? rawAngles[1] : 180,
    typeof rawAngles[2] === 'number' ? rawAngles[2] : 270,
  ];

  return {
    scene: validScenes.includes(raw.scene as SavedAdventureScene)
      ? (raw.scene as SavedAdventureScene)
      : 'natri-cafe',
    cafeStep:
      typeof raw.cafeStep === 'number' && raw.cafeStep >= 0
        ? Math.min(6, Math.floor(raw.cafeStep))
        : 0,
    selectedSpot: validLetters.includes(raw.selectedSpot as SavedLetterId)
      ? (raw.selectedSpot as SavedLetterId)
      : 'letter-1',
    unlockedLetters: unlocked,
    gold: typeof raw.gold === 'number' && raw.gold >= 0 ? Math.floor(raw.gold) : 0,
    knowledge:
      typeof raw.knowledge === 'number' && raw.knowledge >= 0
        ? Math.min(100, Math.floor(raw.knowledge))
        : 20,
    inventory: Array.isArray(raw.inventory)
      ? raw.inventory.filter((x): x is string => typeof x === 'string')
      : [],
    challengePoints:
      typeof raw.challengePoints === 'number' && raw.challengePoints >= 0
        ? Math.floor(raw.challengePoints)
        : 0,
    gearAngles,
    distillPull:
      typeof raw.distillPull === 'number' && raw.distillPull >= 0
        ? Math.min(100, Math.floor(raw.distillPull))
        : 0,
    litmusRed: Boolean(raw.litmusRed),
    kettleCleaned: Boolean(raw.kettleCleaned),
    miceRewardClaimed: Boolean(raw.miceRewardClaimed),
    cupItems: {
      lemon: Boolean(raw.cupItems?.lemon),
      sugar: Boolean(raw.cupItems?.sugar),
      ice: Boolean(raw.cupItems?.ice),
    },
    cupStirred: Boolean(raw.cupStirred),
    lemonadeServed: Boolean(raw.lemonadeServed),
    inKitchenShelf: Boolean(raw.inKitchenShelf),
    stomachHealed: Boolean(raw.stomachHealed),
    inBedroom: Boolean(raw.inBedroom),
    nightLetterOpened: Boolean(raw.nightLetterOpened),
    morningStage: validMorningStages.includes(raw.morningStage as (typeof validMorningStages)[number])
      ? (raw.morningStage as SavedAdventureProgress['morningStage'])
      : 'envelope',
    morningQuestionIdx:
      typeof raw.morningQuestionIdx === 'number' && raw.morningQuestionIdx >= 0
        ? Math.min(3, Math.floor(raw.morningQuestionIdx))
        : 0,
    morningSolved: normalizeBoolArray(raw.morningSolved, 4),
    morningGiftClaimed: Boolean(raw.morningGiftClaimed),
  };
}

export function saveAdventureProgress(progress: SavedAdventureProgress): void {
  safeWriteJson(ADVENTURE_PROGRESS_STORAGE_KEY, progress);
}

export function hasMeaningfulAdventureProgress(p: SavedAdventureProgress): boolean {
  return (
    p.scene !== 'natri-cafe' ||
    p.cafeStep > 0 ||
    p.gold > 0 ||
    p.challengePoints > 0 ||
    p.inventory.length > 0 ||
    Object.values(p.unlockedLetters).some(Boolean)
  );
}

export function clearAllGameProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORY_PROGRESS_STORAGE_KEY);
    window.localStorage.removeItem(VIDEO_PROGRESS_STORAGE_KEY);
    window.localStorage.removeItem(ADVENTURE_PROGRESS_STORAGE_KEY);
    window.localStorage.removeItem(PLAYER_NAME_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
