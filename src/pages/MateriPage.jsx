import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Layers,
  Lightbulb,
  MemoryStick,
  Monitor,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';
import { IPOS_PIPELINE } from '../data/siskomData';

const ICON_MAP = {
  cpu: Cpu,
  ram: MemoryStick,
  io: Monitor,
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
    <div className="mx-auto flex max-w-[1360px] flex-col gap-5 px-5 py-6 sm:px-8 lg:px-12 lg:py-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#7D78E8] uppercase">
            Modul Pembelajaran &bull; Informatika SMA/SMK
          </span>
          <h1 className="text-2xl font-extrabold text-[#18191D] sm:text-[28px]">
            Materi Lengkap Sistem Komputer
          </h1>
          <p className="mt-0.5 text-xs text-[#5F6472] sm:text-sm">
            Pilih topik materi di bawah untuk mempelajari konsep, fungsi komponen, dan alur kerjanya.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ActionButton variant="outline" onClick={onBack} className="py-2 text-xs">
            <ArrowLeft className="h-4 w-4" /> Kembali ke Beranda
          </ActionButton>
          <ActionButton variant="dark" onClick={onStartSimulation} className="py-2 text-xs">
            <Layers className="h-4 w-4 text-[#F79B59]" /> Mode Simulasi
          </ActionButton>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {modules.map((mod) => {
          const IconComp = ICON_MAP[mod.id] || Cpu;
          const isSelected = mod.id === activeModule?.id;

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className={`flex items-center gap-4 rounded-3xl border p-5 text-left transition-all ${
                isSelected
                  ? 'border-2 border-[#7D78E8] bg-[#EEEEFC] shadow-sm'
                  : 'border-[#E6E8EF] bg-white hover:border-[#7D78E8]/40'
              }`}
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: mod.tintBg, color: mod.accentColor }}
              >
                <IconComp className="h-6 w-6" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold tracking-wide text-[#5F6472] uppercase">
                  {mod.tag}
                </span>
                <span className="text-base font-extrabold text-[#18191D]">{mod.title}</span>
                <span className="text-xs font-semibold" style={{ color: mod.accentColor }}>
                  {mod.meta}
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {activeModule && (
        <>
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <BentoCard
              variant="periwinkle"
              className="flex flex-col justify-between gap-5 p-7 lg:col-span-8"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
                    <BookOpen className="h-3.5 w-3.5" /> {activeModule.tag}
                  </span>
                  <span className="rounded-full bg-[#1E2025] px-3 py-1 text-[11px] font-bold text-[#F79B59]">
                    {activeModule.subTopics.length} Sub-Topik Utama
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#7D78E8]">
                    <ActiveIcon className="h-6 w-6" />
                  </span>
                  <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                    {activeModule.title}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#F2F1FF]">
                  {activeModule.overview}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <ActionButton variant="dark" onClick={onStartSimulation}>
                  <Layers className="h-4 w-4 text-[#F79B59]" /> Praktik di Simulasi
                </ActionButton>
                <ActionButton variant="white" onClick={onStartGame}>
                  <Gamepad2 className="h-4 w-4 text-[#7D78E8]" /> Uji Pemahaman di Kuis
                </ActionButton>
              </div>
            </BentoCard>

            <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#2B2E36] px-3 py-1 text-[10px] font-bold tracking-wide text-[#F79B59]">
                  FAKTA MENARIK
                </span>
                <Lightbulb className="h-5 w-5 text-[#F79B59]" />
              </div>

              <p className="text-sm leading-relaxed font-medium text-[#E6E8EF]">
                {activeModule.funFact}
              </p>

              <div className="rounded-2xl bg-[#2B2E36] p-4">
                <span className="text-[11px] font-bold text-[#A9B0BE] uppercase">
                  Ringkasan Modul
                </span>
                <p className="mt-1 text-xs leading-relaxed text-white">
                  {activeModule.shortDesc}
                </p>
              </div>
            </BentoCard>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <h2 className="text-xl font-bold text-[#18191D]">
              Rincian Materi: {activeModule.title}
            </h2>
            <span className="text-xs font-medium text-[#5F6472]">
              {activeModule.subTopics.length} Pembahasan Inti
            </span>
          </div>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {activeModule.subTopics.map((topic, idx) => (
              <BentoCard key={topic.name} className="flex flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold"
                      style={{ backgroundColor: activeModule.tintBg, color: activeModule.accentColor }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-base font-bold text-[#18191D]">{topic.name}</h3>
                  </div>
                  <CheckCircle2
                    className="h-5 w-5 shrink-0"
                    style={{ color: activeModule.accentColor }}
                  />
                </div>
                <p className="text-sm leading-relaxed text-[#5F6472]">{topic.detail}</p>
              </BentoCard>
            ))}
          </section>
        </>
      )}

      <BentoCard variant="peach" className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="rounded-full bg-[#1E2025] px-3 py-1 text-[10px] font-bold text-[#F79B59]">
              KONSEP DASAR
            </span>
            <h2 className="mt-2 text-lg font-extrabold text-[#18191D]">
              Bagaimana Komponen Bekerja Bersama (Siklus IPOS)
            </h2>
          </div>
          <ActionButton variant="dark" onClick={onStartGame} className="py-2.5 text-xs">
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
              <h3 className="mt-1.5 text-base font-bold text-[#18191D]">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5F6472]">{item.detail}</p>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
