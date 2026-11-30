export interface ChapterItem {
  id: string
  number: string
  shortLabel: string
  title: string
  englishSubtitle: string
  year: string
  island: string
  region: string
  eraCard: string
  frequency: string
  status: string
  available: boolean
  accentColor: string
  image: string
  seekSec: number
  description: string
  acts: string[]
  opkTags: string[]
  minigame: string
  curationNote?: string
}

export interface CodexEntry {
  id: string
  title: string
  opk: string
  region: string
  islandGroup: 'Jawa' | 'Bali' | 'Minangkabau' | 'Sulawesi'
  era: string
  summary: string
  philosophy: string
  relevance: string
  image: string
}

export interface VideoCue {
  id: string
  timeSec: number
  timeLabel: string
  title: string
  subtitle: string
  chapterId?: string
}

export const OFFICIAL_LINKS = {
  website: 'https://boedayago.vercel.app/#gameplay',
  youtubeTrailer: 'https://youtu.be/XmemcSXuQSo',
  youtubeTrailerEmbed: 'https://www.youtube.com/embed/XmemcSXuQSo?rel=0',
  youtubeShowcase: 'https://youtu.be/fQuZjIRAJWo',
  youtubeShowcaseEmbed: 'https://www.youtube.com/embed/fQuZjIRAJWo?rel=0',
  pitchDeck: 'https://drive.google.com/file/d/14b3u-NSeHul0poBW2TfT7zM0JhTTnFT8/view?usp=sharing',
  instagram: 'https://www.instagram.com/backin.culture?avpt=MTJnNG1uMjY1M2xhcw=='
}

export const GAME_METRICS = [
  { value: '5 + Epilog', label: 'Chapter Playable v1.0', detail: 'Jawa, Bali, Minangkabau, Sulawesi & Konvergensi' },
  { value: '24 Entri', label: 'Nusantara Codex', detail: 'Terpetakan ke 10 Objek Pemajuan Kebudayaan' },
  { value: '5 Mini-Game', label: 'Interaksi Budaya Asli', detail: 'Gamelan, Subak, Gong Kebyar, Songket & Lontara' },
  { value: '169 / 169', label: 'QA Pass · −41% VRAM', detail: '100% Godot 4 Real-Time 3D, tanpa gambar AI' }
]

