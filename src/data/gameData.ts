import {
  AchievementDef,
  AgeGroupId,
  ConsumableId,
  CostumeItem,
  DifficultyId,
  MagicItemType,
  MiniGameId,
  PetItem,
  ShopItemDef,
  WorldConfig,
} from '../types/game';

export const ASSETS_IMAGES = {
  titleBg: '/src/assets/images/momo_candy_title_bg_1796400137596.jpg',
  mascotBadge: '/src/assets/images/momo_mascot_badge_1796400137276.jpg',
  kingdomBg: '/src/assets/images/candy_kingdom_castle_bg_1796400138588.jpg',
};

export function ageToGroup(age: number): AgeGroupId {
  if (age <= 7) return 'age_1_7';
  if (age <= 13) return 'age_8_13';
  return 'age_14_plus';
}

export function ageGroupToDifficulty(group: AgeGroupId): DifficultyId {
  if (group === 'age_1_7') return 'easy';
  if (group === 'age_8_13') return 'medium';
  return 'hard';
}

export const AGE_TIERS: {
  id: AgeGroupId;
  label: string;
  rangeText: string;
  badge: string;
  description: string;
  defaultAge: number;
  bg: string;
  btn: string;
}[] = [
  {
    id: 'age_1_7',
    label: 'Gampang Aja',
    rangeText: 'Usia 1 – 7 Tahun',
    badge: 'Ramah Pemula',
    description:
      'Soal mudah dan ceria: hitung angka kecil, mengenal warna, bentuk, buah, hewan, dan menyusun kata pendek.',
    defaultAge: 6,
    bg: 'bg-[#ECFDF5] border-[#6EE7B7]',
    btn: 'bg-[#10B981]',
  },
  {
    id: 'age_8_13',
    label: 'Mudah Tapi Sedikit Sulit',
    rangeText: 'Usia 8 – 13 Tahun',
    badge: 'Tantangan Cerdas',
    description:
      'Penjumlahan & pengurangan puluhan, perkalian, pembagian, pola angka dasar, dan menyusun kata menengah.',
    defaultAge: 10,
    bg: 'bg-[#EEF8FF] border-[#93C5FD]',
    btn: 'bg-[#3B82F6]',
  },
  {
    id: 'age_14_plus',
    label: 'Brutal (COC · AoC · Mustahil)',
    rangeText: 'Usia 14+ Tahun',
    badge: 'Mode Jenius & Ekstrem',
    description:
      'Soal brutal ala Clash of Champions (COC), Advent of Code (AoC), logika algoritmik, dan soal mustahil dikerjakan!',
    defaultAge: 16,
    bg: 'bg-[#FAF5FF] border-[#C084FC]',
    btn: 'bg-[#9333EA]',
  },
];

