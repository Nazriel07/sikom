import { useState } from 'react';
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
import CategoryCard from '../components/CategoryCard';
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

const FILTER_TABS = [
  { id: 'all', label: 'Semua Materi' },
  { id: 'hardware', label: 'Hardware (Input–Proses–Output)', ids: ['input', 'process', 'output'] },
  { id: 'konsep', label: 'Konsep, Software & Brainware', ids: ['definisi', 'software', 'brainware', 'sistem-kerja'] },
];

export default function MateriPage({
  modules,
  activeModuleId,
  onSelectModule,
  onBack,
  onStartSimulation,
  onStartGame,
}) {
  const [filterTab, setFilterTab] = useState('all');

  const activeTabObj = FILTER_TABS.find((t) => t.id === filterTab) || FILTER_TABS[0];
  const filteredModules = activeTabObj.ids
    ? modules.filter((m) => activeTabObj.ids.includes(m.id))
    : modules;

  const activeModule =
    modules.find((mod) => mod.id === activeModuleId) || modules[0];
  const ActiveIcon = ICON_MAP[activeModule?.id] || Cpu;

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-12 lg:py-8">
      {/* Header + Metadata */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#251916] sm:text-[30px]">
            Eksplorasi Kategori Materi
          </h1>
          <p className="mt-1 max-w-[660px] text-xs leading-relaxed text-[#6E5E5A] sm:text-sm">
            Ringkasan lengkap Sistem Komputer untuk Multimedia: dari konsep dasar, perangkat
            input–proses–output, software, hingga peran brainware.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] font-medium text-[#6E5E5A]">
            Kurikulum Multimedia &bull; {modules.length} Kategori Materi
          </span>
          <ActionButton variant="outline" onClick={onBack} className="py-2 text-xs">
            <ArrowLeft className="h-3.5 w-3.5" /> Beranda
          </ActionButton>
        </div>
      </div>

      {/* Horizontal Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#F0DBD7] bg-[#FFF0EE] p-1.5 sm:w-fit sm:rounded-full">
        {FILTER_TABS.map((tab) => {
          const isActive = filterTab === tab.id;
          const label = tab.id === 'all' ? `${tab.label} (${modules.length})` : tab.label;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                isActive
                  ? 'border border-[#F0DBD7] bg-white text-[#A6331B] shadow-2xs'
                  : 'text-[#6E5E5A] hover:text-[#251916]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* 3-Column Category Card Grid */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredModules.map((mod) => {
          const isSelected = mod.id === activeModule?.id;
          return (
            <CategoryCard
              key={mod.id}
              module={mod}
              onOpen={(item) => onSelectModule(item.id)}
              className={
                isSelected
                  ? 'ring-2 ring-[#A6331B] border-[#A6331B]'
                  : ''
              }
            />
          );
        })}
      </section>

      {/* Active Module Deep Dive */}
      {activeModule && (
        <>
          <section className="grid grid-cols-1 gap-5 pt-2 lg:grid-cols-12">
            <BentoCard
              variant="terracotta"
              className="flex flex-col justify-between gap-5 p-6 sm:p-7 lg:col-span-8"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase sm:text-[11px]">
                    <BookOpen className="h-3.5 w-3.5" /> {activeModule.tag}
                  </span>
                  <span className="rounded-full bg-[#291D1A] px-3 py-1 text-[10px] font-bold text-[#FBE3DE] sm:text-[11px]">
                    {activeModule.subTopics.length} Sub-Topik Utama
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#A6331B] sm:h-12 sm:w-12">
                    <ActiveIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <h2 className="text-xl font-extrabold text-white sm:text-3xl">
                    {activeModule.title}
                  </h2>
                </div>

                <p className="text-xs leading-relaxed text-[#FDE8E3] sm:text-sm">
                  {activeModule.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <ActionButton variant="dark" onClick={onStartSimulation} className="w-full sm:w-auto">
                  <Layers className="h-4 w-4 text-[#FBE3DE]" /> Praktik di Simulasi 3D
                </ActionButton>
                <ActionButton variant="white" onClick={onStartGame} className="w-full sm:w-auto">
                  <Gamepad2 className="h-4 w-4 text-[#A6331B]" /> Uji Pemahaman di Kuis
                </ActionButton>
              </div>
            </BentoCard>

            <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#291D1A] px-3 py-1 text-[10px] font-bold tracking-wide text-[#FBE3DE]">
                  FAKTA MENARIK
                </span>
                <Lightbulb className="h-5 w-5 text-[#F59E0B]" />
              </div>

              <p className="text-xs leading-relaxed font-medium text-[#F4E2DF] sm:text-sm">
                {activeModule.funFact}
              </p>

              <div className="rounded-2xl bg-[#291D1A] p-4">
                <span className="text-[10px] font-bold text-[#D5CAC7] uppercase sm:text-[11px]">
                  Ringkasan Modul
                </span>
                <p className="mt-1 text-xs leading-relaxed text-white">
                  {activeModule.shortDesc}
                </p>
              </div>
            </BentoCard>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <h2 className="text-lg font-extrabold text-[#251916] sm:text-xl">
              Rincian Materi: {activeModule.title}
            </h2>
            <span className="text-xs font-medium text-[#6E5E5A]">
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
                      style={{
                        backgroundColor: activeModule.tintBg,
                        color: activeModule.iconColor || activeModule.accentColor,
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-bold text-[#251916] sm:text-base">{topic.name}</h3>
                  </div>
                  <CheckCircle2
                    className="h-5 w-5 shrink-0"
                    style={{ color: activeModule.iconColor || activeModule.accentColor }}
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#6E5E5A] sm:text-sm">{topic.detail}</p>
              </BentoCard>
            ))}
          </section>
        </>
      )}

      {/* Siklus IPOS Summary */}
      <BentoCard variant="peach" className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div>
            <span className="rounded-full bg-[#291D1A] px-3 py-1 text-[10px] font-bold text-[#FBE3DE]">
              KONSEP DASAR
            </span>
            <h2 className="mt-2 text-base font-extrabold text-[#251916] sm:text-lg">
              Bagaimana Komponen Bekerja Bersama (Siklus IPOS)
            </h2>
          </div>
          <ActionButton variant="primary" onClick={onStartGame} className="w-full py-2.5 text-xs sm:w-auto">
            <Gamepad2 className="h-4 w-4 text-white" /> Mulai Kuis Evaluasi
          </ActionButton>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {IPOS_PIPELINE.map((item) => (
            <div key={item.id} className="rounded-2xl border border-[#F0DBD7] bg-white/90 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#A6331B]">TAHAP {item.step}</span>
                <span className="rounded-full bg-[#3B2D2A] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {item.device}
                </span>
              </div>
              <h3 className="mt-1.5 text-sm font-bold text-[#251916] sm:text-base">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6E5E5A]">{item.detail}</p>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
