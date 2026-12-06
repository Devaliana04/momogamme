export type ScreenId =
  | 'loading'
  | 'menu'
  | 'worlds'
  | 'difficulty'
  | 'game'
  | 'endless'
  | 'costumes'
  | 'pets'
  | 'shop'
  | 'daily'
  | 'stickers'
  | 'minigames'
  | 'achievements'
  | 'settings'
  | 'victory'
  | 'gameover';

export type DifficultyId = 'easy' | 'medium' | 'hard';

export type AgeGroupId = 'age_1_7' | 'age_8_13' | 'age_14_plus';

export type CostumeId =
  | 'classic'
  | 'dinosaur'
  | 'astronaut'
  | 'panda'
  | 'wizard'
  | 'bee'
  | 'unicorn'
  | 'chef'
  | 'candy_king'
  | 'cat'
  | 'superhero';

export type PetId =
  | 'none'
  | 'kitty'
  | 'baby_panda'
  | 'mini_dragon'
  | 'yellow_duck'
  | 'little_unicorn'
  | 'hamster';

export type ConsumableId =
  | 'fly_pack'
  | 'shield_pack'
  | 'rainbow_pack'
  | 'heart_pack';

export type MiniGameId =
  | 'catch_fruit'
  | 'memory_match'
  | 'animal_puzzle'
  | 'ice_cream_maker'
  | 'cake_decorator'
  | 'bubble_pop'
  | 'star_collector'
  | 'candy_match3'
  | 'whack_jelly'
  | 'rhythm_dance'
  | 'word_builder'
  | 'math_rocket'
  | 'color_memory'
  | 'treasure_maze'
  | 'candy_cannon'
  | 'candy_piano'
  | 'candy_sorter'
  | 'boss_quiz_duel'
  | 'catch_donut'
  | 'catch_icecream'
  | 'catch_carrot'
  | 'catch_gem'
  | 'memory_animals'
  | 'memory_fruits'
  | 'memory_costumes'
  | 'candy_match3_choco'
  | 'candy_match3_galaxy'
  | 'puzzle_castle'
  | 'puzzle_friends'
  | 'bubble_rainbow'
  | 'whack_donut'
  | 'whack_choco'
  | 'speed_clicker'
  | 'dodge_sneeze'
  | 'jump_hurdles'
  | 'donut_maker'
  | 'smoothie_bar'
  | 'waffle_chef'
  | 'cupcake_party'
  | 'maze_choco'
  | 'maze_space'
  | 'tic_tac_momo'
  | 'simon_instruments'
  | 'math_rocket_space'
  | 'boss_duel_mega'
  | 'word_fruits'
  | 'word_kingdom'
  | 'odd_one_out'
  | 'count_candies'
  | 'balance_scale'
  | 'cannon_castle'
  | 'piano_rainbow'
  | 'sorter_bakery'
  | 'rhythm_party';

export type MagicItemType =
  | 'green_candy'
  | 'blue_candy'
  | 'yellow_candy'
  | 'pink_candy'
  | 'purple_candy'
  | 'golden_carrot'
  | 'rainbow_star';

export type EnemyType =
  | 'jelly_bob'
  | 'choco_ball'
  | 'angry_donut'
  | 'sleepy_cloud'
  | 'king_marshmallow';

export type QuizCategory =
  | 'penjumlahan'
  | 'pengurangan'
  | 'perkalian'
  | 'pembagian'
  | 'warna'
  | 'bentuk'
  | 'hewan'
  | 'buah'
  | 'susun_huruf'
  | 'cocok_gambar'
  | 'coc_logika'
  | 'aoc_algoritma'
  | 'soal_mustahil';

export interface WorldConfig {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  skyTop: string;
  skyBottom: string;
  groundColor: string;
  groundTrim: string;
  accentColor: string;
  cardBg: string;
  enemies: EnemyType[];
  gimmick: string;
  hasBoss?: boolean;
}

export interface CostumeItem {
  id: CostumeId;
  name: string;
  description: string;
  price: number;
  accent: string;
}

export interface PetItem {
  id: Exclude<PetId, 'none'>;
  name: string;
  description: string;
  price: number;
  bonusText: string;
  accent: string;
}

export interface ShopItemDef {
  id: ConsumableId;
  name: string;
  description: string;
  price: number;
  itemType: MagicItemType;
  hotkey: string;
}

export interface DailyMissionState {
  id: string;
  progress: number;
  claimed: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardCoins: number;
  metric:
    | 'worldsCleared'
    | 'totalStars'
    | 'totalCoinsEarned'
    | 'quizzesSolved'
    | 'costumesOwned'
    | 'petsOwned'
    | 'miniGamesPlayed'
    | 'bossDefeated'
    | 'totalGems'
    | 'enemiesDefeated'
    | 'endlessBestDistance';
}

export interface PlayerProgress {
  coins: number;
  totalCoinsEarned: number;
  highScore: number;
  age: number;
  ageGroup: AgeGroupId;
  difficulty: DifficultyId;
  unlockedWorlds: number;
  exploreAllWorlds: boolean;
  worldStars: Record<number, number>;
  worldBestScores: Record<number, number>;
  worldGems: Record<number, number>;
  ownedCostumes: CostumeId[];
  equippedCostume: CostumeId;
  ownedPets: PetId[];
  equippedPet: PetId;
  inventory: Record<ConsumableId, number>;
  quizzesSolved: number;
  miniGamesPlayed: number;
  bossDefeated: number;
  enemiesDefeated: number;
  endlessBestScore: number;
  endlessBestDistance: number;
  lastDailyDate: string;
  dailySpinsLeft: number;
  dailyMissions: DailyMissionState[];
  unlockedStickers: string[];
  claimedAchievements: string[];
  settings: {
    sfxEnabled: boolean;
    musicEnabled: boolean;
    sfxVolume: number;
    musicVolume: number;
    touchControls: 'auto' | 'always' | 'off';
  };
}

export interface GameHudState {
  worldId: number;
  lives: number;
  maxLives: number;
  score: number;
  coins: number;
  quizzesAnswered: number;
  totalQuizzes: number;
  gemsCollected: number;
  totalGems: number;
  combo: number;
  progressPct: number;
  checkpointReached: boolean;
  activePowerUps: {
    fly: number;
    speed: number;
    shield: boolean;
    mini: number;
    rainbow: number;
  };
  fairyUsed: boolean;
  bossHp?: number;
  bossMaxHp?: number;
  distanceMeters?: number;
  hintText: string | null;
}

export interface LevelSummary {
  worldId: number;
  score: number;
  coinsEarned: number;
  stars: number;
  quizzesSolved: number;
  gemsCollected: number;
  enemiesDefeated: number;
  maxCombo: number;
  livesLeft: number;
}