export const WORLDS: WorldConfig[] = [
  {
    id: 1,
    name: 'Candy Land',
    subtitle: 'Negeri Permen',
    description: 'Bukit permen warna-warni yang lembut, pohon lolipop, jembatan karamel, dan Jelly Bob.',
    skyTop: '#BDE7FF',
    skyBottom: '#FFE3F1',
    groundColor: '#FF9AC6',
    groundTrim: '#FFF6FB',
    accentColor: '#FF5C9E',
    cardBg: '#FFF0F7',
    enemies: ['jelly_bob'],
    gimmick: 'Petualangan panjang 3 zona dengan pijakan luas, karpet cepat, dan permata rahasia.',
  },
  {
    id: 2,
    name: 'Chocolate River',
    subtitle: 'Sungai Cokelat',
    description: 'Jembatan wafer renyah di atas sungai cokelat hangat dan Choco Ball yang menggelinding.',
    skyTop: '#FFE4C4',
    skyBottom: '#FFF6E8',
    groundColor: '#A96B49',
    groundTrim: '#F5D0A9',
    accentColor: '#9C522B',
    cardBg: '#FFF5EB',
    enemies: ['jelly_bob', 'choco_ball'],
    gimmick: 'Jembatan biskuit bergerak dan pijakan wafer rapuh di atas aliran cokelat.',
  },
  {
    id: 3,
    name: 'Jelly Forest',
    subtitle: 'Hutan Jelly',
    description: 'Hutan jelly kenyal yang memantul tinggi serta Angry Donut yang gesit mengejar.',
    skyTop: '#C9FCE8',
    skyBottom: '#E9FFF6',
    groundColor: '#6AD8B3',
    groundTrim: '#E1FFF4',
    accentColor: '#12A87B',
    cardBg: '#ECFDF7',
    enemies: ['jelly_bob', 'choco_ball', 'angry_donut'],
    gimmick: 'Bantalan jelly raksasa dan arus gelembung udara menuju jalur langit rahasia.',
  },
  {
    id: 4,
    name: 'Rainbow Sky',
    subtitle: 'Negeri di Atas Awan',
    description: 'Pulau awan lembut dan jembatan pelangi bersama Sleepy Cloud yang suka bersin.',
    skyTop: '#AEE4FF',
    skyBottom: '#F5E8FF',
    groundColor: '#FFFFFF',
    groundTrim: '#D3ECFF',
    accentColor: '#5B8DEF',
    cardBg: '#F0F8FF',
    enemies: ['sleepy_cloud', 'angry_donut'],
    gimmick: 'Pulau awan melayang panjang, arus angin pelangi, dan hujan koin bintang.',
  },
  {
    id: 5,
    name: 'Ice Cream Island',
    subtitle: 'Pulau Es Krim',
    description: 'Pulau es krim rasa stroberi dan vanila dengan lift es loli dan pijakan licin.',
    skyTop: '#D4F5FF',
    skyBottom: '#FFF0F9',
    groundColor: '#A8E6FF',
    groundTrim: '#FFFFFF',
    accentColor: '#1EA2D6',
    cardBg: '#EFFBFF',
    enemies: ['choco_ball', 'sleepy_cloud', 'angry_donut'],
    gimmick: 'Lapisan es krim licin, wafer rapuh, dan karpet seluncur berkecepatan tinggi.',
  },
  {
    id: 6,
    name: 'Candy Kingdom',
    subtitle: 'Kerajaan Permen',
    description: 'Istana kue megah tempat King Marshmallow menunggu tantangan Momo!',
    skyTop: '#E4CEFF',
    skyBottom: '#FFE0F2',
    groundColor: '#C59BFF',
    groundTrim: '#FFF4CC',
    accentColor: '#8B4CE6',
    cardBg: '#F6F0FF',
    enemies: ['jelly_bob', 'angry_donut', 'sleepy_cloud', 'king_marshmallow'],
    gimmick: 'Perjalanan menembus gerbang istana hingga duel seru melawan King Marshmallow!',
    hasBoss: true,
  },
  {
    id: 7,
    name: 'Sugar Space',
    subtitle: 'Angkasa Permen Bintang',
    description: 'Planet gulali melayang di galaksi pastel dengan lintasan bintang jatuh dan pijakan tinggi.',
    skyTop: '#312E81',
    skyBottom: '#C084FC',
    groundColor: '#A78BFA',
    groundTrim: '#FDE047',
    accentColor: '#7C3AED',
    cardBg: '#F3EEFF',
    enemies: ['sleepy_cloud', 'angry_donut', 'jelly_bob'],
    gimmick: 'Arus gelembung antariksa dan asteroid gulali bertingkat tinggi.',
  },
  {
    id: 8,
    name: 'Cookie Volcano',
    subtitle: 'Puncak Biskuit Emas',
    description: 'Gunung biskuit karamel penuh koin, rintangan cepat, dan duel ulang King Marshmallow!',
    skyTop: '#FED7AA',
    skyBottom: '#FFE4E6',
    groundColor: '#EA580C',
    groundTrim: '#FEF08A',
    accentColor: '#C2410C',
    cardBg: '#FFF3EB',
    enemies: ['choco_ball', 'angry_donut', 'sleepy_cloud', 'king_marshmallow'],
    gimmick: 'Tantangan berkecepatan tinggi di puncak biskuit karamel + Boss Arena!',
    hasBoss: true,
  },
  {
    id: 9,
    name: 'Donut Desert',
    subtitle: 'Gurun Donat Karamel',
    description: 'Bukit pasir gula merah lembut, oasis sirup maple, dan pasukan Angry Donut lincah.',
    skyTop: '#FDE68A',
    skyBottom: '#FFEDD5',
    groundColor: '#F59E0B',
    groundTrim: '#FEF3C7',
    accentColor: '#D97706',
    cardBg: '#FFFBEB',
    enemies: ['angry_donut', 'choco_ball', 'jelly_bob'],
    gimmick: 'Jalur gurun super panjang dengan pijakan donat rapuh dan karpet turbo!',
  },
  {
    id: 10,
    name: 'Bubblegum Ocean',
    subtitle: 'Samudra Permen Karet',
    description: 'Laguna biru pastel penuh gelembung terapung yang mengangkat Momo tinggi ke udara.',
    skyTop: '#99F6E4',
    skyBottom: '#E0F2FE',
    groundColor: '#2DD4BF',
    groundTrim: '#ECFEFF',
    accentColor: '#0D9488',
    cardBg: '#F0FDFA',
    enemies: ['jelly_bob', 'sleepy_cloud', 'angry_donut'],
    gimmick: 'Kolom arus gelembung raksasa dan jembatan karang permen karet.',
  },
  {
    id: 11,
    name: 'Lollipop Mountain',
    subtitle: 'Puncak Lolipop Pelangi',
    description: 'Pendakian menara lolipop menjulang tinggi dengan lift pelangi dan angin kencang.',
    skyTop: '#FBCFE8',
    skyBottom: '#DDD6FE',
    groundColor: '#EC4899',
    groundTrim: '#FDF2F8',
    accentColor: '#DB2777',
    cardBg: '#FDF2F8',
    enemies: ['sleepy_cloud', 'choco_ball', 'angry_donut'],
    gimmick: 'Jalur menanjak bertingkat-tingkat dengan platform vertikal & bantalan pantul.',
  },
  {
    id: 12,
    name: 'Crystal Sugar Palace',
    subtitle: 'Istana Gula Kristal',
    description: 'Istana kristal berkilau paling megah! Hadapi Mega King Marshmallow dalam duel penentuan!',
    skyTop: '#E0E7FF',
    skyBottom: '#FCE7F3',
    groundColor: '#818CF8',
    groundTrim: '#FEF08A',
    accentColor: '#4F46E5',
    cardBg: '#EEF2FF',
    enemies: ['jelly_bob', 'choco_ball', 'angry_donut', 'sleepy_cloud', 'king_marshmallow'],
    gimmick: 'Istana Grand Finale sepanjang 8.000+ piksel dengan Mega King Marshmallow (5 HP)!',
    hasBoss: true,
  },
];