export const CHAPTERS: ChapterItem[] = [
  {
    id: 'ch1_jawa_1963',
    number: '01',
    shortLabel: 'JAWA 1963',
    title: 'Desa yang Penuh Cerita',
    englishSubtitle: 'The Village of Stories',
    year: '1963',
    island: 'Pulau Jawa',
    region: 'Desa Wonosari, Lereng Pegunungan Jawa Tengah',
    eraCard: '1963 · PULAU JAWA',
    frequency: '96.3 MHz',
    status: 'TERSEDIA · 4 ACT PENUH',
    available: true,
    accentColor: '#D8A64A',
    image: '/images/posters/thumb_1_jawa_1963.jpg',
    seekSec: 4,
    description: 'Terlempar dari tahun 2026 ke Desa Wonosari 1963 melalui Radio Tua. Ambil senter di Pos Ronda, jelajahi Joglo dan Pasar Pon dengan unggah-ungguh basa, pimpin sambatan Bendung Kali, lalu tabuh Gamelan kolektif di Malam Kenduri.',
    acts: [
      'Act 1: Mengenal Desa Wonosari & Senter Pos Ronda',
      'Act 2: Pasar Pon — Sebelum Matahari di Atas Kepala',
      'Act 3: Sambatan Bendung Kali (Plot Twist)',
      'Act 4: Frekuensi Pertama & Malam Kenduri (Klimaks)'
    ],
    opkTags: ['Gotong Royong (Sambatan)', 'Pasar Pon', 'Unggah-Ungguh Basa', 'Arsitektur Joglo', 'Gamelan'],
    minigame: 'Ritme Gamelan (Kendang, Saron, Bonang & Gong)'
  },
  {
    id: 'ch2_bali_1932',
    number: '02',
    shortLabel: 'BALI 1932',
    title: 'Irama Air dan Bayangan',
    englishSubtitle: 'The Rhythm of Water and Shadow',
    year: '1932',
    island: 'Pulau Bali',
    region: 'Lembah Subak & Balai Banjar, Bali',
    eraCard: '1932 · PULAU BALI',
    frequency: '93.2 MHz',
    status: 'TERSEDIA · 4 ACT PENUH',
    available: true,
    accentColor: '#5FA36B',
    image: '/images/posters/thumb_2_bali_1932.jpg',
    seekSec: 79,
    description: 'Terbangun di pematang sawah terasering tahun 1932. Buka pintu air temuku bersama Pekaseh Wayan, ngayah di Balai Banjar, pulihkan irigasi Subak yang disabotase, lalu usir Senyap dengan tabuhan Gong Kebyar di Malam Pementasan.',
    acts: [
      'Act 1: Pintu Air Tri Hita Karana',
      'Act 2: Ngayah & Gong Kebyar (Plot Twist)',
      'Act 3: Subak yang Disabotase',
      'Act 4: Malam Pementasan — Melawan Senyap (Klimaks)'
    ],
    opkTags: ['Subak (Tri Hita Karana)', 'Ngayah', 'Gamelan Gong Kebyar', 'Topeng Bali', 'Candi Bentar'],
    minigame: 'Tata Air Subak & Ritme Gong Kebyar'
  },
  {
    id: 'ch3_minangkabau_1895',
    number: '03',
    shortLabel: 'MINANG 1895',
    title: 'Langkah Merantau dan Adat Basandi Syarak',
    englishSubtitle: 'The Wandering Steps',
    year: '1895',
    island: 'Pulau Sumatra',
    region: 'Nagari Rumah Gadang, Minangkabau',
    eraCard: '1895 · MINANGKABAU, SUMATRA',
    frequency: '89.5 MHz',
    status: 'TERSEDIA · 4 ACT PENUH',
    available: true,
    accentColor: '#B5483A',
    image: '/images/posters/thumb_3_minangkabau_1895.jpg',
    seekSec: 109,
    description: 'Tiba di Nagari berlatar Gunung Marapi tahun 1895. Rangkai motif Songket Pandai Sikek bersama Bundo Rahmah, bermusyawarah dengan Ninik Mamak memakai Kato Nan Ampek, selamatkan naskah Tambo, dan jaga lingkaran Randai.',
    acts: [
      'Act 1: Rumah Gadang & Tenun Songket Pandai Sikek',
      'Act 2: Musyawarah Adat Kato Nan Ampek',
      'Act 3: Naskah Tambo & Tamu Asing (Plot Twist)',
      'Act 4: Malam Gelanggang Randai & Talempong (Klimaks)'
    ],
    opkTags: ['Rumah Gadang & Rangkiang', 'Songket Pandai Sikek', 'Kato Nan Ampek', 'Naskah Tambo', 'Randai & Talempong'],
    minigame: 'Pola Tenun Songket Pandai Sikek'
  },
  {
    id: 'ch4_sulawesi_1780',
    number: '04',
    shortLabel: 'SULAWESI 1780',
    title: 'Aksara di Atas Gelombang',
    englishSubtitle: 'Letters upon the Waves',
    year: '1780',
    island: 'Pulau Sulawesi',
    region: 'Pelabuhan Niaga & Pustaka Lontara, Makassar–Bugis',
    eraCard: '1780 · PULAU SULAWESI',
    frequency: '78.0 MHz',
    status: 'TERSEDIA · 4 ACT PENUH',
    available: true,
    accentColor: '#3F7FA6',
    image: '/images/posters/thumb_4_sulawesi_1780.jpg',
    seekSec: 143,
    description: 'Dermaga kayu pesisir Sulawesi tahun 1780, tempat Perahu Padewakang berlayar tanja bersandar di depan Saoraja. Baca petunjuk frekuensi lewat Aksara Lontara bersama Karaeng Patta, lantunkan Sinrilik, dan jaga solidaritas Siri’ na Pacce.',
    acts: [
      'Act 1: Aksara Lontara di Pustaka Pelabuhan',
      'Act 2: Tutur Sinrilik (Plot Twist)',
      'Act 3: Menyalin Gulungan Sebelum Memudar',
      'Act 4: Badai Senyap di Pustaka Pelabuhan (Klimaks)'
    ],
    opkTags: ['Aksara Lontara (I La Galigo)', 'Perahu Padewakang', 'Saoraja Bugis–Makassar', 'Siri’ na Pacce', 'Sinrilik'],
    minigame: 'Membaca & Menyusun Aksara Lontara (Sureq)',
    curationNote: 'Akurasi historis 1780: kapal yang tampil adalah Perahu Padewakang berlayar tanja (leluhur Pinisi) dan tipologi rumah adat Saoraja.'
  },
  {
    id: 'ch5_konvergensi',
    number: '05',
    shortLabel: 'KONVERGENSI',
    title: 'Suara Nusantara',
    englishSubtitle: 'Voice of the Archipelago',
    year: '1963 × 1932 × 1895 × 1780',
    island: 'Konvergensi Lintas Pulau',
    region: 'Lembah Empat Gerbang Resonansi & Epilog 2026',
    eraCard: 'KONVERGENSI · EMPAT ZAMAN',
    frequency: '100.0 MHz',
    status: 'TERSEDIA · KLIMAKS + EPILOG',
    available: true,
    accentColor: '#F0C766',
    image: '/images/posters/thumb_5_konvergensi.jpg',
    seekSec: 171,
    description: 'Gerbang resonansi emas membuka gema empat zaman di langit Wonosari. Satukan empat rekaman lintas pulau, hadapi Pria Berjas Kelabu lewat pilihan nilai budaya, lalu pulihkan Rekaman Induk “Suara Nusantara” melawan Senyap.',
    acts: [
      'Act 1: Menyatukan Empat Rekaman Nusantara',
      'Act 2: Frekuensi Goyah di Empat Gerbang',
      'Act 3: Pertemuan Terakhir Pria Berjas Kelabu (Plot Twist)',
      'Act 4: Rekaman Induk “Suara Nusantara” + Epilog 2026'
    ],
    opkTags: ['Rekaman Induk Nusantara', 'Gamelan × Gong Kebyar × Talempong × Sinrilik', 'Kolaborasi Lintas Pulau'],
    minigame: 'Peta Frekuensi Radio Tua & Resonansi Empat Zaman'
  }
]

