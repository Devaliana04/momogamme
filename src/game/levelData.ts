import { EnemyType, MagicItemType } from '../types/game';

export interface PlatformDef {
  x: number;
  y: number;
  w: number;
  h: number;
  moving?: { dx?: number; dy?: number; speed?: number };
  slippery?: boolean;
  crumble?: boolean;
}

export interface EnemySpawn {
  type: EnemyType;
  x: number;
  y: number;
  patrolWidth?: number;
}

export interface ItemSpawn {
  type: MagicItemType;
  x: number;
  y: number;
}

export interface NpcSpawn {
  x: number;
  y: number;
  name: string;
  line: string;
}

export interface WindZoneDef {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LevelBlueprint {
  worldId: number;
  width: number;
  height: number;
  groundSegments: { x: number; w: number }[];
  platforms: PlatformDef[];
  bouncePads: { x: number; y: number }[];
  speedPads: { x: number; y: number }[];
  windZones: WindZoneDef[];
  coins: { x: number; y: number }[];
  secretGems: { x: number; y: number }[];
  mysteryBoxes: { x: number; y: number }[];
  magicItems: ItemSpawn[];
  enemies: EnemySpawn[];
  npcs: NpcSpawn[];
  checkpoints: { x: number; y: number }[];
  goal: { x: number; y: number };
  hints: string[];
}

interface WorldThemeRules {
  hasBoss: boolean;
  bossHp: number;
  slipperyRatio: number;
  crumbleEnabled: boolean;
  movingRatio: number;
  windCount: number;
  enemiesPool: EnemyType[];
  npcLines: { name: string; line: string }[];
  hints: string[];
}

const WORLD_RULES: Record<number, WorldThemeRules> = {
  1: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0,
    crumbleEnabled: false,
    movingRatio: 0.15,
    windCount: 1,
    enemiesPool: ['jelly_bob', 'jelly_bob'],
    npcLines: [
      { name: 'Peri Gula', line: 'Selamat datang Momo! Coba ambil Permata Pelangi di pijakan tinggi!' },
      { name: 'Koki Lolipop', line: 'Hebat! Terus ke kanan, ada kejutan koin di balik awan!' },
    ],
    hints: [
      'Dunia Permen kini jauh lebih panjang! Manfaatkan 2 Checkpoint di sepanjang jalur.',
      'Sentuh semua 5 Kotak Misterius dan kumpulkan 3 Permata Pelangi tersembunyi!',
      'Injak karpet panah kuning untuk berlari secepat kilat!',
    ],
  },
  2: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0,
    crumbleEnabled: true,
    movingRatio: 0.3,
    windCount: 1,
    enemiesPool: ['jelly_bob', 'choco_ball'],
    npcLines: [
      { name: 'Kapten Wafer', line: 'Hati-hati! Pijakan wafer yang retak akan jatuh sebentar setelah diinjak!' },
      { name: 'Koki Cokelat', line: 'Choco Ball suka menggelinding cepat—lompat tepat di atasnya!' },
    ],
    hints: [
      'Jembatan biskuit bergerak di atas Sungai Cokelat. Tunggu mendekat lalu lompat!',
      'Pijakan wafer rapuh bergoyang saat diinjak—segera lompat ke pijakan berikutnya.',
      'Ambil Permen Biru untuk terbang melewati sungai cokelat yang lebar!',
    ],
  },
  3: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0,
    crumbleEnabled: true,
    movingRatio: 0.25,
    windCount: 2,
    enemiesPool: ['jelly_bob', 'choco_ball', 'angry_donut'],
    npcLines: [
      { name: 'Peri Mint', line: 'Masuk ke kolom gelembung biru untuk terbang ke jalur langit penuh koin!' },
      { name: 'Koki Jelly', line: 'Angry Donut mengejar saat dekat, tapi mudah diinjak dari atas!' },
    ],
    hints: [
      'Gunakan Bantalan Jelly Pink dan Kolom Angin Gelembung untuk mencapai Permata Pelangi!',
      'Bintang Pelangi membuat Momo bisa menabrak musuh menjadi taburan bintang.',
      'Tekan E atau tombol Bintang untuk dorongan spesial saat melompat jauh!',
    ],
  },
  4: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0,
    crumbleEnabled: true,
    movingRatio: 0.35,
    windCount: 3,
    enemiesPool: ['sleepy_cloud', 'angry_donut', 'jelly_bob'],
    npcLines: [
      { name: 'Awan Ceria', line: 'Di Negeri di Atas Awan, arus angin pelangi bisa membawamu tinggi!' },
      { name: 'Peri Pelangi', line: 'Waspadai bersinan Sleepy Cloud dan kumpulkan Permata Awan!' },
    ],
    hints: [
      'Di Negeri di Atas Awan, manfaatkan Permen Biru dan kolom gelembung untuk melayang!',
      'Sleepy Cloud bersin gelembung kapas—hindari atau tekan E di dekatnya!',
      'Ada 2 Checkpoint di tengah langit awan agar petualanganmu selalu aman.',
    ],
  },
  5: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0.45,
    crumbleEnabled: true,
    movingRatio: 0.35,
    windCount: 2,
    enemiesPool: ['choco_ball', 'sleepy_cloud', 'angry_donut'],
    npcLines: [
      { name: 'Tukang Es Krim', line: 'Pijakan es krim agak licin! Siapkan arah lompatmu dengan tenang.' },
      { name: 'Penguin Manis', line: 'Karpet turbo akan membuatmu meluncur seru di atas es krim!' },
    ],
    hints: [
      'Platform biru muda adalah es krim licin—bersiaplah melompat sedikit lebih awal.',
      'Gunakan karpet kecepatan dan Bintang Pelangi di bagian akhir Pulau Es Krim!',
      'Jangan lupa pakai item dari Ransel (tombol 1-4) jika butuh bantuan mendadak!',
    ],
  },
  6: {
    hasBoss: true,
    bossHp: 3,
    slipperyRatio: 0.1,
    crumbleEnabled: true,
    movingRatio: 0.35,
    windCount: 2,
    enemiesPool: ['jelly_bob', 'angry_donut', 'sleepy_cloud'],
    npcLines: [
      { name: 'Pengawal Permen', line: 'Istana Kerajaan Permen di depan! King Marshmallow menunggu di ujung jalur.' },
      { name: 'Putri Gula', line: 'Lompat di atas kepala King Marshmallow 3 kali untuk membebaskan gerbang!' },
    ],
    hints: [
      'Perjalanan Kerajaan Permen memiliki 3 zona hingga Arena Raja Marshmallow!',
      'Gunakan bantalan jelly di samping arena untuk menginjak kepala King Marshmallow 3 kali!',
      'Saat King Marshmallow menjadi gelembung pelangi, gerbang kemenangan langsung terbuka!',
    ],
  },
  7: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0,
    crumbleEnabled: true,
    movingRatio: 0.45,
    windCount: 3,
    enemiesPool: ['sleepy_cloud', 'angry_donut', 'jelly_bob'],
    npcLines: [
      { name: 'Astronaut Kelinci', line: 'Selamat datang di Angkasa Permen! Kolom gravitasi gelembung siap mengangkatmu!' },
      { name: 'Peri Bintang', line: 'Asteroid bergerak ke atas dan ke samping—ambil Permata Galaksi!' },
    ],
    hints: [
      'Di Angkasa Permen, manfaatkan kolom gelembung gravitasi dan Permen Biru!',
      'Tekan E untuk lompatan bintang saat berpindah antar pulau asteroid.',
      'Kumpulkan koin sebanyak mungkin untuk membuka semua kostum & peliharaan!',
    ],
  },
  8: {
    hasBoss: true,
    bossHp: 4,
    slipperyRatio: 0.15,
    crumbleEnabled: true,
    movingRatio: 0.4,
    windCount: 2,
    enemiesPool: ['choco_ball', 'angry_donut', 'sleepy_cloud'],
    npcLines: [
      { name: 'Penjelajah Karamel', line: 'Hati-hati dengan pijakan biskuit karamel yang rapuh dan Choco Ball cepat!' },
      { name: 'Koki Biskuit', line: 'King Marshmallow datang lagi dengan tenaga lebih kuat! Semangat Momo!' },
    ],
    hints: [
      'Dunia 8 Puncak Biskuit Emas menantangmu menembus jembatan karamel panjang!',
      'King Marshmallow di Dunia 8 perlu diinjak 4 kali atau terkena Gelombang Bintang (E).',
      'Gunakan Perisai Pink dari toko jika ingin lebih aman saat duel boss!',
    ],
  },
  9: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0.2,
    crumbleEnabled: true,
    movingRatio: 0.4,
    windCount: 2,
    enemiesPool: ['angry_donut', 'choco_ball', 'jelly_bob'],
    npcLines: [
      { name: 'Kaktus Permen', line: 'Gurun Donat Karamel sangat luas! Gunakan karpet turbo untuk melesat!' },
      { name: 'Koki Donat', line: 'Banyak koin emas tersembunyi di atas menara donat!' },
    ],
    hints: [
      'Gurun Donat Karamel penuh jalur panjang dan karpet kecepatan turbo!',
      'Lompati Angry Donut sambil meluncur cepat dan raih 3 Permata Pelangi!',
      'Jangan lupa mampir ke Roda Harian untuk hadiah gratis setiap hari!',
    ],
  },
  10: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0.25,
    crumbleEnabled: true,
    movingRatio: 0.45,
    windCount: 4,
    enemiesPool: ['jelly_bob', 'sleepy_cloud', 'angry_donut'],
    npcLines: [
      { name: 'Putri Duyung Permen', line: 'Samudra Permen Karet dipenuhi arus gelembung naik—nikmati sensasi melayangnya!' },
      { name: 'Kepiting Manis', line: 'Cari permata tersembunyi di puncak karang permen karet!' },
    ],
    hints: [
      'Gunakan kolom gelembung laut untuk melayang melintasi jurang permen karet!',
      'Permen Biru dan kolom gelembung bekerja sama sangat baik di dunia ini.',
      'Selesaikan Kotak Misterius untuk mengisi ulang item ajaib dan koin!',
    ],
  },
  11: {
    hasBoss: false,
    bossHp: 0,
    slipperyRatio: 0.2,
    crumbleEnabled: true,
    movingRatio: 0.5,
    windCount: 3,
    enemiesPool: ['sleepy_cloud', 'choco_ball', 'angry_donut'],
    npcLines: [
      { name: 'Pendaki Lolipop', line: 'Puncak Lolipop sangat tinggi! Lift pelangi naik-turun akan membantumu.' },
      { name: 'Peri Angin', line: 'Ambil Bintang Pelangi di puncak gunung untuk menembus penjagaan!' },
    ],
    hints: [
      'Di Puncak Lolipop, perhatikan lift vertikal yang naik-turun sebelum melompat!',
      'Pijakan wafer rapuh di ketinggian akan muncul kembali beberapa detik setelah jatuh.',
      'Tinggal 1 dunia lagi menuju Istana Gula Kristal!',
    ],
  },
  12: {
    hasBoss: true,
    bossHp: 5,
    slipperyRatio: 0.25,
    crumbleEnabled: true,
    movingRatio: 0.5,
    windCount: 3,
    enemiesPool: ['jelly_bob', 'choco_ball', 'angry_donut', 'sleepy_cloud'],
    npcLines: [
      { name: 'Ratu Kristal', line: 'Inilah Istana Gula Kristal! Perjalanan panjang menuju pertarungan terakhir!' },
      { name: 'Penjaga Bintang', line: 'Mega King Marshmallow memiliki 5 nyawa—gunakan bantalan jelly dan tombol E!' },
    ],
    hints: [
      'Selamat datang di Dunia 12: Istana Gula Kristal (Grand Finale)!',
      'Mega King Marshmallow di ujung istana memiliki 5 langkah perlawanan.',
      'Aktifkan item Ransel (1-4) seperti Bintang Pelangi atau Perisai Pink untuk menang mudah!',
    ],
  },
};

