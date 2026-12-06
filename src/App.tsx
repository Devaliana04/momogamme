import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Gamepad2,
  Gem,
  Gift,
  Heart,
  Infinity as InfinityIcon,
  Lock,
  Play,
  Settings,
  Shirt,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import {
  CoinIconSvg,
  MomoCharacterSvg,
  PetSvg,
  StarIconSvg,
} from './components/art/KawaiiArt';
import { EndlessGameView } from './components/game/EndlessGameView';
import { PhaserGameView } from './components/game/PhaserGameView';
import {
  DailyRewardsScreen,
  PowerUpShopScreen,
  StickerAlbumScreen,
} from './components/screens/FeatureHubScreens';
import {
  AchievementsScreen,
  CostumesScreen,
  GameOverScreen,
  MiniGamesScreen,
  PetsScreen,
  SettingsScreen,
  VictoryScreen,
} from './components/screens/SecondaryScreens';
import { OfflineIndicator, PWAInstallButton } from './components/ui/PWAInstallButton';
import {
  AGE_TIERS,
  ageGroupToDifficulty,
  ageToGroup,
  ASSETS_IMAGES,
  STICKER_COLLECTION,
  WORLDS,
} from './data/gameData';
import {
  addDailyProgress,
  applyLevelVictory,
  consumeInventoryItem,
  loadProgress,
  resetProgress,
  saveProgress,
} from './store/gameStore';
import {
  AgeGroupId,
  ConsumableId,
  CostumeId,
  LevelSummary,
  PetId,
  PlayerProgress,
  ScreenId,
} from './types/game';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('loading');
  const [loadPct, setLoadPct] = useState(15);
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [selectedWorld, setSelectedWorld] = useState<number>(1);
  const [ageOpenedFromMenu, setAgeOpenedFromMenu] = useState(false);
  const [lastSummary, setLastSummary] = useState<LevelSummary | null>(null);

  useEffect(() => {
    saveProgress(progress);
    soundEngine.updateSettings(
      progress.settings.sfxEnabled,
      progress.settings.musicEnabled,
      progress.settings.sfxVolume,
      progress.settings.musicVolume
    );
  }, [progress]);

  useEffect(() => {
    if (screen !== 'loading') return;
    const t1 = window.setTimeout(() => setLoadPct(55), 280);
    const t2 = window.setTimeout(() => setLoadPct(92), 700);
    const t3 = window.setTimeout(() => {
      setLoadPct(100);
      setScreen('menu');
    }, 1150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [screen]);

  const unlockAndPlayMenuMusic = () => {
    soundEngine.unlock();
    if (screen !== 'game' && screen !== 'endless') {
      soundEngine.startMusic('menu');
    }
  };

  const totalStars = Object.values(progress.worldStars).reduce((a, b) => a + b, 0);
  const totalGems = Object.values(progress.worldGems).reduce((a, b) => a + b, 0);
  const activeAgeTier = AGE_TIERS.find((t) => t.id === progress.ageGroup) || AGE_TIERS[0];

  const startWorld = (worldId: number) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setSelectedWorld(worldId);
    setAgeOpenedFromMenu(false);
    setScreen('difficulty');
  };

  const selectExactAge = (newAge: number) => {
    const clamped = Math.max(1, Math.min(99, Math.round(newAge)));
    const group = ageToGroup(clamped);
    setProgress((p) => ({
      ...p,
      age: clamped,
      ageGroup: group,
      difficulty: ageGroupToDifficulty(group),
    }));
  };

  const selectAgeTier = (groupId: AgeGroupId, defaultAge: number, launchNow: boolean) => {
    soundEngine.unlock();
    soundEngine.playPowerUp();
    setProgress((p) => ({
      ...p,
      age: ageToGroup(p.age) === groupId ? p.age : defaultAge,
      ageGroup: groupId,
      difficulty: ageGroupToDifficulty(groupId),
    }));
    if (launchNow) {
      setScreen('game');
    }
  };

  // 1. Loading Screen Animatif
  if (screen === 'loading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#BDE7FF] via-[#FFEAF4] to-[#FFF5FA] p-6 text-center">
        <div className="animate-bounce mb-4">
          <MomoCharacterSvg costume={progress.equippedCostume} mood="laugh" className="w-36 h-36" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[#3B2645] mb-2">
          Momo Adventure: Dunia Permen
        </h1>
        <p className="text-sm font-bold text-[#7C5C8A] mb-6">
          Menyiapkan 12 dunia panjang, 54 mini game, Mode Lari Tanpa Akhir, &amp; Roda Hadiah...
        </p>
        <div className="w-72 h-5 rounded-full bg-white border-3 border-[#FFB3D6] overflow-hidden p-0.5 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FF5C9E] via-[#FACC15] to-[#6EE7B7] transition-all duration-500"
            style={{ width: `${loadPct}%` }}
          />
        </div>
        <p className="mt-2 text-xs font-bold text-[#FF5C9E] tabular-nums">{loadPct}%</p>
      </div>
    );
  }

  // 5. Halaman Permainan (Phaser 3)
  if (screen === 'game') {
    return (
      <>
        <PhaserGameView
          worldId={selectedWorld}
          ageGroup={progress.ageGroup}
          costume={progress.equippedCostume}
          pet={progress.equippedPet}
          inventory={progress.inventory}
          touchControlsMode={progress.settings.touchControls}
          sfxEnabled={progress.settings.sfxEnabled}
          musicEnabled={progress.settings.musicEnabled}
          onUseConsumable={(id: ConsumableId) =>
            setProgress((p) => consumeInventoryItem(p, id))
          }
          onToggleSfx={() =>
            setProgress((p) => ({
              ...p,
              settings: { ...p.settings, sfxEnabled: !p.settings.sfxEnabled },
            }))
          }
          onToggleMusic={() =>
            setProgress((p) => ({
              ...p,
              settings: { ...p.settings, musicEnabled: !p.settings.musicEnabled },
            }))
          }
          onVictory={(summary) => {
            setProgress((p) => applyLevelVictory(p, summary));
            setLastSummary(summary);
            setScreen('victory');
          }}
          onGameOver={() => setScreen('gameover')}
          onExitToMenu={() => setScreen('menu')}
        />
        <OfflineIndicator />
      </>
    );
  }

  // Mode Lari Tanpa Akhir
  if (screen === 'endless') {
    return (
      <>
        <EndlessGameView
          ageGroup={progress.ageGroup}
          costume={progress.equippedCostume}
          pet={progress.equippedPet}
          bestDistance={progress.endlessBestDistance}
          inventory={progress.inventory}
          touchControlsMode={progress.settings.touchControls}
          onUseConsumable={(id: ConsumableId) =>
            setProgress((p) => consumeInventoryItem(p, id))
          }
          onFinishRun={(res) => {
            setProgress((p) => ({
              ...p,
              coins: p.coins + res.coinsEarned,
              totalCoinsEarned: p.totalCoinsEarned + res.coinsEarned,
              highScore: Math.max(p.highScore, res.score),
              endlessBestScore: Math.max(p.endlessBestScore, res.score),
              endlessBestDistance: Math.max(p.endlessBestDistance, res.distanceMeters),
              quizzesSolved: p.quizzesSolved + res.quizzesSolved,
              enemiesDefeated: p.enemiesDefeated + res.enemiesDefeated,
              dailyMissions: addDailyProgress(
                p.dailyMissions,
                res.coinsEarned,
                res.quizzesSolved,
                res.enemiesDefeated
              ),
            }));
          }}
          onExit={() => setScreen('menu')}
        />
        <OfflineIndicator />
      </>
    );
  }

  // 11. Halaman Kemenangan
  if (screen === 'victory' && lastSummary) {
    return (
      <>
        <VictoryScreen
          summary={lastSummary}
          costume={progress.equippedCostume}
          onNextWorld={() => {
            const nextId = Math.min(12, lastSummary.worldId + 1);
            setSelectedWorld(nextId);
            setScreen('game');
          }}
          onReplay={() => setScreen('game')}
          onOpenMiniGames={() => setScreen('minigames')}
          onMenu={() => setScreen('menu')}
        />
        <OfflineIndicator />
      </>
    );
  }

  // 12. Halaman Permainan Berakhir
  if (screen === 'gameover') {
    return (
      <>
        <GameOverScreen
          worldId={selectedWorld}
          costume={progress.equippedCostume}
          onRetry={() => setScreen('game')}
          onMenu={() => setScreen('menu')}
        />
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#FFF5FA] text-[#3B2645] flex flex-col"
      onPointerDown={unlockAndPlayMenuMusic}
    >
      <header className="w-full bg-white/95 border-b-2 border-[#FFD1E8] px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setScreen('menu');
          }}
          className="text-lg md:text-xl font-bold tracking-tight text-[#FF5C9E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Momo Adventure
        </button>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-[#6B4E77]">
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setScreen('worlds'); }}
            className="hover:text-[#FF5C9E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            12 Dunia
          </button>
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setScreen('endless'); }}
            className="hover:text-[#FF5C9E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Endless Run
          </button>
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setScreen('minigames'); }}
            className="hover:text-[#FF5C9E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            54 Mini Game
          </button>
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setScreen('shop'); }}
            className="hover:text-[#FF5C9E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Toko Ajaib
          </button>
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setScreen('daily'); }}
            className="hover:text-[#FF5C9E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hadiah Harian
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setAgeOpenedFromMenu(true);
              setScreen('difficulty');
            }}
            className="hover:text-[#FF5C9E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Umur ({progress.age})
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 text-sm font-bold text-amber-800 tabular-nums whitespace-nowrap shrink-0">
            <CoinIconSvg className="w-5 h-5" />
            <span>{progress.coins}</span>
          </div>
          <PWAInstallButton />
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setScreen('settings');
            }}
            aria-label="Pengaturan"
            className="p-2 rounded-2xl bg-[#FFF0F7] border-2 border-[#FFD1E8] text-[#6B2142] hover:bg-[#FFE3F1] cursor-pointer shrink-0"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. Menu Utama */}
        {screen === 'menu' && (
          <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
            <div className="relative rounded-[2.2rem] overflow-hidden border-4 border-[#FFB3D6] shadow-xl bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-6 md:p-9 flex flex-col justify-center bg-gradient-to-br from-[#FFF9FC] to-[#FFEAF4]">
                  <p className="text-xs font-bold text-[#9333EA] mb-2">
                    Umur {progress.age} Tahun · {activeAgeTier.label} · {totalStars}/36 Bintang · {totalGems}/36 Permata
                  </p>
                  <h1 className="text-3xl md:text-5xl font-bold text-[#3B2645] leading-tight mb-3 text-balance">
                    Momo Adventure: Dunia Permen
                  </h1>
                  <p className="text-sm md:text-base font-semibold text-[#6B4E77] mb-6 max-w-xl">
                    Petualangan epik sepanjang 12 dunia permen (3 zona per level), 54 mini game seru, Mode Lari Tanpa Akhir, Toko Item Ransel, Roda Hadiah Harian, dan soal COC / AoC / Mustahil sesuai umurmu!
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => startWorld(Math.min(12, progress.unlockedWorlds))}
                      className="px-6 py-3.5 rounded-2xl bg-[#FF5C9E] text-white font-bold text-base shadow-lg hover:bg-[#e84a8c] active:scale-95 transition inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Play className="w-5 h-5 fill-current" />
                      Mulai Dunia {Math.min(12, progress.unlockedWorlds)}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.unlock();
                        soundEngine.playClick();
                        setScreen('endless');
                      }}
                      className="px-5 py-3.5 rounded-2xl bg-[#8B5CF6] text-white font-bold text-base shadow-md hover:bg-[#7C3AED] active:scale-95 transition inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <InfinityIcon className="w-5 h-5" />
                      Lari Tanpa Akhir
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setAgeOpenedFromMenu(true);
                        setScreen('difficulty');
                      }}
                      className="px-4 py-3.5 rounded-2xl bg-white border-3 border-[#C084FC] text-[#6B21A8] font-bold text-sm hover:bg-purple-50 transition inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <UserCheck className="w-4 h-4" />
                      Umur ({progress.age} Thn)
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 relative min-h-[260px] flex items-center justify-center overflow-hidden bg-[#BDE7FF]">
                  <img
                    src={ASSETS_IMAGES.titleBg}
                    alt="Pemandangan Dunia Permen Momo"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="relative z-10 flex items-end gap-2 bg-white/85 backdrop-blur-xs rounded-3xl px-5 py-3 border-3 border-white shadow-lg animate-float-slow">
                    <MomoCharacterSvg
                      costume={progress.equippedCostume}
                      mood="happy"
                      className="w-28 h-28"
                    />
                    {progress.equippedPet !== 'none' && (
                      <PetSvg petId={progress.equippedPet} className="w-16 h-16" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 9 Feature Hub Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-6">
              <HubTile
                title="Pilihan Dunia"
                desc="12 Dunia Panjang"
                color="bg-[#FFEAF4] border-[#FFB3D6]"
                icon={<Compass className="w-6 h-6 text-[#FF5C9E]" />}
                onClick={() => setScreen('worlds')}
              />
              <HubTile
                title="Mini Game"
                desc="54 Game Seru"
                color="bg-[#FFFBEB] border-[#FCD34D]"
                icon={<Gamepad2 className="w-6 h-6 text-[#F59E0B]" />}
                onClick={() => setScreen('minigames')}
              />
              <HubTile
                title="Toko Ajaib"
                desc="Item Ransel [1-4]"
                color="bg-[#FFF1F2] border-[#FDA4AF]"
                icon={<ShoppingBag className="w-6 h-6 text-[#E11D48]" />}
                onClick={() => setScreen('shop')}
              />
              <HubTile
                title="Roda & Misi"
                desc={`Putar ${progress.dailySpinsLeft}x Hari Ini`}
                color="bg-[#FAF5FF] border-[#D8B4FE]"
                icon={<Gift className="w-6 h-6 text-[#9333EA]" />}
                onClick={() => setScreen('daily')}
              />
              <HubTile
                title="Lari Tanpa Akhir"
                desc={`Rekor ${progress.endlessBestDistance}m`}
                color="bg-[#ECFEFF] border-[#67E8F9]"
                icon={<InfinityIcon className="w-6 h-6 text-[#0891B2]" />}
                onClick={() => setScreen('endless')}
              />
              <HubTile
                title="Kostum Momo"
                desc={`${progress.ownedCostumes.length}/11 Kostum`}
                color="bg-[#EEF8FF] border-[#93C5FD]"
                icon={<Shirt className="w-6 h-6 text-[#3B82F6]" />}
                onClick={() => setScreen('costumes')}
              />
              <HubTile
                title="Peliharaan"
                desc={`${progress.ownedPets.length - 1}/6 Sahabat`}
                color="bg-[#ECFDF5] border-[#6EE7B7]"
                icon={<Heart className="w-6 h-6 text-[#10B981]" />}
                onClick={() => setScreen('pets')}
              />
              <HubTile
                title="Album Stiker"
                desc={`${progress.unlockedStickers.length}/${STICKER_COLLECTION.length} Stiker`}
                color="bg-[#FFF7ED] border-[#FDBA74]"
                icon={<BookOpen className="w-6 h-6 text-[#EA580C]" />}
                onClick={() => setScreen('stickers')}
              />
              <HubTile
                title="Pencapaian"
                desc={`${totalStars} Bintang`}
                color="bg-[#F5F3FF] border-[#C4B5FD]"
                icon={<Award className="w-6 h-6 text-[#7C3AED]" />}
                onClick={() => setScreen('achievements')}
              />
              <HubTile
                title="Pengaturan"
                desc="Suara & Kontrol"
                color="bg-[#F8FAFC] border-[#CBD5E1]"
                icon={<Settings className="w-6 h-6 text-[#475569]" />}
                onClick={() => setScreen('settings')}
              />
            </div>
          </div>
        )}

        {/* 3. Pilihan Dunia (1-12) */}
        {screen === 'worlds' && (
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#3B2645]">
                  Pilih Dunia Petualangan (12 Dunia Panjang)
                </h2>
                <p className="text-sm font-semibold text-[#7C5C8A]">
                  Setiap dunia memiliki 2 Checkpoint, 5 Kotak Misterius, 3 Permata Rahasia, dan rintangan unik!
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setProgress((p) => ({ ...p, exploreAllWorlds: !p.exploreAllWorlds }));
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold border-2 cursor-pointer ${
                    progress.exploreAllWorlds
                      ? 'bg-emerald-500 text-white border-emerald-600'
                      : 'bg-white text-[#6B2142] border-[#FFD1E8]'
                  }`}
                >
                  {progress.exploreAllWorlds
                    ? 'Mode Bebas: Semua Dunia Terbuka'
                    : 'Buka Semua Dunia'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setScreen('menu');
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-white border-2 border-[#FFD1E8] text-sm font-bold text-[#4B2E59] cursor-pointer"
                >
                  Menu Utama
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {WORLDS.map((w) => {
                const unlocked = progress.exploreAllWorlds || w.id <= progress.unlockedWorlds;
                const stars = progress.worldStars[w.id] ?? 0;
                const gems = progress.worldGems[w.id] ?? 0;
                return (
                  <div
                    key={w.id}
                    style={{ backgroundColor: w.cardBg }}
                    className="rounded-3xl border-3 border-[#FFD1E8] p-5 flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      {(w.id === 6 || w.id === 12) && (
                        <img
                          src={ASSETS_IMAGES.kingdomBg}
                          alt={w.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-24 object-cover rounded-2xl mb-3 border-2 border-purple-200"
                        />
                      )}
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-[#7C5C8A]">
                          Dunia {w.id} · {w.subtitle}
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3].map((s) => (
                            <StarIconSvg key={s} filled={s <= stars} className="w-4 h-4" />
                          ))}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-[#3B2645]">{w.name}</h3>
                      <p className="text-xs text-[#5B446A] mt-1 mb-2">{w.description}</p>
                      <div className="flex items-center justify-between text-xs font-bold text-purple-700 mb-3">
                        <span className="inline-flex items-center gap-1">
                          <Gem className="w-3.5 h-3.5" /> Permata {gems}/3
                        </span>
                        {w.hasBoss && <span className="text-rose-600">Boss Arena</span>}
                      </div>
                    </div>

                    {unlocked ? (
                      <button
                        type="button"
                        onClick={() => startWorld(w.id)}
                        style={{ backgroundColor: w.accentColor }}
                        className="w-full py-2.5 rounded-2xl text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        Main Dunia {w.id}
                      </button>
                    ) : (
                      <div className="w-full py-2.5 rounded-2xl bg-slate-200 text-slate-600 font-bold text-xs inline-flex items-center justify-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        Selesaikan Dunia {w.id - 1}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. Pilihan Umur & Tingkat Soal */}
        {screen === 'difficulty' && (
          <div className="max-w-5xl mx-auto px-4 py-8 text-center">
            <h2 className="text-3xl font-bold text-[#3B2645] mb-2">
              Pilih Umur Pemain &amp; Tingkat Soal
            </h2>
            <p className="text-sm font-semibold text-[#7C5C8A] mb-6">
              Soal di Kotak Misterius, Roket Hitung, &amp; Duel Boss menyesuaikan umurmu secara otomatis!
            </p>

            <div className="max-w-md mx-auto rounded-3xl bg-white border-3 border-[#FFB3D6] p-5 mb-7 shadow-sm">
              <p className="text-xs font-bold text-[#7C5C8A] mb-2">Atur Umurmu Sekarang</p>
              <div className="flex items-center justify-center gap-4 mb-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    selectExactAge(progress.age - 1);
                  }}
                  className="w-11 h-11 rounded-2xl bg-[#FFF0F7] border-2 border-[#FFB3D6] font-bold text-xl text-[#6B2142] cursor-pointer"
                >
                  -
                </button>
                <span className="text-3xl font-bold text-[#FF5C9E] tabular-nums min-w-[130px]">
                  {progress.age} Tahun
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    selectExactAge(progress.age + 1);
                  }}
                  className="w-11 h-11 rounded-2xl bg-[#FFF0F7] border-2 border-[#FFB3D6] font-bold text-xl text-[#6B2142] cursor-pointer"
                >
                  +
                </button>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={Math.min(30, progress.age)}
                aria-label="Pilih Umur"
                onChange={(e) => selectExactAge(Number(e.target.value))}
                className="w-full accent-[#FF5C9E]"
              />
              <p className="mt-2 text-xs font-bold text-[#9333EA]">
                Kategori aktif: {activeAgeTier.rangeText} — {activeAgeTier.label}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {AGE_TIERS.map((tier) => {
                const isSelected = progress.ageGroup === tier.id;
                return (
                  <div
                    key={tier.id}
                    className={`rounded-3xl border-4 ${tier.bg} p-6 flex flex-col justify-between shadow-sm transition ${
                      isSelected ? 'ring-4 ring-pink-300 scale-[1.02]' : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#6B4E77] mb-1">
                        {tier.rangeText} · {tier.badge}
                      </p>
                      <h3 className="text-2xl font-bold text-[#3B2645] mb-2">{tier.label}</h3>
                      <p className="text-sm text-[#5B446A] mb-6">{tier.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectAgeTier(tier.id, tier.defaultAge, !ageOpenedFromMenu)}
                      className={`w-full py-3.5 rounded-2xl ${tier.btn} text-white font-bold text-base hover:opacity-90 inline-flex items-center justify-center gap-2 cursor-pointer`}
                    >
                      <Sparkles className="w-5 h-5" />
                      {ageOpenedFromMenu
                        ? isSelected
                          ? 'Terpilih Sekarang'
                          : `Pilih ${tier.rangeText}`
                        : `Main Dunia ${selectedWorld}`}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {ageOpenedFromMenu ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setScreen('menu');
                  }}
                  className="px-6 py-3 rounded-2xl bg-[#FF5C9E] text-white font-bold text-sm cursor-pointer"
                >
                  Simpan &amp; Kembali ke Menu
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setScreen('worlds');
                  }}
                  className="px-6 py-3 rounded-2xl bg-white border-2 border-[#FFD1E8] font-bold text-sm text-[#4B2E59] cursor-pointer"
                >
                  Kembali ke Pilihan Dunia
                </button>
              )}
            </div>
          </div>
        )}

        {screen === 'shop' && (
          <PowerUpShopScreen
            progress={progress}
            onBuyItem={(id, price) => {
              setProgress((p) => {
                if (p.coins < price) return p;
                return {
                  ...p,
                  coins: p.coins - price,
                  inventory: {
                    ...p.inventory,
                    [id]: (p.inventory[id] ?? 0) + 1,
                  },
                };
              });
            }}
            onBack={() => setScreen('menu')}
          />
        )}

        {screen === 'daily' && (
          <DailyRewardsScreen
            progress={progress}
            onSpinReward={(coins, item) => {
              setProgress((p) => {
                if (p.dailySpinsLeft <= 0) return p;
                return {
                  ...p,
                  coins: p.coins + coins,
                  totalCoinsEarned: p.totalCoinsEarned + coins,
                  dailySpinsLeft: p.dailySpinsLeft - 1,
                  inventory: item
                    ? { ...p.inventory, [item]: (p.inventory[item] ?? 0) + 1 }
                    : p.inventory,
                };
              });
            }}
            onClaimMission={(missionId, rewardCoins) => {
              setProgress((p) => ({
                ...p,
                coins: p.coins + rewardCoins,
                totalCoinsEarned: p.totalCoinsEarned + rewardCoins,
                dailyMissions: p.dailyMissions.map((m) =>
                  m.id === missionId ? { ...m, claimed: true } : m
                ),
              }));
            }}
            onBack={() => setScreen('menu')}
          />
        )}

        {screen === 'stickers' && (
          <StickerAlbumScreen progress={progress} onBack={() => setScreen('menu')} />
        )}

        {screen === 'costumes' && (
          <CostumesScreen
            progress={progress}
            onBuyOrEquip={(id: CostumeId, price: number) => {
              setProgress((p) => {
                if (p.ownedCostumes.includes(id)) {
                  return { ...p, equippedCostume: id };
                }
                if (p.coins < price) return p;
                return {
                  ...p,
                  coins: p.coins - price,
                  ownedCostumes: [...p.ownedCostumes, id],
                  equippedCostume: id,
                };
              });
            }}
            onBack={() => setScreen('menu')}
          />
        )}

        {screen === 'pets' && (
          <PetsScreen
            progress={progress}
            onBuyOrEquip={(id: PetId, price: number) => {
              setProgress((p) => {
                if (p.ownedPets.includes(id) || id === 'none') {
                  return { ...p, equippedPet: id };
                }
                if (p.coins < price) return p;
                return {
                  ...p,
                  coins: p.coins - price,
                  ownedPets: [...p.ownedPets, id],
                  equippedPet: id,
                  unlockedStickers: Array.from(new Set([...p.unlockedStickers, id])),
                };
              });
            }}
            onBack={() => setScreen('menu')}
          />
        )}

        {screen === 'minigames' && (
          <MiniGamesScreen
            progress={progress}
            onFinishMiniGame={(coins) => {
              setProgress((p) => ({
                ...p,
                coins: p.coins + coins,
                totalCoinsEarned: p.totalCoinsEarned + coins,
                miniGamesPlayed: p.miniGamesPlayed + 1,
                dailyMissions: addDailyProgress(p.dailyMissions, coins, 0, 0),
              }));
            }}
            onBack={() => setScreen('menu')}
          />
        )}

        {screen === 'achievements' && (
          <AchievementsScreen
            progress={progress}
            onClaim={(id, rewardCoins) => {
              setProgress((p) => {
                if (p.claimedAchievements.includes(id)) return p;
                return {
                  ...p,
                  coins: p.coins + rewardCoins,
                  totalCoinsEarned: p.totalCoinsEarned + rewardCoins,
                  claimedAchievements: [...p.claimedAchievements, id],
                };
              });
            }}
            onBack={() => setScreen('menu')}
          />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            progress={progress}
            onUpdateSettings={(patch) =>
              setProgress((p) => ({ ...p, settings: { ...p.settings, ...patch } }))
            }
            onToggleExploreAll={() =>
              setProgress((p) => ({ ...p, exploreAllWorlds: !p.exploreAllWorlds }))
            }
            onResetProgress={() => setProgress(resetProgress())}
            onBack={() => setScreen('menu')}
          />
        )}
      </main>

      <OfflineIndicator />
    </div>
  );
}

const HubTile: React.FC<{
  title: string;
  desc: string;
  color: string;
  icon: React.ReactNode;
  onClick: () => void;
}> = ({ title, desc, color, icon, onClick }) => (
  <button
    type="button"
    onClick={() => {
      soundEngine.playClick();
      onClick();
    }}
    className={`rounded-3xl border-3 ${color} p-4 text-left hover:scale-[1.03] active:scale-95 transition shadow-xs cursor-pointer flex flex-col justify-between min-h-[112px]`}
  >
    <div className="mb-2">{icon}</div>
    <div>
      <p className="font-bold text-base text-[#3B2645] leading-tight">{title}</p>
      <p className="text-xs font-semibold text-[#7C5C8A] mt-0.5">{desc}</p>
    </div>
  </button>
);
