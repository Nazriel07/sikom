import {
  ArrowRight,
  Check,
  Cpu,
  Gamepad2,
  Network,
  PackageOpen,
  Play,
  Sparkles,
  UserRound,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';

const FOUR_PILLARS = [
  {
    id: 'definisi',
    bab: 'Bab A • Fondasi',
    title: 'Definisi Sistem Komputer',
    desc: 'Sekumpulan perangkat yang saling terhubung dan bekerja sistematis menerima data, mengolahnya, dan menghasilkan informasi.',
    bullets: [
      'Perangkat Keras (Hardware)',
      'Perangkat Lunak (Software)',
      'Pengguna (Brainware)',
    ],
    footerLeft: '3 Komponen Utama',
    footerAction: 'Pelajari',
    actionType: 'materi',
    icon: Network,
  },
  {
    id: 'process',
    bab: 'Bab B • Siklus Data',
    title: 'Perangkat Keras (Hardware)',
    desc: 'Komponen fisik komputer yang bekerja mengikuti siklus pengolahan data Input, Proses, dan Output.',
    bullets: [
      'Input: Keyboard, Mouse, Mikrofon',
      'Proses: CPU, RAM, GPU',
      'Output: Monitor, Speaker, Printer',
    ],
    footerLeft: 'Termasuk Simulasi Interaktif',
    footerAction: 'Simulasi',
    actionType: 'simulasi',
    icon: Cpu,
  },
  {
    id: 'software',
    bab: 'Bab C • 4 Kategori',
    title: 'Perangkat Lunak (Software)',
    desc: 'Kumpulan data elektronik, program, dan instruksi digital untuk mengendalikan cara kerja hardware.',
    bullets: [
      'Sistem Operasi (Windows, Linux, macOS)',
      'Program Aplikasi (Word, Google Docs, Photoshop)',
      'Bahasa Pemrograman & Utility Software',
    ],
    footerLeft: '4 Kategori Utama',
    footerAction: 'Pelajari',
    actionType: 'materi',
    icon: PackageOpen,
  },
  {
    id: 'brainware',
    bab: 'Bab D • 4 Peran',
    title: 'Komponen Pengguna (Brainware)',
    desc: 'Manusia yang mengoperasikan, mengendalikan, merancang, dan mengelola sistem komputer.',
    bullets: [
      'Operator / End-User & Programmer',
      'System Analyst (Perancang Alur Sistem)',
      'Administrator Server & Jaringan',
    ],
    footerLeft: 'Uji di Game Kuis',
    footerAction: 'Mainkan',
    actionType: 'game',
    icon: UserRound,
  },
];

function IsometricBoardIllustration() {
  return (
    <svg viewBox="0 0 420 220" className="h-auto w-full max-w-[360px]" fill="none" aria-hidden="true">
      <g transform="translate(210 112)">
        {/* Isometric motherboard PCB */}
        <polygon points="0,-78 148,0 0,78 -148,0" fill="#2A4A53" stroke="#182E35" strokeWidth="2.5" />
        <polygon points="-148,0 0,78 0,90 -148,12" fill="#1D353C" />
        <polygon points="148,0 0,78 0,90 148,12" fill="#16282E" />
        {/* Circuit traces */}
        <path
          d="M-85 -10 L-40 12 L-10 -4 M45 20 L90 -4 M-55 24 L-12 46 L25 26 M20 -36 L65 -14"
          stroke="#72C4B8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        {/* Main CPU Socket */}
        <polygon points="-12,-34 38,-8 -12,18 -62,-8" fill="#E9946F" stroke="#3B2D2A" strokeWidth="2" />
        <polygon points="-12,-24 22,-7 -12,10 -46,-7" fill="#3B2D2A" />
        <polygon points="-12,-18 12,-7 -12,4 -36,-7" fill="#FBE3DE" />
        {/* RAM sticks */}
        <polygon points="48,-36 96,-12 86,-6 38,-30" fill="#A6331B" stroke="#251916" strokeWidth="1.5" />
        <polygon points="62,-28 110,-4 100,2 52,-22" fill="#C84B31" stroke="#251916" strokeWidth="1.5" />
        {/* GPU / Expansion block */}
        <polygon points="-98,6 -36,38 -16,28 -78,-4" fill="#3B2D2A" stroke="#A6331B" strokeWidth="1.8" />
        <polygon points="-98,6 -36,38 -36,48 -98,16" fill="#291D1A" />
        {/* Capacitor nodes */}
        <circle cx="40" cy="34" r="6" fill="#A6331B" stroke="#FFF8F6" strokeWidth="1.5" />
        <circle cx="62" cy="22" r="5" fill="#F59E0B" stroke="#FFF8F6" strokeWidth="1.5" />
        <circle cx="-80" cy="-24" r="6" fill="#72C4B8" stroke="#182E35" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export default function DashboardPage({
  modules,
  progressPercent,
  installedCount,
  totalParts,
  onOpenModule,
  onStartSimulation,
  onStartGame,
}) {
  const handlePillarAction = (pillar) => {
    if (pillar.actionType === 'simulasi') {
      onStartSimulation();
      return;
    }
    if (pillar.actionType === 'game') {
      onStartGame();
      return;
    }
    const targetMod = modules.find((m) => m.id === pillar.id) || modules[0];
    onOpenModule(targetMod);
  };

  return (
    <div className="flex flex-col">
      {/* Top Bento Hero Section */}
      <div className="mx-auto w-full max-w-[1360px] px-4 py-6 sm:px-6 lg:px-12 lg:py-8">
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Hero Banner Card (7 cols) */}
          <BentoCard
            variant="terracotta"
            className="relative flex flex-col justify-between gap-6 overflow-hidden p-6 sm:p-8 md:flex-row md:items-center lg:col-span-7"
          >
            <div className="flex flex-col justify-between gap-4 sm:gap-5 md:max-w-[420px]">
              <div className="flex flex-col items-start gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase sm:text-[11px]">
                  <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  Media Pembelajaran Interaktif &bull; SMA/SMK
                </span>
                <h1 className="text-2xl leading-[1.18] font-extrabold tracking-tight text-white sm:text-[32px]">
                  Kuasai Sistem Komputer Secara Visual &amp; Seru
                </h1>
                <p className="text-xs leading-relaxed text-[#FDE8E3] sm:text-sm">
                  Pelajari cara kerja Hardware, Software, dan Brainware lewat simulasi siklus
                  Input–Proses–Output dan tantangan game kuis interaktif.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <ActionButton variant="dark" onClick={onStartSimulation} className="w-full sm:w-auto">
                  <Play className="h-4 w-4 fill-white text-white" />
                  Mode Simulasi
                </ActionButton>
                <ActionButton variant="white" onClick={onStartGame} className="w-full sm:w-auto">
                  <Gamepad2 className="h-4 w-4 text-[#A6331B]" />
                  Mode Game / Kuis
                </ActionButton>
              </div>
            </div>

            {/* Inset Dark CPU Cycle Widget */}
            <div className="flex w-full shrink-0 flex-col items-center justify-between gap-3.5 rounded-[20px] border border-white/10 bg-[#160B09] p-4 sm:p-5 md:w-[235px] lg:w-[248px]">
              <div className="flex w-full items-center justify-between">
                <span className="text-[10px] font-bold tracking-wider text-[#D5CAC7]">SIKLUS CPU</span>
                <span className="rounded-full bg-[#A6331B] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  3.8 GHz
                </span>
              </div>

              <svg
                viewBox="0 0 180 180"
                className="h-28 w-28 sm:h-32 sm:w-32"
                fill="none"
                aria-label="Ilustrasi Prosesor CPU"
              >
                <rect
                  x="16"
                  y="16"
                  width="148"
                  height="148"
                  rx="24"
                  fill="#231411"
                  stroke="#A6331B"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <path
                  d="M54 24v16M72 24v16M90 24v16M108 24v16M126 24v16M54 140v16M72 140v16M90 140v16M108 140v16M126 140v16"
                  stroke="#F29D89"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M24 54h16M24 72h16M24 90h16M24 108h16M24 126h16M140 54h16M140 72h16M140 90h16M140 108h16M140 126h16"
                  stroke="#F29D89"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <rect
                  x="44"
                  y="44"
                  width="92"
                  height="92"
                  rx="16"
                  fill="#160B09"
                  stroke="#F29D89"
                  strokeWidth="2.2"
                />
                <rect
                  x="62"
                  y="62"
                  width="56"
                  height="56"
                  rx="10"
                  fill="#291D1A"
                  stroke="#A6331B"
                  strokeWidth="2"
                />
                <circle cx="90" cy="90" r="16" fill="#A6331B" fillOpacity="0.32" />
                <circle cx="90" cy="90" r="7" fill="#FBE3DE" />
              </svg>

              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-[#291D1A] px-2.5 py-1 text-[10px] font-bold text-[#D5CAC7]">
                  IN
                </span>
                <span className="rounded-full bg-[#A6331B] px-2.5 py-1 text-[10px] font-bold text-white">
                  CPU
                </span>
                <span className="rounded-full bg-[#1E7E4C] px-2.5 py-1 text-[10px] font-bold text-white">
                  OUT
                </span>
              </div>
            </div>
          </BentoCard>

          {/* Right Bento Stack (5 cols) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {/* Top Right Dark Card: Sorotan Siklus IPOS */}
            <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#D5CAC7] uppercase">
                  SOROTAN SIKLUS IPOS
                </span>
                <span className="text-[11px] font-medium text-[#D5CAC7]">Praktik Aman</span>
              </div>

              <h2 className="text-base font-extrabold text-white sm:text-lg">
                Alur Kerja: Input &rarr; Proses &rarr; Output
              </h2>

              <div className="grid grid-cols-3 items-center gap-2">
                <div className="truncate rounded-xl bg-[#291D1A] px-2.5 py-2 text-center text-[11px] font-semibold text-white sm:text-xs">
                  Keyboard
                </div>
                <div className="truncate rounded-xl bg-[#A6331B] px-2.5 py-2 text-center text-[11px] font-bold text-white sm:text-xs">
                  CPU + RAM
                </div>
                <div className="truncate rounded-xl bg-[#291D1A] px-2.5 py-2 text-center text-[11px] font-semibold text-white sm:text-xs">
                  Monitor
                </div>
              </div>
            </BentoCard>

            {/* Bottom Right Tinted Card: Simulasi & Progres Belajar */}
            <BentoCard variant="peachTint" className="flex flex-col justify-between gap-4 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#251916] sm:text-[17px]">
                  Simulasi &amp; Progres Belajar
                </h2>
                <span className="shrink-0 rounded-full bg-[#291D1A] px-3 py-1 text-[10px] font-bold text-white sm:text-[11px]">
                  {progressPercent}% Selesai
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-[#F0DBD7]">
                <div
                  className="h-full rounded-full bg-[#291D1A] transition-all duration-500"
                  style={{ width: `${Math.max(6, progressPercent)}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-[#6E5E5A]">
                  {installedCount}/{totalParts} Komponen &bull; Sistem Multimedia
                </span>
                <button
                  type="button"
                  onClick={onStartSimulation}
                  className="inline-flex items-center gap-1 rounded-full border border-[#F0DBD7] bg-white px-4 py-1.5 text-xs font-bold text-[#251916] shadow-2xs transition-transform hover:-translate-y-0.5"
                >
                  Lanjutkan <ArrowRight className="h-3.5 w-3.5 text-[#A6331B]" />
                </button>
              </div>
            </BentoCard>
          </div>
        </section>
      </div>

      {/* Middle Band: 4 Pilar Materi Sistem Komputer Multimedia */}
      <section className="border-y border-[#F0DBD7] bg-[#FFF0EE] py-10 sm:py-12">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-extrabold text-[#251916] sm:text-[26px]">
                4 Pilar Materi Sistem Komputer Multimedia
              </h2>
              <p className="mt-1 max-w-[660px] text-xs leading-relaxed text-[#6E5E5A] sm:text-sm">
                Disusun langsung dari modul Sistem Komputer untuk Multimedia: mulai dari definisi
                sistem, perangkat keras, perangkat lunak, hingga peran pengguna.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModule(modules[0], false)}
              className="inline-flex w-fit items-center gap-1 text-xs font-bold text-[#A6331B] transition hover:underline sm:text-sm"
            >
              Lihat rincian bab <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {FOUR_PILLARS.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handlePillarAction(pillar)}
                  className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#F0DBD7] bg-white p-5 text-left transition-all hover:-translate-y-1 hover:border-[#A6331B]/45 hover:shadow-[0_12px_28px_rgba(166,51,27,0.08)] sm:rounded-3xl sm:p-6"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE9E5] text-[#A6331B]">
                        <IconComp className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#6E5E5A]">
                        {pillar.bab}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-[#251916] sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#6E5E5A] sm:text-[13px]">
                        {pillar.desc}
                      </p>
                    </div>

                    <ul className="flex flex-col gap-1.5 pt-1">
                      {pillar.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#251916]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#1E7E4C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex w-full items-center justify-between border-t border-[#F4E2DF] pt-3">
                    <span className="font-mono text-[11px] font-semibold text-[#0E7490]">
                      {pillar.footerLeft}
                    </span>
                    <span className="text-xs font-bold text-[#A6331B] transition-transform group-hover:translate-x-0.5">
                      {pillar.footerAction}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Highlight Section: Belajar Sambil Bermain di Ruang Simulasi */}
      <section className="mx-auto w-full max-w-[1360px] px-4 pt-8 pb-4 sm:px-6 lg:px-12 lg:pt-10">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-10">
          <div className="flex items-center justify-center rounded-3xl border border-[#F0DBD7] bg-[#FAEBCE] p-6 md:col-span-5">
            <IsometricBoardIllustration />
          </div>

          <div className="flex flex-col items-start gap-3 md:col-span-7">
            <h2 className="text-xl font-extrabold text-[#251916] sm:text-[26px]">
              Belajar Sambil Bermain di Ruang Simulasi
            </h2>
            <p className="text-xs leading-relaxed text-[#6E5E5A] sm:text-sm">
              Uji pemahamanmu lewat simulasi 3D komponen komputer multimedia dan tantangan game
              kuis dengan sistem skor, nyawa, serta bonus streak.
            </p>
            <ActionButton variant="primary" onClick={onStartSimulation} className="mt-1">
              <Play className="h-4 w-4 fill-white text-white" /> Masuk ke Ruang Simulasi
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
