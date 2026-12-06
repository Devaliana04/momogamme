import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { generateQuizQuestion } from '../../data/quizGenerator';
import { AgeGroupId, CostumeId, EnemyType, MagicItemType, PetId } from '../../types/game';
import {
  CoinIconSvg,
  EnemySvg,
  MagicItemSvg,
  MomoCharacterSvg,
  PetSvg,
  QuizIllustrationSvg,
} from '../art/KawaiiArt';

export interface MiniGameWinProps {
  onWin: (coins: number) => void;
}

// A. Reusable Themed Canvas Catcher (donut, icecream, carrot, gem)
export const ThemedCatcherGame: React.FC<
  MiniGameWinProps & { variant: 'donut' | 'icecream' | 'carrot' | 'gem' }
> = ({ variant, onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const won = score >= 10;

  const cfg = {
    donut: { bg1: '#FFEDD5', bg2: '#FED7AA', basket: '#EA580C', item: '#F472B6', label: 'Donat Karamel', reward: 25 },
    icecream: { bg1: '#E0F2FE', bg2: '#FFF0F9', basket: '#0EA5E9', item: '#A8E6FF', label: 'Es Krim Dingin', reward: 25 },
    carrot: { bg1: '#FEF9C3', bg2: '#ECFDF5', basket: '#D97706', item: '#FB923C', label: 'Wortel Emas', reward: 30 },
    gem: { bg1: '#312E81', bg2: '#7C3AED', basket: '#FACC15', item: '#38BDF8', label: 'Permata Langit', reward: 30 },
  }[variant];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let basketX = 280;
    let current = 0;
    let finished = false;
    let timer = 0;
    const keys: Record<string, boolean> = {};
    const drops: { x: number; y: number; speed: number; hue: number }[] = [];

    const onKeyDown = (e: KeyboardEvent) => { keys[e.key] = true; };
    const onKeyUp = (e: KeyboardEvent) => { keys[e.key] = false; };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      basketX = Math.max(45, Math.min(canvas.width - 45, ((e.clientX - rect.left) / rect.width) * canvas.width));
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
        if (keys['ArrowLeft'] || keys['a']) basketX -= 340 * dt;
        if (keys['ArrowRight'] || keys['d']) basketX += 340 * dt;
        basketX = Math.max(45, Math.min(canvas.width - 45, basketX));

        timer += dt;
        if (timer > 0.68) {
          timer = 0;
          drops.push({
            x: 34 + Math.random() * (canvas.width - 68),
            y: -20,
            speed: 135 + Math.random() * 90,
            hue: Math.floor(Math.random() * 3),
          });
        }
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.y += d.speed * dt;
          if (Math.abs(d.x - basketX) < 52 && d.y > 250 && d.y < 292) {
            drops.splice(i, 1);
            current += 1;
            setScore(current);
            soundEngine.playCoin();
            if (current >= 10) {
              finished = true;
              soundEngine.playVictory();
            }
          } else if (d.y > canvas.height + 20) {
            drops.splice(i, 1);
          }
        }
      }

      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, cfg.bg1);
      grad.addColorStop(1, cfg.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drops.forEach((d) => {
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.strokeStyle = '#4B2E59';
        ctx.lineWidth = 2.5;
        if (variant === 'donut') {
          ctx.fillStyle = '#FDBA74';
          ctx.beginPath();
          ctx.arc(0, 0, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = ['#F472B6', '#60A5FA', '#FACC15'][d.hue];
          ctx.beginPath();
          ctx.arc(0, -1, 13, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#FFF7ED';
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
        } else if (variant === 'carrot') {
          ctx.fillStyle = '#FB923C';
          ctx.beginPath();
          ctx.moveTo(-10, -8);
          ctx.lineTo(10, -8);
          ctx.lineTo(0, 18);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#4ADE80';
          ctx.beginPath();
          ctx.arc(0, -11, 6, 0, Math.PI * 2);
          ctx.fill();
        } else if (variant === 'gem') {
          ctx.fillStyle = ['#F472B6', '#38BDF8', '#FDE047'][d.hue];
          ctx.beginPath();
          ctx.moveTo(0, -16);
          ctx.lineTo(14, 0);
          ctx.lineTo(0, 16);
          ctx.lineTo(-14, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = '#FDBA74';
          ctx.beginPath();
          ctx.moveTo(-10, 0);
          ctx.lineTo(10, 0);
          ctx.lineTo(0, 18);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = ['#FF7EB6', '#6EE7B7', '#FDE047'][d.hue];
          ctx.beginPath();
          ctx.arc(0, -4, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      });

      // Basket
      ctx.fillStyle = cfg.basket;
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(basketX - 45, 265, 90, 28, 12);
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
  }, [cfg.basket, cfg.bg1, cfg.bg2, variant]);

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-lg mx-auto mb-3">
        <span className="text-sm font-bold text-[#4B2E59]">
          Geser keranjang untuk menangkap 10 {cfg.label}!
        </span>
        <span className="text-lg font-bold text-[#FF5C9E] tabular-nums">{score} / 10</span>
      </div>
      <canvas
        ref={canvasRef}
        width={560}
        height={310}
        className="w-full max-w-[560px] mx-auto rounded-3xl border-4 border-[#FFD1E8] touch-none"
      />
      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(cfg.reward)}
            className="px-6 py-3 rounded-2xl bg-[#FF5C9E] text-white font-bold shadow-md hover:bg-[#e84a8c] cursor-pointer"
          >
            Hebat! Ambil Hadiah +{cfg.reward} Koin
          </button>
        </div>
      )}
    </div>
  );
};

// B. Reusable Themed Memory Cards (animals, fruits, costumes)
export const ThemedMemoryGame: React.FC<
  MiniGameWinProps & { variant: 'animals' | 'fruits' | 'costumes' }
