export const CATEGORY_MODULES = [
  {
    id: 'cpu',
    tag: 'Proses & Kontrol',
    title: 'CPU (Prosesor)',
    shortDesc:
      'Otak komputer yang menjalankan instruksi Fetch-Decode-Execute, ALU, dan Control Unit.',
    meta: '4 Topik • Simulasi ALU',
    accentColor: '#7D78E8',
    tintBg: '#EEEEFC',
    overview:
      'Central Processing Unit (CPU) adalah pusat kendali dan pemrosesan seluruh instruksi program di dalam sistem komputer.',
    subTopics: [
      {
        name: 'Arithmetic Logic Unit (ALU)',
        detail: 'Melakukan operasi aritmetika (tambah, kurang, kali) dan logika (AND, OR, NOT, perbandingan).',
      },
      {
        name: 'Control Unit (CU)',
        detail: 'Mengatur lalu lintas data, mengambil instruksi dari memori, lalu mengarahkan komponen terkait.',
      },
      {
        name: 'Register CPU',
        detail: 'Memori super cepat berukuran kecil di dalam chip CPU untuk menyimpan instruksi dan alamat aktif.',
      },
      {
        name: 'Siklus Fetch – Decode – Execute',
        detail: 'Tiga langkah utama CPU: mengambil instruksi dari RAM, menerjemahkannya, lalu mengeksekusi hasil.',
      },
    ],
    funFact: 'Prosesor modern berkecepatan 3,8 GHz mampu menjalankan lebih dari 3,8 miliar siklus clock setiap detik!',
  },
  {
    id: 'ram',
    tag: 'Penyimpanan Kerja',
    title: 'Memori / RAM',
    shortDesc:
      'Memori volatil berkecepatan tinggi, Cache L1–L3, dan hierarki penyimpanan SSD/HDD.',
    meta: '3 Topik • Visual Slot',
    accentColor: '#F79B59',
    tintBg: '#FFF1E6',
    overview:
      'Random Access Memory (RAM) berperan sebagai meja kerja sementara bagi CPU agar program aktif dapat diakses seketika.',
    subTopics: [
      {
        name: 'Sifat Volatil RAM',
        detail: 'Data di dalam RAM bersifat sementara dan akan hilang ketika aliran listrik komputer dimatikan.',
      },
      {
        name: 'Hierarki Memori (Cache L1–L3)',
        detail: 'Cache berada lebih dekat ke inti CPU sehingga jauh lebih cepat daripada RAM DDR4/DDR5.',
      },
      {
        name: 'RAM vs Storage (SSD/HDD)',
        detail: 'RAM menangani data yang sedang berjalan, sedangkan SSD/HDD menyimpan sistem operasi dan file secara permanen.',
      },
    ],
    funFact: 'Membuka banyak tab browser sekaligus membuat kapasitas RAM cepat penuh karena tiap tab menyimpan data aktif di memori.',
  },
  {
    id: 'io',
    tag: 'Input & Output',
    title: 'Perangkat I/O',
    shortDesc:
      'Jembatan interaksi pengguna & komputer: Keyboard, Mouse, Sensor, Monitor, dan Printer.',
    meta: '6 Perangkat • Lab Virtual',
    accentColor: '#1E2025',
    tintBg: '#EEF0F4',
    overview:
      'Perangkat Input/Output (I/O) menghubungkan manusia dan lingkungan luar dengan pemrosesan digital di dalam sistem komputer.',
    subTopics: [
      {
        name: 'Perangkat Input',
        detail: 'Keyboard, Mouse, Scanner, Webcam, dan Mikrofon mengubah aksi fisik atau suara menjadi kode biner.',
      },
      {
        name: 'Perangkat Output',
        detail: 'Monitor, Printer, Speaker, dan Proyektor menyajikan hasil olahan CPU dalam bentuk visual, cetak, atau audio.',
      },
      {
        name: 'Bus & Port Antarmuka',
        detail: 'USB-C, HDMI, dan PCIe menjadi jalur komunikasi standar antara perangkat I/O dengan motherboard.',
      },
    ],
    funFact: 'Layar sentuh (touchscreen) pada ponsel atau laptop berfungsi ganda sebagai perangkat Input sekaligus Output!',
  },
];

