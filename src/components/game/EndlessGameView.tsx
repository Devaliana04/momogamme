import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Home,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { CONSUMABLE_TO_ITEM, SHOP_ITEMS } from '../../data/gameData';
import { EndlessResult, EndlessRunnerScene } from '../../game/EndlessRunnerScene';
import {
  AgeGroupId,
  ConsumableId,
  CostumeId,
  GameHudState,
  MagicItemType,
  PetId,
} from '../../types/game';
import { CoinIconSvg, HeartIconSvg, MagicItemSvg, MomoCharacterSvg } from '../art/KawaiiArt';
import { MysteryQuizModal } from './MysteryQuizModal';

interface Props {
  ageGroup: AgeGroupId;
  costume: CostumeId;
  pet: PetId;
  bestDistance: number;
  inventory: Record<ConsumableId, number>;
  touchControlsMode: 'auto' | 'always' | 'off';
  onUseConsumable: (id: ConsumableId) => void;
  onFinishRun: (result: EndlessResult) => void;
  onExit: () => void;
}

export const EndlessGameView: React.FC<Props> = ({
  ageGroup,
  costume,
  pet,
  bestDistance,
  inventory,
  touchControlsMode,
  onUseConsumable,
  onFinishRun,
  onExit,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<EndlessRunnerScene | null>(null);
  const onFinishRef = useRef(onFinishRun);

  useEffect(() => {
    onFinishRef.current = onFinishRun;
  }, [onFinishRun]);

  const [runKey, setRunKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeSeed, setActiveSeed] = useState<number | null>(null);
  const [runResult, setRunResult] = useState<EndlessResult | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const [hud, setHud] = useState<GameHudState>({
    worldId: 0,
    lives: 5,
    maxLives: 6,
    score: 0,
    coins: 0,
    quizzesAnswered: 0,
    totalQuizzes: 0,
    gemsCollected: 0,
    totalGems: 0,
    combo: 0,
    progressPct: 0,
    checkpointReached: false,
    activePowerUps: { fly: 0, speed: 0, shield: false, mini: 0, rainbow: 0 },
    fairyUsed: false,
    distanceMeters: 0,
    hintText: null,
  });

  useEffect(() => {
    const hasTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 960);
    setIsTouchDevice(hasTouch);
  }, []);

  useEffect(() => {
    soundEngine.startMusic('endless');
    return () => soundEngine.stopMusic();
  }, [runKey]);

  useEffect(() => {
    if (!containerRef.current) return;
    const scene = new EndlessRunnerScene({
      costume,
      pet,
      onHudUpdate: (next) => setHud(next),
      onMysteryBox: (seed) => setActiveSeed(seed),
      onRunEnd: (res) => {
        setRunResult(res);
        onFinishRef.current(res);
      },
      onBannerToast: (msg) => {
        setToastMsg(msg);
        window.setTimeout(() => setToastMsg(null), 3200);
      },
    });
    sceneRef.current = scene;

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 960,
      height: 560,
      backgroundColor: '#FFE3F1',
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      physics: {
        default: 'arcade',
        arcade: { gravity: { x: 0, y: 920 }, debug: false },
      },
      scene: [scene],
    });

    return () => {
      game.destroy(true);
      sceneRef.current = null;
    };
  }, [costume, pet, runKey]);

  const showTouchControls =
    touchControlsMode === 'always' || (touchControlsMode === 'auto' && isTouchDevice);

  const setTouch = (field: 'left' | 'right' | 'jump' | 'special', val: boolean) => {
    if (sceneRef.current) sceneRef.current.touchInput[field] = val;
  };

  const handleRestart = () => {
    soundEngine.playClick();
    setRunResult(null);
    setPaused(false);
    setActiveSeed(null);
    setRunKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-[#FFF5FA] flex flex-col">
      <header className="w-full bg-white/95 border-b-2 border-[#FFD1E8] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExit();
            }}
            aria-label="Kembali"
            className="p-2.5 rounded-2xl bg-[#FFF0F7] border-2 border-[#FFB3D6] text-[#6B2142] cursor-pointer"
          >
            <Home className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base md:text-lg font-bold text-[#3B2645]">
              Mode Lari Tanpa Akhir
            </h1>
            <p className="text-xs font-semibold text-[#7C5C8A]">
              Jarak: {hud.distanceMeters ?? 0} m · Rekor: {Math.max(bestDistance, hud.distanceMeters ?? 0)} m
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(6, Math.max(5, hud.lives)) }).map((_, i) => (
              <HeartIconSvg key={i} filled={i < hud.lives} className="w-5 h-5" />
            ))}
          </div>
          <div className="flex items-center gap-1.5 font-bold text-amber-800 tabular-nums">
            <CoinIconSvg className="w-5 h-5" />
            <span>{hud.coins}</span>
          </div>
          <span className="text-sm font-bold text-[#4B2E59] tabular-nums">Skor: {hud.score}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Ulangi"
            className="p-2.5 rounded-2xl bg-sky-100 text-sky-900 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              const next = !paused;
              setPaused(next);
              sceneRef.current?.setExternalPause(next);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FF5C9E] text-white text-xs font-bold cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            <span>{paused ? 'Lanjut' : 'Jeda'}</span>
          </button>
        </div>
      </header>

      <main className="relative flex-1 flex flex-col items-center justify-center p-3">
        <div className="relative w-full max-w-[980px] aspect-[960/560] rounded-3xl overflow-hidden border-4 border-[#FFB3D6] shadow-2xl bg-white">
          <div ref={containerRef} className="w-full h-full" />

          {toastMsg && (
            <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 px-5 py-2 rounded-2xl bg-white/95 border-2 border-[#FF85B3] shadow-lg text-sm font-bold text-[#3B2645]">
              {toastMsg}
            </div>
          )}

          {runResult && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#3B2645]/60 backdrop-blur-xs p-4">
              <div className="w-full max-w-md rounded-3xl bg-white border-4 border-[#FFB3D6] p-6 text-center shadow-2xl animate-pop-in">
                <div className="flex justify-center mb-2">
                  <MomoCharacterSvg costume={costume} mood="laugh" className="w-24 h-24" />
                </div>
                <h2 className="text-2xl font-bold text-[#3B2645] mb-1">Petualangan Luar Biasa!</h2>
                <p className="text-xs font-bold text-[#7C5C8A] mb-4">
                  Momo berlari sejauh {runResult.distanceMeters} meter dan mendapat +{runResult.coinsEarned} koin!
                </p>
                <div className="grid grid-cols-3 gap-2 bg-[#FFF5FA] rounded-2xl p-3 border-2 border-[#FFD1E8] mb-5">
                  <div>
                    <p className="text-xs text-[#7C5C8A] font-bold">Jarak</p>
                    <p className="text-lg font-bold text-[#3B2645]">{runResult.distanceMeters}m</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#7C5C8A] font-bold">Skor</p>
                    <p className="text-lg font-bold text-purple-700">{runResult.score}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#7C5C8A] font-bold">Koin</p>
                    <p className="text-lg font-bold text-amber-700">+{runResult.coinsEarned}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="w-full py-3 rounded-2xl bg-[#FF5C9E] text-white font-bold cursor-pointer"
                  >
                    Lari Lagi!
                  </button>
                  <button
                    type="button"
                    onClick={onExit}
                    className="w-full py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
                  >
                    Kembali ke Menu Utama
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Backpack hotbar */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
          {SHOP_ITEMS.map((item) => {
            const count = inventory[item.id] ?? 0;
            return (
              <button
                key={item.id}
                type="button"
                disabled={count <= 0}
                onClick={() => {
                  if (count <= 0 || !sceneRef.current) return;
                  onUseConsumable(item.id);
                  sceneRef.current.applyMagicItem(CONSUMABLE_TO_ITEM[item.id]);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 text-xs font-bold ${
                  count > 0
                    ? 'bg-white border-[#FFB3D6] text-[#3B2645] cursor-pointer'
                    : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <MagicItemSvg type={item.itemType} className="w-4 h-4" />
                <span>{item.name.split(' ')[0]}</span>
                <span className="text-[#FF5C9E]">×{count}</span>
              </button>
            );
          })}
        </div>

        {showTouchControls && (
          <div className="w-full max-w-[960px] mt-3 flex items-center justify-between gap-4 px-2 select-none">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onPointerDown={() => setTouch('left', true)}
                onPointerUp={() => setTouch('left', false)}
                onPointerLeave={() => setTouch('left', false)}
                className="w-16 h-16 rounded-2xl bg-white border-4 border-[#FFB3D6] flex items-center justify-center touch-none"
              >
                <ArrowLeft className="w-7 h-7" />
              </button>
              <button
                type="button"
                onPointerDown={() => setTouch('right', true)}
                onPointerUp={() => setTouch('right', false)}
                onPointerLeave={() => setTouch('right', false)}
                className="w-16 h-16 rounded-2xl bg-white border-4 border-[#FFB3D6] flex items-center justify-center touch-none"
              >
                <ArrowRight className="w-7 h-7" />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onPointerDown={() => setTouch('special', true)}
                onPointerUp={() => setTouch('special', false)}
                className="w-16 h-16 rounded-2xl bg-[#FDE047] border-4 border-[#F59E0B] flex flex-col items-center justify-center font-bold text-xs touch-none"
              >
                <Sparkles className="w-6 h-6" />
                <span>E</span>
              </button>
              <button
                type="button"
                onPointerDown={() => setTouch('jump', true)}
                onPointerUp={() => setTouch('jump', false)}
                className="w-20 h-16 rounded-2xl bg-[#FF5C9E] border-4 border-[#DB2777] text-white flex flex-col items-center justify-center font-bold text-xs touch-none"
              >
                <ArrowUp className="w-7 h-7" />
                <span>Lompat</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {activeSeed !== null && (
        <MysteryQuizModal
          ageGroup={ageGroup}
          seed={activeSeed}
          onSuccess={(coins: number, item?: MagicItemType) => {
            setActiveSeed(null);
            sceneRef.current?.resolveMysteryBox(coins, item);
          }}
          onSkip={() => {
            setActiveSeed(null);
            sceneRef.current?.skipMysteryBox();
          }}
        />
      )}
    </div>
  );
};
