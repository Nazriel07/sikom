import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  Gamepad2,
  HardDrive,
  Layers,
  MemoryStick,
  Monitor,
  Pause,
  Play,
  Power,
  RotateCcw,
  Sparkles,
  Square,
  Zap,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';
import Pc3DViewer from '../components/Pc3DViewer';
import SimulationAnimationsLab from '../components/SimulationAnimationsLab';
import { PART_META } from '../data/pcModelMapping';
import { PC_COMPONENTS, POWER_WORKLOAD_PROFILES } from '../data/siskomData';

const SPEED_OPTIONS = [
  { id: 'lambat', label: 'Lambat', stepDelay: 1900, bootDelay: 950 },
  { id: 'normal', label: 'Normal', stepDelay: 1200, bootDelay: 600 },
  { id: 'cepat', label: 'Cepat', stepDelay: 650, bootDelay: 300 },
];

const BOOT_STEPS = [
  { label: 'PSU', detail: 'Tegangan 650 W stabil', icon: Zap },
  { label: 'CPU', detail: 'Ryzen 5 7600 terdeteksi', icon: Cpu },
  { label: 'RAM', detail: 'DDR5 16 GB terbaca', icon: MemoryStick },
  { label: 'SSD', detail: 'NVMe 1 TB siap boot', icon: HardDrive },
  { label: 'POST', detail: 'Seluruh sistem kompatibel', icon: CheckCircle2 },
];

const INSPECTABLE_ORDER = ['mainboard', 'cpu', 'ram', 'ssd', 'psu', 'gpu', 'case'];

const PART_ICON_MAP = {
  mainboard: Layers,
  cpu: Cpu,
  ram: MemoryStick,
  ssd: HardDrive,
  psu: Zap,
  gpu: Monitor,
  case: Box,
};

