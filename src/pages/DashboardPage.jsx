import { ArrowRight, Gamepad2, Layers, Play, Sparkles } from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';
import CategoryCard from '../components/CategoryCard';

export default function DashboardPage({
  modules,
  progressPercent,
  installedCount,
  totalParts,
  onOpenModule,
  onStartSimulation,
  onStartGame,
}) {
  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:px-12 lg:py-7">
      <section className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
        <BentoCard
          variant="periwinkle"
          className="relative flex flex-col justify-between gap-5 overflow-hidden p-5 sm:gap-6 sm:p-7 md:flex-row md:items-center lg:col-span-7 lg:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:gap-5 md:max-w-[440px]">
            <div className="flex flex-col items-start gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Media Pembelajaran Interaktif &bull; SMA/SMK
              </span>
              <h1 className="text-2xl leading-[1.2] font-extrabold tracking-tight text-white sm:text-[32px]">
                Kuasai Sistem Komputer Secara Visual &amp; Seru
              </h1>
              <p className="text-xs leading-relaxed text-[#F2F1FF] sm:text-sm">
                Pelajari cara kerja CPU, memori RAM, hingga perangkat I/O lewat simulasi rakit
                interaktif dan tantangan kuis edukatif.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <ActionButton variant="dark" onClick={onStartSimulation} className="w-full sm:w-auto">
                <Play className="h-4 w-4 fill-[#F79B59] text-[#F79B59]" />
                Mode Simulasi
              </ActionButton>
              <ActionButton variant="white" onClick={onStartGame} className="w-full sm:w-auto">
                <Gamepad2 className="h-4 w-4 text-[#7D78E8]" />
                Mode Game / Kuis
              </ActionButton>
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col items-center justify-between gap-3 rounded-[20px] border border-white/15 bg-[#1E2025] p-4 sm:gap-4 sm:p-5 md:w-[235px] lg:w-[262px]">
            <div className="flex w-full items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-[#A9B0BE]">SIKLUS CPU</span>
              <span className="rounded-full bg-[#7D78E8] px-2.5 py-0.5 text-[10px] font-bold text-white">
                3.8 GHz
              </span>
            </div>

            <svg
              viewBox="0 0 180 180"
              className="h-28 w-28 sm:h-36 sm:w-36 lg:h-40 lg:w-40"
              fill="none"
              aria-label="Ilustrasi Prosesor CPU"
            >
              <rect
                x="14"
                y="14"
                width="152"
                height="152"
                rx="24"
                fill="#252831"
                stroke="#7D78E8"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              <path
                d="M52 24v16M72 24v16M90 24v16M108 24v16M128 24v16M52 140v16M72 140v16M90 140v16M108 140v16M128 140v16"
                stroke="#7D78E8"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M24 52h16M24 72h16M24 90h16M24 108h16M24 128h16M140 52h16M140 72h16M140 90h16M140 108h16M140 128h16"
                stroke="#F79B59"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect
                x="42"
                y="42"
                width="96"
                height="96"
                rx="18"
                fill="#1E2025"
                stroke="#7D78E8"
                strokeWidth="2.5"
              />
              <rect
                x="58"
                y="58"
                width="64"
                height="64"
                rx="12"
                fill="#2B2E36"
                stroke="#F79B59"
                strokeWidth="2"
              />
              <circle cx="90" cy="90" r="20" fill="#7D78E8" fillOpacity="0.28" />
              <circle cx="90" cy="90" r="8" fill="#F79B59" />
            </svg>

            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-[#2B2E36] px-2.5 py-1 text-[10px] font-bold text-white">
                IN
              </span>
              <span className="rounded-full bg-[#7D78E8] px-2.5 py-1 text-[10px] font-bold text-white">
                CPU
              </span>
              <span className="rounded-full bg-[#F79B59] px-2.5 py-1 text-[10px] font-bold text-[#18191D]">
                OUT
              </span>
            </div>
          </div>
        </BentoCard>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <BentoCard variant="dark" className="flex flex-col justify-between gap-3 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#2B2E36] px-3 py-1 text-[10px] font-bold tracking-wide text-[#F79B59]">
                SOROTAN SIKLUS IPOS
              </span>
              <span className="text-[11px] font-medium text-[#A9B0BE] sm:text-xs">
                Praktik Aman
              </span>
            </div>

            <h2 className="text-base font-bold text-white sm:text-lg">
              Alur Kerja: Input &rarr; Proses &rarr; Output
            </h2>

            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
              <div className="truncate rounded-xl bg-[#2B2E36] px-2 py-2 text-center text-[11px] font-semibold text-white sm:px-3 sm:text-xs">
                Keyboard
              </div>
              <span className="text-xs font-bold text-[#A9B0BE]">&rarr;</span>
              <div className="truncate rounded-xl bg-[#7D78E8] px-2 py-2 text-center text-[11px] font-semibold text-white sm:px-3 sm:text-xs">
                CPU + RAM
              </div>
              <span className="text-xs font-bold text-[#A9B0BE]">&rarr;</span>
              <div className="truncate rounded-xl bg-[#2B2E36] px-2 py-2 text-center text-[11px] font-semibold text-white sm:px-3 sm:text-xs">
                Monitor
              </div>
            </div>
          </BentoCard>

          <BentoCard variant="peach" className="flex flex-col justify-between gap-3 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">
                Simulasi &amp; Progres Belajar
              </h2>
              <span className="shrink-0 rounded-full bg-[#1E2025] px-3 py-1 text-[10px] font-bold text-white sm:text-[11px]">
                {progressPercent}% Selesai
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/45">
              <div
                className="h-full rounded-full bg-[#1E2025] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#18191D] sm:text-[13px]">
                {installedCount}/{totalParts} Komponen &bull; Rakit Motherboard
              </span>
              <button
                type="button"
                onClick={onStartSimulation}
                className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#18191D] transition-transform hover:-translate-y-0.5"
              >
                Lanjutkan <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </BentoCard>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <h2 className="text-lg font-bold text-[#18191D] sm:text-xl">
          Eksplorasi Kategori Materi
        </h2>
        <span className="text-xs font-medium text-[#5F6472] sm:text-[13px]">
          Kurikulum Informatika SMA/SMK &bull; 3 Pilar Utama
        </span>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {modules.map((mod, idx) => (
          <CategoryCard
            key={mod.id}
            module={mod}
            onOpen={onOpenModule}
            className={idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}
          />
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        <BentoCard className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEEEFC] text-[#7D78E8] sm:h-14 sm:w-14">
              <Layers className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-bold text-[#18191D] sm:text-[17px]">
                Mode Simulasi Virtual
              </h3>
              <p className="text-xs leading-snug text-[#5F6472] sm:text-[13px]">
                Rakit motherboard 5 komponen utama &amp; uji nyala PC secara visual.
              </p>
            </div>
          </div>
          <ActionButton variant="dark" onClick={onStartSimulation} className="w-full shrink-0 sm:w-auto">
            Mulai Simulasi
          </ActionButton>
        </BentoCard>

        <BentoCard className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-[#F79B59] sm:h-14 sm:w-14">
              <Gamepad2 className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-bold text-[#18191D] sm:text-[17px]">
                Mode Game &amp; Kuis Interaktif
              </h3>
              <p className="text-xs leading-snug text-[#5F6472] sm:text-[13px]">
                Kuis cepat 10 soal studi kasus, streak poin, &amp; timer mundur.
              </p>
            </div>
          </div>
          <ActionButton variant="peach" onClick={onStartGame} className="w-full shrink-0 sm:w-auto">
            Mulai Game / Kuis
          </ActionButton>
        </BentoCard>
      </section>
    </div>
  );
}
