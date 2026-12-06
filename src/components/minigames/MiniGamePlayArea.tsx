import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { MINI_GAMES } from '../../data/gameData';
import { AgeGroupId, MiniGameId } from '../../types/game';
import {
  CoinIconSvg,
  MomoCharacterSvg,
  PetSvg,
  QuizIllustrationSvg,
} from '../art/KawaiiArt';
import {
  CandyMatch3Game,
  ColorMemoryGame,
  MathRocketGame,
  RhythmDanceGame,
  TreasureMazeGame,
  WhackJellyGame,
  WordBuilderGame,
} from './ExtraMiniGames';
import {
  BossQuizDuelGame,
  CandyCannonGame,
  CandyPianoGame,
  CandySorterGame,
} from './ExtraMiniGames2';
import {
  BalanceScaleGame,
  CountCandiesGame,
  CreativePastryGame,
  CustomMazeGame,
  DodgeSneezeGame,
  JumpHurdlesGame,
  MegaBossQuizDuelGame,
  OddOneOutGame,
  SpeedBalloonGame,
  ThemedCatcherGame,
  ThemedMatch3Game,
  ThemedMemoryGame,
  ThemedSwapPuzzleGame,
  ThemedWhackGame,
  ThemedWordBuilderGame,
  TicTacMomoGame,
} from './MegaMiniGamesPack';

interface Props {
  miniGameId: MiniGameId;
  ageGroup: AgeGroupId;
  onComplete: (coinsEarned: number) => void;
  onSelectGame: (nextId: MiniGameId) => void;
  onBack: () => void;
}

