import { AgeGroupId, MagicItemType, QuizCategory } from '../types/game';

export interface QuizQuestion {
  category: QuizCategory;
  categoryLabel: string;
  tierTag: string;
  prompt: string;
  codeBlock?: string;
  visualKind?: string;
  visualColor?: string;
  options?: string[];
  optionVisuals?: { id: string; kind: string; color: string; label: string }[];
  correctAnswer: string;
  scrambleLetters?: string[];
  hint: string;
  explanation?: string;
  isImpossibleTier?: boolean;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeNumericOptions(answer: number, spread = 5): string[] {
  const set = new Set<number>([answer]);
  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard++;
    const offset = randInt(-spread, spread);
    const candidate = answer + (offset === 0 ? spread + 1 : offset);
    if (candidate >= 0 || answer < 0) {
      set.add(candidate);
    }
  }
  while (set.size < 4) {
    set.add(answer + set.size * 2 + 1);
  }
  return shuffle(Array.from(set)).map(String);
}

function generateEasyAge1to7(seedIndex: number): QuizQuestion {
  const cats: QuizCategory[] = [
    'penjumlahan',
    'pengurangan',
    'warna',
    'bentuk',
    'hewan',
    'buah',
    'susun_huruf',
    'cocok_gambar',
  ];
  const cat = cats[(seedIndex + randInt(0, cats.length - 1)) % cats.length];

  switch (cat) {
    case 'penjumlahan': {
      const a = randInt(1, 7);
      const b = randInt(1, 6);
      const ans = a + b;
      return {
        category: cat,
        categoryLabel: 'Penjumlahan Gampang',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: `Momo punya ${a} permen lalu diberi ${b} permen lagi. Berapa jumlahnya? (${a} + ${b})`,
        options: makeNumericOptions(ans, 4),
        correctAnswer: String(ans),
        hint: `Hitung dengan jari tanganmu: ${a} ditambah ${b} sama dengan ${ans}.`,
      };
    }
    case 'pengurangan': {
      const b = randInt(1, 5);
      const a = randInt(b + 1, 10);
      const ans = a - b;
      return {
        category: cat,
        categoryLabel: 'Pengurangan Gampang',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: `Ada ${a} kue manis, lalu dimakan ${b} kue. Berapa sisanya? (${a} - ${b})`,
        options: makeNumericOptions(ans, 4),
        correctAnswer: String(ans),
        hint: `Mulai dari angka ${a}, lalu hitung mundur ${b} langkah.`,
      };
    }
    case 'warna': {
      const colors = [
        { name: 'Merah Muda', hex: '#FF7EB6', hint: 'Warna lembut seperti pipi Momo.' },
        { name: 'Biru Langit', hex: '#60A5FA', hint: 'Warna seperti langit cerah.' },
        { name: 'Kuning Cerah', hex: '#FDE047', hint: 'Warna seperti pisang dan matahari.' },
        { name: 'Hijau Mint', hex: '#4ADE80', hint: 'Warna segar seperti daun.' },
      ];
      const target = colors[randInt(0, colors.length - 1)];
      return {
        category: cat,
        categoryLabel: 'Mengenal Warna',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: 'Apa nama warna lingkaran permen di bawah ini?',
        visualKind: 'lingkaran',
        visualColor: target.hex,
        options: shuffle(colors.map((c) => c.name)),
        correctAnswer: target.name,
        hint: target.hint,
      };
    }
    case 'bentuk': {
      const shapes = [
        { kind: 'lingkaran', name: 'Lingkaran', color: '#FF7EB6', hint: 'Bulat sempurna seperti roda.' },
        { kind: 'persegi', name: 'Persegi', color: '#60A5FA', hint: 'Memiliki 4 sisi sama panjang.' },
        { kind: 'segitiga', name: 'Segitiga', color: '#4ADE80', hint: 'Memiliki 3 sudut runcing.' },
        { kind: 'bintang', name: 'Bintang', color: '#FACC15', hint: 'Bersinar di langit malam.' },
      ];
      const target = shapes[randInt(0, shapes.length - 1)];
      return {
        category: cat,
        categoryLabel: 'Mengenal Bentuk',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: 'Apa nama bentuk gambar lucu ini?',
        visualKind: target.kind,
        visualColor: target.color,
        options: shuffle(shapes.map((s) => s.name)),
        correctAnswer: target.name,
        hint: target.hint,
      };
    }
    case 'hewan': {
      const animals = [
        { kind: 'kelinci', name: 'Kelinci', hint: 'Bertelinga panjang dan suka wortel.' },
        { kind: 'kucing', name: 'Kucing', hint: 'Berbunyi "meong" yang lucu.' },
        { kind: 'bebek', name: 'Bebek', hint: 'Berparuh kuning dan suka berenang.' },
        { kind: 'gajah', name: 'Gajah', hint: 'Berbadan besar dan berbelalai.' },
      ];
      const target = animals[randInt(0, animals.length - 1)];
      return {
        category: cat,
        categoryLabel: 'Tebak Nama Hewan',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: 'Siapakah nama hewan menggemaskan ini?',
        visualKind: target.kind,
        options: shuffle(animals.map((a) => a.name)),
        correctAnswer: target.name,
        hint: target.hint,
      };
    }
    case 'buah': {
      const fruits = [
        { kind: 'apel', name: 'Apel', hint: 'Buah merah manis yang renyah.' },
        { kind: 'pisang', name: 'Pisang', hint: 'Buah kuning melengkung.' },
        { kind: 'stroberi', name: 'Stroberi', hint: 'Buah merah kecil berbintik.' },
        { kind: 'jeruk', name: 'Jeruk', hint: 'Buah bulat berwarna oranye.' },
      ];
      const target = fruits[randInt(0, fruits.length - 1)];
      return {
        category: cat,
        categoryLabel: 'Mengenal Buah',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: 'Apa nama buah segar ini?',
        visualKind: target.kind,
        options: shuffle(fruits.map((f) => f.name)),
        correctAnswer: target.name,
        hint: target.hint,
      };
    }
    case 'susun_huruf': {
      const pool = [
        { word: 'APEL', kind: 'apel', hint: 'A - P - E - L' },
        { word: 'MOMO', kind: 'kelinci', hint: 'Nama kelinci putih kita!' },
        { word: 'KUE', kind: 'bintang', hint: 'K - U - E' },
      ];
      const pick = pool[randInt(0, pool.length - 1)];
      return {
        category: cat,
        categoryLabel: 'Menyusun Huruf',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: 'Susun huruf di bawah ini menjadi kata yang benar!',
        visualKind: pick.kind,
        visualColor: '#FACC15',
        correctAnswer: pick.word,
        scrambleLetters: shuffle(pick.word.split('')),
        hint: pick.hint,
      };
    }
    default: {
      const items = [
        { id: 'stroberi', kind: 'stroberi', color: '#FF5C8D', label: 'Stroberi' },
        { id: 'pisang', kind: 'pisang', color: '#FDE047', label: 'Pisang' },
        { id: 'apel', kind: 'apel', color: '#FB7185', label: 'Apel' },
        { id: 'bebek', kind: 'bebek', color: '#FACC15', label: 'Bebek' },
      ];
      const target = items[randInt(0, items.length - 1)];
      return {
        category: 'cocok_gambar',
        categoryLabel: 'Cocokkan Gambar',
        tierTag: 'Usia 1–7 Tahun · Gampang',
        prompt: 'Pilih gambar yang SAMA PERSIS dengan gambar contoh!',
        visualKind: target.kind,
        visualColor: target.color,
        optionVisuals: shuffle(items),
        correctAnswer: target.id,
        hint: `Cari gambar yang kembar dengan ${target.label}.`,
      };
    }
  }
}

