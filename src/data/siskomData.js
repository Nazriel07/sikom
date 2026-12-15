export const CATEGORY_MODULES = [
  {
    id: 'definisi',
    tag: 'Konsep Dasar',
    title: 'Definisi Sistem Komputer',
    shortDesc:
      'Sekumpulan perangkat yang saling terhubung dan bekerja sistematis menerima data, mengolahnya, dan menghasilkan informasi.',
    meta: '3 Komponen • Dasar',
    accentColor: '#00647D',
    tintBg: '#FFE9E5',
    iconColor: '#A6331B',
    overview:
      'Sistem komputer adalah sekumpulan perangkat yang saling terhubung dan bekerja secara sistematis untuk menerima data, mengolahnya, dan menghasilkan informasi yang bermanfaat bagi pengguna. Agar bisa berfungsi dan membantu pekerjaan sehari-hari, sistem komputer wajib memiliki tiga komponen utama yang tidak bisa dipisahkan, yaitu perangkat keras, perangkat lunak, dan pengguna.',
    subTopics: [
      {
        name: 'Perangkat Keras (Hardware)',
        detail:
          'Seluruh komponen fisik komputer yang memiliki bentuk nyata, dapat dilihat secara langsung, dan dapat disentuh.',
      },
      {
        name: 'Perangkat Lunak (Software)',
        detail:
          'Sekumpulan data elektronik, program, dan instruksi digital yang tersimpan di dalam komputer untuk mengatur serta mengendalikan cara kerja hardware.',
      },
      {
        name: 'Pengguna (Brainware)',
        detail:
          'Manusia yang mengoperasikan, mengendalikan, merancang, dan mengelola sistem komputer.',
      },
    ],
    funFact:
      'Ketiga komponen utama sistem komputer (Hardware, Software, dan Brainware) saling bergantung dan tidak bisa dipisahkan agar komputer dapat berfungsi!',
  },
  {
    id: 'input',
    tag: 'Hardware',
    title: 'Perangkat Input',
    shortDesc:
      'Pintu masuk pertama komputer untuk menangkap data atau perintah lalu mengubahnya menjadi sinyal biner 0 dan 1.',
    meta: '3 Perangkat • Input',
    accentColor: '#A6331B',
    tintBg: '#FFE9E5',
    iconColor: '#A6331B',
    overview:
      'Perangkat input adalah pintu masuk pertama pada komputer. Fungsinya adalah menangkap data, perintah, atau sinyal dari dunia luar (manusia/lingkungan) dan mengubahnya menjadi sinyal digital berupa kode biner 0 dan 1, agar bisa dibaca serta diolah oleh komputer. Tanpa perangkat input, pengguna tidak bisa memberikan perintah apa pun kepada komputer.',
    subTopics: [
      {
        name: 'Keyboard',
        detail:
          'Perangkat input yang berisi susunan tombol huruf, angka, simbol, dan tombol fungsi khusus (Enter, Esc, dan Ctrl). Saat ditekan, keyboard dapat mengirimkan sinyal ke komputer untuk diterjemahkan.',
      },
      {
        name: 'Mouse',
        detail:
          'Perangkat yang mendeteksi gerakan tangan di permukaan datar untuk menggerakkan kursor di layar.',
      },
      {
        name: 'Mikrofon',
        detail:
          'Perangkat input audio yang menangkap getaran gelombang suara analog dari manusia atau lingkungan sekitar, lalu mengubahnya menjadi data audio digital.',
      },
    ],
    funFact:
      'Semua perintah dari perangkat input diterjemahkan menjadi kode biner 0 dan 1 sebelum diproses komputer!',
  },
  {
    id: 'process',
    tag: 'Hardware',
    title: 'Perangkat Proses',
    shortDesc:
      'Pusat kendali dan ruang kerja utama tempat seluruh data mentah dihitung, diterjemahkan, dan diolah menjadi informasi.',
    meta: '3 Komponen • Proses',
    accentColor: '#00647D',
    tintBg: '#FFE9E5',
    iconColor: '#A6331B',
    overview:
      'Setelah data masuk lewat perangkat input, data tersebut dikirim ke perangkat proses. Bagian ini adalah pusat kendali dan ruang kerja utama komputer tempat seluruh data mentah dihitung, diterjemahkan, dan diolah menjadi informasi.',
    subTopics: [
      {
        name: 'CPU (Central Processing Unit)',
        detail:
          'CPU merupakan “otak” komputer yang bertugas mengambil instruksi dari memori, menerjemahkannya, lalu mengeksekusi perhitungan aritmatika dan logika.',
      },
      {
        name: 'RAM (Random Access Memory)',
        detail:
          'Ruang penyimpanan sementara berkecepatan sangat tinggi yang berfungsi agar CPU bisa mengaksesnya dengan instan tanpa harus menunggu lama dari penyimpanan utama, namun RAM bergantung pada daya listrik.',
      },
      {
        name: 'GPU (Graphics Processing Unit)',
        detail:
          'Prosesor khusus yang dirancang untuk mengolah dan merender data visual seperti gambar, video, animasi, dan objek 3D guna meringankan beban kerja CPU dan membuat tampilan antarmuka berjalan mulus.',
      },
    ],
    funFact:
      'GPU membantu meringankan beban kerja CPU saat komputer merender gambar, video, animasi, maupun objek 3D!',
  },
  {
    id: 'output',
    tag: 'Hardware',
    title: 'Perangkat Output',
    shortDesc:
      'Menerjemahkan sinyal digital hasil olahan komputer menjadi bentuk fisik yang dapat dilihat, didengar, atau dibaca manusia.',
    meta: '3 Perangkat • Output',
    accentColor: '#3B2D2A',
    tintBg: '#FFE9E5',
    iconColor: '#A6331B',
    overview:
      'Meskipun data telah selesai diolah oleh perangkat proses, hasilnya masih berupa sinyal digital yang tidak bisa dipahami langsung oleh manusia. Di sinilah peran perangkat output, yaitu menerjemahkan sinyal digital komputer menjadi bentuk fisik yang bisa dilihat, didengar, atau dibaca oleh pengguna.',
    subTopics: [
      {
        name: 'Monitor',
        detail:
          'Perangkat output visual utama yang menampilkan informasi dalam bentuk teks, gambar, dan video secara real-time melalui piksel.',
      },
      {
        name: 'Speaker',
        detail:
          'Perangkat output audio yang menggetarkan membran di dalamnya untuk menghasilkan gelombang suara.',
      },
      {
        name: 'Printer',
        detail:
          'Perangkat output yang mencetak hasil olahan digital seperti dokumen atau foto ke atas media fisik berupa kertas menggunakan tinta.',
      },
    ],
    funFact:
      'Tanpa perangkat output, hasil olahan komputer hanyalah sinyal digital yang tidak bisa dilihat atau didengar manusia secara langsung!',
  },
  {
    id: 'software',
    tag: 'Perangkat Lunak',
    title: 'Komponen Perangkat Lunak (Software)',
    shortDesc:
      'Sekumpulan data elektronik, program, dan instruksi digital untuk mengatur serta mengendalikan cara kerja hardware.',
    meta: '4 Kategori • Software',
    accentColor: '#2C694E',
    tintBg: '#AEEECB',
    iconColor: '#2C694E',
    overview:
      'Software atau perangkat lunak adalah sekumpulan data elektronik, program, dan instruksi digital yang tersimpan di dalam komputer untuk mengatur serta mengendalikan cara kerja perangkat keras (hardware). Berbeda dengan hardware, software tidak memiliki bentuk fisik yang bisa disentuh dan berupa kode-kode perintah yang membuat komputer dapat menjalankan berbagai tugas sesuai keinginan pengguna.',
    subTopics: [
      {
        name: 'Sistem Operasi',
        detail:
          'Perangkat lunak inti yang pertama kali berjalan saat komputer dinyalakan dan bertugas sebagai jembatan penghubung antara pengguna, program aplikasi, dan perangkat keras. OS mengelola alokasi RAM, penyimpanan file, perangkat I/O, dan tampilan antarmuka. Contoh: Windows, Linux, dan macOS.',
      },
      {
        name: 'Program Aplikasi',
        detail:
          'Perangkat lunak yang dirancang khusus untuk membantu pengguna menyelesaikan aktivitas spesifik secara langsung. Contohnya seperti Microsoft Word, Google Docs, dan Adobe Photoshop.',
      },
      {
        name: 'Bahasa Pemrograman',
        detail:
          'Perangkat lunak berupa kosakata, simbol, dan aturan tata bahasa (sintaks) khusus yang digunakan oleh programmer untuk menulis daftar instruksi agar komputer mau melakukan tugas tertentu—mulai dari sistem operasi, aplikasi, situs web, hingga gim.',
      },
      {
        name: 'Utility Software (Program Bantu)',
        detail:
          'Perangkat lunak pendukung yang dirancang khusus untuk merawat, mengamankan, mendiagnosis, dan mengoptimalkan kinerja sistem komputer agar tetap berjalan stabil, cepat, dan terhindar dari kerusakan sistem. Contohnya seperti antivirus dan disk cleaner.',
      },
    ],
    funFact:
      'Tanpa sistem operasi, komputer hanyalah rangkaian elektronik mati yang tidak bisa memahami perintah manusia!',
  },
  {
    id: 'brainware',
    tag: 'Pengguna',
    title: 'Komponen Pengguna (Brainware)',
    shortDesc:
      'Manusia yang mengoperasikan, mengendalikan, merancang, dan mengelola sistem komputer.',
    meta: '4 Tingkatan • Brainware',
    accentColor: '#A6331B',
    tintBg: '#FFE9E5',
    iconColor: '#A6331B',
    overview:
      'Brainware adalah manusia yang mengoperasikan, mengendalikan, merancang, dan mengelola sistem komputer. Secanggih apa pun spesifikasi perangkat keras dan selengkap apa pun perangkat lunaknya, komputer tetap membutuhkan kendali dan kecerdasan manusia untuk menentukan tujuan penggunaannya.',
    subTopics: [
      {
        name: 'Operator / End-User',
        detail:
          'Orang yang menjalankan aplikasi komputer untuk kebutuhan sehari-hari, seperti pelajar yang mengetik tugas, kasir minimarket, atau desainer grafis.',
      },
      {
        name: 'Programmer',
        detail:
          'Orang yang merancang dan menulis kode program menggunakan bahasa pemrograman untuk menciptakan perangkat lunak baru.',
      },
      {
        name: 'System Analyst',
        detail:
          'Orang yang merancang alur kerja sistem secara keseluruhan, menganalisis kebutuhan pengguna, serta merumuskan solusi teknologi sebelum dibuat oleh programmer.',
      },
      {
        name: 'Administrator',
        detail:
          'Orang yang bertugas mengelola, memelihara keamanan, dan memastikan server atau jaringan komputer suatu instansi berjalan lancar tanpa kendala.',
      },
    ],
    funFact:
      'Secanggih apa pun hardware dan selengkap apa pun software, komputer tetap membutuhkan kecerdasan manusia untuk menentukan tujuan penggunaannya!',
  },
  {
    id: 'sistem-kerja',
    tag: 'Alur Sistem',
    title: 'Siklus Kerja Hardware (Input → Proses → Output)',
    shortDesc:
      'Alur kerja sistematis perangkat keras dalam menerima, mengolah, dan menyajikan informasi.',
    meta: 'IPOS • Siklus Data',
    accentColor: '#3B2D2A',
    tintBg: '#FBE3DE',
    iconColor: '#A6331B',
    overview:
      'Hardware atau perangkat keras adalah seluruh komponen fisik komputer yang memiliki bentuk nyata, dapat dilihat secara langsung, dan dapat disentuh. Dalam cara kerjanya, hardware tidak bekerja secara acak, melainkan mengikuti siklus pengolahan data Input, Proses, dan Output.',
    subTopics: [
      {
        name: '1. Tahap Input',
        detail:
          'Perangkat input (Keyboard, Mouse, Mikrofon) menangkap data atau perintah manusia lalu mengubahnya menjadi kode biner 0 dan 1.',
      },
      {
        name: '2. Tahap Proses',
        detail:
          'Data biner dikirim ke perangkat proses (CPU, RAM, GPU) untuk dihitung, diterjemahkan, dan dirender menjadi informasi.',
      },
      {
        name: '3. Tahap Output',
        detail:
          'Hasil digital diterjemahkan perangkat output (Monitor, Speaker, Printer) menjadi tampilan visual, suara, atau cetakan kertas.',
      },
    ],
    funFact: 'Siklus dasar hardware berlangsung terstruktur: Input → Proses → Output!',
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

export const IPOS_SCENARIOS = [
  {
    id: 'ketik',
    label: "Ketik Huruf 'A'",
    stages: [
      {
        id: 'input',
        step: '01',
        title: 'Input',
        device: 'Keyboard',
        packet: "Key 'A' → 01000001",
        detail: "Tombol 'A' ditekan dan diubah menjadi kode ASCII biner 01000001.",
      },
      {
        id: 'process',
        step: '02',
        title: 'Proses',
        device: 'CPU + RAM',
        packet: 'ASCII 65 → Glyph A',
        detail: 'Data biner masuk ke RAM lalu CPU menerjemahkan bentuk huruf untuk dirender.',
      },
      {
        id: 'output',
        step: '03',
        title: 'Output',
        device: 'Monitor',
        packet: "Tampil 'A' di Layar",
        detail: "Piksel huruf 'A' dikirim ke layar monitor sehingga terlihat oleh pengguna.",
      },
      {
        id: 'storage',
        step: '04',
        title: 'Storage',
        device: 'SSD NVMe',
        packet: 'Simpan ke Dokumen',
        detail: 'Saat Save ditekan, karakter disimpan permanen sebagai blok data di SSD.',
      },
    ],
  },
  {
    id: 'audio',
    label: 'Putar Audio',
    stages: [
      {
        id: 'input',
        step: '01',
        title: 'Input',
        device: 'Mouse (Klik Play)',
        packet: 'Klik Play (X:420, Y:180)',
        detail: 'Mouse mengirim koordinat klik tombol Play ke sistem operasi.',
      },
      {
        id: 'process',
        step: '02',
        title: 'Proses',
        device: 'CPU + RAM',
        packet: 'Decode MP3 → PCM',
        detail: 'CPU mendekode data audio dari RAM menjadi sinyal gelombang digital PCM.',
      },
      {
        id: 'output',
        step: '03',
        title: 'Output',
        device: 'Speaker',
        packet: 'Gelombang Suara ♪',
        detail: 'Audio DAC mengubah sinyal digital menjadi suara terdengar melalui speaker.',
      },
      {
        id: 'storage',
        step: '04',
        title: 'Storage',
        device: 'SSD NVMe',
        packet: 'Catat Riwayat Putar',
        detail: 'Aplikasi menulis timestamp dan posisi terakhir lagu ke penyimpanan SSD.',
      },
    ],
  },
  {
    id: 'dokumen',
    label: 'Cetak Tugas',
    stages: [
      {
        id: 'input',
        step: '01',
        title: 'Input',
        device: 'Shortcut Ctrl+P',
        packet: 'Perintah Print Job',
        detail: 'Kombinasi tombol Ctrl+P mengirim instruksi cetak ke antrean sistem.',
      },
      {
        id: 'process',
        step: '02',
        title: 'Proses',
        device: 'CPU + RAM',
        packet: 'Spooling Halaman PDF',
        detail: 'CPU menyusun tata letak halaman di RAM sebelum dikirim ke port printer.',
      },
      {
        id: 'output',
        step: '03',
        title: 'Output',
        device: 'Printer & Monitor',
        packet: 'Cetak Kertas + Preview',
        detail: 'Pratinjau tampil di monitor sekaligus dokumen fisik dicetak oleh printer.',
      },
      {
        id: 'storage',
        step: '04',
        title: 'Storage',
        device: 'SSD NVMe',
        packet: 'Arsip Log Cetak',
        detail: 'Salinan file dan riwayat cetak tersimpan aman di dalam folder dokumen SSD.',
      },
    ],
  },
];

export const CPU_CYCLE_PRESETS = [
  {
    id: 'add',
    label: 'Hitung 5 + 3',
    instruction: 'ADD R1, 5, 3',
    steps: [
      {
        phase: 'FETCH',
        title: 'Fetch (Ambil Instruksi)',
        activeUnit: 'ram',
        activeBus: 'Address Bus → Data Bus',
        pc: '0x01',
        ir: 'ADD 5, 3',
        acc: '0',
        detail: 'Control Unit membaca instruksi ADD 5, 3 dari alamat RAM 0x01 ke Instruction Register.',
      },
      {
        phase: 'DECODE',
        title: 'Decode (Terjemahkan)',
        activeUnit: 'cu',
        activeBus: 'Control Bus',
        pc: '0x02',
        ir: 'OP: ADD | A:5 B:3',
        acc: '0',
        detail: 'Control Unit memecah instruksi menjadi kode operasi penjumlahan dan dua angka operand.',
      },
      {
        phase: 'EXECUTE',
        title: 'Execute (Eksekusi ALU)',
        activeUnit: 'alu',
        activeBus: 'Internal CPU Bus',
        pc: '0x02',
        ir: '5 + 3 = 8',
        acc: '8',
        detail: 'ALU menjumlahkan 5 + 3 dan menghasilkan nilai biner 00001000 (desimal 8).',
      },
      {
        phase: 'STORE',
        title: 'Store (Simpan Hasil)',
        activeUnit: 'register',
        activeBus: 'Data Bus → Register',
        pc: '0x02',
        ir: 'SELESAI',
        acc: '8',
        detail: 'Hasil 8 disimpan ke Register Accumulator (ACC) dan siap ditampilkan ke program.',
      },
    ],
  },
  {
    id: 'mul',
    label: 'Kali 4 × 6',
    instruction: 'MUL R2, 4, 6',
    steps: [
      {
        phase: 'FETCH',
        title: 'Fetch (Ambil Instruksi)',
        activeUnit: 'ram',
        activeBus: 'Address Bus → Data Bus',
        pc: '0x04',
        ir: 'MUL 4, 6',
        acc: '0',
        detail: 'Control Unit mengambil instruksi perkalian MUL 4, 6 dari alamat memori 0x04.',
      },
      {
        phase: 'DECODE',
        title: 'Decode (Terjemahkan)',
        activeUnit: 'cu',
        activeBus: 'Control Bus',
        pc: '0x05',
        ir: 'OP: MUL | A:4 B:6',
        acc: '0',
        detail: 'Control Unit menyiapkan unit pengali di ALU serta memuat operand 4 dan 6.',
      },
      {
        phase: 'EXECUTE',
        title: 'Execute (Eksekusi ALU)',
        activeUnit: 'alu',
        activeBus: 'Internal CPU Bus',
        pc: '0x05',
        ir: '4 × 6 = 24',
        acc: '24',
        detail: 'ALU menghitung perkalian 4 × 6 dan menghasilkan nilai 24 dalam bentuk biner.',
      },
      {
        phase: 'STORE',
        title: 'Store (Simpan Hasil)',
        activeUnit: 'register',
        activeBus: 'Data Bus → Register',
        pc: '0x05',
        ir: 'SELESAI',
        acc: '24',
        detail: 'Nilai 24 ditulis kembali ke Register Accumulator agar bisa dipakai instruksi berikutnya.',
      },
    ],
  },
  {
    id: 'cmp',
    label: 'Banding 9 > 4',
    instruction: 'CMP 9, 4',
    steps: [
      {
        phase: 'FETCH',
        title: 'Fetch (Ambil Instruksi)',
        activeUnit: 'ram',
        activeBus: 'Address Bus → Data Bus',
        pc: '0x08',
        ir: 'CMP 9 > 4',
        acc: '—',
        detail: 'Control Unit mengambil instruksi perbandingan logika CMP 9, 4 dari RAM 0x08.',
      },
      {
        phase: 'DECODE',
        title: 'Decode (Terjemahkan)',
        activeUnit: 'cu',
        activeBus: 'Control Bus',
        pc: '0x09',
        ir: 'OP: CMP | 9 vs 4',
        acc: '—',
        detail: 'Control Unit mengarahkan ALU untuk menjalankan operasi perbandingan logika.',
      },
      {
        phase: 'EXECUTE',
        title: 'Execute (Eksekusi ALU)',
        activeUnit: 'alu',
        activeBus: 'Internal CPU Bus',
        pc: '0x09',
        ir: '9 > 4 → TRUE (1)',
        acc: 'TRUE (1)',
        detail: 'ALU membandingkan nilai 9 dan 4 lalu menyalakan flag logika TRUE (bit 1).',
      },
      {
        phase: 'STORE',
        title: 'Store (Simpan Flag)',
        activeUnit: 'register',
        activeBus: 'Control Bus → Status',
        pc: '0x09',
        ir: 'SELESAI',
        acc: 'TRUE (1)',
        detail: 'Status TRUE (1) tersimpan di register flag untuk menentukan percabangan program.',
      },
    ],
  },
];

export const POWER_WORKLOAD_PROFILES = [
  {
    id: 'idle',
    label: 'Siaga (Idle)',
    watts: 65,
    maxWatts: 650,
    tempC: 38,
    rpm: 1050,
    fanDuration: '1.8s',
    rails: [
      { label: '+12V (CPU & GPU)', percent: 18, color: '#A6331B' },
      { label: '+5V (SSD & USB)', percent: 25, color: '#C84B31' },
      { label: '+3.3V (Chipset Board)', percent: 22, color: '#2C694E' },
    ],
    summary: 'Konsumsi daya rendah, kipas berputar pelan menjaga suhu tetap sejuk.',
  },
  {
    id: 'belajar',
    label: 'Belajar & Coding',
    watts: 185,
    maxWatts: 650,
    tempC: 54,
    rpm: 1650,
    fanDuration: '0.95s',
    rails: [
      { label: '+12V (CPU & GPU)', percent: 45, color: '#A6331B' },
      { label: '+5V (SSD & USB)', percent: 48, color: '#C84B31' },
      { label: '+3.3V (Chipset Board)', percent: 38, color: '#2C694E' },
    ],
    summary: 'Beban prosesor meningkat, suplai +12V naik dan RPM kipas menyesuaikan suhu.',
  },
  {
    id: 'render',
    label: 'Render 3D / Berat',
    watts: 420,
    maxWatts: 650,
    tempC: 74,
    rpm: 2450,
    fanDuration: '0.45s',
    rails: [
      { label: '+12V (CPU & GPU)', percent: 82, color: '#A6331B' },
      { label: '+5V (SSD & USB)', percent: 68, color: '#C84B31' },
      { label: '+3.3V (Chipset Board)', percent: 56, color: '#2C694E' },
    ],
    summary: 'Beban puncak aktif: kipas berputar cepat dan PSU menyalurkan daya tinggi stabil.',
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
    tintBg: '#DDF6E8',
    accentColor: '#2C694E',
    hint: 'Pasang Mainboard terlebih dahulu sebagai papan sirkuit utama tempat semua komponen terhubung.',
  },
  {
    id: 'cpu',
    name: 'Processor',
    spec: 'Ryzen 5 7600',
    tag: 'PROSES',
    slotLabel: 'Soket Prosesor AM5',
    compatText: 'CPU ↔ Socket AM5',
    tintBg: '#FFE9E5',
    accentColor: '#A6331B',
    hint: 'Sejajarkan tanda segitiga pada Processor dengan Soket Prosesor AM5 lalu turunkan perlahan.',
  },
  {
    id: 'ram',
    name: 'Memory',
    spec: '16 GB DDR5',
    tag: 'MEMORI',
    slotLabel: 'DIMM A1 / A2',
    compatText: 'RAM ↔ Slot DDR5',
    tintBg: '#FBE3DE',
    accentColor: '#C84B31',
    hint: 'Cocokkan lekukan modul Memory DDR5 dengan slot DIMM A1 / A2 hingga klip pengunci berbunyi klik.',
  },
  {
    id: 'ssd',
    name: 'Storage',
    spec: 'NVMe 1 TB',
    tag: 'SIMPAN',
    slotLabel: 'Slot M.2 NVMe',
    compatText: 'SSD ↔ M.2 NVMe',
    tintBg: '#FFE9E5',
    accentColor: '#A6331B',
    hint: 'Sisipkan SSD Storage ke slot M.2 NVMe jalur PCIe untuk kecepatan baca/tulis maksimal.',
  },
  {
    id: 'psu',
    name: 'Power supply',
    spec: '650 W 80+ Gold',
    tag: 'DAYA',
    slotLabel: 'Konektor 24-PIN ATX',
    compatText: 'PSU ↔ 24-PIN ATX',
    tintBg: '#FBE3DE',
    accentColor: '#C84B31',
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
