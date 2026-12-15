/**
 * Pemetaan mesh di dalam model 3D `public/models/pc.glb` ke komponen logis sistem komputer,
 * lengkap dengan konfigurasi kipas, LED RGB, vektor exploded-view, dan info edukatif.
 */

export const PART_META = {
  mainboard: {
    id: 'mainboard',
    name: 'Mainboard (Motherboard)',
    spec: 'ASUS PRIME B650 • ATX Socket AM5',
    role: 'Papan sirkuit utama yang menjadi pusat koneksi fisik dan komunikasi data antara CPU, RAM, GPU, SSD, serta perangkat input/output.',
    howItWorks: 'Menyalurkan daya listrik dari konektor 24-pin PSU ke seluruh slot dan mengatur jalur bus data agar setiap komponen saling terkoordinasi saat POST maupun bekerja.',
    powerRail: '+12V, +5V, +3.3V (24-Pin ATX)',
    accentColor: '#2C694E',
    darkAccent: '#95D4B3',
    darkBg: '#12533A',
    badge: 'PAPAN UTAMA',
    installable: true,
    explodeOffset: [0, 0, -0.35],
    dropOffset: [0, 0, 1.3],
    bounds: { center: [-0.498, 0.385, -0.428], size: [2.553, 2.904, 0.314] },
    focusCamera: { position: [0.05, 0.38, 3.75], target: [-0.45, 0.38, -0.45] },
  },
  cpu: {
    id: 'cpu',
    name: 'Processor & Pendingin CPU',
    spec: 'AMD Ryzen 5 7600 + Heatsink Fan RGB',
    role: 'Otak komputer yang membaca, menerjemahkan, dan mengeksekusi instruksi program melalui siklus Fetch–Decode–Execute.',
    howItWorks: 'Control Unit mengambil instruksi dari RAM, lalu ALU menghitung operasi aritmetika/logika. Panas yang dihasilkan dilepas oleh heatsink dan kipas pendingin aktif di atasnya.',
    powerRail: '+12V EPS (8-Pin CPU)',
    accentColor: '#A6331B',
    darkAccent: '#FFB4A4',
    darkBg: '#640D00',
    badge: 'PROSESOR',
    installable: true,
    explodeOffset: [0, 0.15, 1.15],
    dropOffset: [0, 0.3, 1.8],
    bounds: { center: [-0.485, 0.82, -0.48], size: [0.76, 0.78, 0.14] },
    focusCamera: { position: [0.18, 1.0, 2.55], target: [-0.48, 0.82, -0.48] },
  },
  ram: {
    id: 'ram',
    name: 'Memory RAM (4x Modul DIMM)',
    spec: '16 GB DDR5 Dual/Quad Channel RGB',
    role: 'Memori kerja sementara (volatil) berkecepatan tinggi untuk menampung data dan program yang sedang aktif dijalankan.',
    howItWorks: 'Menyediakan akses baca/tulis jauh lebih cepat daripada SSD sehingga CPU tidak menunggu lama. Data di RAM akan hilang otomatis ketika aliran listrik dimatikan.',
    powerRail: '+1.1V VDD / +3.3V SPD',
    accentColor: '#C84B31',
    darkAccent: '#FFB4A4',
    darkBg: '#58413C',
    badge: 'MEMORI',
    installable: true,
    explodeOffset: [0.35, 0.12, 1.15],
    dropOffset: [0.25, 0.25, 1.6],
    bounds: { center: [0.298, 0.847, -0.327], size: [0.567, 1.585, 0.424] },
    focusCamera: { position: [1.05, 1.05, 2.85], target: [0.3, 0.85, -0.3] },
  },
  ssd: {
    id: 'ssd',
    name: 'Storage Drive (SSD)',
    spec: 'NVMe / SATA Solid State 1 TB',
    role: 'Media penyimpanan permanen (non-volatil) untuk menyimpan sistem operasi, aplikasi, proyek multimedia, dan dokumen pengguna.',
    howItWorks: 'Menggunakan chip memori flash NAND tanpa piringan mekanis sehingga waktu booting OS dan transfer file besar berlangsung sangat cepat dan tahan guncangan.',
    powerRail: '+3.3V / +5V',
    accentColor: '#00647D',
    darkAccent: '#77D2F3',
    darkBg: '#003544',
    badge: 'PENYIMPANAN',
    installable: true,
    explodeOffset: [0.85, -0.25, 0.85],
    dropOffset: [1.1, -0.1, 1.4],
    bounds: { center: [1.156, -1.03, -0.156], size: [0.606, 0.329, 0.599] },
    focusCamera: { position: [2.1, -0.55, 2.75], target: [1.15, -1.03, -0.15] },
  },
  psu: {
    id: 'psu',
    name: 'Power Supply Unit (PSU)',
    spec: '650 W 80+ Gold Modular',
    role: 'Unit catu daya yang mengubah arus listrik AC dari stopkontak menjadi arus DC bertegangan stabil untuk seluruh komponen PC.',
    howItWorks: 'Membagi daya ke jalur +12V (CPU, GPU, kipas), +5V (SSD, USB), dan +3.3V (chipset), serta dilengkapi kipas internal untuk menjaga suhu komponen daya.',
    powerRail: 'Input AC 220V → Output DC 650W',
    accentColor: '#C84B31',
    darkAccent: '#FFB4A4',
    darkBg: '#58413C',
    badge: 'CATU DAYA',
    installable: true,
    explodeOffset: [-0.55, -0.75, 0.75],
    dropOffset: [-0.9, -0.35, 1.4],
    bounds: { center: [-1.009, -1.549, 0.009], size: [1.475, 0.744, 1.103] },
    focusCamera: { position: [-0.25, -0.85, 3.15], target: [-1.0, -1.55, 0.0] },
  },
  gpu: {
    id: 'gpu',
    name: 'Kartu Grafis (GPU Diskrit)',
    spec: 'Dual-Fan PCIe x16 + RGB Bar',
    role: 'Prosesor grafis khusus yang mempercepat rendering gambar, video, animasi, dan objek 3D ke layar monitor.',
    howItWorks: 'Memiliki ribuan core paralel untuk mengolah piksel dan shader secara bersamaan, didinginkan oleh dua kipas ganda di bagian bawah shroud.',
    powerRail: '+12V PCIe (75W Slot + 8-Pin)',
    accentColor: '#2C694E',
    darkAccent: '#95D4B3',
    darkBg: '#12533A',
    badge: 'GRAFIS',
    installable: false,
    explodeOffset: [-0.15, -0.22, 1.45],
    dropOffset: [0, -0.2, 1.7],
    bounds: { center: [-0.738, -0.235, -0.003], size: [2.018, 0.424, 1.065] },
    focusCamera: { position: [0.2, 0.15, 3.25], target: [-0.74, -0.24, 0.0] },
  },
  case: {
    id: 'case',
    name: 'Casing PC & Kipas Pendingin',
    spec: 'Mid-Tower ATX + 6 Kipas Airflow RGB',
    role: 'Rangka pelindung seluruh hardware sekaligus pengatur sirkulasi udara (airflow) agar suhu komponen tetap stabil.',
    howItWorks: '3 kipas depan menarik udara dingin masuk melewati CPU & GPU, lalu 2 kipas atas dan 1 kipas belakang membuang udara panas keluar casing.',
    powerRail: '+12V Fan Hub & Front I/O',
    accentColor: '#8C716B',
    darkAccent: '#E0BFB9',
    darkBg: '#40312E',
    badge: 'CASING & AIRFLOW',
    installable: false,
    explodeOffset: [0, 0, -0.2],
    dropOffset: [0, 0, 0],
    bounds: { center: [0.029, 0, 0], size: [3.491, 4.2, 1.403] },
    focusCamera: { position: [2.75, 1.25, 4.7], target: [0.05, -0.05, 0] },
  },
};