export const COSTUMES: CostumeItem[] = [
  { id: 'classic', name: 'Momo Asli', description: 'Kelinci putih imut dengan tas wortel kesayangan.', price: 0, accent: '#FF7EB6' },
  { id: 'dinosaur', name: 'Dinosaurus', description: 'Hoodie dino hijau pastel dengan duri punggung imut.', price: 30, accent: '#4ADE80' },
  { id: 'astronaut', name: 'Astronaut', description: 'Helm kaca luar angkasa dan baju penjelajah bintang.', price: 45, accent: '#60A5FA' },
  { id: 'panda', name: 'Panda', description: 'Kostum panda hitam-putih hangat yang menggemaskan.', price: 40, accent: '#64748B' },
  { id: 'wizard', name: 'Penyihir Kecil', description: 'Topi bintang ungu dan jubah sihir penuh kelap-kelip.', price: 55, accent: '#A855F7' },
  { id: 'bee', name: 'Lebah', description: 'Garis madu kuning-cokelat dengan sayap mungil bening.', price: 35, accent: '#FACC15' },
  { id: 'unicorn', name: 'Unicorn', description: 'Tanduk pelangi berkilau dengan surai warna pastel.', price: 70, accent: '#EC4899' },
  { id: 'chef', name: 'Koki', description: 'Topi koki tinggi dan celemek manis pembuat kue.', price: 45, accent: '#FB923C' },
  { id: 'candy_king', name: 'Raja Permen', description: 'Mahkota emas berkilau dan jubah kerajaan permen.', price: 90, accent: '#F59E0B' },
  { id: 'cat', name: 'Kucing', description: 'Telinga kucing krem lucu dengan lonceng emas kecil.', price: 35, accent: '#F472B6' },
  { id: 'superhero', name: 'Superhero', description: 'Topeng pahlawan dan jubah merah muda pemberani.', price: 80, accent: '#EF4444' },
];

export const PETS: PetItem[] = [
  { id: 'kitty', name: 'Kucing Kecil', description: 'Anak kucing krem lembut yang lincah mengejar koin.', price: 30, bonusText: 'Menarik koin di dekat Momo', accent: '#FB923C' },
  { id: 'baby_panda', name: 'Anak Panda', description: 'Panda mungil pemakan bambu permen yang ramah.', price: 45, bonusText: 'Jangkauan magnet koin lebih luas', accent: '#475569' },
  { id: 'mini_dragon', name: 'Naga Mini', description: 'Naga pastel bersayap mungil yang menghembuskan bintang.', price: 60, bonusText: 'Terbang mengikuti & tarik koin cepat', accent: '#34D399' },
  { id: 'yellow_duck', name: 'Bebek Kuning', description: 'Bebek ceria bertopi bunga yang selalu tersenyum.', price: 35, bonusText: 'Mengumpulkan koin & bersorak lucu', accent: '#FBBF24' },
  { id: 'little_unicorn', name: 'Unicorn Kecil', description: 'Sahabat ajaib bertanduk emas dengan jejak pelangi.', price: 80, bonusText: 'Magnet koin super & aura ceria', accent: '#C084FC' },
  { id: 'hamster', name: 'Hamster', description: 'Hamster pipi gembul yang menyimpan koin manis.', price: 25, bonusText: 'Lincah membantu ambil koin', accent: '#F59E0B' },
];

export const SHOP_ITEMS: ShopItemDef[] = [
  {
    id: 'fly_pack',
    name: 'Sayap Permen Biru',
    description: 'Aktifkan kapan saja di dalam level untuk terbang melayang 9 detik!',
    price: 20,
    itemType: 'blue_candy',
    hotkey: '1',
  },
  {
    id: 'shield_pack',
    name: 'Perisai Gelembung Pink',
    description: 'Pasang pelindung gelembung ajaib yang menahan 1 benturan musuh.',
    price: 18,
    itemType: 'pink_candy',
    hotkey: '2',
  },
  {
    id: 'rainbow_pack',
    name: 'Bintang Pelangi Turbo',
    description: 'Pancarkan aura pelangi tak terkalahkan selama 8,5 detik!',
    price: 35,
    itemType: 'rainbow_star',
    hotkey: '3',
  },
  {
    id: 'heart_pack',
    name: 'Permen Hati Hijau',
    description: 'Tambahkan +1 nyawa ekstra langsung saat sedang bertualang!',
    price: 25,
    itemType: 'green_candy',
    hotkey: '4',
  },
];

export interface DailyMissionDef {
  id: string;
  title: string;
  target: number;
  rewardCoins: number;
  iconItem: MagicItemType;
}

