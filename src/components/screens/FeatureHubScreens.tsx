import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Check, Gift, Lock, ShoppingBag, Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import {
  DAILY_MISSIONS_DEF,
  SHOP_ITEMS,
  STICKER_COLLECTION,
} from '../../data/gameData';
import {
  ConsumableId,
  CostumeId,
  EnemyType,
  MagicItemType,
  PetId,
  PlayerProgress,
} from '../../types/game';
import {
  CoinIconSvg,
  EnemySvg,
  MagicItemSvg,
  MomoCharacterSvg,
  PetSvg,
} from '../art/KawaiiArt';

const HeaderBar: React.FC<{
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

// 1. Toko Power-Up & Ransel Ajaib
export const PowerUpShopScreen: React.FC<{
  progress: PlayerProgress;
  onBuyItem: (id: ConsumableId, price: number) => void;
  onBack: () => void;
}> = ({ progress, onBuyItem, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <HeaderBar
        title="Toko Permen Ajaib"
        subtitle="Beli permen kekuatan untuk disimpan di Ransel dan dipakai di dalam level (tombol 1–4)!"
        coins={progress.coins}
        onBack={onBack}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {SHOP_ITEMS.map((item) => {
          const owned = progress.inventory[item.id] ?? 0;
          const canAfford = progress.coins >= item.price;
          return (
            <div
              key={item.id}
              className="rounded-3xl bg-white border-3 border-[#FFD1E8] p-5 flex items-center gap-4 shadow-sm"
            >
              <div className="w-20 h-20 rounded-3xl bg-[#FFF5FA] border-2 border-[#FFD1E8] flex items-center justify-center shrink-0">
                <MagicItemSvg type={item.itemType} className="w-14 h-14" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#3B2645]">{item.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-xl bg-purple-100 text-purple-800 text-xs font-bold">
                    Di Ransel: {owned}
                  </span>
                </div>
                <p className="text-xs text-[#6B4E77] mt-1 mb-3">{item.description}</p>
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => {
                    soundEngine.playPowerUp();
                    onBuyItem(item.id, item.price);
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 transition ${
                    canAfford
                      ? 'bg-[#FACC15] text-[#78350F] hover:bg-amber-400 cursor-pointer'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Beli ({item.price} Koin) · Tombol {item.hotkey}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 2. Roda Hadiah Harian & Misi Harian
const WHEEL_REWARDS: { label: string; coins: number; item?: ConsumableId; color: string }[] = [
  { label: '+25 Koin', coins: 25, color: '#FF7EB6' },
  { label: 'Sayap Biru', coins: 10, item: 'fly_pack', color: '#60A5FA' },
  { label: '+50 Koin', coins: 50, color: '#FACC15' },
  { label: 'Perisai Pink', coins: 10, item: 'shield_pack', color: '#34D399' },
  { label: 'Bintang Pelangi', coins: 15, item: 'rainbow_pack', color: '#C084FC' },
  { label: '+35 Koin', coins: 35, color: '#FB923C' },
];

export const DailyRewardsScreen: React.FC<{
  progress: PlayerProgress;
  onSpinReward: (coins: number, item?: ConsumableId) => void;
  onClaimMission: (missionId: string, rewardCoins: number) => void;
  onBack: () => void;
}> = ({ progress, onSpinReward, onClaimMission, onBack }) => {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [resultText, setResultText] = useState<string | null>(null);

  const handleSpin = () => {
    if (spinning || progress.dailySpinsLeft <= 0) return;
    soundEngine.playPowerUp();
    setSpinning(true);
    setResultText(null);
    const chosenIdx = Math.floor(Math.random() * WHEEL_REWARDS.length);
    const sliceDeg = 360 / WHEEL_REWARDS.length;
    const targetDeg = rotation + 1080 + (360 - chosenIdx * sliceDeg - sliceDeg / 2);
    setRotation(targetDeg);

    window.setTimeout(() => {
      const reward = WHEEL_REWARDS[chosenIdx];
      soundEngine.playVictory();
      onSpinReward(reward.coins, reward.item);
      setResultText(
        reward.item
          ? `Hore! Kamu mendapat ${reward.label} + ${reward.coins} Koin!`
          : `Selamat! Kamu memenangkan ${reward.label}!`
      );
      setSpinning(false);
    }, 1850);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <HeaderBar
        title="Roda Keberuntungan & Misi Harian"
        subtitle="Putar roda hadiah gratis setiap hari dan selesaikan 3 misi harian!"
        coins={progress.coins}
        onBack={onBack}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Roda Hadiah */}
        <div className="lg:col-span-5 rounded-3xl bg-white border-4 border-[#FFB3D6] p-6 text-center shadow-sm flex flex-col items-center">
          <h3 className="text-xl font-bold text-[#3B2645] mb-1">Roda Permen Harian</h3>
          <p className="text-xs font-bold text-[#7C5C8A] mb-4">
            Kesempatan putar hari ini: {progress.dailySpinsLeft}x
          </p>

          <div className="relative w-56 h-56 mb-4">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-[#4B2E59]" />
            <div
              style={{ transform: `rotate(${rotation}deg)` }}
              className="w-full h-full rounded-full border-4 border-[#4B2E59] overflow-hidden transition-transform duration-[1800ms] ease-out relative shadow-md"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {WHEEL_REWARDS.map((r, i) => {
                  const a1 = ((i * 60 - 90) * Math.PI) / 180;
                  const a2 = (((i + 1) * 60 - 90) * Math.PI) / 180;
                  const x1 = 100 + 100 * Math.cos(a1);
                  const y1 = 100 + 100 * Math.sin(a1);
                  const x2 = 100 + 100 * Math.cos(a2);
                  const y2 = 100 + 100 * Math.sin(a2);
                  const mid = ((i * 60 + 30 - 90) * Math.PI) / 180;
                  const tx = 100 + 62 * Math.cos(mid);
                  const ty = 100 + 62 * Math.sin(mid);
                  return (
                    <g key={r.label}>
                      <path
                        d={`M100,100 L${x1},${y1} A100,100 0 0,1 ${x2},${y2} Z`}
                        fill={r.color}
                        stroke="#4B2E59"
                        strokeWidth="2"
                      />
                      <text
                        x={tx}
                        y={ty}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#3B2645"
                        fontSize="10"
                        fontWeight="bold"
                      >
                        {r.label}
                      </text>
                    </g>
                  );
                })}
                <circle cx="100" cy="100" r="18" fill="#FFFFFF" stroke="#4B2E59" strokeWidth="3" />
              </svg>
            </div>
          </div>

          <button
            type="button"
            disabled={spinning || progress.dailySpinsLeft <= 0}
            onClick={handleSpin}
            className={`w-full py-3 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 transition ${
              progress.dailySpinsLeft > 0 && !spinning
                ? 'bg-[#FF5C9E] text-white hover:bg-[#e84a8c] cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Gift className="w-4 h-4" />
            {spinning
              ? 'Memutar Roda...'
              : progress.dailySpinsLeft > 0
                ? 'Putar Roda Sekarang!'
                : 'Kembali Besok Ya!'}
          </button>

          {resultText && (
            <p className="mt-3 text-sm font-bold text-emerald-700 animate-pop-in">{resultText}</p>
          )}
        </div>

        {/* Misi Harian */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-xl font-bold text-[#3B2645]">Misi Harian Hari Ini</h3>
          {DAILY_MISSIONS_DEF.map((def) => {
            const st = progress.dailyMissions.find((m) => m.id === def.id) || {
              id: def.id,
              progress: 0,
              claimed: false,
            };
            const done = st.progress >= def.target;
            const pct = Math.min(100, Math.round((st.progress / def.target) * 100));
            return (
              <div
                key={def.id}
                className="rounded-3xl bg-white border-3 border-[#DDD6FE] p-5 flex items-center justify-between gap-4 shadow-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#FAF5FF] flex items-center justify-center shrink-0">
                  <MagicItemSvg type={def.iconItem} className="w-10 h-10" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#3B2645]">{def.title}</h4>
                  <div className="w-full h-2.5 rounded-full bg-purple-100 overflow-hidden mt-2">
                    <div className="h-full bg-[#A855F7]" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-xs font-bold text-purple-800 mt-1 tabular-nums">
                    {Math.min(st.progress, def.target)} / {def.target} · Hadiah +{def.rewardCoins} Koin
                  </p>
                </div>
                {st.claimed ? (
                  <span className="px-3.5 py-2 rounded-2xl bg-emerald-100 text-emerald-800 text-xs font-bold inline-flex items-center gap-1">
                    <Check className="w-4 h-4" /> Selesai
                  </span>
                ) : done ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playQuizCorrect();
                      onClaimMission(def.id, def.rewardCoins);
                    }}
                    className="px-4 py-2.5 rounded-2xl bg-[#FACC15] text-[#78350F] text-xs font-bold hover:bg-amber-400 cursor-pointer"
                  >
                    Klaim
                  </button>
                ) : (
                  <span className="px-3 py-2 rounded-2xl bg-slate-100 text-slate-500 text-xs font-bold">
                    Berlangsung
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// 3. Album Stiker & Ensiklopedia Dunia Permen
export const StickerAlbumScreen: React.FC<{
  progress: PlayerProgress;
  onBack: () => void;
}> = ({ progress, onBack }) => {
  const unlockedCount = progress.unlockedStickers.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <HeaderBar
        title="Album Stiker Dunia Permen"
        subtitle={`Kumpulkan stiker karakter, pengganggu, & item ajaib! Terbuka: ${unlockedCount}/${STICKER_COLLECTION.length}`}
        coins={progress.coins}
        onBack={onBack}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STICKER_COLLECTION.map((st) => {
          const unlocked =
            progress.unlockedStickers.includes(st.id) ||
            (st.visualKind === 'pet' && progress.ownedPets.includes(st.visualId as PetId));

          return (
            <div
              key={st.id}
              className={`rounded-3xl border-3 p-4 text-center shadow-sm transition ${
                unlocked
                  ? 'bg-white border-[#FFB3D6]'
                  : 'bg-slate-50 border-slate-200 opacity-80'
              }`}
            >
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl bg-pink-50 text-pink-800 text-[11px] font-bold mb-2">
                <BookOpen className="w-3 h-3" />
                {st.category}
              </div>
              <div className="w-20 h-20 mx-auto rounded-3xl bg-[#FFF5FA] flex items-center justify-center mb-2">
                {!unlocked ? (
                  <Lock className="w-8 h-8 text-slate-400" />
                ) : st.visualKind === 'momo' ? (
                  <MomoCharacterSvg costume={st.visualId as CostumeId} mood="happy" className="w-16 h-16" />
                ) : st.visualKind === 'enemy' ? (
                  <EnemySvg enemy={st.visualId as EnemyType} className="w-16 h-16" />
                ) : st.visualKind === 'item' ? (
                  <MagicItemSvg type={st.visualId as MagicItemType} className="w-14 h-14" />
                ) : (
                  <PetSvg petId={st.visualId as Exclude<PetId, 'none'>} className="w-16 h-16" />
                )}
              </div>
              <h3 className="font-bold text-[#3B2645] flex items-center justify-center gap-1">
                {unlocked && <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                {st.title}
              </h3>
              <p className="text-xs text-[#6B4E77] mt-1">
                {unlocked
                  ? st.fact
                  : 'Terus bertualang atau adopsi sahabat untuk membuka stiker ini!'}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
