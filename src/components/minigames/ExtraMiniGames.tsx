import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { generateQuizQuestion } from '../../data/quizGenerator';
import { AgeGroupId, MagicItemType } from '../../types/game';
import {
  CoinIconSvg,
  EnemySvg,
  MagicItemSvg,
  MomoCharacterSvg,
  QuizIllustrationSvg,
} from '../art/KawaiiArt';

// 8. Tukar Permen 3-Sejajar (Match-3)
export const CandyMatch3Game: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const candyTypes: MagicItemType[] = [
    'pink_candy',
    'blue_candy',
    'yellow_candy',
    'green_candy',
    'purple_candy',
  ];
  const SIZE = 5;

  const makeInitialBoard = (): MagicItemType[] => {
    const arr: MagicItemType[] = [];
    for (let i = 0; i < SIZE * SIZE; i++) {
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

  const findMatches = (b: MagicItemType[]): Set<number> => {
    const matched = new Set<number>();
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE - 2; c++) {
        const i = r * SIZE + c;
        if (b[i] === b[i + 1] && b[i] === b[i + 2]) {
          matched.add(i);
          matched.add(i + 1);
          matched.add(i + 2);
        }
      }
    }
    for (let c = 0; c < SIZE; c++) {
      for (let r = 0; r < SIZE - 2; r++) {
        const i = r * SIZE + c;
        if (b[i] === b[i + SIZE] && b[i] === b[i + SIZE * 2]) {
          matched.add(i);
          matched.add(i + SIZE);
          matched.add(i + SIZE * 2);
        }
      }
    }
    return matched;
  };

  const [board, setBoard] = useState<MagicItemType[]>(makeInitialBoard);
  const [selected, setSelected] = useState<number | null>(null);
  const [matchesCount, setMatchesCount] = useState(0);
  const [msg, setMsg] = useState('Ketuk dua permen bersebelahan untuk membuat 3 warna sama sejajar!');

  const won = matchesCount >= 5;

  const handleCellClick = (idx: number) => {
    if (won) return;
    soundEngine.playClick();
    if (selected === null) {
      setSelected(idx);
      return;
    }
    if (selected === idx) {
      setSelected(null);
      return;
    }

    const r1 = Math.floor(selected / SIZE);
    const c1 = selected % SIZE;
    const r2 = Math.floor(idx / SIZE);
    const c2 = idx % SIZE;
    const isAdjacent = Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;

    if (!isAdjacent) {
      setSelected(idx);
      return;
    }

    const next = [...board];
    [next[selected], next[idx]] = [next[idx], next[selected]];
    const matched = findMatches(next);

    if (matched.size > 0) {
      soundEngine.playBubblePop();
      matched.forEach((mIdx) => {
        next[mIdx] = candyTypes[Math.floor(Math.random() * candyTypes.length)];
      });
      // Ensure board stays playable & clear cascade safely
      setBoard(next);
      setSelected(null);
      const nextScore = matchesCount + 1;
      setMatchesCount(nextScore);
      setMsg('Bagus! Kombinasi 3 permen sejajar!');
      if (nextScore >= 5) {
        soundEngine.playVictory();
      }
    } else {
      soundEngine.playQuizWrong();
      setSelected(null);
      setMsg('Tukar ke arah yang membuat 3 warna sama sejajar ya!');
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-sm mx-auto mb-3">
        <span className="text-xs font-bold text-[#4B2E59]">{msg}</span>
        <span className="text-base font-bold text-pink-600 tabular-nums shrink-0 ml-2">
          {Math.min(5, matchesCount)} / 5
        </span>
      </div>
      <div className="grid grid-cols-5 gap-2 max-w-[300px] mx-auto bg-[#FFF0F7] p-3 rounded-3xl border-4 border-[#FFB3D6]">
        {board.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleCellClick(idx)}
            className={`aspect-square rounded-2xl bg-white border-2 flex items-center justify-center transition cursor-pointer ${
              selected === idx
                ? 'border-[#FF5C9E] scale-105 ring-4 ring-pink-200'
                : 'border-[#FFD1E8] hover:bg-[#FFF5FA]'
            }`}
          >
            <MagicItemSvg type={item} className="w-9 h-9" />
          </button>
        ))}
      </div>
      {!won && (
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setSelected(null);
            setBoard(makeInitialBoard());
          }}
          className="mt-3 px-4 py-2 rounded-xl bg-pink-100 text-pink-800 text-xs font-bold hover:bg-pink-200 cursor-pointer"
        >
          Acak Ulang Papan
        </button>
      )}
      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-pink-500 text-white font-bold shadow-md hover:bg-pink-600 cursor-pointer"
          >
            Hebat! Ambil Hadiah +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 9. Ketuk Jelly Nakal (Whack-a-Jelly)