// Daftar eksplisit nama mesh pada `public/models/pc.glb` untuk setiap komponen.
export const CPU_COOLER_FAN_MESHES = new Set([
  'Cylinder.058_TexturaComp_0',
  'Gear.018_TexturaComp_0',
  'Cylinder.057_Ems.Azul_0',
]);

const CPU_MESHES = new Set([
  'Cube.080_TexturaComp_0',
  'Cube.143_TexturaComp_0',
  'Cube.144_TexturaComp_0',
  'Cylinder.058_TexturaComp_0',
  'Gear.018_TexturaComp_0',
  'Cylinder.057_Ems.Azul_0',
]);

const RAM_MESHES = new Set([
  'Cube.079_TexturaComp_0',
  'Cube.108_TexturaComp_0',
  'Cube.109_Emis.Roxo_0',
  'Cube.110_TexturaComp_0',
  'Cube.111_TexturaComp_0',
  'Cube.112_Ems.Azul_0',
  'Cube.113_TexturaComp_0',
  'Cube.114_TexturaComp_0',
  'Cube.115_Emis.Roxo_0',
  'Cube.116_TexturaComp_0',
  'Cube.117_TexturaComp_0',
  'Cube.118_Ems.Azul_0',
]);

const SSD_MESHES = new Set([
  'Cube.152_TexturaComp_0',
  'Cube.153_TexturaComp_0',
  'Cube.154_TexturaComp_0',
  'Cube.155_TexturaComp_0',
]);