export const MiniGamePlayArea: React.FC<Props> = ({
  miniGameId,
  ageGroup,
  onComplete,
  onSelectGame,
  onBack,
}) => {
  const currentIndex = Math.max(0, MINI_GAMES.findIndex((m) => m.id === miniGameId));
  const meta = MINI_GAMES[currentIndex] || MINI_GAMES[0];
  const prevGame = MINI_GAMES[(currentIndex - 1 + MINI_GAMES.length) % MINI_GAMES.length];
  const nextGame = MINI_GAMES[(currentIndex + 1) % MINI_GAMES.length];

  const [wonCoins, setWonCoins] = useState<number | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    setWonCoins(null);
    setReplayNonce(0);
  }, [miniGameId]);

  const handleWin = (coins: number) => {
    onComplete(coins);
    setWonCoins(coins);
  };

  const renderGame = () => {
    switch (miniGameId) {
      case 'catch_fruit':
        return <CatchFruitGame onWin={handleWin} />;
      case 'memory_match':
        return <MemoryMatchGame onWin={handleWin} />;
      case 'animal_puzzle':
        return <AnimalPuzzleGame onWin={handleWin} />;
      case 'ice_cream_maker':
        return <IceCreamMakerGame onWin={handleWin} />;
      case 'cake_decorator':
        return <CakeDecoratorGame onWin={handleWin} />;
      case 'bubble_pop':
      case 'bubble_rainbow':
        return <BubblePopGame onWin={handleWin} />;
      case 'star_collector':
        return <StarCollectorGame onWin={handleWin} />;
      case 'candy_match3':
        return <CandyMatch3Game onWin={handleWin} />;
      case 'whack_jelly':
        return <WhackJellyGame onWin={handleWin} />;
      case 'rhythm_dance':
      case 'rhythm_party':
        return <RhythmDanceGame onWin={handleWin} />;
      case 'word_builder':
        return <WordBuilderGame onWin={handleWin} />;
      case 'math_rocket':
      case 'math_rocket_space':
        return <MathRocketGame ageGroup={ageGroup} onWin={handleWin} />;
      case 'color_memory':
      case 'simon_instruments':
        return <ColorMemoryGame onWin={handleWin} />;
      case 'treasure_maze':
        return <TreasureMazeGame onWin={handleWin} />;
      case 'candy_cannon':
      case 'cannon_castle':
        return <CandyCannonGame onWin={handleWin} />;
      case 'candy_piano':
      case 'piano_rainbow':
        return <CandyPianoGame onWin={handleWin} />;
      case 'candy_sorter':
      case 'sorter_bakery':
        return <CandySorterGame onWin={handleWin} />;
      case 'boss_quiz_duel':
        return <BossQuizDuelGame ageGroup={ageGroup} onWin={handleWin} />;

      // 36 Game Baru di MegaMiniGamesPack
      case 'catch_donut':
        return <ThemedCatcherGame variant="donut" onWin={handleWin} />;
      case 'catch_icecream':
        return <ThemedCatcherGame variant="icecream" onWin={handleWin} />;
      case 'catch_carrot':
        return <ThemedCatcherGame variant="carrot" onWin={handleWin} />;
      case 'catch_gem':
        return <ThemedCatcherGame variant="gem" onWin={handleWin} />;
      case 'memory_animals':
        return <ThemedMemoryGame variant="animals" onWin={handleWin} />;
      case 'memory_fruits':
        return <ThemedMemoryGame variant="fruits" onWin={handleWin} />;
      case 'memory_costumes':
        return <ThemedMemoryGame variant="costumes" onWin={handleWin} />;
      case 'candy_match3_choco':
        return <ThemedMatch3Game variant="choco" onWin={handleWin} />;
      case 'candy_match3_galaxy':
        return <ThemedMatch3Game variant="galaxy" onWin={handleWin} />;
      case 'puzzle_castle':
        return <ThemedSwapPuzzleGame variant="castle" onWin={handleWin} />;
      case 'puzzle_friends':
        return <ThemedSwapPuzzleGame variant="friends" onWin={handleWin} />;
      case 'whack_donut':
        return <ThemedWhackGame enemy="angry_donut" onWin={handleWin} />;
      case 'whack_choco':
        return <ThemedWhackGame enemy="choco_ball" onWin={handleWin} />;
      case 'speed_clicker':
        return <SpeedBalloonGame onWin={handleWin} />;
      case 'dodge_sneeze':
        return <DodgeSneezeGame onWin={handleWin} />;
      case 'jump_hurdles':
        return <JumpHurdlesGame onWin={handleWin} />;
      case 'donut_maker':
        return <CreativePastryGame variant="donut" onWin={handleWin} />;
      case 'smoothie_bar':
        return <CreativePastryGame variant="smoothie" onWin={handleWin} />;
      case 'waffle_chef':
        return <CreativePastryGame variant="waffle" onWin={handleWin} />;
      case 'cupcake_party':
        return <CreativePastryGame variant="cupcake" onWin={handleWin} />;
      case 'maze_choco':
        return <CustomMazeGame variant="choco" onWin={handleWin} />;
      case 'maze_space':
        return <CustomMazeGame variant="space" onWin={handleWin} />;
      case 'tic_tac_momo':
        return <TicTacMomoGame onWin={handleWin} />;
      case 'boss_duel_mega':
        return <MegaBossQuizDuelGame ageGroup={ageGroup} onWin={handleWin} />;
      case 'word_fruits':
        return <ThemedWordBuilderGame variant="fruits" onWin={handleWin} />;
      case 'word_kingdom':
        return <ThemedWordBuilderGame variant="kingdom" onWin={handleWin} />;
      case 'odd_one_out':
        return <OddOneOutGame onWin={handleWin} />;
      case 'count_candies':
        return <CountCandiesGame ageGroup={ageGroup} onWin={handleWin} />;
      case 'balance_scale':
        return <BalanceScaleGame ageGroup={ageGroup} onWin={handleWin} />;
      default:
        return <CatchFruitGame onWin={handleWin} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      {/* Top Bar with Back + Quick Next/Prev Arrows */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#FFD1E8] text-[#4B2E59] font-bold hover:bg-[#FFF0F7] transition cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          Taman Game
        </button>

        {/* Direct Prev / Next Arrow Switcher */}
        <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-2xl border-2 border-[#FFD1E8] shadow-xs">
          <button
            type="button"
            title={`Sebelumnya: ${prevGame.title}`}
            onClick={() => {
              soundEngine.playClick();
              onSelectGame(prevGame.id);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF0F7] hover:bg-[#FFE0F0] text-[#9D174D] font-bold text-xs cursor-pointer transition active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          <span className="px-2 text-xs font-extrabold text-[#4B2E59] tabular-nums whitespace-nowrap">
            #{currentIndex + 1} / {MINI_GAMES.length}
          </span>

          <button
            type="button"
            title={`Selanjutnya: ${nextGame.title}`}
            onClick={() => {
              soundEngine.playClick();
              onSelectGame(nextGame.id);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FF5C9E] to-[#EC4899] hover:opacity-95 text-white font-bold text-xs cursor-pointer transition active:scale-95 shadow-xs"
          >
            <span>Selanjutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="text-right ml-auto sm:ml-0">
          <h2 className="text-lg md:text-2xl font-bold text-[#3B2645] leading-tight">{meta.title}</h2>
          <p className="text-xs font-semibold text-[#7C5C8A]">{meta.rewardInfo}</p>
        </div>
      </div>

      {/* Game Stage */}
      <div className="rounded-[2.2rem] border-4 border-[#FFD1E8] shadow-xl p-4 md:p-6 bg-white">
        {wonCoins !== null ? (
          <div className="py-8 text-center animate-pop-in">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-[#FFF0F7] to-[#FEF9C3] border-4 border-[#FDE047] mb-3 shadow-md">
              <MomoCharacterSvg mood="dance" className="w-20 h-20" />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#3B2645]">
              Hore! Kamu Menang!
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-900 font-bold text-base">
              <CoinIconSvg className="w-5 h-5" /> +{wonCoins} Koin Masuk ke Tabungan!
            </p>
            <p className="text-xs font-semibold text-[#7C5C8A] mt-3 mb-6">
              Game berikutnya siap dimainkan: <span className="font-bold text-[#FF5C9E]">{nextGame.title}</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onSelectGame(nextGame.id);
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5C9E] to-[#A855F7] text-white font-extrabold text-base shadow-lg hover:scale-[1.03] active:scale-95 transition cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                Lanjut Game Selanjutnya
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setWonCoins(null);
                  setReplayNonce((n) => n + 1);
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#EEF8FF] border-2 border-[#BAE6FD] text-[#0369A1] font-bold text-sm hover:bg-[#E0F2FE] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Main Lagi
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onBack();
                }}
                className="px-5 py-3.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 cursor-pointer"
              >
                Kembali ke Taman
              </button>
            </div>
          </div>
        ) : (
          <div key={`${miniGameId}-${replayNonce}`}>
            {renderGame()}
          </div>
        )}
      </div>

      {/* Sticky Bottom Game Switcher Bar */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-3xl bg-gradient-to-r from-[#FFF0F7] via-[#FAF5FF] to-[#EFF6FF] border-3 border-[#FFD1E8] px-4 py-3 shadow-sm">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onSelectGame(prevGame.id);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#FFD1E8] text-[#4B2E59] font-bold text-xs hover:bg-[#FFF5FA] transition cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-4 h-4 text-[#FF5C9E]" />
          <span className="truncate max-w-[180px]">Sebelumnya: {prevGame.title}</span>
        </button>

        <div className="text-center text-xs font-bold text-[#7C5C8A]">
          Gunakan panah untuk pindah langsung ke game lain tanpa keluar!
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onSelectGame(nextGame.id);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF5C9E] to-[#EC4899] text-white font-extrabold text-xs shadow-md hover:opacity-95 transition cursor-pointer active:scale-95"
        >
          <span className="truncate max-w-[180px]">Selanjutnya: {nextGame.title}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// 1. Tangkap Buah Jatuh
const CatchFruitGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [won, setWon] = useState(false);
  const targetScore = 10;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let basketX = 280;
    const keys: Record<string, boolean> = {};
    const fruits: { x: number; y: number; speed: number; kind: number }[] = [];
    let spawnTimer = 0;
    let currentScore = 0;
    let finished = false;

    const onKeyDown = (e: KeyboardEvent) => { keys[e.key] = true; };
    const onKeyUp = (e: KeyboardEvent) => { keys[e.key] = false; };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * canvas.width;
      basketX = Math.max(45, Math.min(canvas.width - 45, relX));
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerMove);

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!finished) {
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) basketX -= 330 * dt;
        if (keys['ArrowRight'] || keys['d'] || keys['D']) basketX += 330 * dt;
        basketX = Math.max(45, Math.min(canvas.width - 45, basketX));

        spawnTimer += dt;
        if (spawnTimer > 0.78) {
          spawnTimer = 0;
          fruits.push({
            x: 35 + Math.random() * (canvas.width - 70),
            y: -20,
            speed: 120 + Math.random() * 80,
            kind: Math.floor(Math.random() * 4),
          });
        }
      }

      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#BDE7FF');
      grad.addColorStop(1, '#FFF0F7');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#A7F3D0';
      ctx.fillRect(0, canvas.height - 28, canvas.width, 28);

      for (let i = fruits.length - 1; i >= 0; i--) {
        const f = fruits[i];
        if (!finished) f.y += f.speed * dt;
        const colors = ['#FB7185', '#FDE047', '#FB923C', '#C084FC'];
        ctx.fillStyle = colors[f.kind];
        ctx.strokeStyle = '#4B2E59';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4ADE80';
        ctx.beginPath();
        ctx.ellipse(f.x + 4, f.y - 17, 7, 3.5, -0.4, 0, Math.PI * 2);
        ctx.fill();

        if (!finished && f.y > canvas.height - 72 && f.y < canvas.height - 20 && Math.abs(f.x - basketX) < 52) {
          fruits.splice(i, 1);
          currentScore += 1;
          setScore(currentScore);
          soundEngine.playCoin();
          if (currentScore >= targetScore) {
            finished = true;
            setWon(true);
            soundEngine.playVictory();
          }
        } else if (f.y > canvas.height + 20) {
          fruits.splice(i, 1);
        }
      }

      ctx.fillStyle = '#FDBA74';
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(basketX - 44, canvas.height - 62, 88, 34, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(basketX, canvas.height - 72, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerMove);
    };
  }, []);

  return (
    <div className="text-center">
      <div className="flex items-center justify-between mb-3 px-2">
        <span className="text-sm font-bold text-[#4B2E59]">
          Geser jari/mouse atau tombol kiri-kanan untuk menangkap buah!
        </span>
        <span className="text-lg font-bold text-[#FF5C9E] tabular-nums">
          Buah: {score} / {targetScore}
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={640}
        height={360}
        className="w-full max-w-[640px] mx-auto rounded-3xl border-4 border-[#FFD1E8] touch-none cursor-ew-resize"
      />
      {won && (
        <div className="mt-4 flex flex-col items-center gap-2 animate-pop-in">
          <p className="text-lg font-bold text-emerald-700">
            Hore! Semua buah manis berhasil ditangkap!
          </p>
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-[#FF5C9E] text-white font-bold shadow-md hover:bg-[#e84a8c] cursor-pointer"
          >
            Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 2. Cocokkan Kartu Bergambar
const MemoryMatchGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const kinds = ['apel', 'stroberi', 'pisang', 'kelinci', 'kucing', 'bintang'];
  const [cards, setCards] = useState(() =>
    [...kinds, ...kinds]
      .sort(() => Math.random() - 0.5)
      .map((kind, id) => ({ id, kind, flipped: false, matched: false }))
  );
  const [selected, setSelected] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);

  const allMatched = cards.every((c) => c.matched);

  const handleFlip = (idx: number) => {
    if (busy || cards[idx].flipped || cards[idx].matched) return;
    soundEngine.playClick();
    const next = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    setCards(next);
    const nextSel = [...selected, idx];
    setSelected(nextSel);

    if (nextSel.length === 2) {
      setBusy(true);
      const [a, b] = nextSel;
      if (next[a].kind === next[b].kind) {
        soundEngine.playQuizCorrect();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
          );
          setSelected([]);
          setBusy(false);
        }, 350);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c))
          );
          setSelected([]);
          setBusy(false);
        }, 700);
      }
    }
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-4">
        Ketuk dua kartu untuk menemukan gambar yang sama!
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={() => handleFlip(idx)}
            className={`aspect-square rounded-2xl border-4 flex items-center justify-center transition transform cursor-pointer ${
              card.flipped || card.matched
                ? 'bg-[#FFF5FA] border-[#FF85B3]'
                : 'bg-[#DBEAFE] border-[#93C5FD] hover:scale-105'
            }`}
          >
            {card.flipped || card.matched ? (
              <QuizIllustrationSvg kind={card.kind} color="#FACC15" className="w-14 h-14" />
            ) : (
              <span className="text-2xl font-bold text-[#3B82F6]">?</span>
            )}
          </button>
        ))}
      </div>
      {allMatched && (
        <div className="mt-5 animate-pop-in">
          <p className="text-lg font-bold text-emerald-700 mb-2">
            Hebat! Semua kartu berhasil dicocokkan!
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.playVictory();
              onWin(20);
            }}
            className="px-6 py-3 rounded-2xl bg-[#3B82F6] text-white font-bold shadow-md hover:bg-blue-600 cursor-pointer"
          >
            Ambil Hadiah +20 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 3. Susun Puzzle Hewan
const AnimalPuzzleGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const [order, setOrder] = useState<number[]>(() => [2, 0, 3, 1]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const solved = order.every((val, idx) => val === idx);

  const handleTileClick = (idx: number) => {
    if (solved) return;
    soundEngine.playClick();
    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else {
      const copy = [...order];
      [copy[selectedIdx], copy[idx]] = [copy[idx], copy[selectedIdx]];
      setOrder(copy);
      setSelectedIdx(null);
      if (copy.every((v, i) => v === i)) {
        soundEngine.playVictory();
      }
    }
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-4">
        Ketuk dua potongan gambar untuk menukar posisinya sampai wajah Momo utuh!
      </p>
      <div className="grid grid-cols-2 gap-1.5 w-64 h-64 mx-auto bg-[#FFF0F7] p-2 rounded-3xl border-4 border-[#FFD1E8]">
        {order.map((pieceId, slotIdx) => {
          const row = Math.floor(pieceId / 2);
          const col = pieceId % 2;
          return (
            <button
              key={slotIdx}
              type="button"
              onClick={() => handleTileClick(slotIdx)}
              className={`relative overflow-hidden rounded-2xl border-2 cursor-pointer transition ${
                selectedIdx === slotIdx
                  ? 'border-[#FF5C9E] ring-4 ring-pink-200 scale-95'
                  : 'border-white hover:opacity-90'
              }`}
            >
              <div
                style={{
                  width: '200%',
                  height: '200%',
                  transform: `translate(${-col * 50}%, ${-row * 50}%)`,
                }}
              >
                <MomoCharacterSvg costume="unicorn" mood="laugh" className="w-full h-full bg-[#FFEAF4]" />
              </div>
            </button>
          );
        })}
      </div>
      {solved && (
        <div className="mt-5 animate-pop-in">
          <p className="text-lg font-bold text-emerald-700 mb-2">
            Sempurna! Gambar Momo tersusun rapi!
          </p>
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-emerald-500 text-white font-bold shadow-md hover:bg-emerald-600 cursor-pointer"
          >
            Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 4. Buat Es Krim
const IceCreamMakerGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const flavors = [
    { id: 'stroberi', name: 'Stroberi', color: '#FF85B3' },
    { id: 'vanila', name: 'Vanila', color: '#FFFBEB' },
    { id: 'mint', name: 'Mint', color: '#6EE7B7' },
    { id: 'cokelat', name: 'Cokelat', color: '#A96B49' },
  ];
  const [targetOrder, setTargetOrder] = useState<string[]>(['stroberi', 'vanila', 'mint']);
  const [built, setBuilt] = useState<string[]>([]);
  const [servedCount, setServedCount] = useState(0);
  const [status, setStatus] = useState('');

  const addScoop = (id: string) => {
    if (built.length >= 3 || servedCount >= 3) return;
    soundEngine.playBubblePop();
    const next = [...built, id];
    setBuilt(next);

    if (next.length === 3) {
      const ok = next.every((val, i) => val === targetOrder[i]);
      if (ok) {
        soundEngine.playQuizCorrect();
        const nextServed = servedCount + 1;
        setServedCount(nextServed);
        setStatus('Yummy! Pesanan es krim pas sekali!');
        if (nextServed < 3) {
          setTimeout(() => {
            setBuilt([]);
            setStatus('');
            setTargetOrder([
              flavors[Math.floor(Math.random() * 4)].id,
              flavors[Math.floor(Math.random() * 4)].id,
              flavors[Math.floor(Math.random() * 4)].id,
            ]);
          }, 900);
        } else {
          soundEngine.playVictory();
        }
      } else {
        soundEngine.playQuizWrong();
        setStatus('Urutan rasa belum sama, yuk coba susun lagi!');
        setTimeout(() => {
          setBuilt([]);
          setStatus('');
        }, 900);
      }
    }
  };

  const renderCone = (layers: string[]) => (
    <div className="flex flex-col items-center justify-end h-44">
      <div className="flex flex-col-reverse items-center -mb-2">
        {layers.map((id, i) => {
          const fl = flavors.find((f) => f.id === id)!;
          return (
            <div
              key={i}
              style={{ backgroundColor: fl.color }}
              className="w-14 h-11 rounded-full border-3 border-[#4B2E59] -mb-3 shadow-sm"
            />
          );
        })}
      </div>
      <div
        className="w-0 h-0 border-l-[28px] border-l-transparent border-r-[28px] border-r-transparent border-t-[54px] border-t-[#FDBA74] mt-1"
      />
    </div>
  );

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-4 mb-4">
        <PetSvg petId="kitty" className="w-16 h-16" />
        <div className="text-left">
          <p className="font-bold text-[#3B2645]">Pesanan Pelanggan ({servedCount}/3)</p>
          <p className="text-xs text-[#7C5C8A]">Susun 3 rasa dari bawah ke atas sesuai gambar contoh!</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 max-w-md mx-auto mb-5 bg-[#FFF9EB] rounded-3xl p-4 border-2 border-amber-200">
        <div>
          <p className="text-xs font-bold text-amber-800 mb-1">Contoh Pesanan</p>
          {renderCone(targetOrder)}
        </div>
        <div>
          <p className="text-xs font-bold text-pink-700 mb-1">Es Krim Buatanmu</p>
          {renderCone(built)}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-3">
        {flavors.map((fl) => (
          <button
            key={fl.id}
            type="button"
            disabled={servedCount >= 3}
            onClick={() => addScoop(fl.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#4B2E59] font-bold text-sm hover:scale-105 transition cursor-pointer disabled:opacity-50"
          >
            <span
              className="w-5 h-5 rounded-full border-2 border-[#4B2E59]"
              style={{ backgroundColor: fl.color }}
            />
            {fl.name}
          </button>
        ))}
      </div>

      {status && <p className="font-bold text-emerald-700 mb-2">{status}</p>}

      {servedCount >= 3 && (
        <button
          type="button"
          onClick={() => onWin(25)}
          className="mt-2 px-6 py-3 rounded-2xl bg-amber-500 text-white font-bold shadow-md hover:bg-amber-600 cursor-pointer"
        >
          Ambil Hadiah +25 Koin
        </button>
      )}
    </div>
  );
};

// 5. Hias Kue Ulang Tahun
const CakeDecoratorGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const [cream, setCream] = useState('#FF85B3');
  const [toppings, setToppings] = useState<string[]>([]);
  const [candlesLit, setCandlesLit] = useState(false);

  const toggleTopping = (t: string) => {
    soundEngine.playBubblePop();
    setToppings((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-4">
        Pilih warna krim, tambahkan hiasan buah &amp; lilin, lalu nyalakan kue ulang tahun Momo!
      </p>

      <div className="relative w-64 h-48 mx-auto mb-5 flex flex-col items-center justify-end bg-[#FAF0FF] rounded-3xl border-2 border-purple-200 p-4">
        <div className="flex gap-5 mb-0.5">
          {[0, 1, 2].map((c) => (
            <div key={c} className="flex flex-col items-center">
              {candlesLit && (
                <div className="w-3 h-4 rounded-full bg-amber-400 animate-pulse mb-0.5" />
              )}
              <div className="w-2.5 h-8 rounded-sm bg-sky-300 border border-[#4B2E59]" />
            </div>
          ))}
        </div>

        <div
          style={{ backgroundColor: cream }}
          className="w-44 h-12 rounded-t-2xl border-3 border-[#4B2E59] flex items-center justify-around px-2"
        >
          {toppings.includes('stroberi') && <QuizIllustrationSvg kind="stroberi" className="w-7 h-7" />}
          {toppings.includes('bintang') && <QuizIllustrationSvg kind="bintang" color="#FDE047" className="w-7 h-7" />}
          {toppings.includes('hati') && <QuizIllustrationSvg kind="hati" color="#FB7185" className="w-7 h-7" />}
        </div>
        <div className="w-48 h-14 rounded-b-2xl bg-[#FDE68A] border-3 border-t-0 border-[#4B2E59]" />
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {[
          { name: 'Krim Pink', col: '#FF85B3' },
          { name: 'Krim Biru', col: '#93C5FD' },
          { name: 'Krim Mint', col: '#6EE7B7' },
          { name: 'Krim Ungu', col: '#D8B4FE' },
        ].map((c) => (
          <button
            key={c.col}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setCream(c.col);
            }}
            className="px-3 py-2 rounded-xl border-2 border-[#4B2E59] text-xs font-bold cursor-pointer"
            style={{ backgroundColor: c.col }}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {[
          { id: 'stroberi', label: 'Tambah Stroberi' },
          { id: 'bintang', label: 'Tambah Bintang' },
          { id: 'hati', label: 'Tambah Hati' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => toggleTopping(t.id)}
            className={`px-3 py-2 rounded-xl border-2 text-xs font-bold cursor-pointer ${
              toppings.includes(t.id)
                ? 'bg-purple-600 text-white border-purple-700'
                : 'bg-white text-[#4B2E59] border-purple-300'
            }`}
          >
            {toppings.includes(t.id) ? <Check className="w-3 h-3 inline mr-1" /> : null}
            {t.label}
          </button>
        ))}
      </div>

      {!candlesLit ? (
        <button
          type="button"
          onClick={() => {
            setCandlesLit(true);
            soundEngine.playVictory();
          }}
          className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-bold shadow-md hover:bg-purple-700 cursor-pointer"
        >
          Nyalakan Lilin Kue!
        </button>
      ) : (
        <div className="animate-pop-in">
          <p className="font-bold text-purple-800 mb-2">
            Kue Ulang Tahun cantik sekali! Selamat!
          </p>
          <button
            type="button"
            onClick={() => onWin(20)}
            className="px-6 py-3 rounded-2xl bg-[#FF5C9E] text-white font-bold shadow-md hover:bg-pink-600 cursor-pointer"
          >
            Ambil Hadiah +20 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 6. Pecahkan Gelembung Warna-warni
const BubblePopGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const palette = [
    { name: 'Merah Muda', hex: '#FF85B3' },
    { name: 'Biru Langit', hex: '#60A5FA' },
    { name: 'Kuning Cerah', hex: '#FDE047' },
    { name: 'Hijau Mint', hex: '#6EE7B7' },
  ];
  const [targetIdx, setTargetIdx] = useState(0);
  const [popped, setPopped] = useState(0);
  const [bubbles, setBubbles] = useState(() =>
    Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      colorIdx: i % 4,
      x: 12 + ((i * 23) % 78),
      y: 18 + Math.floor(i / 4) * 26,
    }))
  );

  const won = popped >= 10;

  const handlePop = (id: number, colorIdx: number) => {
    if (won) return;
    if (colorIdx === targetIdx) {
      soundEngine.playBubblePop();
      const nextPop = popped + 1;
      setPopped(nextPop);
      setBubbles((prev) =>
        prev.map((b) =>
          b.id === id
            ? { ...b, colorIdx: Math.floor(Math.random() * 4) }
            : b
        )
      );
      if (nextPop % 3 === 0 && nextPop < 10) {
        setTargetIdx((prev) => (prev + 1) % palette.length);
      }
      if (nextPop >= 10) {
        soundEngine.playVictory();
      }
    } else {
      soundEngine.playQuizWrong();
    }
  };

  return (
    <div className="text-center">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#4B2E59]">Pecahkan warna:</span>
          <span
            className="px-3 py-1 rounded-xl border-2 border-[#4B2E59] text-sm font-bold"
            style={{ backgroundColor: palette[targetIdx].hex }}
          >
            {palette[targetIdx].name}
          </span>
        </div>
        <span className="font-bold text-[#06B6D4] tabular-nums">
          Terpecah: {Math.min(10, popped)} / 10
        </span>
      </div>

      <div className="relative h-72 rounded-3xl bg-gradient-to-b from-cyan-50 to-sky-100 border-4 border-cyan-200 overflow-hidden">
        {bubbles.map((b) => (
          <button
            key={b.id}
            type="button"
            disabled={won}
            onClick={() => handlePop(b.id, b.colorIdx)}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              backgroundColor: palette[b.colorIdx].hex,
            }}
            aria-label={`Gelembung ${palette[b.colorIdx].name}`}
            className="absolute w-14 h-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-3 border-white shadow-md hover:scale-110 active:scale-90 transition cursor-pointer"
          />
        ))}
      </div>

      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-cyan-500 text-white font-bold shadow-md hover:bg-cyan-600 cursor-pointer"
          >
            Hebat! Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 7. Kumpulkan Bintang Jatuh
const StarCollectorGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stars, setStars] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let momoX = 320;
    let momoY = 260;
    const falling: { x: number; y: number; speed: number }[] = [];
    let timer = 0;
    let count = 0;
    let finished = false;

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      momoX = ((e.clientX - rect.left) / rect.width) * canvas.width;
      momoY = ((e.clientY - rect.top) / rect.height) * canvas.height;
    };
    canvas.addEventListener('pointermove', onPointer);
    canvas.addEventListener('pointerdown', onPointer);

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!finished) {
        timer += dt;
        if (timer > 0.65) {
          timer = 0;
          falling.push({
            x: 30 + Math.random() * (canvas.width - 60),
            y: -20,
            speed: 110 + Math.random() * 90,
          });
        }
      }

      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#312E81');
      grad.addColorStop(1, '#7C3AED');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = falling.length - 1; i >= 0; i--) {
        const s = falling[i];
        if (!finished) s.y += s.speed * dt;
        ctx.fillStyle = '#FDE047';
        ctx.beginPath();
        ctx.arc(s.x, s.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(s.x - 4, s.y - 4, 4, 0, Math.PI * 2);
        ctx.fill();

        const dist = Math.hypot(s.x - momoX, s.y - momoY);
        if (!finished && dist < 40) {
          falling.splice(i, 1);
          count += 1;
          setStars(count);
          soundEngine.playCoin();
          if (count >= 12) {
            finished = true;
            setWon(true);
            soundEngine.playVictory();
          }
        } else if (s.y > canvas.height + 20) {
          falling.splice(i, 1);
        }
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#FF85B3';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(momoX - 8, momoY - 22, 6, 14, -0.2, 0, Math.PI * 2);
      ctx.ellipse(momoX + 8, momoY - 22, 6, 14, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(momoX, momoY, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FF85B3';
      ctx.beginPath();
      ctx.arc(momoX - 9, momoY + 4, 4, 0, Math.PI * 2);
      ctx.arc(momoX + 9, momoY + 4, 4, 0, Math.PI * 2);
      ctx.fill();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  return (
    <div className="text-center">
      <div className="flex items-center justify-between mb-3 px-2">
        <span className="text-sm font-bold text-[#4B2E59]">
          Gerakkan Momo di langit malam untuk menangkap 12 bintang jatuh!
        </span>
        <span className="text-lg font-bold text-indigo-600 tabular-nums">
          Bintang: {stars} / 12
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={640}
        height={350}
        className="w-full max-w-[640px] mx-auto rounded-3xl border-4 border-indigo-200 touch-none cursor-pointer"
      />
      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold shadow-md hover:bg-indigo-700 cursor-pointer"
          >
            Luar Biasa! Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};
