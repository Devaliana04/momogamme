import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import {
  ACHIEVEMENTS,
  COSTUMES,
  MINI_GAMES,
  MINI_GAME_CATEGORIES,
  MiniGameCategory,
  MiniGameMeta,
  PETS,
  WORLDS,
} from '../../data/gameData';
import { getAchievementMetricValue } from '../../store/gameStore';
import {
  CostumeId,
  EnemyType,
  LevelSummary,
  MagicItemType,
  MiniGameId,
  PetId,
  PlayerProgress,
} from '../../types/game';
import {
  CoinIconSvg,
  EnemySvg,
  MagicItemSvg,
  MomoCharacterSvg,
  PetSvg,
  QuizIllustrationSvg,
  StarIconSvg,
} from '../art/KawaiiArt';
import { MiniGamePlayArea } from '../minigames/MiniGamePlayArea';
import { ConfettiBurst } from '../ui/ConfettiBurst';

// 1. Kostum Screen
export const CostumesScreen: React.FC<{
  progress: PlayerProgress;
  onBuyOrEquip: (id: CostumeId, price: number) => void;
  onBack: () => void;
}> = ({ progress, onBuyOrEquip, onBack }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <ScreenHeader
        title="Koleksi Kostum Momo"
        subtitle="Gunakan koin dari petualangan untuk membuka kostum lucu tanpa uang asli."
        coins={progress.coins}
        onBack={onBack}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {COSTUMES.map((c) => {
          const owned = progress.ownedCostumes.includes(c.id);
          const equipped = progress.equippedCostume === c.id;
          const canAfford = progress.coins >= c.price;
          return (
            <div
              key={c.id}
              className={`rounded-3xl bg-white border-3 p-5 flex flex-col items-center text-center shadow-sm transition ${
                equipped ? 'border-[#FF5C9E] ring-4 ring-pink-100' : 'border-[#FFD1E8]'
              }`}
            >
              <div className="w-28 h-28 rounded-3xl bg-[#FFF5FA] flex items-center justify-center mb-3">
                <MomoCharacterSvg costume={c.id} mood={equipped ? 'laugh' : 'happy'} className="w-24 h-24" />
              </div>
              <h3 className="text-lg font-bold text-[#3B2645]">{c.name}</h3>
              <p className="text-xs text-[#7C5C8A] mt-1 mb-4 flex-1">{c.description}</p>
              {equipped ? (
                <span className="w-full py-2.5 rounded-2xl bg-emerald-100 text-emerald-800 font-bold text-sm inline-flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4" /> Sedang Dipakai
                </span>
              ) : owned ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playLaugh();
                    onBuyOrEquip(c.id, 0);
                  }}
                  className="w-full py-2.5 rounded-2xl bg-[#FF5C9E] text-white font-bold text-sm hover:bg-[#e84a8c] cursor-pointer"
                >
                  Pakai Kostum
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => {
                    soundEngine.playPowerUp();
                    onBuyOrEquip(c.id, c.price);
                  }}
                  className={`w-full py-2.5 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
                    canAfford
                      ? 'bg-[#FACC15] text-[#78350F] hover:bg-amber-400'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CoinIconSvg className="w-5 h-5" />
                  Buka ({c.price} Koin)
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 2. Hewan Peliharaan Screen
export const PetsScreen: React.FC<{
  progress: PlayerProgress;
  onBuyOrEquip: (id: PetId, price: number) => void;
  onBack: () => void;
}> = ({ progress, onBuyOrEquip, onBack }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <ScreenHeader
        title="Sahabat Hewan Peliharaan"
        subtitle="Hewan peliharaan akan mengikuti Momo dan membantu menarik koin!"
        coins={progress.coins}
        onBack={onBack}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PETS.map((pet) => {
          const owned = progress.ownedPets.includes(pet.id);
          const equipped = progress.equippedPet === pet.id;
          const canAfford = progress.coins >= pet.price;
          return (
            <div
              key={pet.id}
              className={`rounded-3xl bg-white border-3 p-5 flex flex-col items-center text-center shadow-sm ${
                equipped ? 'border-[#38BDF8] ring-4 ring-sky-100' : 'border-[#D3ECFF]'
              }`}
            >
              <div className="w-24 h-24 rounded-3xl bg-[#F0F8FF] flex items-center justify-center mb-3 animate-float-slow">
                <PetSvg petId={pet.id} className="w-20 h-20" />
              </div>
              <h3 className="text-lg font-bold text-[#3B2645]">{pet.name}</h3>
              <p className="text-xs text-[#7C5C8A] mt-1">{pet.description}</p>
              <p className="text-xs font-bold text-sky-700 mt-1 mb-4">{pet.bonusText}</p>
              {equipped ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onBuyOrEquip('none', 0);
                  }}
                  className="w-full py-2.5 rounded-2xl bg-emerald-100 text-emerald-800 font-bold text-sm hover:bg-emerald-200 cursor-pointer"
                >
                  Menemani Momo (Klik untuk Lepas)
                </button>
              ) : owned ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playPowerUp();
                    onBuyOrEquip(pet.id, 0);
                  }}
                  className="w-full py-2.5 rounded-2xl bg-[#38BDF8] text-white font-bold text-sm hover:bg-sky-500 cursor-pointer"
                >
                  Ajak Bertualang
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => {
                    soundEngine.playPowerUp();
                    onBuyOrEquip(pet.id, pet.price);
                  }}
                  className={`w-full py-2.5 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
                    canAfford
                      ? 'bg-[#FACC15] text-[#78350F] hover:bg-amber-400'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CoinIconSvg className="w-5 h-5" />
                  Adopsi ({pet.price} Koin)
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const renderMiniGameArt = (mg: MiniGameMeta) => {
  switch (mg.iconKind) {
    case 'momo':
      return <MomoCharacterSvg costume={mg.iconId as CostumeId} mood="happy" className="w-20 h-20" />;
    case 'pet':
      return (
        <PetSvg
          petId={mg.iconId as Exclude<PetId, 'none'>}
          className="w-20 h-20"
        />
      );
    case 'enemy':
      return <EnemySvg enemy={mg.iconId as EnemyType} className="w-20 h-20" />;
    case 'item':
      return <MagicItemSvg type={mg.iconId as MagicItemType} className="w-20 h-20" />;
    case 'quiz':
    default:
      return <QuizIllustrationSvg kind={mg.iconId} className="w-20 h-20" />;
  }
};

const CATEGORY_LABELS: Record<MiniGameCategory, string> = {
  aksi: 'Aksi',
  puzzle: 'Puzzle',
  kreasi: 'Kreasi',
  edukasi: 'Edukasi',
  musik: 'Musik',
};

// 3. Mini Game Hub Screen (Horizontal Carousel + Direct Next/Prev Play)
export const MiniGamesScreen: React.FC<{
  progress: PlayerProgress;
  onFinishMiniGame: (coins: number) => void;
  onBack: () => void;
}> = ({ progress, onFinishMiniGame, onBack }) => {
  const [activeGame, setActiveGame] = useState<MiniGameId | null>(null);
  const [category, setCategory] = useState<'all' | MiniGameCategory>('all');
  const trackRef = useRef<HTMLDivElement | null>(null);

  if (activeGame) {
    return (
      <MiniGamePlayArea
        miniGameId={activeGame}
        ageGroup={progress.ageGroup}
        onComplete={(coins) => onFinishMiniGame(coins)}
        onSelectGame={(nextId) => setActiveGame(nextId)}
        onBack={() => setActiveGame(null)}
      />
    );
  }

  const filteredGames =
    category === 'all'
      ? MINI_GAMES
      : MINI_GAMES.filter((m) => m.category === category);

  const scrollCarousel = (dir: -1 | 1) => {
    soundEngine.playClick();
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const playRandomGame = () => {
    soundEngine.playPowerUp();
    const pick = filteredGames[Math.floor(Math.random() * filteredGames.length)] || MINI_GAMES[0];
    setActiveGame(pick.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <ScreenHeader
        title={`Taman ${MINI_GAMES.length} Mini Game Ceria`}
        subtitle="Geser ke samping untuk menjelajahi 54 mini game seru dengan panah selanjutnya di dalam game!"
        coins={progress.coins}
        onBack={onBack}
      />

      {/* Vibrant Hero Banner */}
      <div className="rounded-[2.2rem] bg-gradient-to-r from-[#FFE8F5] via-[#F3E8FF] to-[#E0F2FE] border-4 border-[#FFB3D6] p-5 md:p-6 mb-6 shadow-md flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-3xl bg-white border-3 border-[#FFB3D6] flex items-center justify-center shrink-0 shadow-sm animate-float-slow">
            <MomoCharacterSvg costume={progress.equippedCostume} mood="laugh" className="w-16 h-16" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/90 border-2 border-[#FFD1E8] text-xs font-extrabold text-[#DB2777] mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {MINI_GAMES.length} Mini Game Siap Dimainkan!
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#3B2645]">
              Pilih Favoritmu atau Geser ke Samping!
            </h3>
            <p className="text-xs md:text-sm font-semibold text-[#6B4E77]">
              Di dalam game ada panah <span className="font-extrabold text-[#DB2777]">Sebelumnya &amp; Selanjutnya</span> jadi tidak perlu bolak-balik keluar!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={playRandomGame}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white font-extrabold text-sm shadow-md hover:scale-[1.03] active:scale-95 transition cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            Main Game Acak
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActiveGame(filteredGames[0]?.id || MINI_GAMES[0].id);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FF5C9E] text-white font-extrabold text-sm shadow-md hover:bg-[#e84a8c] active:scale-95 transition cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Mulai dari #1
          </button>
        </div>
      </div>

      {/* Category Filter Tabs + Horizontal Scroll Arrow Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          {MINI_GAME_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? MINI_GAMES.length
                : MINI_GAMES.filter((g) => g.category === cat.id).length;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setCategory(cat.id);
                  trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`px-4 py-2 rounded-2xl text-xs md:text-sm font-extrabold border-2 transition cursor-pointer active:scale-95 ${
                  active
                    ? 'bg-gradient-to-r from-[#FF5C9E] to-[#EC4899] text-white border-[#DB2777] shadow-md'
                    : 'bg-white text-[#5B446A] border-[#FFD1E8] hover:bg-[#FFF0F7]'
                }`}
              >
                {cat.id === 'all' ? `Semua (${count})` : `${cat.label} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Big Side Scroll Buttons */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            aria-label="Geser Kiri"
            onClick={() => scrollCarousel(-1)}
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-2xl bg-white border-3 border-[#FFB3D6] text-[#9D174D] font-extrabold text-xs shadow-sm hover:bg-[#FFF0F7] active:scale-95 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Geser Kiri</span>
          </button>
          <button
            type="button"
            aria-label="Geser Kanan"
            onClick={() => scrollCarousel(1)}
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF5C9E] to-[#EC4899] border-3 border-[#DB2777] text-white font-extrabold text-xs shadow-md hover:opacity-95 active:scale-95 transition cursor-pointer"
          >
            <span className="hidden sm:inline">Geser Kanan</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Side-Scrolling Showcase */}
      <div className="relative group">
        {/* Desktop Floating Left Arrow */}
        <button
          type="button"
          aria-label="Geser Kiri Cepat"
          onClick={() => scrollCarousel(-1)}
          className="hidden md:flex items-center justify-center w-12 h-12 rounded-2xl bg-white/95 border-3 border-[#FFB3D6] text-[#FF5C9E] shadow-xl absolute -left-3 top-1/2 -translate-y-1/2 z-20 hover:scale-110 active:scale-95 transition cursor-pointer"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        {/* Scrollable Horizontal Track */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 pt-2 px-1"
          style={{ scrollbarWidth: 'thin' }}
        >
          {filteredGames.map((mg) => {
            const globalIndex = MINI_GAMES.findIndex((g) => g.id === mg.id) + 1;
            return (
              <div
                key={mg.id}
                style={{
                  backgroundColor: mg.bgTint,
                  borderColor: `${mg.accent}55`,
                }}
                className="group/card w-[265px] sm:w-[285px] shrink-0 snap-start rounded-[2rem] border-4 border-b-8 p-5 flex flex-col justify-between shadow-md hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200"
              >
                <div>
                  {/* Card Top Meta Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      style={{ backgroundColor: mg.accent }}
                      className="px-2.5 py-1 rounded-xl text-white text-xs font-extrabold shadow-xs tabular-nums"
                    >
                      #{globalIndex} · {CATEGORY_LABELS[mg.category]}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold">
                      <CoinIconSvg className="w-3.5 h-3.5" />
                      {mg.rewardInfo}
                    </span>
                  </div>

                  {/* Kawaii Artwork Preview Box */}
                  <div className="w-full h-32 rounded-3xl bg-white/90 border-3 border-white shadow-inner flex items-center justify-center mb-4 overflow-hidden">
                    <div className="transform group-hover/card:scale-105 transition">
                      {renderMiniGameArt(mg)}
                    </div>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#3B2645] leading-snug mb-1.5">
                    {mg.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#5B446A] leading-relaxed mb-5 line-clamp-3">
                    {mg.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveGame(mg.id);
                  }}
                  style={{ backgroundColor: mg.accent }}
                  className="w-full py-3 rounded-2xl text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 border-b-4 border-black/20 hover:brightness-105 active:scale-95 transition cursor-pointer shadow-sm"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Mainkan Sekarang
                </button>
              </div>
            );
          })}
        </div>

        {/* Desktop Floating Right Arrow */}
        <button
          type="button"
          aria-label="Geser Kanan Cepat"
          onClick={() => scrollCarousel(1)}
          className="hidden md:flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-r from-[#FF5C9E] to-[#EC4899] border-3 border-white text-white shadow-xl absolute -right-3 top-1/2 -translate-y-1/2 z-20 hover:scale-110 active:scale-95 transition cursor-pointer"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>

      {/* Bottom Helpful Scroll Hint */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#7C5C8A] bg-white/80 rounded-2xl border-2 border-[#FFD1E8] px-4 py-2.5">
        <span>Menampilkan {filteredGames.length} mini game dalam tampilan geser ke samping.</span>
        <span>Tip: Kamu bisa klik panah &ldquo;Selanjutnya &rarr;&rdquo; di dalam game untuk langsung lanjut!</span>
      </div>
    </div>
  );
};

// 4. Pencapaian Screen
export const AchievementsScreen: React.FC<{
  progress: PlayerProgress;
  onClaim: (id: string, rewardCoins: number) => void;
  onBack: () => void;
}> = ({ progress, onClaim, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <ScreenHeader
        title="Pencapaian Momo"
        subtitle="Selesaikan target seru dan klaim hadiah koin emasnya!"
        coins={progress.coins}
        onBack={onBack}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((ach) => {
          const val = getAchievementMetricValue(progress, ach.metric);
          const done = val >= ach.target;
          const claimed = progress.claimedAchievements.includes(ach.id);
          const pct = Math.min(100, Math.round((val / ach.target) * 100));
          return (
            <div
              key={ach.id}
              className="rounded-3xl bg-white border-3 border-[#E9D5FF] p-5 flex items-center justify-between gap-4 shadow-sm"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Award className={`w-5 h-5 ${done ? 'text-amber-500' : 'text-slate-400'}`} />
                  <h3 className="font-bold text-[#3B2645]">{ach.title}</h3>
                </div>
                <p className="text-xs text-[#7C5C8A] mt-1 mb-2">{ach.description}</p>
                <div className="w-full h-2.5 rounded-full bg-purple-100 overflow-hidden">
                  <div
                    className="h-full bg-[#A855F7] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-xs font-bold text-purple-800 mt-1 tabular-nums">
                  {Math.min(val, ach.target)} / {ach.target} · Hadiah +{ach.rewardCoins} Koin
                </p>
              </div>
              {claimed ? (
                <span className="px-3.5 py-2 rounded-2xl bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">
                  Diklaim
                </span>
              ) : done ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playQuizCorrect();
                    onClaim(ach.id, ach.rewardCoins);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-[#FACC15] text-[#78350F] text-xs font-bold hover:bg-amber-400 shrink-0 cursor-pointer"
                >
                  Klaim
                </button>
              ) : (
                <span className="p-2.5 rounded-2xl bg-slate-100 text-slate-400 shrink-0">
                  <Lock className="w-4 h-4" />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 5. Pengaturan Screen
export const SettingsScreen: React.FC<{
  progress: PlayerProgress;
  onUpdateSettings: (patch: Partial<PlayerProgress['settings']>) => void;
  onToggleExploreAll: () => void;
  onResetProgress: () => void;
  onBack: () => void;
}> = ({ progress, onUpdateSettings, onToggleExploreAll, onResetProgress, onBack }) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <ScreenHeader
        title="Pengaturan Permainan"
        subtitle="Atur suara, musik, tombol sentuh, dan kenyamanan bermain."
        coins={progress.coins}
        onBack={onBack}
      />

      <div className="rounded-3xl bg-white border-3 border-[#FFD1E8] p-6 space-y-6 shadow-sm">
        {/* SFX */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-[#3B2645] flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-[#FF5C9E]" />
              Efek Suara Lucu
            </h3>
            <p className="text-xs text-[#7C5C8A]">Suara lompatan, koin, gelembung, dan tawa Momo.</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              aria-label="Volume Efek Suara"
              value={progress.settings.sfxVolume}
              onChange={(e) => onUpdateSettings({ sfxVolume: Number(e.target.value) })}
              className="accent-[#FF5C9E]"
            />
            <button
              type="button"
              onClick={() => onUpdateSettings({ sfxEnabled: !progress.settings.sfxEnabled })}
              className={`px-4 py-2 rounded-2xl font-bold text-xs cursor-pointer ${
                progress.settings.sfxEnabled
                  ? 'bg-[#FF5C9E] text-white'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {progress.settings.sfxEnabled ? 'Aktif' : 'Mati'}
            </button>
          </div>
        </div>

        {/* Music */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-pink-100">
          <div>
            <h3 className="font-bold text-[#3B2645]">Musik Latar Ceria</h3>
            <p className="text-xs text-[#7C5C8A]">Melodi lembut yang berbeda di setiap dunia.</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              aria-label="Volume Musik"
              value={progress.settings.musicVolume}
              onChange={(e) => onUpdateSettings({ musicVolume: Number(e.target.value) })}
              className="accent-[#60A5FA]"
            />
            <button
              type="button"
              onClick={() => onUpdateSettings({ musicEnabled: !progress.settings.musicEnabled })}
              className={`px-4 py-2 rounded-2xl font-bold text-xs cursor-pointer ${
                progress.settings.musicEnabled
                  ? 'bg-[#60A5FA] text-white'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {progress.settings.musicEnabled ? 'Aktif' : 'Mati'}
            </button>
          </div>
        </div>

        {/* Touch controls mode */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-pink-100">
          <div>
            <h3 className="font-bold text-[#3B2645]">Tombol Sentuh Layar (HP / Tablet)</h3>
            <p className="text-xs text-[#7C5C8A]">Tampilkan tombol arah dan lompat di layar.</p>
          </div>
          <div className="flex gap-1.5 bg-[#FFF0F7] p-1 rounded-2xl">
            {(['auto', 'always', 'off'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onUpdateSettings({ touchControls: mode });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  progress.settings.touchControls === mode
                    ? 'bg-white text-[#FF5C9E] shadow-xs'
                    : 'text-[#7C5C8A]'
                }`}
              >
                {mode === 'auto' ? 'Otomatis' : mode === 'always' ? 'Selalu' : 'Mati'}
              </button>
            ))}
          </div>
        </div>

        {/* Free Exploration Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-pink-100">
          <div>
            <h3 className="font-bold text-[#3B2645]">Mode Eksplorasi Bebas (Semua Dunia)</h3>
            <p className="text-xs text-[#7C5C8A]">Buka langsung 12 dunia jika ingin mencoba dunia mana saja.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onToggleExploreAll();
            }}
            className={`px-4 py-2 rounded-2xl font-bold text-xs cursor-pointer ${
              progress.exploreAllWorlds
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {progress.exploreAllWorlds ? 'Aktif' : 'Nonaktif'}
          </button>
        </div>

        {/* Safe Reset */}
        <div className="pt-4 border-t border-pink-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-[#3B2645]">Ulangi Progres dari Awal</h3>
            <p className="text-xs text-[#7C5C8A]">Menghapus koin, bintang, dan kostum tersimpan.</p>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-4 py-2 rounded-2xl bg-rose-100 text-rose-700 font-bold text-xs hover:bg-rose-200 cursor-pointer"
            >
              Reset Progres
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-2 rounded-2xl bg-rose-600 text-white font-bold text-xs cursor-pointer"
              >
                Ya, Hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 6. Halaman Kemenangan (Victory)
export const VictoryScreen: React.FC<{
  summary: LevelSummary;
  costume: CostumeId;
  onNextWorld: () => void;
  onReplay: () => void;
  onOpenMiniGames: () => void;
  onMenu: () => void;
}> = ({ summary, costume, onNextWorld, onReplay, onOpenMiniGames, onMenu }) => {
  const world = WORLDS.find((w) => w.id === summary.worldId) || WORLDS[0];
  const hasNext = summary.worldId < 12;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-[#FFE6F2] to-[#E6F4FF]">
      <ConfettiBurst />
      <div className="relative z-50 w-full max-w-lg rounded-[2.2rem] bg-white border-4 border-[#FFB3D6] p-7 text-center shadow-2xl animate-pop-in">
        <div className="flex justify-center mb-3 animate-wiggle-cute">
          <MomoCharacterSvg costume={costume} mood="dance" className="w-32 h-32" />
        </div>
        <h2 className="text-3xl font-bold text-[#3B2645]">
          Hore! {world.name} Selesai!
        </h2>
        <p className="text-sm font-semibold text-[#7C5C8A] mt-1 mb-4">
          {summary.worldId === 6 || summary.worldId === 8 || summary.worldId === 12
            ? 'Momo berhasil menaklukkan King Marshmallow dan merayakan kemenangan besar!'
            : 'Momo menari gembira atas keberhasilanmu!'}
        </p>

        {/* 3 Stars */}
        <div className="flex items-center justify-center gap-3 mb-5">
          {[1, 2, 3].map((s) => (
            <StarIconSvg
              key={s}
              filled={s <= summary.stars}
              className={`w-12 h-12 ${s <= summary.stars ? 'animate-bounce' : ''}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-[#FFF5FA] rounded-2xl p-4 border-2 border-[#FFD1E8] mb-6 text-center">
          <div>
            <p className="text-xs font-bold text-[#7C5C8A]">Skor</p>
            <p className="text-lg font-bold text-[#3B2645] tabular-nums">{summary.score}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#7C5C8A]">Koin</p>
            <p className="text-lg font-bold text-amber-700 tabular-nums">+{summary.coinsEarned}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#7C5C8A]">Permata</p>
            <p className="text-lg font-bold text-purple-700 tabular-nums">{summary.gemsCollected}/3</p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#7C5C8A]">Combo Max</p>
            <p className="text-lg font-bold text-emerald-700 tabular-nums">x{summary.maxCombo}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {hasNext && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNextWorld();
              }}
              className="w-full py-3.5 rounded-2xl bg-[#FF5C9E] text-white font-bold text-base shadow-md hover:bg-[#e84a8c] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              Lanjut ke Dunia {summary.worldId + 1}
            </button>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenMiniGames();
              }}
              className="py-3 rounded-2xl bg-sky-100 text-sky-900 font-bold text-sm hover:bg-sky-200 cursor-pointer"
            >
              Main Mini Game
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onReplay();
              }}
              className="py-3 rounded-2xl bg-amber-100 text-amber-900 font-bold text-sm hover:bg-amber-200 cursor-pointer"
            >
              Main Lagi
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onMenu();
            }}
            className="w-full py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 cursor-pointer"
          >
            Menu Utama
          </button>
        </div>
      </div>
    </div>
  );
};

// 7. Halaman Permainan Berakhir (Game Over)
export const GameOverScreen: React.FC<{
  worldId: number;
  costume: CostumeId;
  onRetry: () => void;
  onMenu: () => void;
}> = ({ worldId, costume, onRetry, onMenu }) => {
  const world = WORLDS.find((w) => w.id === worldId) || WORLDS[0];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-[#EDE9FE] to-[#FFEAF4]">
      <div className="w-full max-w-md rounded-[2.2rem] bg-white border-4 border-[#DDD6FE] p-7 text-center shadow-2xl animate-pop-in">
        <div className="flex justify-center mb-3">
          <MomoCharacterSvg costume={costume} mood="cry" className="w-32 h-32" />
        </div>
        <h2 className="text-3xl font-bold text-[#3B2645]">Yah, Nyawa Momo Habis!</h2>
        <p className="text-sm font-semibold text-[#7C5C8A] mt-2 mb-6">
          Jangan sedih ya! Momo siap mencoba petualangan di {world.name} sekali lagi!
        </p>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onRetry();
            }}
            className="w-full py-3.5 rounded-2xl bg-[#FF5C9E] text-white font-bold text-base shadow-md hover:bg-[#e84a8c] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            Coba Lagi
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onMenu();
            }}
            className="w-full py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 cursor-pointer"
          >
            Kembali ke Menu Utama
          </button>
        </div>
      </div>
    </div>
  );
};

const ScreenHeader: React.FC<{
  title: string;
  subtitle: string;
  coins: number;
  onBack: () => void;
}> = ({ title, subtitle, coins, onBack }) => (
  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          onBack();
        }}
        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#FFD1E8] font-bold text-sm text-[#4B2E59] hover:bg-[#FFF0F7] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </button>
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-[#3B2645]">{title}</h2>
        <p className="text-xs md:text-sm font-semibold text-[#7C5C8A]">{subtitle}</p>
      </div>
    </div>
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-amber-200 font-bold text-amber-800 tabular-nums">
      <CoinIconSvg className="w-6 h-6" />
      <span>{coins} Koin</span>
    </div>
  </div>
);