export const EXPANSION_ROADMAP = {
  id: 'ch6_frekuensi_terbuka',
  number: '06+',
  title: 'Frekuensi Terbuka — Ekspansi Nusantara',
  status: 'RENCANA LIVE-SERVICE',
  description: 'Arsitektur data JSON modular memudahkan perluasan ke pulau Nusantara berikutnya bersama museum daerah dan komunitas budaya lokal.',
  regions: [
    { name: 'Kalimantan', focus: 'Rumah Betang & Anyaman Dayak' },
    { name: 'Maluku', focus: 'Pela Gandong & Jalur Rempah Banda' },
    { name: 'Papua', focus: 'Honai, Noken & Irama Tifa' },
    { name: 'Nusa Tenggara Timur', focus: 'Tenun Ikat & Sasando' }
  ]
}

export const PLAYTHROUGH_CUES: VideoCue[] = [
  { id: 'ch1_start', timeSec: 4, timeLabel: '0:04', title: 'Ch.1 Jawa 1963', subtitle: 'Jalan pagi Wonosari & ambil senter di Pos Ronda', chapterId: 'ch1_jawa_1963' },
  { id: 'ch1_night', timeSec: 21, timeLabel: '0:21', title: 'Malam & Pak Joko', subtitle: 'Eksplorasi senter malam, dialog gumam & Nusantara Codex', chapterId: 'ch1_jawa_1963' },
  { id: 'ch1_gamelan', timeSec: 50, timeLabel: '0:50', title: 'Mini-Game Gamelan', subtitle: 'Lajur Kendang, Saron, Bonang & Gong di Malam Kenduri', chapterId: 'ch1_jawa_1963' },
  { id: 'jump_tunnel', timeSec: 64, timeLabel: '1:04', title: 'Terowongan Waktu 3D', subtitle: 'Radio Tua melompat dari Jawa 1963 menuju Bali 1932' },
  { id: 'ch2_bali', timeSec: 79, timeLabel: '1:19', title: 'Ch.2 Bali 1932', subtitle: 'Lembah Subak, Pekaseh Wayan, Tata Air & Gong Kebyar', chapterId: 'ch2_bali_1932' },
  { id: 'ch3_minang', timeSec: 109, timeLabel: '1:49', title: 'Ch.3 Minang 1895', subtitle: 'Nagari Rumah Gadang, Bundo Rahmah & Tenun Songket', chapterId: 'ch3_minangkabau_1895' },
  { id: 'ch4_sulawesi', timeSec: 143, timeLabel: '2:23', title: 'Ch.4 Sulawesi 1780', subtitle: 'Perahu Padewakang, Karaeng Patta & Aksara Lontara', chapterId: 'ch4_sulawesi_1780' },
  { id: 'ch5_conv', timeSec: 171, timeLabel: '2:51', title: 'Ch.5 Konvergensi', subtitle: 'Empat gerbang resonansi & Peta Frekuensi Radio Tua', chapterId: 'ch5_konvergensi' }
]

export const TRAILER_CUES: VideoCue[] = [
  { id: 'tr_logos', timeSec: 0, timeLabel: '0:00', title: 'Pembuka Resmi', subtitle: 'Kementerian Kebudayaan RI × BUDAYA GO! 2026 · SMK Telkom Sidoarjo' },
  { id: 'tr_title', timeSec: 10, timeLabel: '0:10', title: 'Fade-In Logo', subtitle: 'Gong Ageng 96 BPM di atas panorama Desa Wonosari 1963' },
  { id: 'tr_prolog', timeSec: 20, timeLabel: '0:20', title: 'Prolog 2026', subtitle: 'Budi & Seto menemukan Radio Tua di rumah keluarga' },
  { id: 'tr_travel', timeSec: 32, timeLabel: '0:32', title: 'Terowongan Waktu', subtitle: 'Lompatan 2026 → 1963 & pembukaan 4 era Nusantara' },
  { id: 'tr_gameplay', timeSec: 50, timeLabel: '0:50', title: '8 Cuplikan Gameplay', subtitle: 'Senter, dialog, Gamelan, Lontara, Codex & Peta Radio Tua' },
  { id: 'tr_walk', timeSec: 75, timeLabel: '1:15', title: 'Walk 5 Zaman', subtitle: 'Budi & Seto berjalan pas beat 96 BPM melintasi 5 era' },
  { id: 'tr_drop', timeSec: 100, timeLabel: '1:40', title: 'Sentuh Radio & DROP', subtitle: 'Animasi Hero Pose Budi & Seto bersama logo Back In Culture' }
]