const PSU_MESHES = new Set([
  'Cube.149_TexturaComp_0',
  'Cube.150_TexturaComp_0',
  'Cylinder.059_TexturaComp_0',
  'Gear.019_TexturaComp_0',
  'Cube.151_TexturaComp_0',
  'Plane.008_TexturaComp_0',
  'Plane.009_TexturaComp_0',
  'Cube.156_TexturaComp_0',
  'Cube.157_TexturaComp_0',
]);

const GPU_MESHES = new Set([
  'Cube.137_TexturaComp_0',
  'Cube.107_Ems.Azul_0',
  'Cube.138_TexturaComp_0',
  'Cube.139_TexturaComp_0',
  'Cube.140_TexturaComp_0',
  'Cube.141_TexturaComp_0',
  'Cube.142_TexturaComp_0',
  'Cylinder.055_TexturaComp_0',
  'Gear.016_TexturaComp_0',
  'Cylinder.056_TexturaComp_0',
  'Gear.017_TexturaComp_0',
]);

const MAINBOARD_MESHES = new Set([
  'Cube.078_TexturaComp_0',
  'Cube.081_TexturaComp_0',
  'Cube.082_TexturaComp_0',
  'Cube.083_TexturaComp_0',
  'Cube.084_TexturaComp_0',
  'Cube.085_TexturaComp_0',
  'Cube.086_TexturaComp_0',
  'Cube.087_TexturaComp_0',
  'Cube.088_TexturaComp_0',
  'Cube.089_TexturaComp_0',
  'Cube.090_TexturaComp_0',
  'Cube.091_TexturaComp_0',
  'Cube.092_TexturaComp_0',
  'Cube.093_TexturaComp_0',
  'Cube.094_TexturaComp_0',
  'Cube.095_TexturaComp_0',
  'Cube.096_TexturaComp_0',
  'Cube.097_TexturaComp_0',
  'Cube.098_TexturaComp_0',
  'Cube.099_TexturaComp_0',
  'Cube.100_TexturaComp_0',
  'Cube.101_TexturaComp_0',
  'Cube.102_TexturaComp_0',
  'Cube.103_TexturaComp_0',
  'Cube.104_TexturaComp_0',
  'Cube.105_TexturaComp_0',
  'Cube.106_TexturaComp_0',
  'Cube.119_TexturaComp_0',
  'Cube.120_TexturaComp_0',
  'Cube.121_TexturaComp_0',
  'Cube.122_TexturaComp_0',
  'Cube.123_TexturaComp_0',
  'Cube.124_TexturaComp_0',
  'Cylinder.030_TexturaComp_0',
  'Cylinder.031_TexturaComp_0',
  'Cylinder.032_TexturaComp_0',
  'Cylinder.033_TexturaComp_0',
  'Cylinder.034_TexturaComp_0',
  'Cylinder.035_TexturaComp_0',
  'Cylinder.036_TexturaComp_0',
  'Cylinder.037_TexturaComp_0',
  'Cylinder.038_TexturaComp_0',
  'Cylinder.039_TexturaComp_0',
  'Cylinder.040_TexturaComp_0',
  'Cylinder.041_TexturaComp_0',
  'Cylinder.042_TexturaComp_0',
  'Cylinder.043_TexturaComp_0',
  'Cylinder.044_TexturaComp_0',
  'Cylinder.045_TexturaComp_0',
  'Cylinder.046_TexturaComp_0',
]);

// Mesh bagian depan/atas casing yang ikut bergeser keluar saat mode Exploded View
export const FRONT_PANEL_MESHES = new Set([
  'Cube.147_AcrilicoFans_0',
  'Cylinder.052_Ems.Azul_0',
  'Gear.013_TexturaComp_0',
  'Cube.134_AcrilicoFans_0',
  'Cylinder.063_TexturaComp_0',
  'Cylinder.053_Ems.Azul_0',
  'Gear.014_TexturaComp_0',
  'Cube.135_AcrilicoFans_0',
  'Cylinder.064_TexturaComp_0',
  'Cylinder.054_Ems.Azul_0',
  'Gear.015_TexturaComp_0',
  'Cube.136_AcrilicoFans_0',
  'Cylinder.065_TexturaComp_0',
]);

export const TOP_FANS_MESHES = new Set([
  'Cylinder.050_Emis.Roxo_0',
  'Gear.011_TexturaComp_0',
  'Cube.132_AcrilicoFans_0',
  'Cylinder.060_TexturaComp_0',
  'Plane.006_TexturaComp_0',
  'Cylinder.051_Emis.Roxo_0',
  'Gear.012_TexturaComp_0',
  'Cube.133_AcrilicoFans_0',
  'Cylinder.062_TexturaComp_0',
  'Plane.007_TexturaComp_0',
]);