export const DAILY_MISSIONS_DEF: DailyMissionDef[] = [
  {
    id: 'daily_coins',
    title: 'Kumpulkan 40 Koin Hari Ini',
    target: 40,
    rewardCoins: 30,
    iconItem: 'golden_carrot',
  },
  {
    id: 'daily_quizzes',
    title: 'Jawab 3 Kotak Misterius Hari Ini',
    target: 3,
    rewardCoins: 35,
    iconItem: 'blue_candy',
  },
  {
    id: 'daily_enemies',
    title: 'Kalahkan 6 Pengganggu Lucu',
    target: 6,
    rewardCoins: 30,
    iconItem: 'rainbow_star',
  },
];

export interface StickerDef {
  id: string;
  title: string;
  category: 'Karakter' | 'Pengganggu' | 'Item Ajaib' | 'Sahabat';
  fact: string;
  visualKind: 'momo' | 'enemy' | 'item' | 'pet';
  visualId: string;
}

export const STICKER_COLLECTION: StickerDef[] = [
  { id: 'momo', title: 'Momo Si Kelinci', category: 'Karakter', fact: 'Kelinci putih bertelinga panjang dengan tas wortel ajaib.', visualKind: 'momo', visualId: 'classic' },
  { id: 'jelly_bob', title: 'Jelly Bob', category: 'Pengganggu', fact: 'Monster jelly hijau yang suka melompat riang dan berubah jadi gelembung.', visualKind: 'enemy', visualId: 'jelly_bob' },
  { id: 'choco_ball', title: 'Choco Ball', category: 'Pengganggu', fact: 'Bola cokelat renyah yang suka menggelinding cepat di jalur kue.', visualKind: 'enemy', visualId: 'choco_ball' },
  { id: 'angry_donut', title: 'Angry Donut', category: 'Pengganggu', fact: 'Donat stroberi bersemangat yang suka mengejar saat Momo mendekat.', visualKind: 'enemy', visualId: 'angry_donut' },
  { id: 'sleepy_cloud', title: 'Sleepy Cloud', category: 'Pengganggu', fact: 'Awan mengantuk yang bersin gelembung kapas lembut dari atas langit.', visualKind: 'enemy', visualId: 'sleepy_cloud' },
  { id: 'king_marshmallow', title: 'King Marshmallow', category: 'Pengganggu', fact: 'Raja marshmallow bermahkota emas yang menjadi tantangan puncak!', visualKind: 'enemy', visualId: 'king_marshmallow' },
  { id: 'green_candy', title: 'Permen Hijau', category: 'Item Ajaib', fact: 'Memberi tambahan +1 nyawa bagi Momo di perjalanan.', visualKind: 'item', visualId: 'green_candy' },
  { id: 'blue_candy', title: 'Permen Biru', category: 'Item Ajaib', fact: 'Memberikan sayap udara agar Momo bisa terbang sementara.', visualKind: 'item', visualId: 'blue_candy' },
  { id: 'rainbow_star', title: 'Bintang Pelangi', category: 'Item Ajaib', fact: 'Memancarkan aura pelangi super kuat untuk menabrak pengganggu.', visualKind: 'item', visualId: 'rainbow_star' },
  { id: 'golden_carrot', title: 'Wortel Emas', category: 'Item Ajaib', fact: 'Harta karun favorit Momo yang langsung menambah +100 skor.', visualKind: 'item', visualId: 'golden_carrot' },
  { id: 'kitty', title: 'Kucing Kecil', category: 'Sahabat', fact: 'Sahabat setia Momo yang gesit membantu menarik koin.', visualKind: 'pet', visualId: 'kitty' },
  { id: 'little_unicorn', title: 'Unicorn Kecil', category: 'Sahabat', fact: 'Sahabat legendaris dengan magnet koin jarak terjauh.', visualKind: 'pet', visualId: 'little_unicorn' },
];

export type MiniGameCategory = 'aksi' | 'puzzle' | 'kreasi' | 'edukasi' | 'musik';

export interface MiniGameMeta {
  id: MiniGameId;
  title: string;
  description: string;
  rewardInfo: string;
  category: MiniGameCategory;
  bgTint: string;
  accent: string;
  iconKind: 'momo' | 'item' | 'enemy' | 'pet' | 'quiz';
  iconId: string;
}

export const MINI_GAME_CATEGORIES: { id: 'all' | MiniGameCategory; label: string }[] = [
  { id: 'all', label: 'Semua (54)' },
  { id: 'aksi', label: 'Aksi & Refleks' },
  { id: 'puzzle', label: 'Puzzle & Labirin' },
  { id: 'kreasi', label: 'Kreasi Kue' },
  { id: 'edukasi', label: 'Edukasi & Logika' },
  { id: 'musik', label: 'Musik & Irama' },
];