// Exact map geometry ported directly from boedajago2/ui/radio_roadmap.gd
export const RADIO_MAP_ISLANDS: Record<string, { points: string; chapterId?: string; label?: string }> = {
  sumatra: {
    points: '40,52 84,40 132,80 192,132 252,192 300,244 326,290 306,312 266,296 214,256 158,210 108,160 68,112 44,82',
    chapterId: 'ch3_minangkabau_1895',
    label: 'SUMATRA'
  },
  jawa: {
    points: '308,304 356,298 424,302 500,310 556,318 572,330 556,342 500,341 430,338 364,332 318,322',
    chapterId: 'ch1_jawa_1963',
    label: 'JAWA'
  },
  bali: {
    points: '588,324 606,321 616,331 604,341 587,337',
    chapterId: 'ch2_bali_1932',
    label: 'BALI'
  },
  kalimantan: {
    points: '356,96 420,58 492,66 548,108 562,168 540,222 490,252 420,256 370,228 346,170',
    label: 'KALIMANTAN'
  },
  sulawesi: {
    points: '640,108 700,90 764,82 772,98 712,112 672,132 682,168 744,160 762,176 702,190 694,218 734,258 722,276 686,250 668,288 648,298 652,238 636,180 630,140',
    chapterId: 'ch4_sulawesi_1780',
    label: 'SULAWESI'
  },
  nusa1: { points: '626,330 648,328 652,337 630,339' },
  nusa2: { points: '664,334 706,330 712,340 668,343' }
}