function generateMediumAge8to13(seedIndex: number): QuizQuestion {
  const cats: QuizCategory[] = [
    'penjumlahan',
    'pengurangan',
    'perkalian',
    'pembagian',
    'susun_huruf',
    'bentuk',
    'hewan',
    'buah',
  ];
  const cat = cats[(seedIndex + randInt(0, cats.length - 1)) % cats.length];

  switch (cat) {
    case 'penjumlahan': {
      const a = randInt(18, 65);
      const b = randInt(14, 55);
      const c = randInt(5, 19);
      const ans = a + b + c;
      return {
        category: cat,
        categoryLabel: 'Penjumlahan Menantang',
        tierTag: 'Usia 8–13 Tahun · Menengah',
        prompt: `Hitung jumlah tiga angka ini: ${a} + ${b} + ${c} = ?`,
        options: makeNumericOptions(ans, 9),
        correctAnswer: String(ans),
        hint: `Jumlahkan ${a} + ${b} = ${a + b} dulu, lalu tambah ${c}.`,
      };
    }
    case 'pengurangan': {
      const a = randInt(55, 130);
      const b = randInt(18, 45);
      const ans = a - b;
      return {
        category: cat,
        categoryLabel: 'Pengurangan Menantang',
        tierTag: 'Usia 8–13 Tahun · Menengah',
        prompt: `Berapa hasil dari ${a} - ${b}?`,
        options: makeNumericOptions(ans, 8),
        correctAnswer: String(ans),
        hint: `Kurangkan satuannya dulu atau pecah ${b} menjadi puluhan + satuan.`,
      };
    }
    case 'perkalian': {
      const a = randInt(4, 12);
      const b = randInt(3, 11);
      const ans = a * b;
      return {
        category: cat,
        categoryLabel: 'Perkalian',
        tierTag: 'Usia 8–13 Tahun · Menengah',
        prompt: `Berapa hasil dari ${a} × ${b}?`,
        options: makeNumericOptions(ans, 10),
        correctAnswer: String(ans),
        hint: `${a} × ${b} sama seperti ${a} dijumlahkan sebanyak ${b} kali.`,
      };
    }
    case 'pembagian': {
      const d = randInt(3, 9);
      const q = randInt(4, 12);
      const n = d * q;
      return {
        category: cat,
        categoryLabel: 'Pembagian',
        tierTag: 'Usia 8–13 Tahun · Menengah',
        prompt: `Jika ${n} permen dibagikan rata ke ${d} kotak, tiap kotak berisi berapa permen? (${n} : ${d})`,
        options: makeNumericOptions(q, 5),
        correctAnswer: String(q),
        hint: `Cari angka yang jika dikali ${d} hasilnya ${n}.`,
      };
    }
    case 'susun_huruf': {
      const pool = [
        { word: 'KELINCI', kind: 'kelinci', hint: 'Hewan lucu bertelinga panjang.' },
        { word: 'STROBERI', kind: 'stroberi', hint: 'Buah merah berbintik kuning.' },
        { word: 'SEMANGKA', kind: 'semangka', hint: 'Buah hijau besar berair merah.' },
        { word: 'PERMEN', kind: 'hati', hint: 'Camilan manis di dunia Momo.' },
      ];
      const pick = pool[randInt(0, pool.length - 1)];
      return {
        category: cat,
        categoryLabel: 'Susun Kata',
        tierTag: 'Usia 8–13 Tahun · Menengah',
        prompt: 'Susun huruf acak ini menjadi kata yang tepat!',
        visualKind: pick.kind,
        visualColor: '#FF7EB6',
        correctAnswer: pick.word,
        scrambleLetters: shuffle(pick.word.split('')),
        hint: pick.hint,
      };
    }
    default: {
      // Pattern / geometry mix
      const start = randInt(2, 7);
      const step = randInt(3, 6);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const ans = start + step * 4;
      return {
        category: 'bentuk',
        categoryLabel: 'Pola Angka',
        tierTag: 'Usia 8–13 Tahun · Menengah',
        prompt: `Lanjutkan pola bilangan berikut: ${seq.join(', ')}, ...`,
        options: makeNumericOptions(ans, 6),
        correctAnswer: String(ans),
        hint: `Setiap langkah bertambah +${step}.`,
      };
    }
  }
}

