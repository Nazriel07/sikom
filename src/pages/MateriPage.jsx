import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Layers,
  Lightbulb,
  Keyboard,
  Monitor,
  Network,
  PackageOpen,
  UserRound,
  Workflow,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';
import { IPOS_PIPELINE } from '../data/siskomData';

const ICON_MAP = {
  definisi: Network,
  input: Keyboard,
  process: Cpu,
  output: Monitor,
  software: PackageOpen,
  brainware: UserRound,
  'sistem-kerja': Workflow,
};

export default function MateriPage({
  modules,
  activeModuleId,
  onSelectModule,
  onBack,
  onStartSimulation,
  onStartGame,
}) {
  const activeModule =
    modules.find((mod) => mod.id === activeModuleId) || modules[0];
  const ActiveIcon = ICON_MAP[activeModule?.id] || Cpu;

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:px-12 lg:py-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7D78E8] uppercase sm:text-[11px]">
            Modul Pembelajaran &bull; Informatika SMA/SMK
          </span>
          <h1 className="text-xl font-extrabold text-[#18191D] sm:text-2xl lg:text-[28px]">
            Materi Lengkap Sistem Komputer
          </h1>
          <p className="mt-0.5 text-xs text-[#5F6472] sm:text-sm">
            Pilih topik materi di bawah untuk mempelajari konsep, fungsi komponen, dan alur kerjanya.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
          <ActionButton variant="outline" onClick={onBack} className="w-full py-2 text-xs sm:w-auto">
            <ArrowLeft className="h-4 w-4" /> Beranda
          </ActionButton>
          <ActionButton variant="dark" onClick={onStartSimulation} className="w-full py-2 text-xs sm:w-auto">
            <Layers className="h-4 w-4 text-[#F79B59]" /> Simulasi
          </ActionButton>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {modules.map((mod) => {
          const IconComp = ICON_MAP[mod.id] || Cpu;
          const isSelected = mod.id === activeModule?.id;

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all sm:gap-4 sm:rounded-3xl sm:p-5 ${
                isSelected
                  ? 'border-2 border-[#7D78E8] bg-[#EEEEFC] shadow-sm'
                  : 'border-[#E6E8EF] bg-white hover:border-[#7D78E8]/40'
              }`}
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl sm:h-12 sm:w-12"
                style={{ backgroundColor: mod.tintBg, color: mod.accentColor }}
              >
                <IconComp className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <div className="min-w-0 flex-1 flex-col gap-0.5">
                <span className="block truncate text-[10px] font-bold tracking-wide text-[#5F6472] uppercase">
                  {mod.tag}
                </span>
                <span className="block truncate text-sm font-extrabold text-[#18191D] sm:text-base">
                  {mod.title}
                </span>
                <span className="block truncate text-[11px] font-semibold sm:text-xs" style={{ color: mod.accentColor }}>
                  {mod.meta}
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {activeModule && (
        <>
          <section className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
            <BentoCard
              variant="periwinkle"
              className="flex flex-col justify-between gap-5 p-5 sm:p-7 lg:col-span-8"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase sm:px-3.5 sm:text-[11px]">
                    <BookOpen className="h-3.5 w-3.5" /> {activeModule.tag}
                  </span>
                  <span className="rounded-full bg-[#1E2025] px-3 py-1 text-[10px] font-bold text-[#F79B59] sm:text-[11px]">
                    {activeModule.subTopics.length} Sub-Topik Utama
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#7D78E8] sm:h-12 sm:w-12">
                    <ActiveIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <h2 className="text-xl font-extrabold text-white sm:text-3xl">
                    {activeModule.title}
                  </h2>
                </div>

                <p className="text-xs leading-relaxed text-[#F2F1FF] sm:text-sm">
                  {activeModule.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <ActionButton variant="dark" onClick={onStartSimulation} className="w-full sm:w-auto">
                  <Layers className="h-4 w-4 text-[#F79B59]" /> Praktik di Simulasi
                </ActionButton>
                <ActionButton variant="white" onClick={onStartGame} className="w-full sm:w-auto">
                  <Gamepad2 className="h-4 w-4 text-[#7D78E8]" /> Uji Pemahaman di Kuis
                </ActionButton>
              </div>
            </BentoCard>

            <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#2B2E36] px-3 py-1 text-[10px] font-bold tracking-wide text-[#F79B59]">
                  FAKTA MENARIK
                </span>
                <Lightbulb className="h-5 w-5 text-[#F79B59]" />
              </div>

              <p className="text-xs leading-relaxed font-medium text-[#E6E8EF] sm:text-sm">
                {activeModule.funFact}
              </p>

              <div className="rounded-2xl bg-[#2B2E36] p-4">
                <span className="text-[10px] font-bold text-[#A9B0BE] uppercase sm:text-[11px]">
                  Ringkasan Modul
                </span>
                <p className="mt-1 text-xs leading-relaxed text-white">
                  {activeModule.shortDesc}
                </p>
              </div>
            </BentoCard>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <h2 className="text-lg font-bold text-[#18191D] sm:text-xl">
              Rincian Materi: {activeModule.title}
            </h2>
            <span className="text-xs font-medium text-[#5F6472]">
              {activeModule.subTopics.length} Pembahasan Inti
            </span>
          </div>

          <section className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {activeModule.subTopics.map((topic, idx) => (
              <BentoCard key={topic.name} className="flex flex-col gap-3 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold sm:h-9 sm:w-9"
                      style={{ backgroundColor: activeModule.tintBg, color: activeModule.accentColor }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-bold text-[#18191D] sm:text-base">{topic.name}</h3>
                  </div>
                  <CheckCircle2
                    className="h-5 w-5 shrink-0"
                    style={{ color: activeModule.accentColor }}
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#5F6472] sm:text-sm">{topic.detail}</p>
              </BentoCard>
            ))}
          </section>
        </>
      )}

      <section className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        <BentoCard className="flex flex-col gap-3 p-5 sm:p-6">
          <span className="w-fit rounded-full bg-[#EEEEFC] px-3 py-1 text-[10px] font-bold text-[#7D78E8]">
            PEMBUKAAN • 2–5 MENIT
          </span>
          <h2 className="text-base font-extrabold text-[#18191D] sm:text-lg">
            Pertanyaan Pemantik &amp; Pre-Test
          </h2>
          <p className="text-xs leading-relaxed text-[#5F6472] sm:text-sm">
            Mulai dengan refleksi: “Apa saja bagian komputer yang kalian gunakan setiap hari?”
            Setelah itu, kerjakan pre-test Google Form sebagai pemetaan pemahaman awal, bukan penilaian akhir.
          </p>
        </BentoCard>

        <BentoCard className="flex flex-col gap-3 p-5 sm:p-6">
          <span className="w-fit rounded-full bg-[#FFF1E6] px-3 py-1 text-[10px] font-bold text-[#F79B59]">
            AKTIVITAS • GAME FUNGSI
          </span>
          <h2 className="text-base font-extrabold text-[#18191D] sm:text-lg">
            Ice-Breaking Memasangkan Komponen
          </h2>
          <p className="text-xs leading-relaxed text-[#5F6472] sm:text-sm">
            Peserta dibagi menjadi dua kelompok: pemegang kartu fungsi dan kartu nama komponen.
            Baca fungsi, cari pasangan yang sesuai, lalu presentasikan hasil bersama pengajar.
          </p>
        </BentoCard>
      </section>

      <BentoCard variant="peach" className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div>
            <span className="rounded-full bg-[#1E2025] px-3 py-1 text-[10px] font-bold text-[#F79B59]">
              KONSEP DASAR
            </span>
            <h2 className="mt-2 text-base font-extrabold text-[#18191D] sm:text-lg">
              Bagaimana Komponen Bekerja Bersama (Siklus IPOS)
            </h2>
          </div>
          <ActionButton variant="dark" onClick={onStartGame} className="w-full py-2.5 text-xs sm:w-auto">
            <Gamepad2 className="h-4 w-4 text-[#F79B59]" /> Mulai Kuis Evaluasi
          </ActionButton>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {IPOS_PIPELINE.map((item) => (
            <div key={item.id} className="rounded-2xl bg-white/80 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#7D78E8]">TAHAP {item.step}</span>
                <span className="rounded-full bg-[#1E2025] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {item.device}
                </span>
              </div>
              <h3 className="mt-1.5 text-sm font-bold text-[#18191D] sm:text-base">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5F6472]">{item.detail}</p>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