export const RADIO_MAP_HUBS: Record<string, { x: number; y: number; short: string; year: string }> = {
  ch1_jawa_1963: { x: 424, y: 318, short: 'JAWA', year: '1963' },
  ch2_bali_1932: { x: 600, y: 332, short: 'BALI', year: '1932' },
  ch3_minangkabau_1895: { x: 150, y: 170, short: 'MINANGKABAU', year: '1895' },
  ch4_sulawesi_1780: { x: 690, y: 250, short: 'SULAWESI', year: '1780' },
  ch5_konvergensi: { x: 520, y: 232, short: 'KONVERGENSI', year: '4 ERA' }
}

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: 'rumah_joglo',
    title: 'Pendopo Rumah Joglo',
    opk: 'OPK 7 — Teknologi Tradisional & Arsitektur',
    region: 'Jawa Tengah, DIY & Jawa Timur',
    islandGroup: 'Jawa',
    era: 'Arsitektur Tradisional Nusantara',
    summary: 'Bangunan kayu tradisional beratap limasan bertingkat yang ditopang empat tiang utama (Soko Guru) di bagian tengah tanpa paku besi, menggunakan sistem sambungan pasak kayu.',
    philosophy: 'Pendopo di bagian depan sengaja terbuka tanpa dinding sebagai simbol keramahan, keterbukaan musyawarah warga, dan kelenturan struktur kayu terhadap gempa bumi Nusantara.',
    relevance: 'Mengajarkan prinsip arsitektur berkelanjutan, ventilasi alami tropis, dan ruang publik komunal.',
    image: '/images/culture/jawa_joglo.jpg'
  },
  {
    id: 'dakon_board',
    title: 'Permainan Dakon (Congklak / Sungka)',
    opk: 'OPK 6 — Permainan Rakyat',
    region: 'Jawa, Sumatra, Kalimantan & Sulawesi',
    islandGroup: 'Jawa',
    era: 'Tradisi Klasik · Desa Wonosari 1963',
    summary: 'Permainan papan kayu berlubang (14 lubang kecil dan 2 lubang induk) yang dimainkan dua orang menggunakan biji sawo, kerang, atau kerikil kecil.',
    philosophy: 'Melatih kemampuan berhitung, perencanaan strategi, kesabaran menunggu giliran, serta nilai kejujuran karena setiap biji dibagikan satu per satu dengan adil hingga kembali ke lumbung.',
    relevance: 'Menjadi media penguatan literasi numerasi dan interaksi sosial tatap muka di era digital.',
    image: '/images/culture/jawa_papan_dakon.jpg'
  },
  {
    id: 'sesajen_tumpeng',
    title: 'Sesajen & Tumpeng Syukuran Nusantara',
    opk: 'OPK 3 & 4 — Adat Istiadat & Ritus',
    region: 'Jawa, Bali & Madura',
    islandGroup: 'Jawa',
    era: 'Tradisi Turun-Temurun',
    summary: 'Sajian kuliner ritual berbentuk kerucut nasi kuning/putih yang dikelilingi aneka lauk-pauk tradisional, hasil bumi, dan bunga sebagai ungkapan syukur masyarakat.',
    philosophy: 'Bentuk kerucut menjulang melambangkan keesaan Tuhan Yang Maha Esa, sementara 7 macam lauk (pitu) bermakna pitulungan — permohonan pertolongan, kerukunan, dan keseimbangan dengan alam.',
    relevance: 'Menjaga semangat gotong royong dan kebersamaan warga melalui kenduri atau selamatan desa.',
    image: '/images/culture/jawa_sesajen_pendopo.jpg'
  },
  {
    id: 'patung_dwarapala',
    title: 'Arca Patung Dwarapala',
    opk: 'Cagar Budaya & OPK 8 — Seni Patung',
    region: 'Jawa Timur (Singasari & Majapahit) & Bali',
    islandGroup: 'Jawa',
    era: 'Abad ke-13 – ke-15 Masehi',
    summary: 'Arca batu raksasa bertubuh tambun dengan gada di tangan yang ditempatkan berpasangan di sisi kiri dan kanan gerbang candi, keraton, maupun pura suci.',
    philosophy: 'Secara harfiah berarti Penjaga Pintu (Dwara = gerbang, Pala = penjaga). Simbol perlindungan dari niat buruk serta pengingat agar setiap tamu menjaga kesucian hati dan tata krama.',
    relevance: 'Warisan seni pahat batu monumental Indonesia yang menjadi ikon situs sejarah Jawa Timur seperti Candi Singosari dan kawasan Trowulan.',
    image: '/images/culture/jawa_arca_dwarapala.jpg'
  },
  {
    id: 'prasasti_tugu',
    title: 'Prasasti Batu Nusantara',
    opk: 'OPK 2 & 5 — Manuskrip & Pengetahuan',
    region: 'Nusantara (Tarumanegara hingga Majapahit)',
    islandGroup: 'Jawa',
    era: 'Abad ke-5 – ke-15 Masehi',
    summary: 'Piagam atau dokumen sejarah resmi kerajaan yang dipahat di atas batu andesit menggunakan aksara Pallawa atau Jawa Kuno (Kawi).',
    philosophy: 'Bukti tingginya peradaban literasi, hukum, tata kelola air (irigasi), dan pencatatan sejarah bangsa Indonesia jauh sebelum hadirnya media cetak modern.',
    relevance: 'Sumber primer arkeologi dan inspirasi pelestarian arsip kebudayaan nasional.',
    image: '/images/culture/jawa_prasasti.jpg'
  },
  {
    id: 'gerbang_trowulan',
    title: 'Gerbang Bata Merah Gaya Trowulan',
    opk: 'OPK 7 & Cagar Budaya — Arsitektur Klasik',
    region: 'Trowulan, Mojokerto — Jawa Timur',
    islandGroup: 'Jawa',
    era: 'Era Majapahit (Abad ke-14 Masehi)',
    summary: 'Gapura monumental berbahan bata merah yang tersusun presisi dengan teknik gosok (kosod) tanpa semen modern, menyerupai Candi Bajang Ratu dan Wringin Lawang.',
    philosophy: 'Melambangkan gerbang peralihan ruang dan waktu — dari dunia profan menuju ruang kesadaran budaya yang lebih luhur. Di Back in Culture, gerbang ini menjadi jangkar portal lintas zaman.',
    relevance: 'Bukti keunggulan rekayasa material lokal Nusantara dan ikon kebanggaan budaya Jawa Timur.',
    image: '/images/culture/konvergensi_empat_gerbang.jpg'
  },
  {
    id: 'subak_tri_hita_karana',
    title: 'Subak & Tri Hita Karana',
    opk: 'OPK 3 — Pengetahuan Tradisional',
    region: 'Bali',
    islandGroup: 'Bali',
    era: 'Sejak abad ke-11 (1072 M) · Latar 1932',
    summary: 'Organisasi petani sawah di Bali yang mengatur pembagian air dari hulu ke hilir lewat saluran telabah dan pintu air kayu bernama temuku, dipimpin seorang pekaseh.',
    philosophy: 'Tri Hita Karana — tiga penyebab kebahagiaan: harmoni dengan Sang Pencipta (Parahyangan), sesama manusia (Pawongan), dan alam (Palemahan).',
    relevance: 'Lanskap Subak diakui UNESCO sebagai Warisan Budaya Dunia (2012) dan menjadi contoh tata kelola air berkelanjutan.',
    image: '/images/culture/bali_subak.jpg'
  },
  {
    id: 'gong_kebyar',
    title: 'Gamelan Gong Kebyar',
    opk: 'OPK 7 — Seni Musik Tradisional',
    region: 'Bali (berkembang dari Bali Utara)',
    islandGroup: 'Bali',
    era: 'Lahir ~1915 di Buleleng · Latar 1932',
    summary: 'Gaya gamelan Bali yang dinamis: gangsa, reyong, kendang, ceng-ceng, dan gong ageng dimainkan dengan teknik kotekan (pola saling mengunci) dan ledakan bunyi serentak (kebyar).',
    philosophy: 'Dalam kotekan tak ada penabuh yang bisa bermain sendiri; melodi utuh baru lahir ketika semua saling mengisi.',
    relevance: 'Gong Kebyar menjadi dasar banyak karya tari dan musik Bali modern yang dipentaskan di seluruh dunia.',
    image: '/images/culture/bali_gong_kebyar.jpg'
  },
  {
    id: 'candi_bentar',
    title: 'Candi Bentar & Pura Desa',
    opk: 'OPK 10 — Cagar Budaya',
    region: 'Bali (warisan arsitektur Jawa–Bali)',
    islandGroup: 'Bali',
    era: 'Arsitektur Pura Tradisional',
    summary: 'Gerbang terbelah dua tanpa atap yang menandai pintu masuk halaman luar pura. Pura Desa diletakkan di arah kaja (menuju gunung) sesuai tata ruang tradisional Bali.',
    philosophy: 'Dua bilah gerbang yang simetris melambangkan dualitas (rwa bhineda) yang harus diseimbangkan oleh manusia yang melangkah di tengahnya.',
    relevance: 'Tata ruang kaja–kelod masih menjadi pedoman arsitektur dan permukiman di Bali.',
    image: '/images/culture/bali_candi_bentar.jpg'
  },
  {
    id: 'ngayah_banjar',
    title: 'Ngayah & Balai Banjar',
    opk: 'OPK 2 — Adat Istiadat',
    region: 'Bali',
    islandGroup: 'Bali',
    era: 'Tradisi Turun-Temurun · Latar 1932',
    summary: 'Banjar adalah satuan komunitas adat di Bali dengan Balai Banjar sebagai pusat musyawarah, latihan gamelan, dan persiapan upacara. Ngayah berarti bekerja sukarela tanpa upah untuk banjar atau pura.',
    philosophy: 'Ngayah menanamkan rasa memiliki bersama: pekerjaan besar menjadi ringan karena dipikul semua orang.',
    relevance: 'Semangat gotong royong ngayah tetap hidup di banjar-banjar Bali hingga kini.',
    image: '/images/posters/thumb_2_bali_1932.jpg'
  },
  {
    id: 'canang_sari',
    title: 'Canang Sari',
    opk: 'OPK 2 — Adat Istiadat',
    region: 'Bali',
    islandGroup: 'Bali',
    era: 'Tradisi Turun-Temurun',
    summary: 'Persembahan harian berupa wadah janur berisi bunga aneka warna, sirih, dan sedikit sajian yang diletakkan di pelinggih, rumah, dan jalan.',
    philosophy: 'Canang sari adalah ungkapan syukur sehari-hari; keindahan kecil yang dipersembahkan dengan tulus.',
    relevance: 'Merangkai canang mengajarkan ketekunan, estetika, dan rasa syukur.',
    image: '/images/culture/jawa_sesajen_pendopo.jpg'
  },
  {
    id: 'topeng_bali',
    title: 'Topeng Bali',
    opk: 'OPK 7 — Seni Pertunjukan',
    region: 'Bali',
    islandGroup: 'Bali',
    era: 'Tradisi Berabad-abad · Latar 1932',
    summary: 'Dramatari bertopeng yang menceritakan babad (sejarah raja-raja) dengan topeng kayu ukir yang disimpan dalam keben dan diperlakukan penuh hormat.',
    philosophy: 'Topeng menghidupkan ingatan leluhur; penari meminjamkan tubuhnya agar cerita masa lalu dapat bicara lagi.',
    relevance: 'Dramatari Topeng termasuk tiga genre tari tradisional Bali yang diakui UNESCO (2015).',
    image: '/images/culture/bali_gong_kebyar.jpg'
  },
  {
    id: 'rumah_gadang',
    title: 'Rumah Gadang & Gonjong',
    opk: 'OPK 10 — Cagar Budaya',
    region: 'Minangkabau, Sumatra Barat',
    islandGroup: 'Minangkabau',
    era: 'Arsitektur Tradisional · Latar 1895',
    summary: 'Rumah adat Minangkabau bertiang tinggi dengan atap melengkung runcing (gonjong) dari ijuk, dimiliki kaum ibu dan dihuni keluarga besar menurut garis keturunan ibu (matrilineal).',
    philosophy: 'Gonjong menjulang mengingatkan tanduk kerbau dan semangat terus menengadah; rumah milik ibu menegaskan kedudukan perempuan sebagai penjaga keturunan dan harta pusaka.',
    relevance: 'Rumah Gadang tetap menjadi pusat adat dan identitas nagari-nagari Minangkabau.',
    image: '/images/culture/minang_rumah_gadang.jpg'
  },
  {
    id: 'songket_pandai_sikek',
    title: 'Songket Pandai Sikek',
    opk: 'OPK 6 — Teknologi Tradisional',
    region: 'Nagari Pandai Sikek, Tanah Datar',
    islandGroup: 'Minangkabau',
    era: 'Tradisi Tenun Berabad-abad',
    summary: 'Kain tenun dengan benang emas atau perak yang disisipkan membentuk motif Pucuak Rabuang, Saik Galamai, Itiak Pulang Patang, Bungo Tanjuang, dan Kaluak Paku.',
    philosophy: 'Setiap motif adalah nasihat yang ditenun: tumbuh berguna sejak muda, teliti, hidup teratur, ramah, dan mawas diri.',
    relevance: 'Songket Pandai Sikek dilindungi sebagai warisan budaya dan dipakai dalam upacara adat.',
    image: '/images/culture/minang_tenun_songket.jpg'
  },
  {
    id: 'randai',
    title: 'Randai',
    opk: 'OPK 7 — Seni Pertunjukan',
    region: 'Minangkabau, Sumatra Barat',
    islandGroup: 'Minangkabau',
    era: 'Teater Rakyat Tradisional',
    summary: 'Teater rakyat yang dimainkan dalam lingkaran (galombang): memadukan cerita kaba, dendang, gerak silek, dan bunyi tapuak galembong.',
    philosophy: 'Lingkaran Randai tak boleh putus: cerita hanya hidup bila semua pemain bergerak bersama.',
    relevance: 'Randai masih dipentaskan di nagari dan sekolah sebagai sarana pendidikan nilai.',
    image: '/images/culture/minang_randai.jpg'
  },
  {
    id: 'rangkiang',
    title: 'Rangkiang',
    opk: 'OPK 3 — Pengetahuan Tradisional',
    region: 'Minangkabau, Sumatra Barat',
    islandGroup: 'Minangkabau',
    era: 'Tradisi Turun-Temurun',
    summary: 'Lumbung padi bergonjong di halaman Rumah Gadang: Si Bayau-bayau (harian), Si Tinjau Lauik (kebutuhan rumah), dan Si Tangguang Lapa (cadangan paceklik dan menolong warga).',
    philosophy: 'Rangkiang adalah jaring pengaman sosial: menyisihkan hari ini demi diri sendiri dan orang lain di hari sulit.',
    relevance: 'Prinsip lumbung bersama sangat relevan untuk ketahanan pangan masyarakat.',
    image: '/images/posters/thumb_3_minangkabau_1895.jpg'
  },
  {
    id: 'kato_nan_ampek',
    title: 'Kato Nan Ampek',
    opk: 'OPK 1 — Tradisi Lisan',
    region: 'Minangkabau, Sumatra Barat',
    islandGroup: 'Minangkabau',
    era: 'Tradisi Turun-Temurun',
    summary: 'Empat tata cara berbicara: kato mandaki (kepada yang lebih tua), kato manurun (kepada yang lebih muda), kato mandata (kepada sebaya), dan kato malereng (kiasan halus kepada yang disegani).',
    philosophy: 'Bahasa menunjukkan budi: menempatkan kata sesuai lawan bicara adalah wujud hormat dan rendah hati.',
    relevance: 'Etika komunikasi Kato Nan Ampek relevan untuk musyawarah dan pergaulan modern.',
    image: '/images/culture/minang_rumah_gadang.jpg'
  },
  {
    id: 'tambo_minangkabau',
    title: 'Tambo Minangkabau',
    opk: 'OPK 1 — Tradisi Lisan & Manuskrip',
    region: 'Minangkabau, Sumatra Barat',
    islandGroup: 'Minangkabau',
    era: 'Tradisi Lisan & Naskah',
    summary: 'Kisah asal-usul alam Minangkabau dan aturan adatnya yang dituturkan dan ditulis turun-temurun, mengandung falsafah Alam Takambang Jadi Guru.',
    philosophy: 'Belajar dari alam berarti membaca tanda, menghormati keseimbangan, dan menyesuaikan diri seperti air.',
    relevance: 'Naskah Tambo menjadi sumber penting sejarah dan hukum adat Minangkabau.',
    image: '/images/culture/minang_tenun_songket.jpg'
  },
  {
    id: 'talempong_saluang',
    title: 'Talempong & Saluang',
    opk: 'OPK 7 — Seni Musik Tradisional',
    region: 'Minangkabau, Sumatra Barat',
    islandGroup: 'Minangkabau',
    era: 'Tradisi Musik Minang',
    summary: 'Talempong adalah gong kecil berpencu perunggu yang dimainkan saling mengisi (talempong pacik), dipadukan Saluang seruling bambu berteknik napas berputar.',
    philosophy: 'Seperti musyawarah, talempong pacik hanya utuh bila setiap pemain memberi ruang bagi bunyi pemain lain.',
    relevance: 'Talempong dan saluang terus mengiringi pesta adat dan pertunjukan Minangkabau.',
    image: '/images/culture/gamelan_kenduri.jpg'
  },
  {
    id: 'perahu_padewakang',
    title: 'Perahu Padewakang',
    opk: 'OPK 6 — Teknologi Tradisional',
    region: 'Bugis–Makassar, Sulawesi Selatan',
    islandGroup: 'Sulawesi',
    era: 'Abad ke-17–19 · Latar 1780',
    summary: 'Perahu niaga layar Bugis–Makassar berlayar tanja (layar segi empat miring) yang berlayar hingga pesisir utara Australia — leluhur langsung kapal Pinisi.',
    philosophy: 'Kapal dibangun dengan pengetahuan dan doa turun-temurun; keberanian berlayar diimbangi kearifan membaca angin, arus, dan bintang.',
    relevance: 'Seni pembuatan perahu Pinisi — penerus Padewakang — diakui UNESCO sebagai Warisan Budaya Takbenda (2017).',
    image: '/images/culture/sulawesi_padewakang.jpg'
  },
  {
    id: 'saoraja_bugis',
    title: 'Saoraja — Rumah Panggung Bugis–Makassar',
    opk: 'OPK 10 — Cagar Budaya',
    region: 'Bugis–Makassar, Sulawesi Selatan',
    islandGroup: 'Sulawesi',
    era: 'Arsitektur Tradisional · Latar 1780',
    summary: 'Rumah panggung kayu adat Bugis–Makassar bertiang tinggi dengan timpa’ laja di segitiga atap, dibagi tiga lapis: rakkeang (loteng), ale bola (badan rumah), dan awa bola (kolong).',
    philosophy: 'Tiga lapis rumah mencerminkan pandangan kosmos tiga dunia: atas, tengah, dan bawah.',
    relevance: 'Tipologi rumah panggung Bugis–Makassar masih dibangun dan dilestarikan hingga kini.',
    image: '/images/culture/sulawesi_saoraja.jpg'
  },
  {
    id: 'aksara_lontara',
    title: 'Aksara Lontara (Sureq / I La Galigo)',
    opk: 'OPK 1 — Tradisi Lisan & Manuskrip',
    region: 'Bugis–Makassar, Sulawesi Selatan',
    islandGroup: 'Sulawesi',
    era: 'Naskah Berabad-abad',
    summary: 'Aksara tradisional Bugis–Makassar yang ditulis pada daun lontar dan kertas. Sureq Galigo (I La Galigo) merupakan salah satu karya sastra terpanjang di dunia.',
    philosophy: 'Menulis adalah cara menjaga ingatan bersama agar tidak hilang ditelan waktu.',
    relevance: 'Naskah I La Galigo tercatat dalam Memory of the World UNESCO (2011).',
    image: '/images/culture/sulawesi_lontara.jpg'
  },
  {
    id: 'siri_na_pacce',
    title: 'Siri’ na Pacce',
    opk: 'OPK 2 — Adat Istiadat',
    region: 'Bugis–Makassar, Sulawesi Selatan',
    islandGroup: 'Sulawesi',
    era: 'Nilai Luhur Turun-Temurun',
    summary: 'Siri’ adalah harga diri dan rasa malu untuk berbuat tercela; pacce (pesse) adalah rasa pedih ikut merasakan penderitaan sesama yang mendorong solidaritas.',
    philosophy: 'Martabat diri dijaga bersama kepedulian kepada orang lain.',
    relevance: 'Nilai Siri’ na Pacce tetap menjadi pegangan etika masyarakat Sulawesi Selatan.',
    image: '/images/posters/thumb_4_sulawesi_1780.jpg'
  },
  {
    id: 'sinrilik',
    title: 'Sinrilik',
    opk: 'OPK 1 — Tradisi Lisan',
    region: 'Makassar, Sulawesi Selatan',
    islandGroup: 'Sulawesi',
    era: 'Tradisi Lisan',
    summary: 'Tuturan prosa liris Makassar yang dilantunkan dengan iringan kesok-kesok (alat gesek), berisi kisah kepahlawanan, nasihat, dan sejarah.',
    philosophy: 'Suara pencerita adalah jembatan antara masa lalu dan pendengar hari ini.',
    relevance: 'Sinrilik menjadi sumber pendidikan karakter dan sejarah lokal.',
    image: '/images/culture/sulawesi_lontara.jpg'
  }
]

