import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Gem,
  Home,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { CONSUMABLE_TO_ITEM, SHOP_ITEMS, WORLDS } from '../../data/gameData';
import { CandyAdventureScene } from '../../game/MomoPhaserGame';
import {
  AgeGroupId,
  ConsumableId,
  CostumeId,
  GameHudState,
  LevelSummary,
  MagicItemType,
  PetId,
} from '../../types/game';
import { CoinIconSvg, HeartIconSvg, MagicItemSvg } from '../art/KawaiiArt';
import { MysteryQuizModal } from './MysteryQuizModal';

interface Props {
  worldId: number;
  ageGroup: AgeGroupId;
  costume: CostumeId;
  pet: PetId;
  inventory: Record<ConsumableId, number>;
  touchControlsMode: 'auto' | 'always' | 'off';
  sfxEnabled: boolean;
  musicEnabled: boolean;
  onUseConsumable: (id: ConsumableId) => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onVictory: (summary: LevelSummary) => void;
  onGameOver: () => void;
  onExitToMenu: () => void;
}

export const PhaserGameView: React.FC<Props> = ({
  worldId,
  ageGroup,
  costume,
  pet,
  inventory,
  touchControlsMode,
  sfxEnabled,
  musicEnabled,
  onUseConsumable,
  onToggleSfx,
  onToggleMusic,
  onVictory,
  onGameOver,
  onExitToMenu,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<CandyAdventureScene | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const onVictoryRef = useRef(onVictory);
  const onGameOverRef = useRef(onGameOver);
  const inventoryRef = useRef(inventory);
  const onUseConsumableRef = useRef(onUseConsumable);

  useEffect(() => {
    onVictoryRef.current = onVictory;
    onGameOverRef.current = onGameOver;
    inventoryRef.current = inventory;
    onUseConsumableRef.current = onUseConsumable;
  }, [onVictory, onGameOver, inventory, onUseConsumable]);

  const [runKey, setRunKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeBoxSeed, setActiveBoxSeed] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const [hud, setHud] = useState<GameHudState>({
    worldId,
    lives: 5,
    maxLives: 6,
    score: 0,
    coins: 0,
    quizzesAnswered: 0,
    totalQuizzes: 5,
    gemsCollected: 0,
    totalGems: 3,
    combo: 0,
    progressPct: 0,
    checkpointReached: false,
    activePowerUps: { fly: 0, speed: 0, shield: false, mini: 0, rainbow: 0 },
    fairyUsed: false,
    hintText: null,
  });

  const world = WORLDS.find((w) => w.id === worldId) || WORLDS[0];

  useEffect(() => {
    const hasTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 960);
    setIsTouchDevice(hasTouch);
  }, []);

  useEffect(() => {
    soundEngine.startMusic(`world${worldId}`);
    return () => {
      soundEngine.stopMusic();
    };
  }, [worldId, runKey]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3600);
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new CandyAdventureScene({
      worldId,
      costume,
      pet,
      onHudUpdate: (nextHud) => setHud(nextHud),
      onMysteryBox: (boxIdx) =>
        setActiveBoxSeed(worldId * 1000 + boxIdx * 17 + Math.floor(Math.random() * 100)),
      onVictory: (summary) => onVictoryRef.current(summary),
      onGameOver: () => onGameOverRef.current(),
      onBannerToast: showToast,
    });
    sceneRef.current = scene;

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 960,
      height: 560,
      backgroundColor: world.skyBottom,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { x: 0, y: 920 },
          debug: false,
        },
      },
      scene: [scene],
    });
    gameRef.current = game;

    return () => {
      game.destroy(true);
      gameRef.current = null;
      sceneRef.current = null;
    };
  }, [worldId, costume, pet, runKey, world.skyBottom]);

  // Hotkeys 1-4 for Backpack Power-Ups
  useEffect(() => {
    const triggerHotbar = (id: ConsumableId) => {
      if (paused || activeBoxSeed !== null) return;
      if ((inventoryRef.current[id] ?? 0) <= 0 || !sceneRef.current) return;
      onUseConsumableRef.current(id);
      sceneRef.current.applyMagicItem(CONSUMABLE_TO_ITEM[id]);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') triggerHotbar('fly_pack');
      if (e.key === '2') triggerHotbar('shield_pack');
      if (e.key === '3') triggerHotbar('rainbow_pack');
      if (e.key === '4') triggerHotbar('heart_pack');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paused, activeBoxSeed]);

  const handleTogglePause = () => {
    soundEngine.playClick();
    const next = !paused;
    setPaused(next);
    sceneRef.current?.setExternalPause(next);
  };

  const handleRestart = () => {
    soundEngine.playClick();
    setPaused(false);
    setActiveBoxSeed(null);
    setRunKey((k) => k + 1);
  };

  const handleQuizComplete = (rewardCoins: number, bonusItem?: MagicItemType) => {
    setActiveBoxSeed(null);
    sceneRef.current?.resolveMysteryBox(rewardCoins, bonusItem);
  };

  const handleQuizSkip = () => {
    setActiveBoxSeed(null);
    sceneRef.current?.skipMysteryBox();
  };

  const handleActivateBackpack = (id: ConsumableId) => {
    if ((inventory[id] ?? 0) <= 0 || !sceneRef.current || paused) return;
    onUseConsumable(id);
    sceneRef.current.applyMagicItem(CONSUMABLE_TO_ITEM[id]);
  };

  const setTouch = (field: 'left' | 'right' | 'jump' | 'special', val: boolean) => {
    if (!sceneRef.current) return;
    sceneRef.current.touchInput[field] = val;
  };

  const showTouchControls =
    touchControlsMode === 'always' || (touchControlsMode === 'auto' && isTouchDevice);

  return (
    <div className="min-h-screen bg-[#FFF5FA] flex flex-col">
      <header className="w-full bg-white/95 border-b-2 border-[#FFD1E8] px-3 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExitToMenu();
            }}
            aria-label="Kembali ke Menu"
            className="p-2.5 rounded-2xl bg-[#FFF0F7] border-2 border-[#FFB3D6] text-[#6B2142] hover:bg-[#FFE3F1] cursor-pointer"
          >
            <Home className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base md:text-lg font-bold text-[#3B2645] leading-tight">
              Dunia {world.id}: {world.name}
            </h1>
            <p className="text-xs font-semibold text-[#7C5C8A]">
              Kuis {hud.quizzesAnswered}/{hud.totalQuizzes} · Permata {hud.gemsCollected}/{hud.totalGems}
              {hud.checkpointReached ? ' · Checkpoint Aktif' : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <div className="flex items-center gap-1" aria-label={`Nyawa: ${hud.lives}`}>
            {Array.from({ length: Math.min(6, Math.max(5, hud.lives)) }).map((_, i) => (
              <HeartIconSvg key={i} filled={i < hud.lives} className="w-5 h-5 md:w-6 md:h-6" />
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-sm md:text-base font-bold text-[#92400E] tabular-nums">
            <CoinIconSvg className="w-5 h-5 md:w-6 md:h-6" />
            <span>{hud.coins}</span>
          </div>

          <div className="flex items-center gap-1 text-sm font-bold text-purple-700 tabular-nums">
            <Gem className="w-4 h-4 text-fuchsia-500" />
            <span>{hud.gemsCollected}/{hud.totalGems}</span>
          </div>

          {hud.combo >= 2 && (
            <span className="px-2.5 py-1 rounded-xl bg-amber-100 border border-amber-300 text-xs font-bold text-amber-900 tabular-nums">
              Combo x{hud.combo}
            </span>
          )}

          <div className="hidden sm:block text-sm font-bold text-[#4B2E59] tabular-nums">
            Skor: {hud.score}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              sceneRef.current?.showWorldHint();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" />
            <span className="hidden sm:inline">Petunjuk</span>
          </button>
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Ulangi Level"
            className="p-2.5 rounded-2xl bg-sky-100 text-sky-900 hover:bg-sky-200 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleTogglePause}
            aria-label={paused ? 'Lanjutkan' : 'Jeda'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FF5C9E] text-white text-xs font-bold hover:bg-[#e84a8c] cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            <span>{paused ? 'Lanjut' : 'Jeda'}</span>
          </button>
        </div>
      </header>

      {/* Travel Progress Bar + Active Power-Ups */}
      <div className="w-full bg-[#FFF0F7] border-b border-[#FFD1E8] px-4 py-1.5 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-[#4B2E59]">
        <div className="flex items-center gap-2 min-w-[200px] flex-1 max-w-sm">
          <span className="shrink-0 text-[#7C5C8A]">Perjalanan:</span>
          <div className="relative flex-1 h-3 rounded-full bg-white border border-[#FFB3D6] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FF5C9E] to-[#A855F7] transition-all duration-200"
              style={{ width: `${hud.progressPct}%` }}
            />
          </div>
          <span className="tabular-nums text-[#FF5C9E]">{hud.progressPct}%</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {hud.activePowerUps.fly > 0 && (
            <span className="inline-flex items-center gap-1">
              <MagicItemSvg type="blue_candy" className="w-4 h-4" />
              Terbang {hud.activePowerUps.fly}d
            </span>
          )}
          {hud.activePowerUps.speed > 0 && (
            <span className="inline-flex items-center gap-1">
              <MagicItemSvg type="yellow_candy" className="w-4 h-4" />
              Cepat {hud.activePowerUps.speed}d
            </span>
          )}
          {hud.activePowerUps.shield && (
            <span className="inline-flex items-center gap-1">
              <MagicItemSvg type="pink_candy" className="w-4 h-4" />
              Pelindung
            </span>
          )}
          {hud.activePowerUps.mini > 0 && (
            <span className="inline-flex items-center gap-1">
              <MagicItemSvg type="purple_candy" className="w-4 h-4" />
              Mini {hud.activePowerUps.mini}d
            </span>
          )}
          {hud.activePowerUps.rainbow > 0 && (
            <span className="inline-flex items-center gap-1">
              <MagicItemSvg type="rainbow_star" className="w-4 h-4" />
              Pelangi {hud.activePowerUps.rainbow}d
            </span>
          )}
          {typeof hud.bossHp === 'number' && hud.bossHp > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-purple-800">King Marshmallow:</span>
              <div className="w-24 h-3 rounded-full bg-purple-200 overflow-hidden border border-purple-400">
                <div
                  className="h-full bg-purple-600 transition-all"
                  style={{ width: `${(hud.bossHp / (hud.bossMaxHp || 3)) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <main className="relative flex-1 flex flex-col items-center justify-center p-2 md:p-4">
        <div className="relative w-full max-w-[980px] aspect-[960/560] rounded-3xl overflow-hidden border-4 border-[#FFB3D6] shadow-2xl bg-white">
          <div ref={containerRef} className="w-full h-full" />

          {toastMsg && (
            <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 max-w-md px-5 py-2.5 rounded-2xl bg-white/95 border-2 border-[#FF85B3] shadow-lg text-center text-sm font-bold text-[#3B2645] animate-pop-in">
              {toastMsg}
            </div>
          )}

          {paused && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#3B2645]/55 backdrop-blur-xs p-4">
              <div className="w-full max-w-sm rounded-3xl bg-white border-4 border-[#FFB3D6] p-6 text-center shadow-2xl animate-pop-in">
                <h2 className="text-2xl font-bold text-[#3B2645] mb-2">Permainan Dijeda</h2>
                <p className="text-sm text-[#7C5C8A] mb-5">
                  Istirahat sebentar, ya! Momo menunggumu.
                </p>
                <div className="flex items-center justify-center gap-3 mb-5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onToggleSfx();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFF0F7] border-2 border-[#FFD1E8] text-xs font-bold text-[#4B2E59] cursor-pointer"
                  >
                    {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    Suara {sfxEnabled ? 'Aktif' : 'Mati'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onToggleMusic();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#EEF8FF] border-2 border-[#BFDBFE] text-xs font-bold text-[#1E3A8A] cursor-pointer"
                  >
                    Musik {musicEnabled ? 'Aktif' : 'Mati'}
                  </button>
                </div>
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleTogglePause}
                    className="w-full py-3 rounded-2xl bg-[#FF5C9E] text-white font-bold hover:bg-[#e84a8c] cursor-pointer"
                  >
                    Lanjutkan Petualangan
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="w-full py-3 rounded-2xl bg-sky-100 text-sky-900 font-bold hover:bg-sky-200 cursor-pointer"
                  >
                    Mulai Ulang Dunia Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onExitToMenu();
                    }}
                    className="w-full py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 cursor-pointer"
                  >
                    Kembali ke Menu Utama
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Backpack Power-Up Hotbar */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold text-[#7C5C8A] mr-1">Ransel Ajaib:</span>
          {SHOP_ITEMS.map((item) => {
            const count = inventory[item.id] ?? 0;
            return (
              <button
                key={item.id}
                type="button"
                disabled={count <= 0}
                onClick={() => handleActivateBackpack(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 text-xs font-bold transition ${
                  count > 0
                    ? 'bg-white border-[#FFB3D6] text-[#3B2645] hover:bg-[#FFF0F7] cursor-pointer'
                    : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-pink-100 text-pink-800">
                  {item.hotkey}
                </span>
                <MagicItemSvg type={item.itemType} className="w-4 h-4" />
                <span>{item.name.split(' ')[0]}</span>
                <span className="tabular-nums text-[#FF5C9E]">×{count}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-1.5 text-xs font-bold text-[#7C5C8A] text-center">
          Kontrol: A/D atau Panah (Gerak) · Spasi/W (Lompat 2x) · E (Gelombang Bintang) · Tombol 1–4 (Ransel)
        </p>

        {showTouchControls && (
          <div className="w-full max-w-[960px] mt-3 flex items-center justify-between gap-4 px-2 select-none">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Gerak Kiri"
                onPointerDown={() => setTouch('left', true)}
                onPointerUp={() => setTouch('left', false)}
                onPointerLeave={() => setTouch('left', false)}
                onPointerCancel={() => setTouch('left', false)}
                className="w-16 h-16 rounded-2xl bg-white border-4 border-[#FFB3D6] shadow-md flex items-center justify-center text-[#6B2142] active:scale-95 active:bg-[#FFE3F1] touch-none"
              >
                <ArrowLeft className="w-7 h-7" />
              </button>
              <button
                type="button"
                aria-label="Gerak Kanan"
                onPointerDown={() => setTouch('right', true)}
                onPointerUp={() => setTouch('right', false)}
                onPointerLeave={() => setTouch('right', false)}
                onPointerCancel={() => setTouch('right', false)}
                className="w-16 h-16 rounded-2xl bg-white border-4 border-[#FFB3D6] shadow-md flex items-center justify-center text-[#6B2142] active:scale-95 active:bg-[#FFE3F1] touch-none"
              >
                <ArrowRight className="w-7 h-7" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Kemampuan Spesial"
                onPointerDown={() => setTouch('special', true)}
                onPointerUp={() => setTouch('special', false)}
                onPointerLeave={() => setTouch('special', false)}
                onPointerCancel={() => setTouch('special', false)}
                className="w-16 h-16 rounded-2xl bg-[#FDE047] border-4 border-[#F59E0B] shadow-md flex flex-col items-center justify-center text-[#78350F] font-bold text-xs active:scale-95 touch-none"
              >
                <Sparkles className="w-6 h-6" />
                <span>E</span>
              </button>
              <button
                type="button"
                aria-label="Lompat"
                onPointerDown={() => setTouch('jump', true)}
                onPointerUp={() => setTouch('jump', false)}
                onPointerLeave={() => setTouch('jump', false)}
                onPointerCancel={() => setTouch('jump', false)}
                className="w-20 h-16 rounded-2xl bg-[#FF5C9E] border-4 border-[#DB2777] shadow-md flex flex-col items-center justify-center text-white font-bold text-xs active:scale-95 touch-none"
              >
                <ArrowUp className="w-7 h-7" />
                <span>Lompat</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {activeBoxSeed !== null && (
        <MysteryQuizModal
          ageGroup={ageGroup}
          seed={activeBoxSeed}
          onSuccess={handleQuizComplete}
          onSkip={handleQuizSkip}
        />
      )}
    </div>
  );
};