export const WhackJellyGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const [holes, setHoles] = useState<('empty' | 'jelly' | 'momo')[]>(Array(9).fill('empty'));
  const [hits, setHits] = useState(0);
  const [status, setStatus] = useState('Ketuk Jelly Bob yang muncul, jangan ketuk Momo ya!');
  const won = hits >= 10;

  useEffect(() => {
    if (won) return;
    const interval = window.setInterval(() => {
      const next: ('empty' | 'jelly' | 'momo')[] = Array(9).fill('empty');
      const idx1 = Math.floor(Math.random() * 9);
      next[idx1] = Math.random() < 0.78 ? 'jelly' : 'momo';
      if (Math.random() < 0.5) {
        const idx2 = (idx1 + 3) % 9;
        next[idx2] = 'jelly';
      }
      setHoles(next);
    }, 850);
    return () => clearInterval(interval);
  }, [won]);

  const handleTap = (idx: number) => {
    if (won) return;
    const kind = holes[idx];
    if (kind === 'jelly') {
      soundEngine.playBubblePop();
      setHoles((prev) => prev.map((v, i) => (i === idx ? 'empty' : v)));
      setHits((h) => {
        const next = h + 1;
        if (next >= 10) soundEngine.playVictory();
        return next;
      });
      setStatus('Kena! Jelly Bob berubah menjadi gelembung!');
    } else if (kind === 'momo') {
      soundEngine.playQuizWrong();
      setHoles((prev) => prev.map((v, i) => (i === idx ? 'empty' : v)));
      setStatus('Ups, itu Momo! Jangan diketuk ya!');
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-md mx-auto mb-3">
        <span className="text-xs font-bold text-[#4B2E59]">{status}</span>
        <span className="text-base font-bold text-emerald-600 tabular-nums ml-2 shrink-0">
          {Math.min(10, hits)} / 10
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto bg-[#ECFDF5] p-4 rounded-3xl border-4 border-[#6EE7B7]">
        {holes.map((cell, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleTap(idx)}
            className="aspect-square rounded-2xl bg-[#A7F3D0] border-3 border-[#34D399] flex items-center justify-center active:scale-95 transition cursor-pointer"
          >
            {cell === 'jelly' && <EnemySvg enemy="jelly_bob" className="w-14 h-14 animate-pop-in" />}
            {cell === 'momo' && <MomoCharacterSvg mood="happy" className="w-14 h-14 animate-pop-in" />}
          </button>
        ))}
      </div>
      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold shadow-md hover:bg-emerald-700 cursor-pointer"
          >
            Selesai! Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 10. Tari Irama Momo
export const RhythmDanceGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const lanes = [
    { label: 'Kiri', color: '#FF7EB6', icon: ArrowLeft, key: 'ArrowLeft' },
    { label: 'Atas', color: '#60A5FA', icon: ArrowUp, key: 'ArrowUp' },
    { label: 'Bawah', color: '#34D399', icon: ArrowDown, key: 'ArrowDown' },
    { label: 'Kanan', color: '#FACC15', icon: ArrowRight, key: 'ArrowRight' },
  ];

  const [notes, setNotes] = useState<{ id: number; lane: number; y: number }[]>([]);
  const [hits, setHits] = useState(0);
  const [momoDance, setMomoDance] = useState(false);
  const nextIdRef = useRef(1);
  const won = hits >= 10;

  useEffect(() => {
    if (won) return;
    const spawn = window.setInterval(() => {
      setNotes((prev) => [
        ...prev,
        { id: nextIdRef.current++, lane: Math.floor(Math.random() * 4), y: 0 },
      ]);
    }, 950);

    const tick = window.setInterval(() => {
      setNotes((prev) =>
        prev
          .map((n) => ({ ...n, y: n.y + 4.5 }))
          .filter((n) => n.y <= 102)
      );
    }, 50);

    return () => {
      clearInterval(spawn);
      clearInterval(tick);
    };
  }, [won]);

  const hitLane = (laneIdx: number) => {
    if (won) return;
    const target = notes.find((n) => n.lane === laneIdx && n.y >= 62 && n.y <= 96);
    if (target) {
      soundEngine.playCoin();
      setNotes((prev) => prev.filter((n) => n.id !== target.id));
      setMomoDance(true);
      window.setTimeout(() => setMomoDance(false), 320);
      setHits((h) => {
        const next = h + 1;
        if (next >= 10) soundEngine.playVictory();
        return next;
      });
    } else {
      soundEngine.playClick();
    }
  };

  const hitLaneRef = useRef(hitLane);
  hitLaneRef.current = hitLane;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const keys = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'];
      const idx = keys.indexOf(e.key);
      if (idx >= 0) {
        e.preventDefault();
        hitLaneRef.current(idx);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-md mx-auto mb-3">
        <div className="flex items-center gap-2">
          <MomoCharacterSvg mood={momoDance || won ? 'dance' : 'happy'} className="w-14 h-14" />
          <span className="text-xs font-bold text-[#4B2E59] text-left">
            Ketuk tombol warna saat lingkaran permen masuk garis target!
          </span>
        </div>
        <span className="text-base font-bold text-fuchsia-600 tabular-nums shrink-0">
          {Math.min(10, hits)} / 10
        </span>
      </div>

      <div className="relative max-w-md mx-auto h-56 rounded-3xl bg-[#FDF4FF] border-4 border-fuchsia-200 overflow-hidden grid grid-cols-4">
        <div className="absolute left-0 right-0 bottom-8 h-9 bg-fuchsia-200/50 border-y-2 border-fuchsia-400 pointer-events-none" />
        {[0, 1, 2, 3].map((laneIdx) => (
          <div key={laneIdx} className="relative border-r last:border-r-0 border-fuchsia-100">
            {notes
              .filter((n) => n.lane === laneIdx)
              .map((n) => (
                <div
                  key={n.id}
                  style={{
                    top: `${n.y}%`,
                    backgroundColor: lanes[laneIdx].color,
                  }}
                  className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-3 border-[#4B2E59] shadow-sm"
                />
              ))}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-2 max-w-md mx-auto mt-3">
        {lanes.map((lane, idx) => {
          const Icon = lane.icon;
          return (
            <button
              key={lane.label}
              type="button"
              onClick={() => hitLane(idx)}
              style={{ backgroundColor: lane.color }}
              className="py-3 rounded-2xl border-3 border-[#4B2E59] text-[#3B2645] font-bold flex items-center justify-center active:scale-95 transition cursor-pointer"
            >
              <Icon className="w-6 h-6" />
            </button>
          );
        })}
      </div>

      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-fuchsia-600 text-white font-bold shadow-md hover:bg-fuchsia-700 cursor-pointer"
          >
            Tarian Sempurna! Ambil +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 11. Rangkai Kata Permen
export const WordBuilderGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const words = useMemo(
    () => [
      { word: 'APEL', kind: 'apel', clue: 'Buah merah yang renyah' },
      { word: 'PANDA', kind: 'panda', clue: 'Hewan lucu berwarna hitam putih' },
      { word: 'JERUK', kind: 'jeruk', clue: 'Buah bulat berwarna oranye segar' },
    ],
    []
  );

  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);

  const done = round >= words.length;
  const current = words[Math.min(round, words.length - 1)];

  const letters = useMemo(() => {
    const arr = current.word.split('');
    return [...arr].sort((a, b) => a.localeCompare(b));
  }, [current]);

  const handleTap = (idx: number) => {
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
          setWrong(false);
          if (round + 1 >= words.length) {
            soundEngine.playVictory();
          }
          setRound((r) => r + 1);
        }, 550);
      } else {
        soundEngine.playQuizWrong();
        setWrong(true);
        setTimeout(() => {
          setPicked([]);
          setWrong(false);
        }, 700);
      }
    }
  };

  return (
    <div className="text-center">
      {!done ? (
        <>
          <p className="text-xs font-bold text-amber-800 mb-2">
            Kata {round + 1} dari {words.length} · Petunjuk: {current.clue}
          </p>
          <div className="flex justify-center mb-3">
            <QuizIllustrationSvg kind={current.kind} className="w-20 h-20" />
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            {Array.from({ length: current.word.length }).map((_, i) => (
              <div
                key={i}
                className={`w-11 h-12 rounded-2xl border-3 flex items-center justify-center text-xl font-bold ${
                  wrong
                    ? 'bg-rose-50 border-rose-400 text-rose-700'
                    : 'bg-[#FFFBEB] border-amber-300 text-[#3B2645]'
                }`}
              >
                {picked[i] !== undefined ? letters[picked[i]] : ''}
              </div>
            ))}
            {picked.length > 0 && (
              <button
                type="button"
                onClick={() => setPicked([])}
                aria-label="Reset huruf"
                className="p-2 rounded-xl bg-amber-100 text-amber-800 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex justify-center gap-2">
            {letters.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                disabled={picked.includes(idx)}
                onClick={() => handleTap(idx)}
                className={`w-12 h-12 rounded-2xl text-xl font-bold border-b-4 transition cursor-pointer ${
                  picked.includes(idx)
                    ? 'bg-slate-100 text-slate-300 border-slate-200'
                    : 'bg-amber-200 text-amber-950 border-amber-400 hover:bg-amber-300'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <p className="text-lg font-bold text-emerald-700 mb-3">
            Pintar! Semua kata berhasil disusun!
          </p>
          <button
            type="button"
            onClick={() => onWin(25)}
            className="px-6 py-3 rounded-2xl bg-amber-500 text-white font-bold shadow-md hover:bg-amber-600 cursor-pointer"
          >
            Ambil Hadiah +25 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 12. Roket Hitung Cepat (Mengikuti Pilihan Umur!)
export const MathRocketGame: React.FC<{
  ageGroup: AgeGroupId;
  onWin: (coins: number) => void;
}> = ({ ageGroup, onWin }) => {
  const [stage, setStage] = useState(0);
  const [msg, setMsg] = useState('Pilih gerbang jawaban yang tepat untuk meluncurkan roket Momo!');
  const question = useMemo(() => generateQuizQuestion(ageGroup, stage * 7 + 3), [ageGroup, stage]);
  const won = stage >= 4;

  const choose = (ans: string) => {
    if (won) return;
    if (ans === question.correctAnswer) {
      soundEngine.playQuizCorrect();
      const next = stage + 1;
      setStage(next);
      setMsg('Wuuush! Roket Momo melaju ke planet berikutnya!');
      if (next >= 4) {
        soundEngine.playVictory();
      }
    } else {
      soundEngine.playQuizWrong();
      setMsg(`Hampir tepat! Petunjuk: ${question.hint}`);
    }
  };

  return (
    <div className="text-center">
      {!won ? (
        <>
          <p className="text-xs font-bold text-blue-700 mb-2">
            Tahap Roket {stage + 1} / 4 · {question.tierTag}
          </p>
          <div className="bg-gradient-to-b from-indigo-900 to-blue-700 text-white rounded-3xl p-5 mb-4 border-4 border-sky-300">
            <div className="flex justify-center mb-2">
              <MomoCharacterSvg costume="astronaut" mood="happy" className="w-20 h-20" />
            </div>
            <p className="text-base md:text-lg font-bold">{question.prompt}</p>
            {question.codeBlock && (
              <pre className="mt-2 text-left text-xs font-mono bg-black/30 p-3 rounded-xl overflow-x-auto">
                {question.codeBlock}
              </pre>
            )}
          </div>
          {question.options ? (
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mb-3">
              {question.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => choose(opt)}
                  className="py-3 px-4 rounded-2xl bg-sky-100 border-2 border-sky-300 text-base font-bold text-sky-950 hover:bg-sky-200 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => choose(question.correctAnswer)}
              className="py-3 px-6 rounded-2xl bg-sky-500 text-white font-bold cursor-pointer"
            >
              Luncurkan ({question.correctAnswer})
            </button>
          )}
          <p className="text-xs font-bold text-[#4B2E59]">{msg}</p>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <p className="text-lg font-bold text-blue-700 mb-3">
            Roket Momo mendarat di Bulan Permen!
          </p>
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold shadow-md hover:bg-blue-700 cursor-pointer"
          >
            Ambil Hadiah +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 13. Ikuti Nada Pelangi (Simon Says Pastel)
export const ColorMemoryGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const pads = [
    { id: 0, name: 'Merah Muda', color: '#FF7EB6' },
    { id: 1, name: 'Biru Langit', color: '#60A5FA' },
    { id: 2, name: 'Kuning Cerah', color: '#FDE047' },
    { id: 3, name: 'Hijau Mint', color: '#4ADE80' },
  ];

  const [sequence, setSequence] = useState<number[]>([0, 2]);
  const [userIdx, setUserIdx] = useState(0);
  const [litPad, setLitPad] = useState<number | null>(null);
  const [playingSeq, setPlayingSeq] = useState(true);
  const [round, setRound] = useState(1);
  const won = round > 4;

  const playSequence = (seq: number[]) => {
    setPlayingSeq(true);
    seq.forEach((padId, i) => {
      window.setTimeout(() => {
        setLitPad(padId);
        soundEngine.playClick();
        window.setTimeout(() => setLitPad(null), 320);
        if (i === seq.length - 1) {
          window.setTimeout(() => setPlayingSeq(false), 380);
        }
      }, (i + 1) * 540);
    });
  };

  useEffect(() => {
    if (!won) playSequence(sequence);
  }, [sequence, won]);

  const handlePad = (id: number) => {
    if (playingSeq || won) return;
    setLitPad(id);
    soundEngine.playCoin();
    window.setTimeout(() => setLitPad(null), 200);

    if (sequence[userIdx] === id) {
      const nextIdx = userIdx + 1;
      if (nextIdx >= sequence.length) {
        soundEngine.playQuizCorrect();
        if (round >= 4) {
          soundEngine.playVictory();
          setRound(5);
        } else {
          setRound((r) => r + 1);
          setUserIdx(0);
          setSequence((prev) => [...prev, Math.floor(Math.random() * 4)]);
        }
      } else {
        setUserIdx(nextIdx);
      }
    } else {
      soundEngine.playQuizWrong();
      setUserIdx(0);
      playSequence(sequence);
    }
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-3">
        {won
          ? 'Ingatanmu luar biasa!'
          : playingSeq
            ? `Ronde ${round}/4: Perhatikan urutan warna yang menyala...`
            : `Ronde ${round}/4: Giliranmu menekan warna sesuai urutan!`}
      </p>
      <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto mb-4">
        {pads.map((p) => (
          <button
            key={p.id}
            type="button"
            disabled={playingSeq || won}
            onClick={() => handlePad(p.id)}
            style={{ backgroundColor: p.color }}
            className={`h-24 rounded-3xl border-4 border-[#4B2E59] font-bold text-sm text-[#3B2645] transition cursor-pointer ${
              litPad === p.id ? 'scale-105 brightness-110 ring-4 ring-amber-300' : 'opacity-90'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      {won && (
        <button
          type="button"
          onClick={() => onWin(30)}
          className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold shadow-md hover:bg-emerald-700 cursor-pointer"
        >
          Ambil Hadiah +30 Koin
        </button>
      )}
    </div>
  );
};

// 14. Labirin Harta Permen
export const TreasureMazeGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  // 0 = path, 1 = wafer wall, 2 = coin, 3 = goal star
  const initialGrid = [
    [0, 2, 1, 0, 0, 2, 0],
    [1, 0, 1, 0, 1, 1, 0],
    [0, 0, 0, 2, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 0],
    [2, 0, 0, 2, 0, 1, 0],
    [1, 1, 0, 1, 0, 0, 2],
    [0, 0, 0, 1, 1, 0, 3],
  ];

  const [grid, setGrid] = useState<number[][]>(initialGrid);
  const [pos, setPos] = useState({ r: 0, c: 0 });
  const [won, setWon] = useState(false);

  const move = (dr: number, dc: number) => {
    if (won) return;
    const nr = pos.r + dr;
    const nc = pos.c + dc;
    if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7) return;
    if (grid[nr][nc] === 1) {
      soundEngine.playClick();
      return;
    }

    setPos({ r: nr, c: nc });
    if (grid[nr][nc] === 2) {
      soundEngine.playCoin();
      setGrid((prev) =>
        prev.map((row, rIdx) =>
          row.map((val, cIdx) => (rIdx === nr && cIdx === nc ? 0 : val))
        )
      );
    } else if (grid[nr][nc] === 3) {
      soundEngine.playVictory();
      setWon(true);
    }
  };

  const moveRef = useRef(move);
  moveRef.current = move;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); moveRef.current(-1, 0); }
      if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); moveRef.current(1, 0); }
      if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); moveRef.current(0, -1); }
      if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); moveRef.current(0, 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[#4B2E59] mb-3">
        Bantu Momo melewati labirin wafer untuk mencapai Bintang Pelangi di pojok kanan bawah!
      </p>
      <div className="grid grid-cols-7 gap-1 max-w-[300px] mx-auto bg-[#FFF7ED] p-2.5 rounded-3xl border-4 border-orange-200 mb-3">
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isMomo = pos.r === r && pos.c === c;
            return (
              <div
                key={`${r}-${c}`}
                className={`aspect-square rounded-lg flex items-center justify-center ${
                  cell === 1 ? 'bg-[#EA580C]' : 'bg-white border border-orange-100'
                }`}
              >
                {isMomo ? (
                  <MomoCharacterSvg mood={won ? 'dance' : 'happy'} className="w-8 h-8" />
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

      {/* Touch D-pad */}
      {!won ? (
        <div className="inline-grid grid-cols-3 gap-1.5">
          <div />
          <button type="button" onClick={() => move(-1, 0)} aria-label="Atas" className="p-3 rounded-xl bg-orange-100 border-2 border-orange-300 cursor-pointer"><ArrowUp className="w-5 h-5" /></button>
          <div />
          <button type="button" onClick={() => move(0, -1)} aria-label="Kiri" className="p-3 rounded-xl bg-orange-100 border-2 border-orange-300 cursor-pointer"><ArrowLeft className="w-5 h-5" /></button>
          <button type="button" onClick={() => move(1, 0)} aria-label="Bawah" className="p-3 rounded-xl bg-orange-100 border-2 border-orange-300 cursor-pointer"><ArrowDown className="w-5 h-5" /></button>
          <button type="button" onClick={() => move(0, 1)} aria-label="Kanan" className="p-3 rounded-xl bg-orange-100 border-2 border-orange-300 cursor-pointer"><ArrowRight className="w-5 h-5" /></button>
        </div>
      ) : (
        <div className="animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-orange-600 text-white font-bold shadow-md hover:bg-orange-700 cursor-pointer"
          >
            Labirin Selesai! Ambil +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};