export const TEAM_MEMBERS = [
  {
    name: 'Timothy Shalom Siadari',
    role: 'Ketua Tim · Game & Narrative Developer',
    school: 'SMK Telkom Sidoarjo',
    focus: 'Perancangan konsep lintas zaman, arsitektur Godot 4, alur narasi Budi & Seto, strategi bisnis (BMC), dan integrasi sistem gim.'
  },
  {
    name: 'Arka Jenar Ma’arif',
    role: 'Anggota 1 · Web, Media & Technical Support',
    school: 'BINUS Online Malang',
    focus: 'Pengembangan portal web resmi Back in Culture, distribusi aset digital, integrasi sistem interaktif, dan dukungan uji teknis.'
  },
  {
    name: 'Najwa Khoirotuz Zahra',
    role: 'Anggota 2 · Kurator Budaya & Media Sosial',
    school: 'SMK Telkom Sidoarjo',
    focus: 'Riset 24 entri Nusantara Codex (10 OPK), validasi budaya 4 pulau, penyusunan dialog daerah, dan pengelolaan kanal Instagram edukasi.'
  },
  {
    name: 'David Wahyu Pratomo, S.T.',
    role: 'Guru Pembimbing · Supervisi Akademik',
    school: 'SMK Telkom Sidoarjo',
    focus: 'Pendampingan metodologi rekayasa perangkat lunak, supervisi akademik tim, dan fasilitasi uji coba pembelajaran P5.'
  }
]