export const MINI_GAMES: MiniGameMeta[] = [
  { id: 'catch_fruit', title: 'Tangkap Buah Jatuh', description: 'Gerakkan keranjang Momo untuk menangkap buah manis dari langit.', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#FFF0F5', accent: '#FF5C9E', iconKind: 'quiz', iconId: 'stroberi' },
  { id: 'memory_match', title: 'Kartu Permen Kembar', description: 'Balik kartu permen & sahabat lucu lalu temukan semua pasangannya.', rewardInfo: '+20 Koin', category: 'puzzle', bgTint: '#EEF8FF', accent: '#3B82F6', iconKind: 'pet', iconId: 'kitty' },
  { id: 'animal_puzzle', title: 'Puzzle Wajah Momo', description: 'Tukar potongan gambar hingga membentuk wajah Momo yang utuh.', rewardInfo: '+25 Koin', category: 'puzzle', bgTint: '#F2FFF6', accent: '#10B981', iconKind: 'momo', iconId: 'classic' },
  { id: 'ice_cream_maker', title: 'Buat Es Krim', description: 'Susun cone dan 3 rasa es krim sesuai pesanan teman kecil Momo.', rewardInfo: '+25 Koin', category: 'kreasi', bgTint: '#FFF9EB', accent: '#F59E0B', iconKind: 'item', iconId: 'pink_candy' },
  { id: 'cake_decorator', title: 'Hias Kue Ulang Tahun', description: 'Hias kue ulang tahun dengan krim pastel, stroberi, & lilin.', rewardInfo: '+20 Koin', category: 'kreasi', bgTint: '#FAF0FF', accent: '#A855F7', iconKind: 'momo', iconId: 'chef' },
  { id: 'bubble_pop', title: 'Pecahkan Gelembung', description: 'Ketuk gelembung warna-warni sesuai warna target yang diminta!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#ECFEFF', accent: '#06B6D4', iconKind: 'item', iconId: 'blue_candy' },
  { id: 'star_collector', title: 'Kumpulkan Bintang Jatuh', description: 'Arahkan Momo terbang di langit malam menangkap bintang emas.', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#F3F1FF', accent: '#6366F1', iconKind: 'item', iconId: 'rainbow_star' },
  { id: 'candy_match3', title: 'Tukar Permen 3-Sejajar', description: 'Tukar dua permen bersebelahan hingga membentuk 3 warna sama!', rewardInfo: '+30 Koin', category: 'puzzle', bgTint: '#FFF1F7', accent: '#EC4899', iconKind: 'item', iconId: 'green_candy' },
  { id: 'whack_jelly', title: 'Ketuk Jelly Nakal', description: 'Ketuk Jelly Bob yang muncul dari lubang kue, jangan ketuk Momo!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#ECFDF5', accent: '#059669', iconKind: 'enemy', iconId: 'jelly_bob' },
  { id: 'rhythm_dance', title: 'Tari Irama Momo', description: 'Tekan tombol panah sesuai nada permen yang masuk garis target!', rewardInfo: '+30 Koin', category: 'musik', bgTint: '#FDF4FF', accent: '#C026D3', iconKind: 'momo', iconId: 'unicorn' },
  { id: 'word_builder', title: 'Rangkai Kata Permen', description: 'Susun 3 kata bergambar manis dari huruf acak warna-warni.', rewardInfo: '+25 Koin', category: 'edukasi', bgTint: '#FFFBEB', accent: '#D97706', iconKind: 'quiz', iconId: 'apel' },
  { id: 'math_rocket', title: 'Roket Hitung Cepat', description: 'Pilih jalur jawaban yang benar agar roket wortel melesat!', rewardInfo: '+30 Koin', category: 'edukasi', bgTint: '#EFF6FF', accent: '#2563EB', iconKind: 'momo', iconId: 'astronaut' },
  { id: 'color_memory', title: 'Ikuti Nada Pelangi', description: 'Perhatikan urutan cahaya permen bernada, lalu ulangi urutannya!', rewardInfo: '+30 Koin', category: 'musik', bgTint: '#F0FDF4', accent: '#16A34A', iconKind: 'item', iconId: 'yellow_candy' },
  { id: 'treasure_maze', title: 'Labirin Harta Permen', description: 'Pandu Momo melewati labirin wafer mengambil koin & bintang!', rewardInfo: '+30 Koin', category: 'puzzle', bgTint: '#FFF7ED', accent: '#EA580C', iconKind: 'pet', iconId: 'hamster' },
  { id: 'candy_cannon', title: 'Meriam Bintang Permen', description: 'Atur sudut meriam bintang Momo dan tembak target melayang!', rewardInfo: '+35 Koin', category: 'aksi', bgTint: '#FEF2F2', accent: '#EF4444', iconKind: 'momo', iconId: 'superhero' },
  { id: 'candy_piano', title: 'Piano Kue Melodi', description: 'Mainkan lagu ceria Dunia Permen dengan menekan tuts pelangi!', rewardInfo: '+30 Koin', category: 'musik', bgTint: '#F5F3FF', accent: '#7C3AED', iconKind: 'pet', iconId: 'little_unicorn' },
  { id: 'candy_sorter', title: 'Pabrik Sortir Permen', description: 'Pisahkan permen ke keranjang warna yang sama dengan cepat!', rewardInfo: '+30 Koin', category: 'aksi', bgTint: '#ECFEFF', accent: '#0284C7', iconKind: 'item', iconId: 'purple_candy' },
  { id: 'boss_quiz_duel', title: 'Duel Kuis Marshmallow', description: 'Jawab tantangan sesuai umurmu untuk menembak Raja Marshmallow!', rewardInfo: '+40 Koin', category: 'edukasi', bgTint: '#FFF1F2', accent: '#BE185D', iconKind: 'enemy', iconId: 'king_marshmallow' },

  // 19 - 30
  { id: 'catch_donut', title: 'Tangkap Donat Karamel', description: 'Tangkap donat hangat manis dengan keranjang Momo di gurun karamel!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#FFF7ED', accent: '#EA580C', iconKind: 'enemy', iconId: 'angry_donut' },
  { id: 'catch_icecream', title: 'Tangkap Es Krim Terbang', description: 'Tangkap cone es krim dingin yang turun di Pulau Es Krim!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#EFFBFF', accent: '#0EA5E9', iconKind: 'momo', iconId: 'panda' },
  { id: 'catch_carrot', title: 'Panen Wortel Emas', description: 'Panen wortel emas berkilau dari kebun permen kesayangan Momo!', rewardInfo: '+30 Koin', category: 'aksi', bgTint: '#FFFBEB', accent: '#D97706', iconKind: 'item', iconId: 'golden_carrot' },
  { id: 'catch_gem', title: 'Tangkap Permata Langit', description: 'Kumpulkan permata pelangi yang jatuh di angkasa bintang!', rewardInfo: '+30 Koin', category: 'aksi', bgTint: '#F5F3FF', accent: '#7C3AED', iconKind: 'item', iconId: 'rainbow_star' },
  { id: 'memory_animals', title: 'Kartu Hewan Hutan', description: 'Temukan pasangan kelinci, kucing, panda, bebek, dan gajah!', rewardInfo: '+25 Koin', category: 'puzzle', bgTint: '#ECFDF5', accent: '#059669', iconKind: 'quiz', iconId: 'gajah' },
  { id: 'memory_fruits', title: 'Kartu Buah Segar', description: 'Latih daya ingatmu dengan mencocokkan kartu buah tropis manis!', rewardInfo: '+25 Koin', category: 'puzzle', bgTint: '#FFF1F2', accent: '#E11D48', iconKind: 'quiz', iconId: 'semangka' },
  { id: 'memory_costumes', title: 'Kartu Kostum Momo', description: 'Cocokkan kartu berbagai kostum menggemaskan milik Momo!', rewardInfo: '+25 Koin', category: 'puzzle', bgTint: '#FAF5FF', accent: '#9333EA', iconKind: 'momo', iconId: 'wizard' },
  { id: 'candy_match3_choco', title: 'Tukar Permen Cokelat', description: 'Kombinasikan 3 permen sejajar di papan Sungai Cokelat!', rewardInfo: '+30 Koin', category: 'puzzle', bgTint: '#FFF5EB', accent: '#9C522B', iconKind: 'enemy', iconId: 'choco_ball' },
  { id: 'candy_match3_galaxy', title: 'Tukar Bintang Galaksi', description: 'Susun 3 kristal luar angkasa sejajar di Sugar Space!', rewardInfo: '+30 Koin', category: 'puzzle', bgTint: '#EEF2FF', accent: '#4F46E5', iconKind: 'momo', iconId: 'astronaut' },
  { id: 'puzzle_castle', title: 'Puzzle Istana Permen', description: 'Susun potongan gambar sahabat naga mini hingga sempurna!', rewardInfo: '+25 Koin', category: 'puzzle', bgTint: '#ECFDF5', accent: '#10B981', iconKind: 'pet', iconId: 'mini_dragon' },
  { id: 'puzzle_friends', title: 'Puzzle Bebek Ceria', description: 'Rapikan potongan gambar Bebek Kuning agar kembali tersenyum!', rewardInfo: '+25 Koin', category: 'puzzle', bgTint: '#FFFBEB', accent: '#F59E0B', iconKind: 'pet', iconId: 'yellow_duck' },
  { id: 'bubble_rainbow', title: 'Gelembung Pelangi Cepat', description: 'Pecahkan 10 gelembung warna target secepat kilat!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#F0FDFA', accent: '#0D9488', iconKind: 'item', iconId: 'blue_candy' },

  // 31 - 42
  { id: 'whack_donut', title: 'Ketuk Donat Nakal', description: 'Ketuk Angry Donut yang mengintip dari meja kue, hindari Momo!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#FFF1F2', accent: '#F43F5E', iconKind: 'enemy', iconId: 'angry_donut' },
  { id: 'whack_choco', title: 'Ketuk Bola Cokelat', description: 'Ketuk Choco Ball yang bermunculan cepat di ladang cokelat!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#FFF5EB', accent: '#B45309', iconKind: 'enemy', iconId: 'choco_ball' },
  { id: 'speed_clicker', title: 'Ketuk Balon Permen', description: 'Ketuk 20 kali balon permen raksasa untuk membukanya jadi koin!', rewardInfo: '+25 Koin', category: 'aksi', bgTint: '#FDF2F8', accent: '#DB2777', iconKind: 'item', iconId: 'pink_candy' },
  { id: 'dodge_sneeze', title: 'Hindari Bersin Awan', description: 'Geser Momo ke kiri dan kanan untuk menghindari kapas bersin awan!', rewardInfo: '+30 Koin', category: 'aksi', bgTint: '#EEF8FF', accent: '#2563EB', iconKind: 'enemy', iconId: 'sleepy_cloud' },
  { id: 'jump_hurdles', title: 'Lompat Bola Cokelat', description: 'Tekan Lompat untuk meloncati Choco Ball yang menggelinding!', rewardInfo: '+30 Koin', category: 'aksi', bgTint: '#F0FDF4', accent: '#16A34A', iconKind: 'momo', iconId: 'dinosaur' },
  { id: 'donut_maker', title: 'Hias Donat Warna-Warni', description: 'Pilih adonan, glasir manis, taburan meses, dan buah di atas donat!', rewardInfo: '+25 Koin', category: 'kreasi', bgTint: '#FFF1F7', accent: '#EC4899', iconKind: 'enemy', iconId: 'angry_donut' },
  { id: 'smoothie_bar', title: 'Blender Jus Buah Segar', description: 'Masukkan 3 buah pesanan Momo ke blender lalu haluskan jadi jus!', rewardInfo: '+25 Koin', category: 'kreasi', bgTint: '#ECFDF5', accent: '#10B981', iconKind: 'quiz', iconId: 'jeruk' },
  { id: 'waffle_chef', title: 'Koki Wafel Madu', description: 'Panggang wafel renyah lalu susun sirup madu, es krim, & stroberi!', rewardInfo: '+25 Koin', category: 'kreasi', bgTint: '#FFFBEB', accent: '#D97706', iconKind: 'momo', iconId: 'bee' },
  { id: 'cupcake_party', title: 'Hias Cupcake Pesta', description: 'Buat cupcake pesta cantik dengan krim, bintang, dan lilin!', rewardInfo: '+25 Koin', category: 'kreasi', bgTint: '#FAF5FF', accent: '#9333EA', iconKind: 'momo', iconId: 'candy_king' },
  { id: 'maze_choco', title: 'Labirin Sungai Cokelat', description: 'Temukan jalur keluar di labirin biskuit cokelat penuh koin!', rewardInfo: '+30 Koin', category: 'puzzle', bgTint: '#FFF5EB', accent: '#9C522B', iconKind: 'pet', iconId: 'baby_panda' },
  { id: 'maze_space', title: 'Labirin Galaksi Gulali', description: 'Jelajahi labirin bintang menuju Permata Angkasa di ujung peta!', rewardInfo: '+30 Koin', category: 'puzzle', bgTint: '#EEF2FF', accent: '#4338CA', iconKind: 'momo', iconId: 'astronaut' },
  { id: 'tic_tac_momo', title: 'Tic-Tac-Toe vs Jelly', description: 'Menangkan permainan 3-segaris melawan Jelly Bob di papan kue!', rewardInfo: '+30 Koin', category: 'puzzle', bgTint: '#F0FDFA', accent: '#0D9488', iconKind: 'enemy', iconId: 'jelly_bob' },

  // 43 - 54
  { id: 'simon_instruments', title: 'Nada Lonceng Istana', description: 'Dengarkan urutan lonceng warna Kerajaan Permen dan tirukan!', rewardInfo: '+30 Koin', category: 'musik', bgTint: '#FEFCE8', accent: '#CA8A04', iconKind: 'momo', iconId: 'candy_king' },
  { id: 'math_rocket_space', title: 'Misi Planet Matematika', description: 'Soal hitung sesuai umurmu untuk menerbangkan roket ke Saturnus!', rewardInfo: '+35 Koin', category: 'edukasi', bgTint: '#EEF2FF', accent: '#4F46E5', iconKind: 'momo', iconId: 'astronaut' },
  { id: 'boss_duel_mega', title: 'Duel Mega Marshmallow', description: 'Tantangan kuis 6 ronde sesuai umur melawan Raja Marshmallow!', rewardInfo: '+45 Koin', category: 'edukasi', bgTint: '#FFF1F2', accent: '#9F1239', iconKind: 'enemy', iconId: 'king_marshmallow' },
  { id: 'word_fruits', title: 'Tebak Kata Buah', description: 'Rangkai huruf menjadi nama buah segar seperti MANGGA & PISANG!', rewardInfo: '+25 Koin', category: 'edukasi', bgTint: '#ECFDF5', accent: '#059669', iconKind: 'quiz', iconId: 'pisang' },
  { id: 'word_kingdom', title: 'Tebak Kata Kerajaan', description: 'Susun kata ajaib Dunia Permen seperti BINTANG, WORTEL, & KUE!', rewardInfo: '+25 Koin', category: 'edukasi', bgTint: '#FAF5FF', accent: '#7C3AED', iconKind: 'momo', iconId: 'wizard' },
  { id: 'odd_one_out', title: 'Cari Gambar Berbeda', description: 'Temukan 1 gambar yang berbeda di antara barisan gambar lucu!', rewardInfo: '+25 Koin', category: 'edukasi', bgTint: '#FFF7ED', accent: '#EA580C', iconKind: 'quiz', iconId: 'kucing' },
  { id: 'count_candies', title: 'Hitung Cepat Permen', description: 'Hitung jumlah permen berkilau di papan dan pilih angka yang tepat!', rewardInfo: '+25 Koin', category: 'edukasi', bgTint: '#FFF0F7', accent: '#DB2777', iconKind: 'item', iconId: 'green_candy' },
  { id: 'balance_scale', title: 'Timbangan Permen Manis', description: 'Pilih angka pelengkap agar timbangan permen kiri & kanan seimbang!', rewardInfo: '+30 Koin', category: 'edukasi', bgTint: '#EFF6FF', accent: '#1D4ED8', iconKind: 'item', iconId: 'golden_carrot' },
  { id: 'cannon_castle', title: 'Meriam Pesta Kastil', description: 'Bidik target bergerak cepat dengan sudut meriam yang pas!', rewardInfo: '+35 Koin', category: 'aksi', bgTint: '#FEF2F2', accent: '#DC2626', iconKind: 'momo', iconId: 'superhero' },
  { id: 'piano_rainbow', title: 'Piano Pelangi Bintang', description: 'Mainkan melodi pelangi 6 nada dengan tuts kue warna-warni!', rewardInfo: '+30 Koin', category: 'musik', bgTint: '#FDF4FF', accent: '#A21CAF', iconKind: 'pet', iconId: 'little_unicorn' },
  { id: 'sorter_bakery', title: 'Sortir Toko Kue', description: 'Kelompokkan aneka permen & kue ke keranjang warnanya secepat kilat!', rewardInfo: '+30 Koin', category: 'aksi', bgTint: '#ECFEFF', accent: '#0891B2', iconKind: 'momo', iconId: 'chef' },
  { id: 'rhythm_party', title: 'Pesta Dansa Kerajaan', description: 'Ikuti irama pesta dansa bersama Momo dengan tombol panah cepat!', rewardInfo: '+35 Koin', category: 'musik', bgTint: '#FFF0F5', accent: '#E11D48', iconKind: 'momo', iconId: 'cat' },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_world', title: 'Penjelajah Permen', description: 'Selesaikan dunia pertama di Negeri Permen.', target: 1, rewardCoins: 15, metric: 'worldsCleared' },
  { id: 'six_worlds', title: 'Pahlawan Enam Dunia', description: 'Selesaikan 6 dunia petualangan.', target: 6, rewardCoins: 60, metric: 'worldsCleared' },
  { id: 'twelve_worlds', title: 'Penguasa 12 Dunia Permen', description: 'Selesaikan seluruh 12 dunia hingga Istana Gula Kristal!', target: 12, rewardCoins: 150, metric: 'worldsCleared' },
  { id: 'star_collector_15', title: 'Pemburu Bintang', description: 'Kumpulkan total 15 bintang dari petualangan.', target: 15, rewardCoins: 45, metric: 'totalStars' },
  { id: 'gem_hunter_10', title: 'Pencari Permata Pelangi', description: 'Temukan 10 permata rahasia di dalam dunia.', target: 10, rewardCoins: 60, metric: 'totalGems' },
  { id: 'coin_saver_200', title: 'Tabungan Manis', description: 'Kumpulkan total 200 koin emas selama bermain.', target: 200, rewardCoins: 35, metric: 'totalCoinsEarned' },
  { id: 'quiz_whiz_15', title: 'Bintang Pintar', description: 'Jawab 15 tantangan kotak misterius dengan benar.', target: 15, rewardCoins: 40, metric: 'quizzesSolved' },
  { id: 'enemy_popper_25', title: 'Ahli Gelembung Ceria', description: 'Ubah 25 pengganggu menjadi gelembung lucu.', target: 25, rewardCoins: 45, metric: 'enemiesDefeated' },
  { id: 'endless_300m', title: 'Pelari Tanpa Akhir', description: 'Tempuh jarak 300 meter di Mode Lari Tanpa Akhir.', target: 300, rewardCoins: 50, metric: 'endlessBestDistance' },
  { id: 'fashion_bunny', title: 'Lemari Penuh Warna', description: 'Miliki minimal 4 kostum Momo yang berbeda.', target: 4, rewardCoins: 35, metric: 'costumesOwned' },
  { id: 'pet_friend', title: 'Sahabat Hewan', description: 'Adopsi minimal 3 hewan peliharaan lucu.', target: 3, rewardCoins: 35, metric: 'petsOwned' },
  { id: 'mini_master', title: 'Juara Mini Game', description: 'Mainkan 10 sesi mini game seru.', target: 10, rewardCoins: 50, metric: 'miniGamesPlayed' },
  { id: 'marshmallow_friend', title: 'Penakluk Raja Marshmallow', description: 'Kalahkan tantangan King Marshmallow.', target: 1, rewardCoins: 60, metric: 'bossDefeated' },
];

export const MAGIC_ITEM_INFO: Record<
  MagicItemType,
  { name: string; effect: string; color: string }
> = {
  green_candy: { name: 'Permen Hijau', effect: '+1 Nyawa untuk Momo', color: '#34D399' },
  blue_candy: { name: 'Permen Biru', effect: 'Terbang sementara di udara', color: '#60A5FA' },
  yellow_candy: { name: 'Permen Kuning', effect: 'Lari lebih cepat sementara', color: '#FBBF24' },
  pink_candy: { name: 'Permen Pink', effect: 'Pelindung gelembung ajaib', color: '#F472B6' },
  purple_candy: { name: 'Permen Ungu', effect: 'Momo mengecil imut sementara', color: '#C084FC' },
  golden_carrot: { name: 'Wortel Emas', effect: '+100 Poin bonus!', color: '#FB923C' },
  rainbow_star: { name: 'Bintang Pelangi', effect: 'Kekuatan spesial pelangi sementara', color: '#EC4899' },
};

export const CONSUMABLE_TO_ITEM: Record<ConsumableId, MagicItemType> = {
  fly_pack: 'blue_candy',
  shield_pack: 'pink_candy',
  rainbow_pack: 'rainbow_star',
  heart_pack: 'green_candy',
};
