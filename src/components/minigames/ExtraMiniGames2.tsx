import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Music, Sparkles, Target } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { generateQuizQuestion } from '../../data/quizGenerator';
import { AgeGroupId, MagicItemType } from '../../types/game';
import { EnemySvg, MagicItemSvg, MomoCharacterSvg } from '../art/KawaiiArt';

// 15. Meriam Bintang Permen (Physics Angle & Power Shooter)
export const CandyCannonGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [angle, setAngle] = useState(42);
  const [power, setPower] = useState(72);
  const [hits, setHits] = useState(0);
  const [msg, setMsg] = useState('Atur sudut & tenaga, lalu tembakkan Bintang Permen ke target!');
  const shotRef = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const targetRef = useRef<{ x: number; y: number; dir: number }>({ x: 430, y: 140, dir: 1 });
  const hitsRef = useRef(0);
  const won = hits >= 4;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId = 0;

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;

      // Move target gently
      const t = targetRef.current;
      t.y += t.dir * 65 * dt;
      if (t.y < 60) t.dir = 1;
      if (t.y > 230) t.dir = -1;

      if (shotRef.current) {
        const s = shotRef.current;
        s.vy += 420 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const d = Math.hypot(s.x - t.x, s.y - t.y);
        if (d < 34) {
          soundEngine.playBubblePop();
          shotRef.current = null;
          hitsRef.current += 1;
          setHits(hitsRef.current);
          t.x = 300 + Math.random() * 190;
          setMsg(hitsRef.current >= 4 ? 'Tembakan sempurna! Semua target kena!' : 'Kena! Lanjutkan tembakan berikutnya!');
          if (hitsRef.current >= 4) soundEngine.playVictory();
        } else if (s.x > canvas.width + 20 || s.y > canvas.height + 20) {
          shotRef.current = null;
          setMsg('Hampir kena! Ubah sudut atau tenaganya sedikit ya!');
        }
      }

      // Draw
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#FEE2E2');
      grad.addColorStop(1, '#FFF1F2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Cannon base
      ctx.save();
      ctx.translate(58, 250);
      ctx.rotate((-angle * Math.PI) / 180);
      ctx.fillStyle = '#FB7185';
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(0, -14, 52, 28, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(58, 256, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Target candy bullseye
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(t.x, t.y, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(t.x, t.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(t.x, t.y, 7, 0, Math.PI * 2);
      ctx.fill();

      // Projectile
      if (shotRef.current) {
        const s = shotRef.current;
        ctx.fillStyle = '#FACC15';
        ctx.strokeStyle = '#4B2E59';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [angle]);

  const fire = () => {
    if (won || shotRef.current) return;
    soundEngine.playJump();
    const rad = (angle * Math.PI) / 180;
    const speed = power * 7.2;
    shotRef.current = {
      x: 58 + Math.cos(rad) * 48,
      y: 250 - Math.sin(rad) * 48,
      vx: Math.cos(rad) * speed,
      vy: -Math.sin(rad) * speed,
    };
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-lg mx-auto mb-3">
        <span className="text-xs font-bold text-rose-800">{msg}</span>
        <span className="inline-flex items-center gap-1 text-base font-bold text-rose-600 tabular-nums ml-2 shrink-0">
          <Target className="w-4 h-4" /> {Math.min(4, hits)}/4
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={540}
        height={290}
        className="w-full max-w-[540px] mx-auto rounded-3xl border-4 border-rose-200"
      />
      <div className="max-w-lg mx-auto mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <label className="text-xs font-bold text-[#4B2E59] bg-rose-50 p-2.5 rounded-2xl">
          Sudut: {angle}°
          <input
            type="range"
            min={15}
            max={75}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-rose-500 mt-1"
          />
        </label>
        <label className="text-xs font-bold text-[#4B2E59] bg-amber-50 p-2.5 rounded-2xl">
          Tenaga: {power}%
          <input
            type="range"
            min={40}
            max={100}
            value={power}
            onChange={(e) => setPower(Number(e.target.value))}
            className="w-full accent-amber-500 mt-1"
          />
        </label>
        <button
          type="button"
          disabled={won}
          onClick={fire}
          className="py-3.5 px-5 rounded-2xl bg-rose-500 text-white font-bold hover:bg-rose-600 active:scale-95 transition cursor-pointer"
        >
          Tembak Bintang!
        </button>
      </div>
      {won && (
        <div className="mt-4 animate-pop-in">
          <button
            type="button"
            onClick={() => onWin(35)}
            className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-bold shadow-md hover:bg-rose-700 cursor-pointer"
          >
            Luar Biasa! Ambil +35 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 16. Piano Kue Melodi
export const CandyPianoGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const keys = [
    { note: 'Do', freq: 523.25, color: '#FF7EB6' },
    { note: 'Re', freq: 587.33, color: '#FB923C' },
    { note: 'Mi', freq: 659.25, color: '#FACC15' },
    { note: 'Fa', freq: 698.46, color: '#4ADE80' },
    { note: 'Sol', freq: 783.99, color: '#60A5FA' },
    { note: 'La', freq: 880.0, color: '#A78BFA' },
  ];

  const songs = useMemo(
    () => [
      { title: 'Lagu Pagi Permen', pattern: [0, 1, 2, 0, 2, 4] },
      { title: 'Pelangi Manis', pattern: [4, 2, 1, 0, 2, 4, 5] },
    ],
    []
  );

  const [songIdx, setSongIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [activeKey, setActiveKey] = useState<number | null>(null);
  const won = songIdx >= songs.length;
  const curSong = songs[Math.min(songIdx, songs.length - 1)];
  const nextNoteIdx = curSong.pattern[step];

  const pressKey = (idx: number) => {
    if (won) return;
    setActiveKey(idx);
    window.setTimeout(() => setActiveKey(null), 180);
    soundEngine.playCombo(idx + 1);

    if (idx === nextNoteIdx) {
      const nextStep = step + 1;
      if (nextStep >= curSong.pattern.length) {
        soundEngine.playQuizCorrect();
        if (songIdx + 1 >= songs.length) soundEngine.playVictory();
        setSongIdx((s) => s + 1);
        setStep(0);
      } else {
        setStep(nextStep);
      }
    } else {
      soundEngine.playQuizWrong();
    }
  };

  return (
    <div className="text-center">
      {!won ? (
        <>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-purple-100 text-purple-900 text-xs font-bold mb-3">
            <Music className="w-4 h-4" />
            Lagu {songIdx + 1}/{songs.length}: {curSong.title}
          </div>
          <p className="text-sm font-bold text-[#4B2E59] mb-4">
            Tekan tuts kue yang menyala ({keys[nextNoteIdx].note})! Progres: {step}/{curSong.pattern.length}
          </p>
          <div className="flex justify-center gap-2 max-w-lg mx-auto">
            {keys.map((k, idx) => {
              const isTarget = idx === nextNoteIdx;
              return (
                <button
                  key={k.note}
                  type="button"
                  onClick={() => pressKey(idx)}
                  style={{ backgroundColor: k.color }}
                  className={`flex-1 h-40 rounded-b-3xl rounded-t-xl border-4 border-[#4B2E59] flex flex-col items-center justify-end pb-4 font-bold text-[#3B2645] transition cursor-pointer ${
                    activeKey === idx ? 'translate-y-1 brightness-110' : ''
                  } ${isTarget ? 'ring-4 ring-amber-300 animate-pulse' : 'opacity-80'}`}
                >
                  <span className="bg-white/85 px-2.5 py-0.5 rounded-lg text-sm">{k.note}</span>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <div className="flex justify-center mb-3">
            <MomoCharacterSvg mood="dance" className="w-24 h-24" />
          </div>
          <p className="text-lg font-bold text-purple-800 mb-3">
            Melodi yang sangat indah! Momo suka musikmu!
          </p>
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-bold shadow-md hover:bg-purple-700 cursor-pointer"
          >
            Ambil Hadiah +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 17. Pabrik Sortir Permen
export const CandySorterGame: React.FC<{ onWin: (coins: number) => void }> = ({ onWin }) => {
  const bins: { item: MagicItemType; label: string; bg: string }[] = [
    { item: 'pink_candy', label: 'Pink', bg: 'bg-pink-100 border-pink-400 text-pink-900' },
    { item: 'blue_candy', label: 'Biru', bg: 'bg-sky-100 border-sky-400 text-sky-900' },
    { item: 'yellow_candy', label: 'Kuning', bg: 'bg-amber-100 border-amber-400 text-amber-900' },
    { item: 'green_candy', label: 'Hijau', bg: 'bg-emerald-100 border-emerald-400 text-emerald-900' },
  ];

  const [queue, setQueue] = useState<MagicItemType[]>(() =>
    Array.from({ length: 12 }, () => bins[Math.floor(Math.random() * 4)].item)
  );
  const [sorted, setSorted] = useState(0);
  const [msg, setMsg] = useState('Masukkan permen di paling depan ke keranjang warna yang sama!');
  const won = sorted >= 12;

  const sortInto = (chosen: MagicItemType) => {
    if (won || queue.length === 0) return;
    if (queue[0] === chosen) {
      soundEngine.playCoin();
      setQueue((q) => q.slice(1));
      const next = sorted + 1;
      setSorted(next);
      setMsg('Tepat sekali!');
      if (next >= 12) soundEngine.playVictory();
    } else {
      soundEngine.playQuizWrong();
      setMsg('Ups, salah keranjang! Lihat warna permennya ya!');
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between max-w-md mx-auto mb-4">
        <span className="text-xs font-bold text-[#4B2E59]">{msg}</span>
        <span className="text-base font-bold text-sky-600 tabular-nums ml-2 shrink-0">
          {sorted}/12
        </span>
      </div>
      {!won ? (
        <>
          <div className="flex items-center justify-center gap-3 bg-[#F8FAFC] border-4 border-sky-200 rounded-3xl p-4 max-w-md mx-auto mb-5">
            {queue.slice(0, 4).map((it, i) => (
              <div
                key={i}
                className={`rounded-2xl p-2 ${
                  i === 0 ? 'bg-white border-3 border-sky-400 scale-110 shadow-sm' : 'opacity-50'
                }`}
              >
                <MagicItemSvg type={it} className="w-12 h-12" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
            {bins.map((b) => (
              <button
                key={b.item}
                type="button"
                onClick={() => sortInto(b.item)}
                className={`py-4 px-3 rounded-2xl border-3 font-bold flex flex-col items-center gap-2 hover:scale-105 active:scale-95 transition cursor-pointer ${b.bg}`}
              >
                <MagicItemSvg type={b.item} className="w-10 h-10" />
                <span>Keranjang {b.label}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <p className="text-lg font-bold text-sky-700 mb-3">
            Semua permen tersusun rapi! Pekerja pabrik terbaik!
          </p>
          <button
            type="button"
            onClick={() => onWin(30)}
            className="px-6 py-3 rounded-2xl bg-sky-600 text-white font-bold shadow-md hover:bg-sky-700 cursor-pointer"
          >
            Ambil Hadiah +30 Koin
          </button>
        </div>
      )}
    </div>
  );
};

// 18. Duel Kuis Raja Marshmallow (Age-Scaled Boss Duel!)
export const BossQuizDuelGame: React.FC<{
  ageGroup: AgeGroupId;
  onWin: (coins: number) => void;
}> = ({ ageGroup, onWin }) => {
  const [bossHp, setBossHp] = useState(5);
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState('Jawab tantangan dengan benar untuk menembakkan Sinar Bintang!');
  const question = useMemo(() => generateQuizQuestion(ageGroup, round * 11 + 5), [ageGroup, round]);
  const won = bossHp <= 0;

  const answer = (ans: string) => {
    if (won) return;
    if (ans === question.correctAnswer) {
      soundEngine.playBubblePop();
      const nextHp = bossHp - 1;
      setBossHp(nextHp);
      setRound((r) => r + 1);
      if (nextHp <= 0) {
        soundEngine.playVictory();
        setFeedback('King Marshmallow berubah menjadi awan gelembung pelangi!');
      } else {
        setFeedback(`Kena! King Marshmallow tersisa ${nextHp} HP!`);
      }
    } else {
      soundEngine.playQuizWrong();
      setFeedback(`Meleset! Petunjuk: ${question.hint}`);
    }
  };

  return (
    <div className="text-center">
      {!won ? (
        <>
          <div className="max-w-lg mx-auto flex items-center justify-between bg-rose-50 border-3 border-rose-200 rounded-3xl p-4 mb-4">
            <div className="flex items-center gap-3">
              <EnemySvg enemy="king_marshmallow" className="w-16 h-16" />
              <div className="text-left">
                <p className="text-sm font-bold text-rose-900">King Marshmallow</p>
                <div className="w-36 h-3.5 bg-white rounded-full border border-rose-300 overflow-hidden mt-1">
                  <div
                    className="h-full bg-rose-500 transition-all"
                    style={{ width: `${(bossHp / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
              <Flame className="w-4 h-4" /> HP {bossHp}/5
            </span>
          </div>

          <div className="max-w-lg mx-auto bg-white border-2 border-pink-200 rounded-3xl p-4 mb-4">
            <p className="text-xs font-bold text-purple-700 mb-1">{question.tierTag}</p>
            <p className="text-base font-bold text-[#3B2645]">{question.prompt}</p>
            {question.codeBlock && (
              <pre className="mt-2 text-left text-xs font-mono bg-slate-900 text-emerald-300 p-3 rounded-xl overflow-x-auto">
                {question.codeBlock}
              </pre>
            )}
          </div>

          {question.options ? (
            <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto mb-3">
              {question.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => answer(opt)}
                  className="py-3 px-4 rounded-2xl bg-pink-100 border-2 border-pink-300 font-bold text-pink-950 hover:bg-pink-200 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => answer(question.correctAnswer)}
              className="py-3 px-6 rounded-2xl bg-pink-500 text-white font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Serang ({question.correctAnswer})
            </button>
          )}
          <p className="text-xs font-bold text-[#4B2E59] mt-2">{feedback}</p>
        </>
      ) : (
        <div className="py-6 animate-pop-in">
          <div className="flex justify-center mb-3">
            <MomoCharacterSvg mood="dance" className="w-24 h-24" />
          </div>
          <p className="text-lg font-bold text-rose-700 mb-3">
            Menang Duel! King Marshmallow menyerah dengan senyum!
          </p>
          <button
            type="button"
            onClick={() => onWin(40)}
            className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-bold shadow-md hover:bg-rose-700 cursor-pointer"
          >
            Ambil Hadiah Besar +40 Koin
          </button>
        </div>
      )}
    </div>
  );
};