export function getLevelBlueprint(worldId: number): LevelBlueprint {
  const H = 560;
  const rules = WORLD_RULES[worldId] || WORLD_RULES[1];

  // Construct 6 substantial ground islands spanning ~6600px–8000px total
  const islandSpecs: { gap: number; len: number; hasMovingBridge?: boolean }[] = [
    { gap: 0, len: 1020 },
    { gap: 220, len: 940, hasMovingBridge: true },
    { gap: 240, len: 980, hasMovingBridge: worldId >= 2 },
    { gap: 230, len: 960, hasMovingBridge: true },
    { gap: 240, len: 940, hasMovingBridge: worldId >= 3 },
    { gap: 240, len: rules.hasBoss ? 1240 : 1040, hasMovingBridge: true },
  ];

  const groundSegments: { x: number; w: number }[] = [];
  const platforms: PlatformDef[] = [];
  const bouncePads: { x: number; y: number }[] = [];
  const speedPads: { x: number; y: number }[] = [];
  const windZones: WindZoneDef[] = [];
  const coins: { x: number; y: number }[] = [];
  const secretGems: { x: number; y: number }[] = [];
  const mysteryBoxes: { x: number; y: number }[] = [];
  const magicItems: ItemSpawn[] = [];
  const enemies: EnemySpawn[] = [];
  const npcs: NpcSpawn[] = [];

  let cursor = 0;
  const segmentCenters: number[] = [];

  islandSpecs.forEach((spec, idx) => {
    // Bridge across gap from previous ground segment
    if (idx > 0) {
      const gapStart = cursor;
      const gapCenter = gapStart + spec.gap / 2;
      if (spec.hasMovingBridge) {
        platforms.push({
          x: gapCenter - 75,
          y: 410 - ((idx % 2) * 20),
          w: 150,
          h: 26,
          moving: { dx: 45, speed: 1.5 + worldId * 0.08 },
        });
      } else {
        platforms.push({
          x: gapCenter - 75,
          y: 415,
          w: 150,
          h: 26,
        });
      }
      coins.push({ x: gapCenter, y: 345 });
      cursor += spec.gap;
    }

    const segStart = cursor;
    const segLen = spec.len;
    groundSegments.push({ x: segStart, w: segLen });
    segmentCenters.push(segStart + segLen / 2);

    const isBossIsland = rules.hasBoss && idx === islandSpecs.length - 1;

    if (!isBossIsland) {
      // Multi-tier platforming route inside each island!
      const p1x = segStart + 180;
      const p2x = segStart + 440;
      const p3x = segStart + 690;

      const useSlippery1 = ((idx + worldId) % 5) / 5 < rules.slipperyRatio;
      const useCrumble2 = rules.crumbleEnabled && (idx + worldId) % 2 === 1;
      const useMoving3 = ((idx * 3 + worldId) % 10) / 10 < rules.movingRatio;

      platforms.push({
        x: p1x,
        y: 385,
        w: 155,
        h: 26,
        slippery: useSlippery1,
      });

      platforms.push({
        x: p2x,
        y: 305,
        w: 165,
        h: 26,
        crumble: useCrumble2,
      });

      platforms.push({
        x: p3x,
        y: 365,
        w: 150,
        h: 26,
        moving: useMoving3 ? { dy: 45, speed: 1.7 + worldId * 0.05 } : undefined,
      });

      // Bonus high sky platform on islands 1, 3, 4 for Secret Gems & Coins
      if (idx === 1 || idx === 3 || idx === 4) {
        const skyX = segStart + 430;
        platforms.push({
          x: skyX,
          y: 195,
          w: 170,
          h: 24,
        });
        secretGems.push({ x: skyX + 85, y: 152 });
        coins.push(
          { x: skyX + 35, y: 155 },
          { x: skyX + 135, y: 155 }
        );
      }

      // Coins along low & mid tiers
      coins.push(
        { x: segStart + 110, y: 440 },
        { x: p1x + 50, y: 340 },
        { x: p1x + 100, y: 340 },
        { x: p2x + 55, y: 260 },
        { x: p2x + 110, y: 260 },
        { x: p3x + 75, y: 315 },
        { x: segStart + segLen - 110, y: 440 }
      );

      // Bounce pads to reach high tier
      if (idx % 2 === 1 || idx === 4) {
        bouncePads.push({ x: segStart + 360, y: 472 });
      }

      // Speed pads
      if (idx === 0 || idx === 2 || idx === 4) {
        speedPads.push({ x: segStart + 580, y: 474 });
      }

      // Wind updraft zones
      if (idx > 0 && idx <= rules.windCount) {
        windZones.push({
          x: segStart + 390,
          y: 230,
          w: 74,
          h: 245,
        });
      }

      // 5 Mystery Boxes across islands 0..4
      if (idx < 5) {
        mysteryBoxes.push({
          x: idx % 2 === 0 ? p2x + 82 : p1x + 78,
          y: idx % 2 === 0 ? 245 : 325,
        });
      }

      // Magic items
      const itemRotation: MagicItemType[] = [
        'golden_carrot',
        'pink_candy',
        'blue_candy',
        'yellow_candy',
        'rainbow_star',
        'green_candy',
        'purple_candy',
      ];
      magicItems.push({
        type: itemRotation[(idx + worldId) % itemRotation.length],
        x: idx % 2 === 0 ? p3x + 75 : p2x + 82,
        y: idx % 2 === 0 ? 310 : 255,
      });

      // Enemies on each island (skip spawn safe zone at idx 0 start)
      const eType1 = rules.enemiesPool[idx % rules.enemiesPool.length];
      const eType2 = rules.enemiesPool[(idx + 1) % rules.enemiesPool.length];

      if (eType1 === 'sleepy_cloud') {
        enemies.push({ type: eType1, x: segStart + 520, y: 215, patrolWidth: 180 });
      } else {
        enemies.push({ type: eType1, x: segStart + (idx === 0 ? 580 : 420), y: 455, patrolWidth: 220 });
      }

      if (idx >= 1) {
        if (eType2 === 'sleepy_cloud') {
          enemies.push({ type: eType2, x: segStart + 760, y: 225, patrolWidth: 160 });
        } else {
          enemies.push({ type: eType2, x: segStart + 770, y: 455, patrolWidth: 210 });
        }
      }
    } else {
      // Final Boss Arena Island!
      platforms.push(
        { x: segStart + 160, y: 350, w: 160, h: 26 },
        { x: segStart + 740, y: 350, w: 160, h: 26 },
        { x: segStart + 450, y: 245, w: 160, h: 24 }
      );
      bouncePads.push(
        { x: segStart + 210, y: 472 },
        { x: segStart + 820, y: 472 }
      );
      coins.push(
        { x: segStart + 210, y: 305 },
        { x: segStart + 260, y: 305 },
        { x: segStart + 505, y: 200 },
        { x: segStart + 555, y: 200 },
        { x: segStart + 790, y: 305 },
        { x: segStart + 840, y: 305 }
      );
      magicItems.push(
        { type: 'pink_candy', x: segStart + 235, y: 305 },
        { type: 'rainbow_star', x: segStart + 530, y: 200 },
        { type: 'green_candy', x: segStart + 815, y: 305 }
      );
      enemies.push({
        type: 'king_marshmallow',
        x: segStart + 560,
        y: 425,
        patrolWidth: 420,
      });
    }

    cursor += segLen;
  });

  // Friendly NPCs on islands 0 and 3
  npcs.push(
    {
      x: groundSegments[0].x + 250,
      y: 452,
      name: rules.npcLines[0].name,
      line: rules.npcLines[0].line,
    },
    {
      x: groundSegments[3].x + 150,
      y: 452,
      name: rules.npcLines[1].name,
      line: rules.npcLines[1].line,
    }
  );

  // 2 Checkpoints at island 2 start (~33%) & island 4/5 start (~68%)
  const checkpoints = [
    { x: groundSegments[2].x + 110, y: 484 },
    { x: groundSegments[4].x + 110, y: 484 },
  ];

  const totalWidth = cursor;
  const lastSeg = groundSegments[groundSegments.length - 1];
  const goal = { x: lastSeg.x + lastSeg.w - 130, y: 484 };

  return {
    worldId,
    width: totalWidth,
    height: H,
    groundSegments,
    platforms,
    bouncePads,
    speedPads,
    windZones,
    coins,
    secretGems,
    mysteryBoxes,
    magicItems,
    enemies,
    npcs,
    checkpoints,
    goal,
    hints: rules.hints,
  };
}