export const IPOS_PIPELINE = [
  {
    id: 'input',
    step: '01',
    title: 'Input',
    device: 'Keyboard',
    detail: 'Data mentah atau perintah pengguna diubah menjadi sinyal biner (0 dan 1) lalu dikirim ke sistem.',
  },
  {
    id: 'process',
    step: '02',
    title: 'Proses',
    device: 'CPU + RAM',
    detail: 'Data dimuat ke RAM, lalu CPU melakukan siklus Fetch–Decode–Execute melalui Control Unit dan ALU.',
  },
  {
    id: 'output',
    step: '03',
    title: 'Output',
    device: 'Monitor',
    detail: 'Hasil perhitungan CPU dikirim melalui GPU/Controller untuk ditampilkan ke layar atau dicetak.',
  },
];

export const PC_COMPONENTS = [
  {
    id: 'mainboard',
    name: 'Mainboard',
    spec: 'Socket AM5',
    tag: 'PAPAN',
    slotLabel: 'Motherboard ATX',
    compatText: 'Mainboard ↔ ATX',
    tintBg: '#E8F7F0',
    accentColor: '#38A779',
    hint: 'Pasang Mainboard terlebih dahulu sebagai papan sirkuit utama tempat semua komponen terhubung.',
  },
  {
    id: 'cpu',
    name: 'Processor',
    spec: 'Ryzen 5 7600',
    tag: 'PROSES',
    slotLabel: 'Soket Prosesor AM5',
    compatText: 'CPU ↔ Socket AM5',
    tintBg: '#EEEEFC',
    accentColor: '#7D78E8',
    hint: 'Sejajarkan tanda segitiga pada Processor dengan Soket Prosesor AM5 lalu turunkan perlahan.',
  },
  {
    id: 'ram',
    name: 'Memory',
    spec: '16 GB DDR5',
    tag: 'MEMORI',
    slotLabel: 'DIMM A1 / A2',
    compatText: 'RAM ↔ Slot DDR5',
    tintBg: '#FFF1E6',
    accentColor: '#F79B59',
    hint: 'Cocokkan lekukan modul Memory DDR5 dengan slot DIMM A1 / A2 hingga klip pengunci berbunyi klik.',
  },
  {
    id: 'ssd',
    name: 'Storage',
    spec: 'NVMe 1 TB',
    tag: 'SIMPAN',
    slotLabel: 'Slot M.2 NVMe',
    compatText: 'SSD ↔ M.2 NVMe',
    tintBg: '#EEEEFC',
    accentColor: '#7D78E8',
    hint: 'Sisipkan SSD Storage ke slot M.2 NVMe jalur PCIe untuk kecepatan baca/tulis maksimal.',
  },
  {
    id: 'psu',
    name: 'Power supply',
    spec: '650 W 80+ Gold',
    tag: 'DAYA',
    slotLabel: 'Konektor 24-PIN ATX',
    compatText: 'PSU ↔ 24-PIN ATX',
    tintBg: '#FFF1E6',
    accentColor: '#F79B59',
    hint: 'Hubungkan kabel utama Power supply ke konektor 24-PIN agar seluruh sistem memperoleh aliran daya.',
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    category: 'Troubleshooting Hardware • POST Beep',
    topic: 'Troubleshooting & Arsitektur',
    componentTag: 'Slot DIMM & Modul Memori',
    visualType: 'ram',
    symptoms: ['Kipas CPU Menyala', 'Monitor No Signal', 'Beep Code: 3x Panjang'],
    question:
      'Saat tombol power ditekan, kipas CPU dan lampu motherboard menyala, tetapi layar monitor tetap gelap (No Display) dan terdengar bunyi beep panjang 3 kali saat POST. Komponen manakah yang paling mungkin bermasalah?',
    options: [
      'Power Supply Unit (PSU) kelebihan beban daya saat booting awal',
      'Modul Memori RAM kotor, longgar, atau tidak terpasang sempurna di slot DIMM',
      'Kabel HDMI atau DisplayPort monitor belum terhubung ke port GPU',
      'Baterai CMOS pada motherboard habis sehingga jam sistem tereset',
    ],
    answerIndex: 1,
    explanation:
      'Bunyi beep panjang 3 kali pada fase POST menandakan kegagalan deteksi memori utama. Membersihkan pin emas RAM dan memasangnya kembali hingga klip mengunci biasanya langsung mengatasi masalah.',
  },
  {
    id: 2,
    category: 'Arsitektur CPU',
    topic: 'Komponen Prosesor',
    componentTag: 'ALU & Control Unit',
    visualType: 'cpu',
    symptoms: ['Operasi Aritmetika', 'Logika AND / OR', 'Eksekusi Instruksi'],
    question:
      'Di dalam arsitektur Von Neumann, bagian CPU manakah yang bertanggung jawab mengeksekusi perhitungan aritmetika dan perbandingan logika sebelum hasilnya dikembalikan ke register?',
    options: [
      'Control Unit (CU)',
      'Arithmetic Logic Unit (ALU)',
      'Random Access Memory (RAM)',
      'Northbridge Chipset',
    ],
    answerIndex: 1,
    explanation:
      'ALU (Arithmetic Logic Unit) menangani seluruh operasi hitung (tambah, kurang, kali) dan logika perbandingan, sedangkan Control Unit mengatur alur instruksi.',
  },
  {
    id: 3,
    category: 'Manajemen Termal Hardware',
    topic: 'Troubleshooting & Termal',
    componentTag: 'Heatsink & Pasta Termal',
    visualType: 'cpu',
    symptoms: ['Suhu 98°C', 'Performa Melambat', 'Auto Shutdown'],
    question:
      'Sebuah PC selalu mati mendadak setelah 5 menit menjalankan aplikasi berat. Saat dicek di BIOS, suhu prosesor menyentuh 98°C meski kipas berputar normal. Penyebab yang paling tepat adalah...',
    options: [
      'Kapasitas SSD NVMe hampir penuh',
      'Kabel SATA ke hard disk terlepas',
      'Pasta termal mengering atau heatsink CPU tidak menempel rapat pada IHS prosesor',
      'Resolusi monitor terlalu tinggi untuk GPU',
    ],
    answerIndex: 2,
    explanation:
      'Thermal throttling hingga auto shutdown terjadi untuk melindungi silikon CPU dari panas berlebih akibat perpindahan panas yang terhambat antara permukaan prosesor dan heatsink.',
  },
  {
    id: 4,
    category: 'Hierarki Memori',
    topic: 'Memori & Penyimpanan',
    componentTag: 'Memori Volatil & Cache',
    visualType: 'ram',
    symptoms: ['Listrik Padam', 'Dokumen Belum Save', 'Data Hilang'],
    question:
      'Siswa sedang mengetik laporan di aplikasi pengolah kata namun listrik padam sebelum menekan tombol Save. Mengapa perubahan terakhir tidak tersimpan saat PC dinyalakan ulang?',
    options: [
      'Data aktif masih berada di RAM yang bersifat volatil dan butuh aliran listrik',
      'CPU menghapus seluruh file di SSD secara otomatis saat mati',
      'Monitor tidak mengirimkan sinyal penyimpanan ke keyboard',
      'Power supply memformat ulang partisi sistem operasi',
    ],
    answerIndex: 0,
    explanation:
      'RAM bersifat volatil sehingga muatan listrik penyimpan datanya langsung hilang ketika daya terputus sebelum ditulis permanen ke SSD/HDD.',
  },
  {
    id: 5,
    category: 'Siklus Kerja Komputer',
    topic: 'Alur Data IPOS',
    componentTag: 'Input • Proses • Output',
    visualType: 'io',
    symptoms: ['Keyboard Mengetik', 'CPU Mengolah', 'Monitor Menampilkan'],
    question:
      'Urutan siklus dasar pengolahan data pada sistem komputer (IPOS) dari perintah pengguna hingga tampil di layar adalah...',
    options: [
      'Output → Proses → Input → Storage',
      'Proses → Input → Output → Storage',
      'Input → Proses → Output (& Storage)',
      'Storage → Output → Input → Proses',
    ],
    answerIndex: 2,
    explanation:
      'Sistem komputer menerima data melalui perangkat Input, mengolahnya pada CPU & RAM (Proses), lalu menyajikan hasil lewat Output atau menyimpannya ke Storage.',
  },
  {
    id: 6,
    category: 'Troubleshooting Daya',
    topic: 'Troubleshooting Hardware',
    componentTag: 'Kabel ATX 24-Pin & EPS 8-Pin',
    visualType: 'psu',
    symptoms: ['Tombol Power Mati Total', 'Kipas PSU Diam', 'Lampu Board Padam'],
    question:
      'Setelah selesai merakit PC baru, tombol power casing ditekan tetapi tidak ada reaksi sama sekali: kipas PSU diam dan LED motherboard mati. Langkah pemeriksaan awal yang paling tepat adalah...',
    options: [
      'Mengganti monitor dengan kabel VGA',
      'Memeriksa sakelar I/O di belakang PSU, kabel ATX 24-pin, serta pin Front Panel (PWR_SW)',
      'Melepas baterai CMOS selama 1 jam',
      'Menginstal ulang sistem operasi dari flashdisk',
    ],
    answerIndex: 1,
    explanation:
      'Gejala mati total tanpa kipas berputar umumnya disebabkan sakelar PSU masih di posisi OFF (O), konektor ATX 24-pin belum terkunci, atau kabel header PWR_SW salah pasang.',
  },
  {
    id: 7,
    category: 'Storage & Jalur Bus',
    topic: 'Penyimpanan Sekunder',
    componentTag: 'Slot M.2 PCIe NVMe',
    visualType: 'ssd',
    symptoms: ['Booting 6 Detik', 'Baca 3.500 MB/s', 'Tanpa Piringan'],
    question:
      'Mengapa SSD NVMe M.2 mampu melakukan booting sistem operasi jauh lebih cepat dibandingkan HDD SATA tradisional?',
    options: [
      'NVMe menggunakan piringan magnetik berkecepatan 15.000 RPM',
      'NVMe memakai memori flash NAND dan terhubung langsung ke jalur PCIe berbandwidth tinggi',
      'HDD membutuhkan kartu grafis tambahan untuk membaca file',
      'NVMe menyimpan seluruh data di dalam Cache L1 CPU',
    ],
    answerIndex: 1,
    explanation:
      'SSD NVMe tidak memiliki komponen mekanis bergerak dan berkomunikasi langsung lewat jalur PCI Express, menghilangkan bottleneck antarmuka SATA.',
  },
  {
    id: 8,
    category: 'Troubleshooting Display & GPU',
    topic: 'Troubleshooting Grafis',
    componentTag: 'Port GPU vs Motherboard',
    visualType: 'gpu',
    symptoms: ['PC Menyala Normal', 'Ada Kartu Grafis Diskrit', 'Layar Tetap Gelap'],
    question:
      'Sebuah PC memakai prosesor tanpa grafis terintegrasi (iGPU) dan sudah dipasangi kartu grafis diskrit (GPU). Namun saat kabel HDMI dicolokkan ke port motherboard, layar tetap blank. Apa solusinya?',
    options: [
      'Pindahkan kabel HDMI ke port output langsung pada kartu grafis (GPU)',
      'Cabut RAM dari slot A2 dan pindahkan ke slot PCIe',
      'Ganti kabel daya EPS 8-pin dengan kabel SATA',
      'Tekan tombol Caps Lock tiga kali saat booting',
    ],
    answerIndex: 0,
    explanation:
      'Saat GPU diskrit terpasang dan prosesor tidak memiliki iGPU, sinyal video hanya keluar melalui port HDMI/DisplayPort di bagian belakang kartu grafis.',
  },
  {
    id: 9,
    category: 'Perangkat Input & Output',
    topic: 'Interaksi Perangkat I/O',
    componentTag: 'Perangkat Input/Output',
    visualType: 'io',
    symptoms: ['Menangkap Aksi Fisik', 'Kode Biner', 'Masuk ke Sistem'],
    question:
      'Manakah kelompok perangkat berikut yang seluruhnya berfungsi sebagai Perangkat Input murni dalam sistem komputer?',
    options: [
      'Keyboard, Mouse, dan Scanner',
      'Monitor, Printer, dan Speaker',
      'Keyboard, Monitor, dan SSD',
      'Mouse, Proyektor, dan Mikrofon',
    ],
    answerIndex: 0,
    explanation:
      'Keyboard, Mouse, dan Scanner bertugas mengubah input teks, gerakan, atau dokumen fisik menjadi sinyal digital menuju sistem komputer.',
  },
  {
    id: 10,
    category: 'Representasi Data Biner',
    topic: 'Sistem Bilangan Komputer',
    componentTag: 'Konversi Basis-2 (Biner)',
    visualType: 'binary',
    symptoms: ['Basis-2 (0 dan 1)', '4-Bit Nibble', '1010₂ → Desimal'],
    question:
      'Komputer menyimpan seluruh instruksi dalam bilangan biner (basis-2). Berapakah nilai desimal dari bilangan biner 1010₂?',
    options: ['8', '10', '12', '14'],
    answerIndex: 1,
    explanation:
      'Nilai tempat 4-bit biner dari kiri adalah 8, 4, 2, 1. Maka 1010₂ = (1×8) + (0×4) + (1×2) + (0×1) = 10.',
  },
];