export const REAR_FAN_MESHES = new Set([
  'Cylinder.049_Emis.Roxo_0',
  'Gear.010_TexturaComp_0',
  'Cube.131_AcrilicoFans_0',
  'Cylinder.061_TexturaComp_0',
  'Plane.005_TexturaComp_0',
]);

export const POWER_IO_MESHES = new Set([
  'Cube.127_TexturaComp_0',
  'Cube.128_TexturaComp_0',
  'Cube.129_TexturaComp_0',
  'Cube.130_TexturaComp_0',
  'Cylinder.047_TexturaComp_0',
  'Cylinder.048_TexturaComp_0',
]);

export const CASE_SHELL_MESHES = new Set([
  'Cube.145_TexturaComp_0',
  'Cube.146_TexturaComp_0',
  'Cube.125_TexturaComp_0',
  'Cube.126_TexturaComp_0',
]);

export const FAN_MESH_CONFIG = {
  'Gear.010_TexturaComp_0': { partId: 'case', label: 'Rear Exhaust Fan', speedScale: 1.0 },
  'Gear.011_TexturaComp_0': { partId: 'case', label: 'Top Exhaust Fan 1', speedScale: 0.95 },
  'Gear.012_TexturaComp_0': { partId: 'case', label: 'Top Exhaust Fan 2', speedScale: 0.95 },
  'Gear.013_TexturaComp_0': { partId: 'case', label: 'Front Intake Fan 1', speedScale: 1.05 },
  'Gear.014_TexturaComp_0': { partId: 'case', label: 'Front Intake Fan 2', speedScale: 1.05 },
  'Gear.015_TexturaComp_0': { partId: 'case', label: 'Front Intake Fan 3', speedScale: 1.05 },
  'Gear.016_TexturaComp_0': { partId: 'gpu', label: 'GPU Fan 1', speedScale: 1.15 },
  'Gear.017_TexturaComp_0': { partId: 'gpu', label: 'GPU Fan 2', speedScale: 1.15 },
  'Gear.018_TexturaComp_0': { partId: 'cpu', label: 'CPU Cooler Fan', speedScale: 1.25 },
  'Gear.019_TexturaComp_0': { partId: 'psu', label: 'PSU Cooling Fan', speedScale: 0.85 },
};

export const CAMERA_PRESETS = [
  { id: 'isometric', label: '3/4 Isometrik', position: [2.75, 1.25, 4.7], target: [0.05, -0.05, 0] },
  { id: 'interior', label: 'Interior', position: [0.05, 0.05, 5.1], target: [0.05, -0.05, 0] },
  { id: 'front', label: 'Depan', position: [5.1, 0.2, 0.65], target: [0.2, -0.05, 0] },
  { id: 'rear', label: 'Belakang', position: [-5.0, 0.35, 0.6], target: [-0.1, -0.05, 0] },
  { id: 'top', label: 'Atas', position: [0.2, 5.2, 1.15], target: [0, 0, 0] },
];

export const RGB_MODES = [
  { id: 'periwinkle', label: 'SiskomLab Warm', swatch: '#A6331B' },
  { id: 'default', label: 'Bawaan 3D', swatch: '#00647D' },
  { id: 'thermal', label: 'Indikator Suhu', swatch: '#C84B31' },
  { id: 'rainbow', label: 'Spektrum RGB', swatch: '#2C694E' },
  { id: 'off', label: 'LED Mati', swatch: '#8C716B' },
];

export function resolveMeshPartId(meshName) {
  if (!meshName) return 'case';
  if (CPU_MESHES.has(meshName)) return 'cpu';
  if (RAM_MESHES.has(meshName)) return 'ram';
  if (SSD_MESHES.has(meshName)) return 'ssd';
  if (PSU_MESHES.has(meshName)) return 'psu';
  if (GPU_MESHES.has(meshName)) return 'gpu';
  if (MAINBOARD_MESHES.has(meshName)) return 'mainboard';
  return 'case';
}

export function getCustomExplodeOffset(meshName, partId) {
  if (FRONT_PANEL_MESHES.has(meshName)) return [1.15, 0, 0];
  if (TOP_FANS_MESHES.has(meshName)) return [0, 0.95, 0];
  if (REAR_FAN_MESHES.has(meshName)) return [-0.95, 0.1, 0];
  if (POWER_IO_MESHES.has(meshName)) return [0.35, 0.55, 0];
  return PART_META[partId]?.explodeOffset || [0, 0, 0];
}