> = ({ variant, onWin }) => {
  const keys = useMemo(() => {
    if (variant === 'animals') return ['kelinci', 'kucing', 'bebek', 'gajah', 'panda', 'hamster'];
    if (variant === 'fruits') return ['apel', 'pisang', 'stroberi', 'jeruk', 'semangka', 'apel'];
    return ['dinosaur', 'astronaut', 'wizard', 'bee', 'unicorn', 'superhero'];
  }, [variant]);

  const deck = useMemo(() => {
    const pairs = [...keys.slice(0, 6), ...keys.slice(0, 6)];
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    return pairs;
  }, [keys]);

  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const won = matched.length === deck.length;

  const tap = (idx: number) => {
    if (locked || won || flipped.includes(idx) || matched.includes(idx)) return;
    soundEngine.playClick();
    const next = [...flipped, idx];
    setFlipped(next);
    if (next.length === 2) {
      setLocked(true);
      const [a, b] = next;
      if (deck[a] === deck[b]) {
        soundEngine.playQuizCorrect();
        setTimeout(() => {
          const m = [...matched, a, b];
          setMatched(m);
          setFlipped([]);
          setLocked(false);
          if (m.length === deck.length) soundEngine.playVictory();
        }, 320);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 620);
      }
    }
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-4">
        Cocokkan semua 6 pasangan kartu! Terbuka: {matched.length / 2} / 6
      </p>
      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
        {deck.map((item, idx) => {
          const open = flipped.includes(idx) || matched.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => tap(idx)}
              className={`aspect-square rounded-2xl border-3 flex items-center justify-center transition cursor-pointer ${
                open
                  ? 'bg-white border-[#60A5FA]'
                  : 'bg-gradient-to-br from-pink-200 to-purple-200 border-[#FFB3D6] hover:scale-105'
              }`}
            >
              {open ? (
                variant === 'costumes' ? (
                  <MomoCharacterSvg costume={item as CostumeId} mood="happy" className="w-12 h-12" />
                ) : item === 'hamster' ? (
                  <PetSvg petId="hamster" className="w-12 h-12" />
                ) : (
                  <QuizIllustrationSvg kind={item} className="w-12 h-12" />
                )
              ) : (
                <span className="text-xl font-bold text-[#6B2142]">?</span>
              )}
            </button>
          );
        })}
      </div>
      {won && (
        <div className="mt-5 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-sky-600 text-white font-bold shadow-md hover:bg-sky-700 cursor-pointer"
          >
            Pintar! Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// C. Reusable Themed Match-3 (choco / galaxy)
export const ThemedMatch3Game: React.FC<
  MiniGameWinProps & { variant: 'choco' | 'galaxy' }
> = ({ variant, onWin }) => {
  const candyTypes: MagicItemType[] =
    variant === 'choco'
      ? ['golden_carrot', 'yellow_candy', 'pink_candy', 'green_candy', 'purple_candy']
      : ['rainbow_star', 'blue_candy', 'purple_candy', 'pink_candy', 'yellow_candy'];
  const SIZE = 5;

  const makeBoard = () => {
    const arr: MagicItemType[] = [];
    for (let i = 0; i < 25; i++) {
      const r = Math.floor(i / SIZE);
      const c = i % SIZE;
      let pick = candyTypes[Math.floor(Math.random() * candyTypes.length)];
      while (
        (c >= 2 && arr[i - 1] === pick && arr[i - 2] === pick) ||
        (r >= 2 && arr[i - SIZE] === pick && arr[i - SIZE * 2] === pick)
      ) {
        pick = candyTypes[(candyTypes.indexOf(pick) + 1) % candyTypes.length];
      }
      arr.push(pick);
    }
    return arr;
  };

  const findMatches = (b: MagicItemType[]) => {
    const m = new Set<number>();
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE - 2; c++) {
        const i = r * SIZE + c;
        if (b[i] === b[i + 1] && b[i] === b[i + 2]) { m.add(i); m.add(i + 1); m.add(i + 2); }
      }
    }
    for (let c = 0; c < SIZE; c++) {
      for (let r = 0; r < SIZE - 2; r++) {
        const i = r * SIZE + c;
        if (b[i] === b[i + SIZE] && b[i] === b[i + SIZE * 2]) { m.add(i); m.add(i + SIZE); m.add(i + SIZE * 2); }
      }
    }
    return m;
  };

  const [board, setBoard] = useState<MagicItemType[]>(makeBoard);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const won = score >= 5;

  const tap = (idx: number) => {
    if (won) return;
    soundEngine.playClick();
    if (selected === null) { setSelected(idx); return; }
    if (selected === idx) { setSelected(null); return; }
    const adj = Math.abs(Math.floor(selected / 5) - Math.floor(idx / 5)) + Math.abs((selected % 5) - (idx % 5)) === 1;
    if (!adj) { setSelected(idx); return; }

    const next = [...board];
    [next[selected], next[idx]] = [next[idx], next[selected]];
    const m = findMatches(next);
    if (m.size > 0) {
      soundEngine.playBubblePop();
      m.forEach((mi) => { next[mi] = candyTypes[Math.floor(Math.random() * candyTypes.length)]; });
      setBoard(next);
      setSelected(null);
      const ns = score + 1;
      setScore(ns);
      if (ns >= 5) soundEngine.playVictory();
    } else {
      soundEngine.playQuizWrong();
      setSelected(null);
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-xs mx-auto mb-3">
        <span className="text-xs font-bold text-[#4B2E59]">Buat 5 kombinasi 3 sejajar!</span>
        <span className="font-bold text-purple-700">{Math.min(5, score)} / 5</span>
      </div>
      <div
        className={`grid grid-cols-5 gap-2 max-w-[300px] mx-auto p-3 rounded-3xl border-4 ${
          variant === 'choco' ? 'bg-amber-50 border-amber-300' : 'bg-indigo-950 border-indigo-400'
        }`}
      >
        {board.map((it, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => tap(idx)}
            className={`aspect-square rounded-2xl bg-white border-2 flex items-center justify-center cursor-pointer ${
              selected === idx ? 'border-pink-500 ring-4 ring-pink-200 scale-105' : 'border-slate-200'
            }`}
          >
            <MagicItemSvg type={it} className="w-9 h-9" />
          </button>
        ))}
      </div>
      {!won ? (
        <button
          type="button"
          onClick={() => { setSelected(null); setBoard(makeBoard()); }}
          className="mt-3 px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Acak Ulang Papan
        </button>
      ) : (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-bold shadow-md cursor-pointer"
          >
            Hebat! Ambil Hadiah +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// D. Themed Swap Puzzle (castle / friends)
export const ThemedSwapPuzzleGame: React.FC<
  MiniGameWinProps & { variant: 'castle' | 'friends' }
> = ({ variant, onWin }) => {
  const [tiles, setTiles] = useState([2, 0, 3, 1]);
  const [selected, setSelected] = useState<number | null>(null);
  const solved = tiles.every((v, i) => v === i);
  const petId: Exclude<PetId, 'none'> = variant === 'castle' ? 'mini_dragon' : 'yellow_duck';
  const labels = ['Kiri Atas', 'Kanan Atas', 'Kiri Bawah', 'Kanan Bawah'];

  const tap = (idx: number) => {
    if (solved) return;
    soundEngine.playClick();
    if (selected === null) { setSelected(idx); return; }
    const next = [...tiles];
    [next[selected], next[idx]] = [next[idx], next[selected]];
    setTiles(next);
    setSelected(null);
    if (next.every((v, i) => v === i)) soundEngine.playVictory();
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-4">
        Tukar 2 potongan agar urutan gambar 1 → 2 → 3 → 4 benar!
      </p>
      <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
        {tiles.map((pieceId, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => tap(idx)}
            className={`p-4 rounded-3xl border-4 flex flex-col items-center gap-2 cursor-pointer transition ${
              selected === idx ? 'border-[#FF5C9E] bg-pink-50 scale-105' : 'border-[#A7F3D0] bg-white'
            }`}
          >
            <span className="text-xs font-bold text-emerald-700">
              Potongan {pieceId + 1} · {labels[pieceId]}
            </span>
            <PetSvg petId={petId} className="w-16 h-16" />
          </button>
        ))}
      </div>
      {solved && (
        <div className="mt-5 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold shadow-md cursor-pointer"
          >
            Puzzle Selesai! Ambil +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// E. Themed Whack-a-Villain (donut / choco)
export const ThemedWhackGame: React.FC<
  MiniGameWinProps & { enemy: Extract<EnemyType, 'angry_donut' | 'choco_ball'> }
> = ({ enemy, onWin }) => {
  const [holes, setHoles] = useState<('empty' | 'enemy' | 'momo')[]>(Array(9).fill('empty'));
  const [hits, setHits] = useState(0);
  const won = hits >= 10;

  useEffect(() => {
    if (won) return;
    const t = window.setInterval(() => {
      const next: ('empty' | 'enemy' | 'momo')[] = Array(9).fill('empty');
      const i1 = Math.floor(Math.random() * 9);
      next[i1] = Math.random() < 0.78 ? 'enemy' : 'momo';
      next[(i1 + 4) % 9] = 'enemy';
      setHoles(next);
    }, 820);
    return () => clearInterval(t);
  }, [won]);

  const tap = (idx: number) => {
    if (won) return;
    if (holes[idx] === 'enemy') {
      soundEngine.playBubblePop();
      setHoles((p) => p.map((v, i) => (i === idx ? 'empty' : v)));
      setHits((h) => {
        const n = h + 1;
        if (n >= 10) soundEngine.playVictory();
        return n;
      });
    } else if (holes[idx] === 'momo') {
      soundEngine.playQuizWrong();
      setHoles((p) => p.map((v, i) => (i === idx ? 'empty' : v)));
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-xs mx-auto mb-3">
        <span className="text-xs font-bold text-[#4B2E59]">Ketuk 10 pengganggu, hindari Momo!</span>
        <span className="font-bold text-rose-600">{Math.min(10, hits)} / 10</span>
      </div>
      <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto bg-rose-50 p-4 rounded-3xl border-4 border-rose-200">
        {holes.map((c, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => tap(idx)}
            className="aspect-square rounded-2xl bg-white border-3 border-rose-200 flex items-center justify-center active:scale-95 cursor-pointer"
          >
            {c === 'enemy' && <EnemySvg enemy={enemy} className="w-14 h-14 animate-pop-in" />}
            {c === 'momo' && <MomoCharacterSvg mood="happy" className="w-14 h-14 animate-pop-in" />}
          </button>
        ))}
      </div>
      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-bold shadow-md cursor-pointer"
          >
            Selesai! Ambil +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// F. Speed Balloon Pop Clicker
export const SpeedBalloonGame: React.FC<MiniGameWinProps> = ({ onWin }) => {
  const [taps, setTaps] = useState(0);
  const won = taps >= 20;

  const hit = () => {
    if (won) return;
    soundEngine.playBubblePop();
    const n = taps + 1;
    setTaps(n);
    if (n >= 20) soundEngine.playVictory();
  };

  return (
    <div className="text-center py-4">
      <p className="text-sm font-bold text-[#4B2E59] mb-4">
        Ketuk balon permen raksasa secepat mungkin hingga meletus jadi koin emas! ({taps}/20)
      </p>
      <div className="w-64 h-4 bg-pink-100 rounded-full mx-auto mb-6 overflow-hidden border border-pink-300">
        <div
          className="h-full bg-gradient-to-r from-[#FF5C9E] to-[#FACC15] transition-all"
          style={{ width: `${Math.min(100, (taps / 20) * 100)}%` }}
        />
      </div>
      {!won ? (
        <button
          type="button"
          onClick={hit}
          style={{ transform: `scale(${1 + (taps % 4) * 0.05})` }}
          className="w-40 h-40 rounded-full bg-gradient-to-br from-[#FF7EB6] to-[#EC4899] border-4 border-[#4B2E59] text-white font-bold shadow-xl flex flex-col items-center justify-center mx-auto active:scale-90 transition cursor-pointer"
        >
          <MagicItemSvg type="pink_candy" className="w-16 h-16" />
          <span className="mt-1 text-sm">Ketuk Cepat!</span>
        </button>
      ) : (
        <div className="animate-pop-in">
          <div className="flex justify-center mb-3">
            <MomoCharacterSvg mood="laugh" className="w-24 h-24" />
          </div>
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-pink-600 text-white font-bold shadow-md cursor-pointer"
          >
            Meletus! Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// G. Dodge Cloud Sneeze Game (Canvas Action)
export const DodgeSneezeGame: React.FC<MiniGameWinProps> = ({ onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [timeLeft, setTimeLeft] = useState(14);
  const [hits, setHits] = useState(0);
  const won = timeLeft <= 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let momoX = 270;
    let rem = 14;
    let spawnT = 0;
    let finished = false;
    const keys: Record<string, boolean> = {};
    const puffs: { x: number; y: number; vy: number }[] = [];

    const onKeyDown = (e: KeyboardEvent) => { keys[e.key] = true; };
    const onKeyUp = (e: KeyboardEvent) => { keys[e.key] = false; };
    const onPtr = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      momoX = Math.max(30, Math.min(canvas.width - 30, ((e.clientX - r.left) / r.width) * canvas.width));
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointermove', onPtr);
    canvas.addEventListener('pointerdown', onPtr);

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!finished) {
        rem = Math.max(0, rem - dt);
        setTimeLeft(Math.ceil(rem));
        if (rem <= 0) {
          finished = true;
          soundEngine.playVictory();
        }
        if (keys['ArrowLeft'] || keys['a']) momoX -= 320 * dt;
        if (keys['ArrowRight'] || keys['d']) momoX += 320 * dt;
        momoX = Math.max(30, Math.min(canvas.width - 30, momoX));

        spawnT += dt;
        if (spawnT > 0.45) {
          spawnT = 0;
          puffs.push({ x: 25 + Math.random() * (canvas.width - 50), y: -15, vy: 155 + Math.random() * 90 });
        }

        for (let i = puffs.length - 1; i >= 0; i--) {
          puffs[i].y += puffs[i].vy * dt;
          if (Math.hypot(puffs[i].x - momoX, puffs[i].y - 255) < 28) {
            puffs.splice(i, 1);
            soundEngine.playBubblePop();
            setHits((h) => h + 1);
            rem = Math.min(14, rem + 1.5);
          } else if (puffs[i].y > canvas.height + 20) {
            puffs.splice(i, 1);
          }
        }
      }

      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#BAE6FD');
      grad.addColorStop(1, '#F5E8FF');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sleepy clouds top
      ctx.fillStyle = '#E0E7FF';
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 2.5;
      [110, 270, 430].forEach((cx) => {
        ctx.beginPath();
        ctx.arc(cx, 26, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      puffs.forEach((p) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#60A5FA';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Cute Momo circle avatar
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(momoX - 8, 226, 5, 13, -0.15, 0, Math.PI * 2);
      ctx.ellipse(momoX + 8, 226, 5, 13, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(momoX, 255, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointermove', onPtr);
      canvas.removeEventListener('pointerdown', onPtr);
    };
  }, []);

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-lg mx-auto mb-3">
        <span className="text-xs font-bold text-[#4B2E59]">
          Geser kiri/kanan agar tidak terkena bersin awan! (Kena: {hits})
        </span>
        <span className="text-lg font-bold text-sky-600 tabular-nums">{timeLeft} detik</span>
      </div>
      <canvas
        ref={canvasRef}
        width={540}
        height={295}
        className="w-full max-w-[540px] mx-auto rounded-3xl border-4 border-sky-200 touch-none"
      />
      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-sky-600 text-white font-bold shadow-md cursor-pointer"
          >
            Lincah Sekali! Ambil +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// H. Jump Hurdles Mini-Runner (Choco Ball Jumper)
export const JumpHurdlesGame: React.FC<MiniGameWinProps> = ({ onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cleared, setCleared] = useState(0);
  const jumpFnRef = useRef<() => void>(() => {});
  const won = cleared >= 8;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let momoY = 230;
    let momoVy = 0;
    let count = 0;
    let finished = false;
    let spawnT = 0.8;
    const balls: { x: number; passed: boolean }[] = [];

    const doJump = () => {
      if (momoY >= 228 && !finished) {
        momoVy = -510;
        soundEngine.playJump();
      }
    };
    jumpFnRef.current = doJump;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault();
        doJump();
      }
    };
    window.addEventListener('keydown', onKey);
    canvas.addEventListener('pointerdown', doJump);

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!finished) {
        momoVy += 1280 * dt;
        momoY += momoVy * dt;
        if (momoY > 230) {
          momoY = 230;
          momoVy = 0;
        }

        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = 1.15 + Math.random() * 0.55;
          balls.push({ x: 560, passed: false });
        }

        for (let i = balls.length - 1; i >= 0; i--) {
          const b = balls[i];
          b.x -= 240 * dt;
          if (Math.abs(b.x - 100) < 26 && momoY > 196) {
            soundEngine.playHurt();
            balls.splice(i, 1);
            continue;
          }
          if (!b.passed && b.x < 75) {
            b.passed = true;
            count += 1;
            setCleared(count);
            soundEngine.playCoin();
            if (count >= 8) {
              finished = true;
              soundEngine.playVictory();
            }
          }
          if (b.x < -30) balls.splice(i, 1);
        }
      }

      ctx.fillStyle = '#ECFDF5';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#6AD8B3';
      ctx.fillRect(0, 250, canvas.width, 50);

      // Momo
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(100, momoY, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(93, momoY - 26, 5, 11, 0, 0, Math.PI * 2);
      ctx.ellipse(107, momoY - 26, 5, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Choco balls
      balls.forEach((b) => {
        ctx.fillStyle = '#8B5A3C';
        ctx.beginPath();
        ctx.arc(b.x, 232, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKey);
      canvas.removeEventListener('pointerdown', doJump);
    };
  }, []);

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-lg mx-auto mb-3">
        <span className="text-xs font-bold text-[#4B2E59]">
          Ketuk layar atau tekan Spasi untuk melompati 8 Choco Ball!
        </span>
        <span className="font-bold text-emerald-700">{Math.min(8, cleared)} / 8</span>
      </div>
      <canvas
        ref={canvasRef}
        width={540}
        height={295}
        className="w-full max-w-[540px] mx-auto rounded-3xl border-4 border-emerald-200 cursor-pointer"
      />
      {!won ? (
        <button
          type="button"
          onClick={() => jumpFnRef.current()}
          className="mt-3 px-6 py-2.5 rounded-2xl bg-emerald-500 text-white font-bold text-sm cursor-pointer"
        >
          Lompat!
        </button>
      ) : (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold shadow-md cursor-pointer"
          >
            Lompatan Keren! Ambil +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// I. Creative Dessert Maker (Donut / Smoothie / Waffle / Cupcake)
export const CreativePastryGame: React.FC<
  MiniGameWinProps & { variant: 'donut' | 'smoothie' | 'waffle' | 'cupcake' }
> = ({ variant, onWin }) => {
  const [step1, setStep1] = useState<string | null>(null);
  const [step2, setStep2] = useState<string | null>(null);
  const [step3, setStep3] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const meta = {
    donut: {
      title: 'Hias Donat Warna-Warni',
      l1: '1. Pilih Glasir', o1: [{ n: 'Stroberi', c: '#FF7EB6' }, { n: 'Cokelat', c: '#92400E' }, { n: 'Matcha', c: '#4ADE80' }],
      l2: '2. Taburan Meses', o2: ['Pelangi', 'Bintang Emas', 'Kacang Renyah'],
      l3: '3. Hiasan Atas', o3: ['Stroberi Segar', 'Choco Chip', 'Krim Manis'],
    },
    smoothie: {
      title: 'Blender Jus Buah Segar',
      l1: '1. Buah Utama', o1: [{ n: 'Stroberi', c: '#FB7185' }, { n: 'Jeruk', c: '#FB923C' }, { n: 'Pisang', c: '#FDE047' }],
      l2: '2. Campuran Susu', o2: ['Susu Vanila', 'Yogurt Berry', 'Susu Madu'],
      l3: '3. Topping Gelas', o3: ['Es Krim Mini', 'Potongan Apel', 'Sedotan Bintang'],
    },
    waffle: {
      title: 'Koki Wafel Madu',
      l1: '1. Rasa Adonan', o1: [{ n: 'Madu Emas', c: '#FACC15' }, { n: 'Pandan', c: '#34D399' }, { n: 'Stroberi', c: '#F472B6' }],
      l2: '2. Sirup Manis', o2: ['Sirup Maple', 'Saus Cokelat', 'Karamel'],
      l3: '3. Pelengkap', o3: ['Scoop Vanila', 'Stroberi', 'Bintang Gula'],
    },
    cupcake: {
      title: 'Hias Cupcake Pesta',
      l1: '1. Warna Krim', o1: [{ n: 'Pink Pastel', c: '#F472B6' }, { n: 'Biru Awan', c: '#60A5FA' }, { n: 'Ungu Lavender', c: '#C084FC' }],
      l2: '2. Taburan Cantik', o2: ['Gula Mutiara', 'Cokelat Serut', 'Taburan Pelangi'],
      l3: '3. Hiasan Pesta', o3: ['Lilin Emas', 'Ceri Manis', 'Pita Permen'],
    },
  }[variant];

  const canServe = step1 && step2 && step3 && !done;

  return (
    <div className="text-center">
      <h3 className="text-lg font-bold text-[#3B2645] mb-3">{meta.title}</h3>
      <div className="max-w-md mx-auto bg-[#FFF9FB] border-3 border-pink-200 rounded-3xl p-5 mb-5 flex flex-col items-center">
        <div
          className="w-28 h-28 rounded-full border-4 border-[#4B2E59] flex items-center justify-center shadow-inner mb-2 transition-all"
          style={{ backgroundColor: step1 || '#F1F5F9' }}
        >
          <MomoCharacterSvg mood={done ? 'dance' : 'happy'} className="w-20 h-20" />
        </div>
        <p className="text-xs font-bold text-[#7C5C8A]">
          {step1 ? 'Rasa terpilih' : 'Pilih langkah 1'} · {step2 || '...'} · {step3 || '...'}
        </p>
      </div>

      {!done ? (
        <div className="space-y-4 max-w-lg mx-auto">
          <div>
            <p className="text-xs font-bold text-[#4B2E59] mb-1.5">{meta.l1}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {meta.o1.map((o) => (
                <button
                  key={o.n}
                  type="button"
                  onClick={() => { soundEngine.playClick(); setStep1(o.c); }}
                  style={{ backgroundColor: o.c }}
                  className={`px-4 py-2 rounded-2xl border-2 border-[#4B2E59] font-bold text-xs text-[#3B2645] cursor-pointer ${
                    step1 === o.c ? 'ring-4 ring-pink-300 scale-105' : ''
                  }`}
                >
                  {o.n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-[#4B2E59] mb-1.5">{meta.l2}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {meta.o2.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => { soundEngine.playClick(); setStep2(o); }}
                  className={`px-4 py-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                    step2 === o ? 'bg-amber-200 border-amber-500 text-amber-950' : 'bg-white border-pink-200 text-[#4B2E59]'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-[#4B2E59] mb-1.5">{meta.l3}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {meta.o3.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => { soundEngine.playClick(); setStep3(o); }}
                  className={`px-4 py-2 rounded-2xl border-2 font-bold text-xs cursor-pointer ${
                    step3 === o ? 'bg-purple-200 border-purple-500 text-purple-950' : 'bg-white border-pink-200 text-[#4B2E59]'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
          {canServe && (
            <button
              type="button"
              onClick={() => { soundEngine.playVictory(); setDone(true); }}
              className="px-6 py-3 rounded-2xl bg-[#FF5C9E] text-white font-bold shadow-md hover:bg-[#e84a8c] cursor-pointer"
            >
              Sajikan Kreasi Lezat!
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onWin(25)}
          className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold shadow-md cursor-pointer animate-pop-in"
        >
          Lezat Sekali! Ambil +25 Koin
        </button>
      )}
    </div>
  );
};

// J. Custom Maze Maps (choco / space)
export const CustomMazeGame: React.FC<
  MiniGameWinProps & { variant: 'choco' | 'space' }
> = ({ variant, onWin }) => {
  const initialMap =
    variant === 'choco'
      ? [
          [0, 0, 1, 2, 0, 0, 0],
          [1, 0, 1, 0, 1, 1, 0],
          [0, 0, 0, 0, 0, 2, 0],
          [0, 1, 1, 1, 1, 1, 0],
          [2, 0, 0, 2, 0, 0, 0],
          [1, 0, 1, 1, 0, 1, 1],
          [0, 0, 0, 0, 0, 2, 3],
        ]
      : [
          [0, 2, 0, 0, 1, 0, 0],
          [1, 1, 1, 0, 1, 0, 2],
          [0, 0, 0, 0, 0, 0, 1],
          [0, 1, 1, 1, 1, 0, 0],
          [0, 0, 2, 0, 1, 1, 0],
          [1, 1, 0, 0, 0, 2, 0],
          [0, 0, 0, 1, 1, 0, 3],
        ];

  const [grid, setGrid] = useState(initialMap);
  const [pos, setPos] = useState({ r: 0, c: 0 });
  const [won, setWon] = useState(false);

  const move = (dr: number, dc: number) => {
    if (won) return;
    const nr = pos.r + dr;
    const nc = pos.c + dc;
    if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7 || grid[nr][nc] === 1) {
      soundEngine.playClick();
      return;
    }
    setPos({ r: nr, c: nc });
    if (grid[nr][nc] === 2) {
      soundEngine.playCoin();
      setGrid((prev) => prev.map((row, r) => row.map((v, c) => (r === nr && c === nc ? 0 : v))));
    } else if (grid[nr][nc] === 3) {
      soundEngine.playVictory();
      setWon(true);
    }
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-3">
        Arahkan Momo menuju Bintang Pelangi di pojok kanan bawah!
      </p>
      <div
        className={`grid grid-cols-7 gap-1 max-w-[300px] mx-auto p-2.5 rounded-3xl border-4 mb-3 ${
          variant === 'choco' ? 'bg-amber-50 border-amber-300' : 'bg-indigo-950 border-indigo-400'
        }`}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isMomo = pos.r === r && pos.c === c;
            return (
              <div
                key={`${r}-${c}`}
                className={`aspect-square rounded-lg flex items-center justify-center ${
                  cell === 1
                    ? variant === 'choco'
                      ? 'bg-[#92400E]'
                      : 'bg-indigo-600'
                    : 'bg-white border border-slate-100'
                }`}
              >
                {isMomo ? (
                  <MomoCharacterSvg costume={variant === 'space' ? 'astronaut' : 'classic'} mood={won ? 'dance' : 'happy'} className="w-8 h-8" />
                ) : cell === 2 ? (
                  <CoinIconSvg className="w-5 h-5" />
                ) : cell === 3 ? (
                  <MagicItemSvg type="rainbow_star" className="w-6 h-6" />
                ) : null}
              </div>
            );
          })
        )}
      </div>
      {!won ? (
        <div className="inline-grid grid-cols-3 gap-1.5">
          <div />
          <button type="button" onClick={() => move(-1, 0)} aria-label="Atas" className="p-3 rounded-xl bg-sky-100 border-2 border-sky-300 cursor-pointer"><ArrowUp className="w-5 h-5" /></button>
          <div />
          <button type="button" onClick={() => move(0, -1)} aria-label="Kiri" className="p-3 rounded-xl bg-sky-100 border-2 border-sky-300 cursor-pointer"><ArrowLeft className="w-5 h-5" /></button>
          <button type="button" onClick={() => move(1, 0)} aria-label="Bawah" className="p-3 rounded-xl bg-sky-100 border-2 border-sky-300 cursor-pointer"><ArrowDown className="w-5 h-5" /></button>
          <button type="button" onClick={() => move(0, 1)} aria-label="Kanan" className="p-3 rounded-xl bg-sky-100 border-2 border-sky-300 cursor-pointer"><ArrowRight className="w-5 h-5" /></button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onWin(30)}
          className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold shadow-md cursor-pointer animate-pop-in"
        >
          Keluar Labirin! Ambil +30 Koin
        </button>
      )}
    </div>
  );
};

// K. Tic-Tac-Toe Momo vs Jelly Bob
export const TicTacMomoGame: React.FC<MiniGameWinProps> = ({ onWin }) => {
  const [board, setBoard] = useState<('M' | 'J' | null)[]>(Array(9).fill(null));

  const checkWinner = (b: ('M' | 'J' | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (const [a, c, d] of lines) {
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    }
    return b.every((x) => x !== null) ? 'DRAW' : null;
  };

  const winner = checkWinner(board);

  const play = (idx: number) => {
    if (board[idx] || winner) return;
    soundEngine.playClick();
    const next = [...board];
    next[idx] = 'M';
    const w1 = checkWinner(next);
    if (!w1) {
      const empties = next.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
      if (empties.length > 0) {
        const pick = empties[Math.floor(Math.random() * empties.length)];
        next[pick] = 'J';
      }
    }
    setBoard(next);
    if (checkWinner(next) === 'M') soundEngine.playVictory();
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-4">
        {winner === 'M'
          ? 'Hore! Momo Menang 3-Segaris!'
          : winner === 'J'
            ? 'Jelly Bob menang ronde ini—coba lagi ya!'
            : winner === 'DRAW'
              ? 'Seri! Yuk ulangi papan dan kalahkan Jelly Bob!'
              : 'Buat 3 wajah Momo berjajar (mendatar, tegak, atau miring)!'}
      </p>
      <div className="grid grid-cols-3 gap-2.5 max-w-[270px] mx-auto bg-teal-50 p-3.5 rounded-3xl border-4 border-teal-200 mb-4">
        {board.map((cell, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => play(idx)}
            className="aspect-square rounded-2xl bg-white border-2 border-teal-200 flex items-center justify-center cursor-pointer hover:bg-teal-50"
          >
            {cell === 'M' && <MomoCharacterSvg mood="happy" className="w-14 h-14 animate-pop-in" />}
            {cell === 'J' && <EnemySvg enemy="jelly_bob" className="w-14 h-14 animate-pop-in" />}
          </button>
        ))}
      </div>
      {winner === 'M' ? (
        <button
          type="button"
          onClick={() => onWin(30)}
          className="px-6 py-3 rounded-2xl bg-teal-600 text-white font-bold shadow-md cursor-pointer animate-pop-in"
        >
          Menang! Ambil Hadiah +30 Koin
        </button>
      ) : winner ? (
        <button
          type="button"
          onClick={() => setBoard(Array(9).fill(null))}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-teal-500 text-white font-bold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Main Lagi
        </button>
      ) : null}
    </div>
  );
};

// L. Odd One Out (Cari Gambar Berbeda)
export const OddOneOutGame: React.FC<MiniGameWinProps> = ({ onWin }) => {
  const rounds = [
    { main: 'apel', odd: 'stroberi', label: 'Stroberi' },
    { main: 'kelinci', odd: 'kucing', label: 'Kucing' },
    { main: 'bebek', odd: 'gajah', label: 'Gajah' },
    { main: 'jeruk', odd: 'pisang', label: 'Pisang' },
    { main: 'bintang', odd: 'lingkaran', label: 'Lingkaran' },
  ];
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState('Ketuk 1 gambar yang BERBEDA dari yang lain!');
  const won = round >= rounds.length;
  const cur = rounds[Math.min(round, rounds.length - 1)];

  const oddPos = useMemo(() => (round * 5 + 3) % 9, [round]);

  const tap = (idx: number) => {
    if (won) return;
    if (idx === oddPos) {
      soundEngine.playQuizCorrect();
      const nr = round + 1;
      setRound(nr);
      setMsg('Jeli sekali! Itu gambar yang berbeda!');
      if (nr >= rounds.length) soundEngine.playVictory();
    } else {
      soundEngine.playQuizWrong();
      setMsg('Bukan yang itu—perhatikan dengan teliti ya!');
    }
  };

  return (
    <div className="text-center">
      {!won ? (
        <>
          <p className="text-xs font-bold text-orange-700 mb-2">Ronde {round + 1} / 5</p>
          <p className="text-sm font-bold text-[#4B2E59] mb-4">{msg}</p>
          <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto bg-orange-50 p-4 rounded-3xl border-4 border-orange-200">
            {Array.from({ length: 9 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => tap(idx)}
                className="aspect-square rounded-2xl bg-white border-2 border-orange-200 flex items-center justify-center hover:scale-105 cursor-pointer"
              >
                <QuizIllustrationSvg
                  kind={idx === oddPos ? cur.odd : cur.main}
                  color={idx === oddPos ? '#FF7EB6' : '#60A5FA'}
                  className="w-12 h-12"
                />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <p className="text-lg font-bold text-orange-700 mb-3">Mata elang! Semua 5 ronde berhasil!</p>
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-orange-600 text-white font-bold shadow-md cursor-pointer"
          >
            Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// M. Count Candies Quick Challenge (Age-Scaled!)
export const CountCandiesGame: React.FC<MiniGameWinProps & { ageGroup: AgeGroupId }> = ({
  ageGroup,
  onWin,
}) => {
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState('Hitung permen di kotak lalu pilih jumlah yang tepat!');
  const won = round >= 4;

  const { items, targetCount, options } = useMemo(() => {
    const base = ageGroup === 'age_1_7' ? 3 + round : ageGroup === 'age_8_13' ? 7 + round * 2 : 12 + round * 3;
    const types: MagicItemType[] = ['pink_candy', 'blue_candy', 'yellow_candy', 'green_candy'];
    const arr = Array.from({ length: base }, (_, i) => types[(i + round) % types.length]);
    const opts = [base, base + 1, Math.max(1, base - 1), base + 2].sort((a, b) => (a + round) % 3 - (b + round) % 2);
    return { items: arr, targetCount: base, options: Array.from(new Set(opts)) };
  }, [ageGroup, round]);

  const pick = (val: number) => {
    if (won) return;
    if (val === targetCount) {
      soundEngine.playQuizCorrect();
      const nr = round + 1;
      setRound(nr);
      setMsg('Benar sekali!');
      if (nr >= 4) soundEngine.playVictory();
    } else {
      soundEngine.playQuizWrong();
      setMsg('Hitung pelan-pelan lagi ya!');
    }
  };

  return (
    <div className="text-center">
      {!won ? (
        <>
          <p className="text-xs font-bold text-pink-700 mb-2">Ronde {round + 1} / 4 · {msg}</p>
          <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto bg-pink-50 border-3 border-pink-200 rounded-3xl p-4 mb-4">
            {items.map((t, i) => (
              <MagicItemSvg key={i} type={t} className="w-10 h-10" />
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                className="px-6 py-3 rounded-2xl bg-white border-3 border-pink-300 text-lg font-bold text-[#3B2645] hover:bg-pink-100 cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-pink-600 text-white font-bold shadow-md cursor-pointer"
          >
            Penghitung Hebat! Ambil +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// N. Balance Scale Candy Math (Age-Scaled!)
export const BalanceScaleGame: React.FC<MiniGameWinProps & { ageGroup: AgeGroupId }> = ({
  ageGroup,
  onWin,
}) => {
  const [round, setRound] = useState(0);
  const won = round >= 4;

  const { leftTotal, rightPart, answer, options } = useMemo(() => {
    const lt = ageGroup === 'age_1_7' ? 6 + round * 2 : ageGroup === 'age_8_13' ? 24 + round * 7 : 64 + round * 19;
    const rp = ageGroup === 'age_1_7' ? 2 + round : ageGroup === 'age_8_13' ? 9 + round * 3 : 27 + round * 8;
    const ans = lt - rp;
    const opts = [ans, ans + 2, Math.max(1, ans - 3), ans + 5];
    return { leftTotal: lt, rightPart: rp, answer: ans, options: opts.sort((a, b) => (a % 5) - (b % 5)) };
  }, [ageGroup, round]);

  const choose = (val: number) => {
    if (won) return;
    if (val === answer) {
      soundEngine.playQuizCorrect();
      const nr = round + 1;
      setRound(nr);
      if (nr >= 4) soundEngine.playVictory();
    } else {
      soundEngine.playQuizWrong();
    }
  };

  return (
    <div className="text-center">
      {!won ? (
        <>
          <p className="text-xs font-bold text-blue-700 mb-3">Ronde {round + 1} / 4 · Seimbangkan Timbangan!</p>
          <div className="max-w-md mx-auto grid grid-cols-3 items-center gap-2 bg-sky-50 border-3 border-sky-200 rounded-3xl p-5 mb-5">
            <div className="bg-white rounded-2xl p-3 border-2 border-sky-200">
              <p className="text-xs font-bold text-sky-700">Sisi Kiri</p>
              <p className="text-2xl font-bold text-[#3B2645]">{leftTotal}</p>
            </div>
            <div className="text-2xl font-bold text-sky-600">=</div>
            <div className="bg-white rounded-2xl p-3 border-2 border-sky-200">
              <p className="text-xs font-bold text-sky-700">Sisi Kanan</p>
              <p className="text-xl font-bold text-[#3B2645]">{rightPart} + ?</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => choose(opt)}
                className="px-6 py-3 rounded-2xl bg-sky-100 border-2 border-sky-300 text-lg font-bold text-sky-950 hover:bg-sky-200 cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold shadow-md cursor-pointer"
          >
            Seimbang Sempurna! Ambil +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// O. Themed Word Quiz Builder (fruits / kingdom)
export const ThemedWordBuilderGame: React.FC<
  MiniGameWinProps & { variant: 'fruits' | 'kingdom' }
> = ({ variant, onWin }) => {
  const words = useMemo(
    () =>
      variant === 'fruits'
        ? [
            { word: 'PISANG', kind: 'pisang', clue: 'Buah kuning panjang yang manis' },
            { word: 'STROBERI', kind: 'stroberi', clue: 'Buah merah berbintik kuning' },
            { word: 'SEMANGKA', kind: 'semangka', clue: 'Buah hijau besar berair segar' },
          ]
        : [
            { word: 'BINTANG', kind: 'bintang', clue: 'Bersinar terang di angkasa permen' },
            { word: 'KELINCI', kind: 'kelinci', clue: 'Hewan putih bertelinga panjang' },
            { word: 'KUCING', kind: 'kucing', clue: 'Sahabat manis berbunyi meong' },
          ],
    [variant]
  );

  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const done = round >= words.length;
  const current = words[Math.min(round, words.length - 1)];
  const letters = useMemo(() => [...current.word.split('')].sort((a, b) => a.localeCompare(b)), [current]);

  const tap = (idx: number) => {
    if (done || picked.includes(idx)) return;
    soundEngine.playClick();
    const next = [...picked, idx];
    setPicked(next);
    if (next.length === letters.length) {
      const formed = next.map((i) => letters[i]).join('');
      if (formed === current.word) {
        soundEngine.playQuizCorrect();
        setTimeout(() => {
          setPicked([]);
          if (round + 1 >= words.length) soundEngine.playVictory();
          setRound((r) => r + 1);
        }, 450);
      } else {
        soundEngine.playQuizWrong();
        setTimeout(() => setPicked([]), 600);
      }
    }
  };

  return (
    <div className="text-center">
      {!done ? (
        <>
          <p className="text-xs font-bold text-purple-800 mb-2">
            Kata {round + 1}/3 · {current.clue}
          </p>
          <div className="flex justify-center mb-3">
            <QuizIllustrationSvg kind={current.kind} className="w-20 h-20" />
          </div>
          <div className="flex flex-wrap justify-center gap-1.5 mb-4">
            {Array.from({ length: current.word.length }).map((_, i) => (
              <div
                key={i}
                className="w-10 h-11 rounded-xl border-2 border-purple-300 bg-purple-50 flex items-center justify-center font-bold text-lg text-[#3B2645]"
              >
                {picked[i] !== undefined ? letters[picked[i]] : ''}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {letters.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                disabled={picked.includes(idx)}
                onClick={() => tap(idx)}
                className={`w-10 h-11 rounded-xl font-bold text-lg border-b-4 cursor-pointer ${
                  picked.includes(idx)
                    ? 'bg-slate-100 text-slate-300 border-slate-200'
                    : 'bg-purple-200 text-purple-950 border-purple-400 hover:bg-purple-300'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-bold shadow-md cursor-pointer"
          >
            Semua Kata Benar! Ambil +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// P. Mega Boss Quiz Duel (6 Rounds Age-Scaled!)
export const MegaBossQuizDuelGame: React.FC<MiniGameWinProps & { ageGroup: AgeGroupId }> = ({
  ageGroup,
  onWin,
}) => {
  const [hp, setHp] = useState(6);
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState('Kalahkan Mega King Marshmallow dengan 6 jawaban tepat!');
  const q = useMemo(() => generateQuizQuestion(ageGroup, round * 17 + 9), [ageGroup, round]);
  const won = hp <= 0;

  const ans = (val: string) => {
    if (won) return;
    if (val === q.correctAnswer) {
      soundEngine.playBubblePop();
      const nh = hp - 1;
      setHp(nh);
      setRound((r) => r + 1);
      setMsg(nh <= 0 ? 'Kemenangan Besar!' : `Serangan Tepat! Sisa ${nh} HP!`);
      if (nh <= 0) soundEngine.playVictory();
    } else {
      soundEngine.playQuizWrong();
      setMsg(`Petunjuk: ${q.hint}`);
    }
  };

  return (
    <div className="text-center">
      {!won ? (
        <>
          <div className="max-w-lg mx-auto bg-rose-50 border-3 border-rose-200 rounded-3xl p-4 mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <EnemySvg enemy="king_marshmallow" className="w-14 h-14" />
              <div className="text-left">
                <p className="text-sm font-bold text-rose-900">Mega King Marshmallow</p>
                <div className="w-36 h-3 bg-white rounded-full overflow-hidden border border-rose-300 mt-1">
                  <div className="h-full bg-rose-600 transition-all" style={{ width: `${(hp / 6) * 100}%` }} />
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-rose-700">{hp}/6 HP</span>
          </div>
          <div className="max-w-lg mx-auto bg-white border-2 border-pink-200 rounded-3xl p-4 mb-4">
            <p className="text-xs font-bold text-purple-700 mb-1">{q.tierTag}</p>
            <p className="text-base font-bold text-[#3B2645]">{q.prompt}</p>
            {q.codeBlock && (
              <pre className="mt-2 text-left text-xs font-mono bg-slate-900 text-emerald-300 p-3 rounded-xl overflow-x-auto">
                {q.codeBlock}
              </pre>
            )}
          </div>
          {q.options ? (
            <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto mb-3">
              {q.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => ans(o)}
                  className="py-3 px-4 rounded-2xl bg-rose-100 border-2 border-rose-300 font-bold text-rose-950 hover:bg-rose-200 cursor-pointer"
                >
                  {o}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => ans(q.correctAnswer)}
              className="py-3 px-6 rounded-2xl bg-rose-500 text-white font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Serang ({q.correctAnswer})
            </button>
          )}
          <p className="text-xs font-bold text-[#4B2E59] mt-2">{msg}</p>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(45)}
            className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-bold shadow-md cursor-pointer"
          >
            Juara Duel! Ambil Hadiah +45 Koin
          </button>
        </div>
      )}
    </div>
  );
};
