import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Gamepad2,
  HardDrive,
  MemoryStick,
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
import ComponentAssetThumb from '../components/ComponentAssetThumb';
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

export default function SimulationPage({
  installedParts,
  onInstallPart,
  onResetAssembly,
  onBootSuccess,
  onGoToGame,
}) {
  const [selectedInspectId, setSelectedInspectId] = useState(null);
  const [workloadId, setWorkloadId] = useState('belajar');
  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [bootStep, setBootStep] = useState(-1);
  const [autoTourPlaying, setAutoTourPlaying] = useState(false);
  const [speedId, setSpeedId] = useState('normal');
  const [feedback, setFeedback] = useState({
    type: 'info',
    title: 'Eksplorasi & Simulasi Model PC 3D',
    message:
      'Putar model 3D, klik komponen untuk inspeksi, atau tekan Nyalakan PC (POST) untuk mensimulasikan kipas, RGB, airflow, dan aliran daya.',
  });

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
        setFeedback({
          type: 'success',
          title: 'POST Berhasil — PC Menyala Normal!',
          message:
            'Seluruh komponen terdeteksi kompatibel, 10 kipas aktif, dan aliran daya 650W stabil (+50 XP).',
        });
        setBootStep(-1);
      }, Math.max(300, speed.bootDelay));
      return () => clearTimeout(timer);
    }

    const current = BOOT_STEPS[bootStep];
    setFeedback({
      type: 'info',
      title: `POST: memeriksa ${current.label}`,
      message: `${current.detail} · langkah ${bootStep + 1} dari ${BOOT_STEPS.length}.`,
    });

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
      const meta = PART_META[nextPart.id];
      setFeedback({
        type: 'success',
        title: `Sorotan 3D: ${meta?.name || nextPart.name}`,
        message: meta?.role || nextPart.hint,
      });
    }, speed.stepDelay);

    return () => clearTimeout(timer);
  }, [autoTourPlaying, isBooting, installedParts, speed.stepDelay]);

  const handleInspectPart = (partId) => {
    setAutoTourPlaying(false);
    if (!partId) {
      setSelectedInspectId(null);
      return;
    }

    setSelectedInspectId(partId);
    if (PC_COMPONENTS.some((p) => p.id === partId) && !installedParts.includes(partId)) {
      onInstallPart(partId);
    }

    const meta = PART_META[partId];
    if (meta) {
      setFeedback({
        type: 'info',
        title: `Inspeksi 3D: ${meta.name}`,
        message: meta.role,
      });
    }
  };

  const handleTogglePower = () => {
    if (isBooting) return;
    setAutoTourPlaying(false);

    if (isPoweredOn) {
      setIsPoweredOn(false);
      setFeedback({
        type: 'info',
        title: 'PC Dimatikan',
        message: 'Aliran daya dihentikan, kipas berhenti berputar, dan lampu RGB dipadamkan.',
      });
      return;
    }

    PC_COMPONENTS.forEach((p) => {
      if (!installedParts.includes(p.id)) {
        onInstallPart(p.id);
      }
    });
    setSelectedInspectId(null);
    setBootStep(0);
  };

  const handleToggleAutoTour = () => {
    if (autoTourPlaying) {
      setAutoTourPlaying(false);
      setFeedback({
        type: 'info',
        title: 'Tur 3D otomatis dijeda',
        message: 'Lanjutkan dengan tombol Putar Otomatis atau klik komponen 3D secara langsung.',
      });
      return;
    }

    if (isBooting || isPoweredOn) {
      setFeedback({
        type: 'info',
        title: 'PC sudah menyala',
        message: 'Tekan Reset jika ingin mengulang tur pengenalan komponen 3D dari awal.',
      });
      return;
    }

    setAutoTourPlaying(true);
    setFeedback({
      type: 'info',
      title: 'Tur komponen 3D dimulai',
      message: `Setiap komponen pada model 3D disorot dengan kecepatan ${speed.label.toLowerCase()}, lalu dilanjutkan uji POST.`,
    });
  };

  const handleStopAutoTour = () => {
    setAutoTourPlaying(false);
    setBootStep(-1);
    setIsPoweredOn(false);
    setSelectedInspectId(null);
    setFeedback({
      type: 'info',
      title: 'Simulasi dihentikan',
      message: 'Klik komponen pada model 3D atau tekan Nyalakan PC (POST) untuk memulai kembali.',
    });
  };

  const handleReset = () => {
    onResetAssembly();
    setSelectedInspectId(null);
    setIsPoweredOn(false);
    setAutoTourPlaying(false);
    setBootStep(-1);
    setFeedback({
      type: 'info',
      title: 'Eksplorasi & Simulasi Model PC 3D',
      message:
        'Putar model 3D, klik komponen untuk inspeksi, atau tekan Nyalakan PC (POST) untuk mensimulasikan kipas, RGB, airflow, dan aliran daya.',
    });
  };

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:px-12 lg:py-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7D78E8] uppercase sm:text-[11px]">
            Ruang praktik 3D
          </span>
          <h1 className="text-xl font-extrabold text-[#18191D] sm:text-2xl lg:text-[28px]">
            Simulasi PC 3D Interaktif
          </h1>
          <p className="mt-0.5 text-xs text-[#5F6472] sm:text-sm">
            Amati bagian dalam PC secara 3D, inspeksi tiap komponen, lalu simulasikan POST, kipas, airflow, dan daya.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <span className="rounded-full border border-[#E6E8EF] bg-white px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#5F6472] sm:px-4 sm:py-2 sm:text-[11px]">
            MISI 02 &bull; SISTEM KOMPUTER
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E8EF] bg-white px-3.5 py-1.5 text-xs font-bold text-[#18191D] hover:bg-[#F6F6F9] sm:px-4 sm:py-2"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Kontrol Tur & Simulasi Otomatis */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6E8EF] bg-white px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAutoTour}
            disabled={isBooting}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#7D78E8] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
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
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E8EF] bg-[#F6F6F9] px-3 py-1.5 text-[11px] font-bold text-[#18191D] transition hover:bg-[#ECECF2] disabled:cursor-not-allowed disabled:opacity-45 sm:text-xs"
          >
            <Square className="h-3 w-3 fill-current" /> Stop
          </button>

          <div className="flex items-center gap-1 rounded-full bg-[#F3F3F6] p-1">
            {SPEED_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSpeedId(option.id)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition sm:px-3 sm:text-[11px] ${
                  speedId === option.id
                    ? 'bg-white text-[#7D78E8] shadow-2xs'
                    : 'text-[#777984] hover:text-[#18191D]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <span className="text-[10px] font-semibold text-[#5F6472] sm:text-[11px]">
            Dieksplorasi {exploredCount} / {totalParts}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#5F6472] sm:text-[11px]">
          <Activity
            className={`h-3.5 w-3.5 ${autoTourPlaying || isBooting ? 'animate-pulse text-[#7D78E8]' : ''}`}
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

      {/* Bento Grid: Model 3D Utama + Panel Inspeksi & Power */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
        <BentoCard className="flex flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-8">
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
            <div className="rounded-2xl border border-[#7D78E8]/30 bg-[#EEEEFC] p-3 sm:p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#7D78E8]">
                  <Activity className="h-3.5 w-3.5 animate-pulse" /> Sesi POST berjalan
                </span>
                <span className="text-[10px] font-bold text-[#5F6472]">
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
                            ? 'bg-[#7D78E8] text-white'
                            : 'bg-white text-[#A9B0BE]'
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
                  className="h-full rounded-full bg-[#7D78E8] transition-all duration-300"
                  style={{ width: `${Math.min(100, (bootStep / BOOT_STEPS.length) * 100)}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 rounded-[18px] bg-[#1E2025] p-3.5 text-white sm:gap-3.5 sm:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#33353C] text-[#F79B59] sm:h-11 sm:w-11">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="flex flex-col gap-0.5">
              <span
                className={`text-xs font-bold ${
                  feedback.type === 'error'
                    ? 'text-rose-400'
                    : feedback.type === 'success'
                      ? 'text-emerald-400'
                      : 'text-white'
                }`}
              >
                {feedback.title}
              </span>
              <p className="text-[11px] leading-relaxed text-[#B7B8C0]">{feedback.message}</p>
            </div>
          </div>
        </BentoCard>

        <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-4">
          {/* Daftar Komponen 3D untuk Klik & Sorot */}
          <BentoCard className="flex flex-col gap-3.5 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">Komponen 3D</h2>
                <p className="text-[11px] text-[#5F6472]">Klik untuk menyorot bagian di model 3D</p>
              </div>
              <span className="rounded-full bg-[#EEEEFC] px-2.5 py-1 text-[10px] font-bold text-[#7D78E8]">
                {progressPercent}%
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {INSPECTABLE_ORDER.map((partId) => {
                const meta = PART_META[partId];
                const coreComp = PC_COMPONENTS.find((p) => p.id === partId);
                const isSelected = selectedInspectId === partId;
                const isExplored = installedParts.includes(partId);

                return (
                  <button
                    key={partId}
                    type="button"
                    onClick={() => handleInspectPart(isSelected ? null : partId)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-2 border-[#7D78E8] bg-[#EEEEFC]/60 shadow-xs'
                        : 'border-[#E6E8EF] bg-white hover:border-[#7D78E8]/50'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {coreComp ? (
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-1"
                          style={{ backgroundColor: coreComp.tintBg }}
                        >
                          <ComponentAssetThumb partId={partId} alt={meta.name} className="h-full w-full" />
                        </span>
                      ) : (
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold"
                          style={{
                            backgroundColor: `${meta.accentColor}1A`,
                            color: meta.accentColor,
                          }}
                        >
                          {partId.toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#18191D]">{meta.name}</div>
                        <div className="truncate text-[10px] text-[#5F6472]">{meta.spec}</div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${
                        isSelected
                          ? 'bg-[#7D78E8] text-white'
                          : isExplored
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-[#F3F3F6] text-[#5F6472]'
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
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#F79B59] sm:h-11 sm:w-11">
                <Zap className={`h-5 w-5 ${isPoweredOn ? 'animate-pulse' : ''}`} />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#18191D]">Aliran daya &amp; Beban</h2>
                <p className="text-[11px] font-medium text-[#AB744D]">
                  {isPoweredOn
                    ? `Aktif • ${workload.watts} W (${workload.label})`
                    : isBooting
                      ? 'Menguji jalur 650 W...'
                      : 'Siap • PSU 650 W 80+ Gold'}
                </p>
              </div>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7D9C2]">
              <div
                className={`h-full rounded-full bg-[#F79B59] transition-all duration-300 ${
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

            <span className="text-[10px] font-medium text-[#91694C]">
              PSU &rarr; Motherboard &rarr; CPU, RAM, SSD &amp; GPU
            </span>
          </BentoCard>

          {/* Power & Lanjut Game */}
          <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-4 sm:p-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white sm:text-[17px]">
                  {isPoweredOn ? 'PC Berhasil Menyala!' : 'Siap menyalakan PC 3D?'}
                </h2>
                <Power className={`h-4 w-4 ${isPoweredOn ? 'text-emerald-400' : 'text-[#F79B59]'}`} />
              </div>
              <p className="text-[11px] leading-relaxed text-[#B9BAC2]">
                {isPoweredOn
                  ? 'Semua jalur daya dan komponen POST normal. Coba ubah beban kerja di viewer 3D atau lanjut ke Mode Game & Kuis!'
                  : 'Tekan tombol di bawah atau tombol power pada model 3D untuk memulai urutan POST.'}
              </p>
            </div>

            {isPoweredOn ? (
              <div className="flex flex-col gap-2">
                <ActionButton variant="peach" onClick={onGoToGame} className="w-full rounded-2xl py-3">
                  <Gamepad2 className="h-4 w-4" /> Uji di Mode Game &amp; Kuis
                </ActionButton>
                <button
                  type="button"
                  onClick={handleTogglePower}
                  className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  Matikan PC
                </button>
              </div>
            ) : (
              <ActionButton
                variant="periwinkle"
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

            <span className="text-[10px] text-[#A8A9B1]">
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
