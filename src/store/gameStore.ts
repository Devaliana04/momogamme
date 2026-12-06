import {
  ACHIEVEMENTS,
  ageGroupToDifficulty,
  ageToGroup,
  DAILY_MISSIONS_DEF,
} from '../data/gameData';
import {
  AgeGroupId,
  ConsumableId,
  CostumeId,
  DailyMissionState,
  DifficultyId,
  LevelSummary,
  PetId,
  PlayerProgress,
} from '../types/game';

const STORAGE_KEY = 'momo_adventure_dunia_permen_v1';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createFreshDailyMissions(): DailyMissionState[] {
  return DAILY_MISSIONS_DEF.map((m) => ({
    id: m.id,
    progress: 0,
    claimed: false,
  }));
}

export const DEFAULT_PROGRESS: PlayerProgress = {
  coins: 45,
  totalCoinsEarned: 45,
  highScore: 0,
  age: 6,
  ageGroup: 'age_1_7',
  difficulty: 'easy',
  unlockedWorlds: 1,
  exploreAllWorlds: false,
  worldStars: {},
  worldBestScores: {},
  worldGems: {},
  ownedCostumes: ['classic'],
  equippedCostume: 'classic',
  ownedPets: ['none'],
  equippedPet: 'none',
  inventory: {
    fly_pack: 1,
    shield_pack: 1,
    rainbow_pack: 0,
    heart_pack: 1,
  },
  quizzesSolved: 0,
  miniGamesPlayed: 0,
  bossDefeated: 0,
  enemiesDefeated: 0,
  endlessBestScore: 0,
  endlessBestDistance: 0,
  lastDailyDate: getTodayKey(),
  dailySpinsLeft: 2,
  dailyMissions: createFreshDailyMissions(),
  unlockedStickers: ['momo', 'green_candy'],
  claimedAchievements: [],
  settings: {
    sfxEnabled: true,
    musicEnabled: true,
    sfxVolume: 0.75,
    musicVolume: 0.45,
    touchControls: 'auto',
  },
};

export function refreshDailyIfNeeded(progress: PlayerProgress): PlayerProgress {
  const today = getTodayKey();
  if (progress.lastDailyDate === today && progress.dailyMissions?.length === DAILY_MISSIONS_DEF.length) {
    return progress;
  }
  return {
    ...progress,
    lastDailyDate: today,
    dailySpinsLeft: 2,
    dailyMissions: createFreshDailyMissions(),
  };
}

export function loadProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const age = typeof parsed.age === 'number' ? parsed.age : DEFAULT_PROGRESS.age;
    const ageGroup: AgeGroupId = parsed.ageGroup || ageToGroup(age);
    const difficulty: DifficultyId = parsed.difficulty || ageGroupToDifficulty(ageGroup);
    const merged: PlayerProgress = {
      ...DEFAULT_PROGRESS,
      ...parsed,
      age,
      ageGroup,
      difficulty,
      worldGems: parsed.worldGems || {},
      inventory: {
        ...DEFAULT_PROGRESS.inventory,
        ...(parsed.inventory || {}),
      },
      settings: {
        ...DEFAULT_PROGRESS.settings,
        ...(parsed.settings || {}),
      },
      ownedCostumes: parsed.ownedCostumes?.length
        ? (Array.from(new Set(['classic', ...parsed.ownedCostumes])) as CostumeId[])
        : ['classic'],
      ownedPets: parsed.ownedPets?.length
        ? (Array.from(new Set(['none', ...parsed.ownedPets])) as PetId[])
        : ['none'],
      unlockedStickers: parsed.unlockedStickers?.length
        ? Array.from(new Set(['momo', ...parsed.unlockedStickers]))
        : DEFAULT_PROGRESS.unlockedStickers,
    };
    return refreshDailyIfNeeded(merged);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota failures
  }
}

export function resetProgress(): PlayerProgress {
  const fresh: PlayerProgress = {
    ...DEFAULT_PROGRESS,
    lastDailyDate: getTodayKey(),
    dailyMissions: createFreshDailyMissions(),
  };
  saveProgress(fresh);
  return fresh;
}