function generateBrutalAge14Plus(seedIndex: number): QuizQuestion {
  const mode = (seedIndex + randInt(0, 8)) % 9;

  // 1-3: COC (Clash of Champions) style
  if (mode === 0) {
    // Procedural COC 3-variable system (Cryptarithm / Sum pairs)
    const A = randInt(4, 14);
    const B = randInt(5, 15);
    const C = randInt(6, 16);
    const ab = A + B;
    const bc = B + C;
    const ac = A + C;
    const ans = A * B + C;
    return {
      category: 'coc_logika',
      categoryLabel: 'COC · Aljabar & Logika Cepat',
      tierTag: 'Usia 14+ · Brutal COC',
      prompt: `Tantangan Clash of Champions: Diketahui A + B = ${ab}, B + C = ${bc}, dan A + C = ${ac}. Berapakah nilai (A × B) + C?`,
      options: makeNumericOptions(ans, 14),
      correctAnswer: String(ans),
      hint: `Jumlahkan ketiga persamaan: 2(A+B+C) = ${ab + bc + ac}, sehingga A+B+C = ${(ab + bc + ac) / 2}.`,
      explanation: `A = ${A}, B = ${B}, C = ${C}. Maka (${A} × ${B}) + ${C} = ${ans}.`,
      isImpossibleTier: true,
    };
  }

  if (mode === 1) {
    // COC Number Sequence (Deret bertingkat)
    const a0 = randInt(2, 6);
    const d1 = randInt(3, 5);
    const s1 = a0;
    const s2 = s1 + d1;
    const s3 = s2 + (d1 * 2);
    const s4 = s3 + (d1 * 4);
    const ans = s4 + (d1 * 8);
    return {
      category: 'coc_logika',
      categoryLabel: 'COC · Deret Memori Cepat',
      tierTag: 'Usia 14+ · Brutal COC',
      prompt: `Tentukan suku selanjutnya dari deret COC berikut: ${s1}, ${s2}, ${s3}, ${s4}, ...`,
      options: makeNumericOptions(ans, 16),
      correctAnswer: String(ans),
      hint: `Perhatikan selisih antar suku: +${d1}, +${d1 * 2}, +${d1 * 4}, ... (selisih selalu dikali 2!).`,
      explanation: `Selisih berikutnya adalah ${d1 * 8}, jadi ${s4} + ${d1 * 8} = ${ans}.`,
      isImpossibleTier: true,
    };
  }

  if (mode === 2) {
    // COC Combinatorics
    const n = randInt(5, 7);
    // Circular arrangement of n items where 2 specific items must be adjacent: (n-2)! * 2
    const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
    const ans = fact(n - 2) * 2;
    return {
      category: 'coc_logika',
      categoryLabel: 'COC · Kombinatorika',
      tierTag: 'Usia 14+ · Brutal COC',
      prompt: `Ada ${n} permen berbeda rasa disusun melingkar. Jika Stroberi dan Cokelat HARUS selalu bersebelahan, ada berapa cara menyusunnya?`,
      options: makeNumericOptions(ans, 24),
      correctAnswer: String(ans),
      hint: `Anggap Stroberi & Cokelat sebagai 1 ikatan, jadi ada ${n - 1} objek melingkar: (${n - 1} - 1)! × 2!`,
      explanation: `Permutasi siklis = (${n - 2})! × 2! = ${fact(n - 2)} × 2 = ${ans} cara.`,
      isImpossibleTier: true,
    };
  }

  // 4-5: AoC (Advent of Code) style algorithmic & bitwise puzzles
  if (mode === 3) {
    const limit = randInt(5, 7);
    const init = randInt(1, 3);
    let x = init;
    for (let i = 1; i <= limit; i++) {
      if (i % 2 === 1) x = x * 2 + i;
      else x = x + i * 3;
    }
    return {
      category: 'aoc_algoritma',
      categoryLabel: 'AoC · Simulasi Loop Algoritma',
      tierTag: 'Usia 14+ · Advent of Code',
      prompt: `Lacak hasil akhir variabel x setelah kode berikut selesai dijalankan:`,
      codeBlock: `x = ${init}\nfor i in 1..${limit}:\n  if i % 2 == 1: x = x * 2 + i\n  else:          x = x + i * 3`,
      options: makeNumericOptions(x, 18),
      correctAnswer: String(x),
      hint: `Jalankan satu per satu dari i = 1 sampai i = ${limit}. Cek apakah i ganjil atau genap!`,
      explanation: `Dengan menelusuri tiap iterasi i = 1..${limit} dari x = ${init}, nilai akhir x adalah ${x}.`,
      isImpossibleTier: true,
    };
  }

  if (mode === 4) {
    const steps = randInt(35, 59);
    let pos = 0;
    for (let s = 1; s <= steps; s++) {
      if (s % 3 === 0) pos -= 4;
      else pos += 5;
    }
    return {
      category: 'aoc_algoritma',
      categoryLabel: 'AoC · Navigasi Grid & Modulo',
      tierTag: 'Usia 14+ · Advent of Code',
      prompt: `Puzzle AoC: Robot mulai di posisi 0. Pada langkah ke-s (mulai s=1), jika s habis dibagi 3 robot mundur -4, selain itu maju +5. Di posisi mana robot setelah ${steps} langkah?`,
      options: makeNumericOptions(pos, 15),
      correctAnswer: String(pos),
      hint: `Setiap siklus 3 langkah bernilai +5 + 5 - 4 = +6! Bagi ${steps} dengan 3 lalu hitung sisanya.`,
      explanation: `${Math.floor(steps / 3)} siklus penuh × 6 + sisa ${steps % 3} langkah = ${pos}.`,
      isImpossibleTier: true,
    };
  }

  if (mode === 5) {
    // AoC Binary / Bitwise XOR
    const a = randInt(9, 15);
    const b = randInt(5, 13);
    const ans = a ^ b;
    const binA = a.toString(2).padStart(4, '0');
    const binB = b.toString(2).padStart(4, '0');
    return {
      category: 'aoc_algoritma',
      categoryLabel: 'AoC · Operasi Bitwise Biner',
      tierTag: 'Usia 14+ · Advent of Code',
      prompt: `Hitung nilai DESIMAL dari operasi bitwise XOR berikut: ${binA}₂ XOR ${binB}₂`,
      options: makeNumericOptions(ans, 6),
      correctAnswer: String(ans),
      hint: `XOR bernilai 1 jika dua bit berbeda, dan 0 jika sama. Lalu ubah hasil biner 4-bit ke desimal (8, 4, 2, 1).`,
      explanation: `${binA}₂ (${a}) XOR ${binB}₂ (${b}) = ${ans.toString(2).padStart(4, '0')}₂ = ${ans}.`,
      isImpossibleTier: true,
    };
  }

  // 6-8: Soal Mustahil Dikerjakan (Brutal Impossible Tier)
  if (mode === 6) {
    const k = randInt(2, 5);
    const c = k * (k + 1); // so x^2 - x - c = 0 -> x = k + 1
    const ans = k + 1;
    return {
      category: 'soal_mustahil',
      categoryLabel: 'Soal Mustahil · Akar Tak Hingga',
      tierTag: 'Usia 14+ · Mustahil Dikerjakan',
      prompt: `Selesaikan persamaan tak hingga ini: x = √(${c} + √(${c} + √(${c} + ...))). Berapa nilai x positif?`,
      options: makeNumericOptions(ans, 4),
      correctAnswer: String(ans),
      hint: `Karena bersarang tak hingga, substitusikan kembali sehingga x = √(${c} + x), lalu kuadratkan kedua ruas!`,
      explanation: `x² = ${c} + x ⇒ x² - x - ${c} = 0 ⇒ (x - ${ans})(x + ${k}) = 0. Karena x > 0, maka x = ${ans}.`,
      isImpossibleTier: true,
    };
  }

  if (mode === 7) {
    // Brutal exponential log chain: a^x = b, b^y = c, c^z = a^n
    const n = randInt(3, 6);
    const base = randInt(2, 3);
    const targetVal = Math.pow(base, n);
    return {
      category: 'soal_mustahil',
      categoryLabel: 'Soal Mustahil · Rantai Eksponen',
      tierTag: 'Usia 14+ · Mustahil Dikerjakan',
      prompt: `Jika ${base}^a = 5, 5^b = 7, dan 7^c = ${targetVal}, berapakah nilai dari a × b × c?`,
      options: makeNumericOptions(n, 3),
      correctAnswer: String(n),
      hint: `Substitusikan berantai: (${base}^a)^b = 7, lalu ((${base}^a)^b)^c = ${targetVal}!`,
      explanation: `${base}^(a×b×c) = ${targetVal} = ${base}^${n}, sehingga a × b × c = ${n}.`,
      isImpossibleTier: true,
    };
  }

  // mode 8: Brutal Modular Last Digit / Inclusion-Exclusion
  const brutalSet = [
    {
      prompt:
        'Soal Mustahil: Berapa banyak bilangan bulat positif dari 1 sampai 1000 yang TIDAK habis dibagi 2, 3, maupun 5?',
      ans: '266',
      opts: ['266', '267', '300', '234'],
      hint: 'Gunakan Prinsip Inklusi-Eksklusi: 1000 - (⌊1000/2⌋ + ⌊1000/3⌋ + ⌊1000/5⌋ - ⌊1000/6⌋ - ⌊1000/10⌋ - ⌊1000/15⌋ + ⌊1000/30⌋).',
      exp: '1000 - (500 + 333 + 200 - 166 - 100 - 66 + 33) = 1000 - 734 = 266.',
    },
    {
      prompt:
        'Soal Mustahil: Berapakah digit satuan (angka terakhir) dari 7^2027 + 3^2027?',
      ans: '0',
      opts: ['0', '4', '6', '8'],
      hint: 'Cari pola digit satuan pangkat 7 (7,9,3,1) dan pangkat 3 (3,9,7,1) yang berulang setiap 4 pangkat. Hitung 2027 mod 4!',
      exp: '2027 mod 4 = 3. Digit satuan 7³ = 3 dan 3³ = 7. Maka 3 + 7 = 10 → digit satuannya 0!',
    },
    {
      prompt:
        'Paradoks Pulau Jujur-Bohong: Di pulau hanya ada Ksatria (selalu jujur) & Penipu (selalu bohong). A berkata: "Setidaknya satu dari kami berdua adalah Penipu." Apakah identitas A dan B?',
      ans: 'A Ksatria, B Penipu',
      opts: ['A Ksatria, B Penipu', 'A Penipu, B Ksatria', 'Keduanya Penipu', 'Keduanya Ksatria'],
      hint: 'Coba andaikan A itu Penipu—jika A berbohong berarti TIDAK ADA penipu di antara mereka, kontradiksi!',
      exp: 'Jika A Penipu, ucapannya salah sehingga keduanya Ksatria (kontradiksi). Jadi A harus Ksatria, ucapannya benar, maka B pasti Penipu!',
    },
  ];
  const pick = brutalSet[randInt(0, brutalSet.length - 1)];
  return {
    category: 'soal_mustahil',
    categoryLabel: 'Soal Mustahil · Level Dewa',
    tierTag: 'Usia 14+ · Mustahil Dikerjakan',
    prompt: pick.prompt,
    options: shuffle(pick.opts),
    correctAnswer: pick.ans,
    hint: pick.hint,
    explanation: pick.exp,
    isImpossibleTier: true,
  };
}

export function generateQuizQuestion(
  ageGroup: AgeGroupId,
  seedIndex = 0
): QuizQuestion {
  if (ageGroup === 'age_1_7') return generateEasyAge1to7(seedIndex);
  if (ageGroup === 'age_8_13') return generateMediumAge8to13(seedIndex);
  return generateBrutalAge14Plus(seedIndex);
}

export function pickMysteryReward(ageGroup: AgeGroupId): {
  coins: number;
  item: MagicItemType;
} {
  const items: MagicItemType[] = [
    'green_candy',
    'blue_candy',
    'yellow_candy',
    'pink_candy',
    'golden_carrot',
    'rainbow_star',
  ];
  const coins =
    ageGroup === 'age_14_plus'
      ? randInt(30, 45)
      : ageGroup === 'age_8_13'
        ? randInt(16, 24)
        : randInt(10, 16);
  return {
    coins,
    item:
      ageGroup === 'age_14_plus'
        ? 'rainbow_star'
        : items[randInt(0, items.length - 1)],
  };
}