export default function SimulationPage({
  installedParts,
  onInstallPart,
  onResetAssembly,
  onBootSuccess,
  onGoToGame,
}) {
  const [selectedInspectId, setSelectedInspectId] = useState('cpu');
  const [workloadId, setWorkloadId] = useState('belajar');
  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [bootStep, setBootStep] = useState(-1);
  const [autoTourPlaying, setAutoTourPlaying] = useState(false);
  const [speedId, setSpeedId] = useState('normal');

  const speed = SPEED_OPTIONS.find((item) => item.id === speedId) || SPEED_OPTIONS[1];
  const workload =
    POWER_WORKLOAD_PROFILES.find((item) => item.id === workloadId) || POWER_WORKLOAD_PROFILES[1];
  const isBooting = bootStep >= 0;

  const installRef = useRef(onInstallPart);
  const bootSuccessRef = useRef(onBootSuccess);

  useEffect(() => {
    installRef.current = onInstallPart;
    bootSuccessRef.current = onBootSuccess;
  }, [onInstallPart, onBootSuccess]);

  const totalParts = PC_COMPONENTS.length;
  const exploredCount = installedParts.length;
  const progressPercent = Math.round((exploredCount / totalParts) * 100);

  // Jalankan urutan POST bertahap sebelum PC menyala penuh.
  useEffect(() => {
    if (bootStep < 0) return undefined;

    if (bootStep >= BOOT_STEPS.length) {
      const timer = setTimeout(() => {
        setIsPoweredOn(true);
        bootSuccessRef.current();
        setBootStep(-1);
      }, Math.max(300, speed.bootDelay));
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setBootStep((prev) => prev + 1);
    }, speed.bootDelay);
    return () => clearTimeout(timer);
  }, [bootStep, speed.bootDelay]);

  // Tur otomatis: menyorot komponen 3D satu per satu lalu menyalakan PC lewat POST.
  useEffect(() => {
    if (!autoTourPlaying || isBooting) return undefined;

    const nextPart = PC_COMPONENTS.find((part) => !installedParts.includes(part.id));

    if (!nextPart) {
      const timer = setTimeout(() => {
        setAutoTourPlaying(false);
        setSelectedInspectId(null);
        setBootStep(0);
      }, 650);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setSelectedInspectId(nextPart.id);
      installRef.current(nextPart.id);
    }, speed.stepDelay);

    return () => clearTimeout(timer);
  }, [autoTourPlaying, isBooting, installedParts, speed.stepDelay]);

  const handleInspectPart = (partId) => {
    setAutoTourPlaying(false);
    setSelectedInspectId(partId);
    if (partId && PC_COMPONENTS.some((p) => p.id === partId) && !installedParts.includes(partId)) {
      onInstallPart(partId);
    }
  };

  const handleTogglePower = () => {
    if (isBooting) return;
    setAutoTourPlaying(false);

    if (isPoweredOn) {
      setIsPoweredOn(false);
      return;
    }

    PC_COMPONENTS.forEach((p) => {
      if (!installedParts.includes(p.id)) {
        onInstallPart(p.id);
      }
    });
    setBootStep(0);
  };

  const handleToggleAutoTour = () => {
    if (autoTourPlaying) {
      setAutoTourPlaying(false);
      return;
    }

    if (isBooting || isPoweredOn) {
      return;
    }

    setAutoTourPlaying(true);
  };

  const handleStopAutoTour = () => {
    setAutoTourPlaying(false);
    setBootStep(-1);
    setIsPoweredOn(false);
  };

  const handleReset = () => {
    onResetAssembly();
    setSelectedInspectId('cpu');
    setIsPoweredOn(false);
    setAutoTourPlaying(false);
    setBootStep(-1);
    setWorkloadId('belajar');
  };

  const activeInspectMeta = selectedInspectId ? PART_META[selectedInspectId] : null;
  const activeBootStepObj = isBooting && bootStep < BOOT_STEPS.length ? BOOT_STEPS[bootStep] : null;

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:px-12 lg:py-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#A6331B] uppercase sm:text-[11px]">
            Ruang praktik 3D
          </span>
          <h1 className="text-xl font-extrabold text-[#251916] sm:text-2xl lg:text-[28px]">
            Simulasi PC 3D Interaktif
          </h1>
          <p className="mt-0.5 text-xs text-[#58413C] sm:text-sm">
            Putar model 3D, klik komponen untuk inspeksi, lalu simulasikan POST, kipas, airflow, dan daya.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <span className="rounded-full border border-[#E0BFB9] bg-white px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider text-[#58413C] sm:px-4 sm:py-2 sm:text-[11px]">
            MISI 02 &bull; SISTEM KOMPUTER
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E0BFB9] bg-white px-3.5 py-1.5 text-xs font-bold text-[#251916] hover:bg-[#FFF0EE] sm:px-4 sm:py-2"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Kontrol Tur & Simulasi Otomatis */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E0BFB9] bg-white px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAutoTour}
            disabled={isBooting}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#A6331B] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#C84B31] disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
          >
            {autoTourPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Jeda Tur
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Putar Otomatis
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleStopAutoTour}
            disabled={!autoTourPlaying && !isBooting && !isPoweredOn}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E0BFB9] bg-[#FFF8F6] px-3 py-1.5 text-[11px] font-bold text-[#251916] transition hover:bg-[#FFF0EE] disabled:cursor-not-allowed disabled:opacity-45 sm:text-xs"
          >
            <Square className="h-3 w-3 fill-current" /> Stop
          </button>

          <div className="flex items-center gap-1 rounded-full bg-[#FFF0EE] p-1">
            {SPEED_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSpeedId(option.id)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition sm:px-3 sm:text-[11px] ${
                  speedId === option.id
                    ? 'bg-white text-[#A6331B] shadow-2xs'
                    : 'text-[#58413C] hover:text-[#251916]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-[10px] font-semibold text-[#58413C] sm:text-[11px]">
            Dieksplorasi {exploredCount} / {totalParts}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#58413C] sm:text-[11px]">
          <Activity
            className={`h-3.5 w-3.5 ${autoTourPlaying || isBooting ? 'animate-pulse text-[#A6331B]' : ''}`}
          />
          {autoTourPlaying
            ? 'Tur komponen 3D berjalan'
            : isBooting
              ? 'Sesi POST berjalan'
              : isPoweredOn
                ? 'Simulasi 3D aktif'
                : 'Model 3D siap disimulasikan'}
        </div>
      </div>

      {/* Bento Grid: Model 3D + Penjelasan Lebar (kiri) & Daftar Komponen + Power (kanan) */}
      <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12">
        <BentoCard className="flex flex-col gap-4 p-4 sm:p-5 lg:col-span-8">
          <Pc3DViewer
            selectedInspectId={selectedInspectId}
            isBooting={isBooting}
            bootStep={bootStep}
            isPoweredOn={isPoweredOn}
            workloadId={workloadId}
            onChangeWorkload={setWorkloadId}
            onTogglePower={handleTogglePower}
            onInspectPart={handleInspectPart}
          />

          {isBooting && (
            <div className="rounded-2xl border border-[#A6331B]/30 bg-[#FFF0EE] p-3 sm:p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#A6331B]">
                  <Activity className="h-3.5 w-3.5 animate-pulse" /> Sesi POST berjalan
                </span>
                <span className="text-[10px] font-bold text-[#58413C]">
                  {Math.min(bootStep + 1, BOOT_STEPS.length)}/{BOOT_STEPS.length}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {BOOT_STEPS.map((step, index) => {
                  const StepIcon = step.icon;
                  const done = index < bootStep;
                  const active = index === bootStep;
                  return (
                    <span
                      key={step.label}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition-all ${
                        done
                          ? 'bg-emerald-100 text-emerald-700'
                          : active
                            ? 'bg-[#A6331B] text-white'
                            : 'bg-white text-[#ACA09E]'
                      } ${active ? 'animate-pulse' : ''}`}
                    >
                      {done ? <CheckCircle2 className="h-3 w-3" /> : <StepIcon className="h-3 w-3" />}
                      {step.label}
                    </span>
                  );
                })}
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#A6331B] transition-all duration-300"
                  style={{ width: `${Math.min(100, (bootStep / BOOT_STEPS.length) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Panel Penjelasan Lebar & Jelas */}
          <div className="flex flex-col gap-3 rounded-[20px] border border-[#58413C]/40 bg-[#3B2D2A] p-4 text-[#FFEDE9] sm:p-5">
            {activeBootStepObj ? (
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A6331B] text-white">
                  <Activity className="h-5 w-5 animate-pulse" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-extrabold tracking-wide text-[#FFB4A4] uppercase">
                    POST Step {bootStep + 1}/{BOOT_STEPS.length} &bull; Memeriksa {activeBootStepObj.label}
                  </span>
                  <p className="text-xs leading-relaxed text-[#F5DDD9] sm:text-sm">
                    {activeBootStepObj.detail} — Sistem memeriksa kesiapan tegangan dan komunikasi bus sebelum booting penuh.
                  </p>
                </div>
              </div>
            ) : activeInspectMeta ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#58413C]/60 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A6331B] text-white">
                      {(() => {
                        const CompIcon = PART_ICON_MAP[activeInspectMeta.id] || Cpu;
                        return <CompIcon className="h-5 w-5" />;
                      })()}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#A6331B] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white">
                          {activeInspectMeta.badge}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#FFB4A4]">
                          {activeInspectMeta.spec}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-extrabold text-[#FFEDE9] sm:text-lg">
                        {activeInspectMeta.name}
                      </h3>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#58413C]/70 bg-[#291D1A] px-3 py-2 text-xs">
                    <span className="text-[#E0BFB9]">Jalur Daya: </span>
                    <span className="font-mono font-bold text-[#77D2F3]">
                      {activeInspectMeta.powerRail}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  <div className="rounded-2xl border border-[#58413C]/50 bg-[#291D1A] p-3.5">
                    <div className="text-[10px] font-extrabold tracking-wider text-[#FFB4A4] uppercase">
                      Fungsi Utama Komponen
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FFEDE9] sm:text-[13px]">
                      {activeInspectMeta.role}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#58413C]/50 bg-[#291D1A] p-3.5">
                    <div className="text-[10px] font-extrabold tracking-wider text-[#95D4B3] uppercase">
                      Cara Kerja di Sistem PC
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F5DDD9] sm:text-[13px]">
                      {activeInspectMeta.howItWorks}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#291D1A] text-[#FFB4A4]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-extrabold text-[#FFEDE9]">
                    {isPoweredOn ? 'PC Menyala Normal — Simulasi Aktif' : 'Eksplorasi & Simulasi Model PC 3D'}
                  </span>
                  <p className="text-xs leading-relaxed text-[#F5DDD9] sm:text-[13px]">
                    {isPoweredOn
                      ? 'Seluruh komponen POST normal: 10 kipas berputar sesuai beban kerja, partikel airflow mengalir dari depan ke belakang/atas, dan pulsa daya aktif dari PSU. Klik komponen mana saja untuk melihat penjelasan lengkapnya.'
                      : 'Klik komponen pada model 3D atau dari daftar Komponen 3D di sebelah kanan untuk melihat fungsi dan cara kerjanya secara lengkap.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </BentoCard>

        <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-4">
          {/* Daftar Komponen 3D untuk Klik & Sorot */}
          <BentoCard className="flex flex-col gap-3.5 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#251916] sm:text-[17px]">Komponen 3D</h2>
                <p className="text-[11px] text-[#58413C]">Klik untuk menyorot &amp; lihat penjelasan</p>
              </div>
              <span className="rounded-full bg-[#FFE9E5] px-2.5 py-1 font-mono text-[10px] font-bold text-[#A6331B]">
                {progressPercent}%
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {INSPECTABLE_ORDER.map((partId) => {
                const meta = PART_META[partId];
                const coreComp = PC_COMPONENTS.find((p) => p.id === partId);
                const IconComp = PART_ICON_MAP[partId] || Cpu;
                const isSelected = selectedInspectId === partId;
                const isExplored = installedParts.includes(partId);

                return (
                  <button
                    key={partId}
                    type="button"
                    onClick={() => handleInspectPart(isSelected ? null : partId)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-2 border-[#A6331B] bg-[#FFF0EE] shadow-xs'
                        : 'border-[#E0BFB9] bg-white hover:border-[#8C716B] hover:bg-[#FFF8F6]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: coreComp ? coreComp.tintBg : `${meta.accentColor}1A`,
                          color: coreComp ? coreComp.accentColor : meta.accentColor,
                        }}
                      >
                        <IconComp className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#251916]">{meta.name}</div>
                        <div className="truncate text-[10px] text-[#58413C]">{meta.spec}</div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${
                        isSelected
                          ? 'bg-[#A6331B] text-white'
                          : isExplored
                            ? 'bg-[#AEEECB] text-[#2C694E]'
                            : 'bg-[#FFF0EE] text-[#58413C]'
                      }`}
                    >
                      {isSelected ? 'DISOROT' : isExplored ? 'DICEK' : meta.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </BentoCard>

          {/* Aliran Daya */}
          <BentoCard variant="peachTint" className="flex flex-col gap-3 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#C84B31] sm:h-11 sm:w-11">
                <Zap className={`h-5 w-5 ${isPoweredOn ? 'animate-pulse' : ''}`} />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#251916]">Aliran daya &amp; Beban</h2>
                <p className="text-[11px] font-medium text-[#A6331B]">
                  {isPoweredOn
                    ? `Aktif • ${workload.watts} W (${workload.label})`
                    : isBooting
                      ? 'Menguji jalur 650 W...'
                      : 'Siap • PSU 650 W 80+ Gold'}
                </p>
              </div>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#FBE3DE]">
              <div
                className={`h-full rounded-full bg-[#A6331B] transition-all duration-300 ${
                  isPoweredOn ? 'animate-pulse' : ''
                }`}
                style={{
                  width: isPoweredOn
                    ? `${Math.min(100, Math.round((workload.watts / workload.maxWatts) * 100))}%`
                    : isBooting
                      ? '35%'
                      : '12%',
                }}
              />
            </div>

            <span className="font-mono text-[10px] font-medium text-[#58413C]">
              PSU &rarr; Motherboard &rarr; CPU, RAM, SSD &amp; GPU
            </span>
          </BentoCard>

          {/* Power & Lanjut Game */}
          <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-4 sm:p-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#FFEDE9] sm:text-[17px]">
                  {isPoweredOn ? 'PC Berhasil Menyala!' : 'Siap menyalakan PC 3D?'}
                </h2>
                <Power className={`h-4 w-4 ${isPoweredOn ? 'text-[#95D4B3]' : 'text-[#FFB4A4]'}`} />
              </div>
              <p className="text-[11px] leading-relaxed text-[#E0BFB9]">
                {isPoweredOn
                  ? 'Semua jalur daya dan komponen POST normal. Coba ubah beban kerja di viewer 3D atau lanjut ke Mode Game & Kuis!'
                  : 'Tekan tombol di bawah atau tombol power pada model 3D untuk memulai urutan POST.'}
              </p>
            </div>

            {isPoweredOn ? (
              <div className="flex flex-col gap-2">
                <ActionButton variant="primary" onClick={onGoToGame} className="w-full rounded-2xl py-3">
                  <Gamepad2 className="h-4 w-4" /> Uji di Mode Game &amp; Kuis
                </ActionButton>
                <button
                  type="button"
                  onClick={handleTogglePower}
                  className="w-full rounded-2xl border border-[#58413C] bg-[#291D1A] px-4 py-2 text-xs font-bold text-[#FFEDE9] transition hover:bg-[#342724]"
                >
                  Matikan PC
                </button>
              </div>
            ) : (
              <ActionButton
                variant="primary"
                onClick={handleTogglePower}
                disabled={isBooting}
                className="w-full justify-between rounded-2xl px-5 py-3"
              >
                <span>{isBooting ? 'Menjalankan POST...' : 'Nyalakan PC (Uji POST)'}</span>
                {isBooting ? (
                  <RotateCcw className="h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </ActionButton>
            )}

            <span className="text-[10px] text-[#E0BFB9]">
              Simulasi 3D interaktif &middot; aman tanpa komponen sungguhan
            </span>
          </BentoCard>
        </div>

        {/* Lab Visual: Simulasi Animasi Interaktif (Play & Stop) */}
        <SimulationAnimationsLab
          isPoweredOn={isPoweredOn}
          hasPsu={true}
          isBooting={isBooting}
        />
      </div>
    </div>
  );
}