export function addDailyProgress(
  missions: DailyMissionState[],
  coinsDelta: number,
  quizzesDelta: number,
  enemiesDelta: number
): DailyMissionState[] {
  return missions.map((m) => {
    if (m.id === 'daily_coins') return { ...m, progress: m.progress + coinsDelta };
    if (m.id === 'daily_quizzes') return { ...m, progress: m.progress + quizzesDelta };
    if (m.id === 'daily_enemies') return { ...m, progress: m.progress + enemiesDelta };
    return m;
  });
}

export function getAchievementMetricValue(
  progress: PlayerProgress,
  metric: (typeof ACHIEVEMENTS)[number]['metric']
): number {
  switch (metric) {
    case 'worldsCleared':
      return Object.values(progress.worldStars).filter((s) => s > 0).length;
    case 'totalStars':
      return Object.values(progress.worldStars).reduce((acc, s) => acc + s, 0);
    case 'totalGems':
      return Object.values(progress.worldGems).reduce((acc, g) => acc + g, 0);
    case 'totalCoinsEarned':
      return progress.totalCoinsEarned;
    case 'quizzesSolved':
      return progress.quizzesSolved;
    case 'costumesOwned':
      return progress.ownedCostumes.filter((c) => c !== 'classic').length;
    case 'petsOwned':
      return progress.ownedPets.filter((p) => p !== 'none').length;
    case 'miniGamesPlayed':
      return progress.miniGamesPlayed;
    case 'bossDefeated':
      return progress.bossDefeated;
    case 'enemiesDefeated':
      return progress.enemiesDefeated;
    case 'endlessBestDistance':
      return progress.endlessBestDistance;
  }
}

export function applyLevelVictory(
  prevRaw: PlayerProgress,
  summary: LevelSummary
): PlayerProgress {
  const prev = refreshDailyIfNeeded(prevRaw);
  const prevStars = prev.worldStars[summary.worldId] ?? 0;
  const prevBest = prev.worldBestScores[summary.worldId] ?? 0;
  const prevGems = prev.worldGems[summary.worldId] ?? 0;
  const nextUnlocked = Math.min(12, Math.max(prev.unlockedWorlds, summary.worldId + 1));
  const isBossWorld = summary.worldId === 6 || summary.worldId === 8 || summary.worldId === 12;

  const newStickers = new Set(prev.unlockedStickers);
  newStickers.add('jelly_bob');
  if (summary.worldId >= 2) newStickers.add('choco_ball');
  if (summary.worldId >= 3) newStickers.add('angry_donut');
  if (summary.worldId >= 4) newStickers.add('sleepy_cloud');
  if (isBossWorld) newStickers.add('king_marshmallow');
  newStickers.add('blue_candy');
  newStickers.add('golden_carrot');
  newStickers.add('rainbow_star');

  return {
    ...prev,
    coins: prev.coins + summary.coinsEarned,
    totalCoinsEarned: prev.totalCoinsEarned + summary.coinsEarned,
    highScore: Math.max(prev.highScore, summary.score),
    unlockedWorlds: nextUnlocked,
    worldStars: {
      ...prev.worldStars,
      [summary.worldId]: Math.max(prevStars, summary.stars),
    },
    worldBestScores: {
      ...prev.worldBestScores,
      [summary.worldId]: Math.max(prevBest, summary.score),
    },
    worldGems: {
      ...prev.worldGems,
      [summary.worldId]: Math.max(prevGems, summary.gemsCollected),
    },
    quizzesSolved: prev.quizzesSolved + summary.quizzesSolved,
    enemiesDefeated: prev.enemiesDefeated + summary.enemiesDefeated,
    bossDefeated: isBossWorld ? prev.bossDefeated + 1 : prev.bossDefeated,
    dailyMissions: addDailyProgress(
      prev.dailyMissions,
      summary.coinsEarned,
      summary.quizzesSolved,
      summary.enemiesDefeated
    ),
    unlockedStickers: Array.from(newStickers),
  };
}

export function consumeInventoryItem(
  prev: PlayerProgress,
  item: ConsumableId
): PlayerProgress {
  const cur = prev.inventory[item] ?? 0;
  if (cur <= 0) return prev;
  return {
    ...prev,
    inventory: {
      ...prev.inventory,
      [item]: cur - 1,
    },
  };
}
