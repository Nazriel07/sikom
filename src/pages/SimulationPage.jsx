import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  Gamepad2,
  GripVertical,
  HardDrive,
  Info,
  Layers,
  LayoutGrid,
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
import Pc3DViewer from '../components/Pc3DViewer';
import SimulationAnimationsLab from '../components/SimulationAnimationsLab';
import { PART_META } from '../data/pcModelMapping';
import { PC_COMPONENTS } from '../data/siskomData';

const PART_ICON_MAP = {
  cpu: Cpu,
  ram: MemoryStick,
  mainboard: Layers,
  ssd: HardDrive,
  psu: Zap,
};

const SPEED_OPTIONS = [
  { id: 'lambat', label: 'Lambat', stepDelay: 1700, bootDelay: 950 },
  { id: 'normal', label: 'Normal', stepDelay: 1050, bootDelay: 600 },
  { id: 'cepat', label: 'Cepat', stepDelay: 520, bootDelay: 300 },
];

const BOOT_STEPS = [
  { label: 'PSU', detail: 'Tegangan 650 W stabil', icon: Zap },
  { label: 'CPU', detail: 'Ryzen 5 7600 terdeteksi', icon: Cpu },
  { label: 'RAM', detail: 'DDR5 16 GB terbaca', icon: MemoryStick },
  { label: 'SSD', detail: 'NVMe 1 TB siap boot', icon: HardDrive },
  { label: 'POST', detail: 'Seluruh sistem kompatibel', icon: CheckCircle2 },
];

export default function SimulationPage({
  installedParts,
  onInstallPart,
  onResetAssembly,
  onBootSuccess,
  onGoToGame,
}) {
  const [selectedPartId, setSelectedPartId] = useState(null);
  const [draggedPartId, setDraggedPartId] = useState(null);
  const [hoverSlotId, setHoverSlotId] = useState(null);
  const [feedback, setFeedback] = useState({
    type: 'info',
    title: 'Mulai dari komponen utama',
    message: 'Pasang Mainboard terlebih dahulu, lalu tambahkan Processor, Memory, Storage, dan Power supply.',
  });
  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [stageTab, setStageTab] = useState('3d');

  // Animasi simulasi
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [speedId, setSpeedId] = useState('normal');
  const [animatingPartId, setAnimatingPartId] = useState(null);
  const [bootStep, setBootStep] = useState(-1);

  const speed = SPEED_OPTIONS.find((item) => item.id === speedId) || SPEED_OPTIONS[1];
  const isBooting = bootStep >= 0;

  const installRef = useRef(onInstallPart);
  const bootSuccessRef = useRef(onBootSuccess);

  useEffect(() => {
    installRef.current = onInstallPart;
    bootSuccessRef.current = onBootSuccess;
  }, [onInstallPart, onBootSuccess]);

  const totalParts = PC_COMPONENTS.length;
  const installedCount = installedParts.length;
  const compatPercent = Math.round((installedCount / totalParts) * 100);
  const allInstalled = installedCount === totalParts;
  const hasMainboard = installedParts.includes('mainboard');
  const hasPsu = installedParts.includes('psu');

  // Jalankan POST bertahap sebelum PC dinyatakan menyala.
  useEffect(() => {
    if (bootStep < 0) return undefined;

    if (bootStep >= BOOT_STEPS.length) {
      const timer = setTimeout(() => {
        setIsPoweredOn(true);
        bootSuccessRef.current();
        setFeedback({
          type: 'success',
          title: 'POST Berhasil — PC Menyala Normal!',
          message: 'Seluruh komponen terdeteksi kompatibel dan aliran daya 650W stabil (+50 XP).',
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

  // Pasang komponen satu per satu, lalu lanjut otomatis ke uji POST.
  useEffect(() => {
    if (!autoPlaying || isBooting) return undefined;

    const nextPart = PC_COMPONENTS.find((part) => !installedParts.includes(part.id));

    if (!nextPart) {
      const timer = setTimeout(() => {
        setAutoPlaying(false);
        setBootStep(0);
      }, 650);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setAnimatingPartId(nextPart.id);
      installRef.current(nextPart.id);
      setSelectedPartId(null);
      setIsPoweredOn(false);
      setFeedback({
        type: 'success',
        title: `${nextPart.name} terpasang!`,
        message: `${nextPart.spec} dikunci otomatis pada ${nextPart.slotLabel}.`,
      });
    }, speed.stepDelay);

    return () => clearTimeout(timer);
  }, [autoPlaying, isBooting, installedParts, speed.stepDelay]);

  // Hapus highlight animasi setelah komponen mendarat.
  useEffect(() => {
    if (!animatingPartId) return undefined;
    const timer = setTimeout(
      () => setAnimatingPartId(null),
      Math.min(900, Math.max(450, speed.stepDelay * 0.8)),
    );
    return () => clearTimeout(timer);
  }, [animatingPartId, speed.stepDelay]);

  const attemptInstall = (targetSlotId, partId) => {
    if (!partId) return;
    setAutoPlaying(false);

    if (installedParts.includes(targetSlotId)) {
      setFeedback({
        type: 'info',
        title: 'Slot sudah terisi',
        message: 'Komponen pada slot ini sudah terpasang dengan benar.',
      });
      return;
    }

    if (partId !== targetSlotId) {
      const partObj = PC_COMPONENTS.find((p) => p.id === partId);
      const slotObj = PC_COMPONENTS.find((p) => p.id === targetSlotId);
      setFeedback({
        type: 'error',
        title: 'Slot tidak cocok',
        message: `${partObj?.name || 'Komponen'} harus dipasang ke ${partObj?.slotLabel || 'slot yang sesuai'}, bukan ke ${slotObj?.slotLabel}.`,
      });
      return;
    }

    if (targetSlotId !== 'mainboard' && !hasMainboard) {
      setFeedback({
        type: 'error',
        title: 'Pasang Mainboard dulu',
        message: 'Letakkan Mainboard (Socket AM5) ke area papan terlebih dahulu sebelum memasang komponen lainnya.',
      });
      return;
    }

    const installedObj = PC_COMPONENTS.find((p) => p.id === targetSlotId);
    onInstallPart(targetSlotId);
    setSelectedPartId(null);
    setIsPoweredOn(false);
    setFeedback({
      type: 'success',
      title: `${installedObj.name} terpasang!`,
      message: `${installedObj.name} (${installedObj.spec}) berhasil dikunci pada ${installedObj.slotLabel}.`,
    });
  };

  const handleDragStart = (partId) => {
    setDraggedPartId(partId);
    setSelectedPartId(partId);
  };

  const handleDropOnSlot = (e, slotId) => {
    e.preventDefault();
    setHoverSlotId(null);
    const activePart = draggedPartId || selectedPartId;
    setDraggedPartId(null);
    attemptInstall(slotId, activePart);
  };

  const handleClickSlot = (slotId) => {
    if (selectedPartId) {
      attemptInstall(slotId, selectedPartId);
      return;
    }
    if (!hasMainboard && slotId === 'mainboard') {
      attemptInstall('mainboard', 'mainboard');
      return;
    }
    if (!installedParts.includes(slotId)) {
      const target = PC_COMPONENTS.find((p) => p.id === slotId);
      setFeedback({
        type: 'info',
        title: `Slot ${target?.slotLabel}`,
        message: `Pilih atau seret komponen ${target?.name} dari daftar komponen ke slot ini.`,
      });
    }
  };

  const handleToggleAutoPlay = () => {
    if (autoPlaying) {
      setAutoPlaying(false);
      setAnimatingPartId(null);
      setFeedback({
        type: 'info',
        title: 'Perakitan otomatis dijeda',
        message: 'Lanjutkan dengan tombol Putar, atau pasang komponen secara manual.',
      });
      return;
    }

    if (isBooting || isPoweredOn) {
      setFeedback({
        type: 'info',
        title: 'PC sudah menyala',
        message: 'Tekan Reset untuk mengulang animasi perakitan otomatis dari awal.',
      });
      return;
    }

    setAutoPlaying(true);
    setSelectedPartId(null);
    setFeedback({
      type: 'info',
      title: 'Perakitan otomatis dimulai',
      message: `Komponen dipasang satu per satu dengan kecepatan ${speed.label.toLowerCase()}, lalu dilanjutkan uji POST.`,
    });
  };

  const handleStopAutoPlay = () => {
    setAutoPlaying(false);
    setBootStep(-1);
    setAnimatingPartId(null);
    setIsPoweredOn(false);
    setFeedback({
      type: 'info',
      title: 'Animasi dihentikan',
      message: 'Tekan Putar Otomatis untuk melanjutkan perakitan atau lanjutkan memasang komponen secara manual.',
    });
  };

  const handlePowerTest = () => {
    if (!allInstalled) {
      setFeedback({
        type: 'error',
        title: 'Rakitan belum lengkap',
        message: `Masih ada ${totalParts - installedCount} komponen yang belum terpasang sebelum uji nyala PC.`,
      });
      return;
    }
    if (isBooting || isPoweredOn) return;

    setAutoPlaying(false);
    setIsPoweredOn(false);
    setBootStep(0);
  };

  const handleReset = () => {
    onResetAssembly();
    setSelectedPartId(null);
    setDraggedPartId(null);
    setHoverSlotId(null);
    setIsPoweredOn(false);
    setAutoPlaying(false);
    setAnimatingPartId(null);
    setBootStep(-1);
    setFeedback({
      type: 'info',
      title: 'Mulai dari komponen utama',
      message: 'Pasang Mainboard terlebih dahulu, lalu tambahkan Processor, Memory, Storage, dan Power supply.',
    });
  };

  const dropAnim = (partId) =>
    animatingPartId === partId ? 'animate-slot-drop animate-slot-flash' : '';

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:px-12 lg:py-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7D78E8] uppercase sm:text-[11px]">
            Ruang praktik
          </span>
          <h1 className="text-xl font-extrabold text-[#18191D] sm:text-2xl lg:text-[28px]">
            Rakit PC Impianmu
          </h1>
          <p className="mt-0.5 text-xs text-[#5F6472] sm:text-sm">
            Kenali komponen, pasang dengan tepat, lalu nyalakan rakitanmu.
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

      {/* Kontrol animasi simulasi */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6E8EF] bg-white px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAutoPlay}
            disabled={isBooting}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#7D78E8] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
          >
            {autoPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Jeda Animasi
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Putar Otomatis
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleStopAutoPlay}
            disabled={!autoPlaying && !isBooting && !isPoweredOn}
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
            Langkah {installedCount} / {totalParts}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#5F6472] sm:text-[11px]">
          <Activity className={`h-3.5 w-3.5 ${autoPlaying || isBooting ? 'animate-pulse text-[#7D78E8]' : ''}`} />
          {autoPlaying
            ? 'Perakitan otomatis berjalan'
            : isBooting
              ? 'Sesi POST berjalan'
              : 'Animasi siap dimainkan'}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
        <BentoCard className="flex flex-col justify-between gap-3.5 p-4 sm:p-5 md:col-span-12 lg:col-span-3">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">Komponen</h2>
                <p className="text-[11px] text-[#5F6472]">Seret atau ketuk lalu pilih slot</p>
              </div>
              <span className="rounded-full bg-[#EEEEFC] px-2.5 py-1 text-[10px] font-bold text-[#7D78E8]">
                {totalParts} ITEM
              </span>
            </div>

            <div className="flex gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 md:grid-cols-3 lg:grid-cols-1 lg:gap-3">
              {PC_COMPONENTS.map((part) => {
                const IconComp = PART_ICON_MAP[part.id] || Cpu;
                const isInstalled = installedParts.includes(part.id);
                const isSelected = selectedPartId === part.id;

                return (
                  <div
                    key={part.id}
                    draggable={!isInstalled}
                    onDragStart={() => handleDragStart(part.id)}
                    onDragEnd={() => {
                      setDraggedPartId(null);
                      setHoverSlotId(null);
                    }}
                    onClick={() => {
                      if (!isInstalled) {
                        setSelectedPartId(isSelected ? null : part.id);
                        setFeedback({
                          type: 'info',
                          title: `Komponen dipilih: ${part.name}`,
                          message: part.hint,
                        });
                      }
                    }}
                    role="button"
                    tabIndex={isInstalled ? -1 : 0}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && !isInstalled) {
                        e.preventDefault();
                        setSelectedPartId(isSelected ? null : part.id);
                      }
                    }}
                    className={`flex min-w-[205px] shrink-0 items-center justify-between gap-2 rounded-2xl border p-3 transition-all select-none sm:min-w-0 ${
                      isInstalled
                        ? 'cursor-default border-emerald-200 bg-emerald-50/70 opacity-75'
                        : isSelected
                          ? 'cursor-grab border-2 border-[#7D78E8] bg-[#EEEEFC]/60 shadow-sm'
                          : 'cursor-grab border-[#E6E8EF] bg-white hover:border-[#7D78E8]/50 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12"
                        style={{ backgroundColor: part.tintBg, color: part.accentColor }}
                      >
                        <IconComp className="h-5 w-5" />
                      </span>
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate text-xs font-bold text-[#18191D]">{part.name}</span>
                        <span className="truncate text-[10px] text-[#5F6472] sm:text-[11px]">
                          {part.spec}
                        </span>
                        <span className="mt-1 w-fit rounded-full bg-[#F5F5F8] px-2 py-0.5 text-[9px] font-bold text-[#5F6472]">
                          {isInstalled ? 'TERPASANG' : part.tag}
                        </span>
                      </div>
                    </div>
                    {isInstalled ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <GripVertical className="h-4 w-4 shrink-0 text-[#A9B0BE]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden rounded-2xl bg-[#EEEEFC] p-3.5 lg:block">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#7D78E8] text-white">
                <Info className="h-3 w-3" />
              </span>
              <span className="text-xs font-bold text-[#18191D]">Tips merakit</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#6763B8]">
              Cocokkan bentuk konektor dengan slot pada motherboard atau ketuk komponen lalu ketuk slot target.
              Gunakan <span className="font-bold">Putar Otomatis</span> untuk melihat seluruh proses beranimasi.
            </p>
          </div>
        </BentoCard>

        <BentoCard className="flex flex-col justify-between gap-4 p-4 sm:p-5 md:col-span-7 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">Area perakitan</h2>
              <p className="text-[11px] text-[#5F6472]">
                {stageTab === '3d' ? 'Simulasi PC 3D Interaktif • pc.glb' : 'Motherboard • ATX'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center rounded-full bg-[#F3F3F6] p-1">
                <button
                  type="button"
                  onClick={() => setStageTab('3d')}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition sm:text-[11px] ${
                    stageTab === '3d'
                      ? 'bg-white text-[#7D78E8] shadow-2xs'
                      : 'text-[#777984] hover:text-[#18191D]'
                  }`}
                >
                  <Box className="h-3 w-3" /> Simulasi 3D
                </button>
                <button
                  type="button"
                  onClick={() => setStageTab('2d')}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition sm:text-[11px] ${
                    stageTab === '2d'
                      ? 'bg-white text-[#7D78E8] shadow-2xs'
                      : 'text-[#777984] hover:text-[#18191D]'
                  }`}
                >
                  <LayoutGrid className="h-3 w-3" /> Skema 2D
                </button>
              </div>
              <span className="rounded-full bg-[#F3F3F6] px-3 py-1 text-[10px] font-bold text-[#5F6472] sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                {installedCount} / {totalParts} TERPASANG
              </span>
            </div>
          </div>

          {stageTab === '3d' ? (
            <Pc3DViewer
              installedParts={installedParts}
              selectedPartId={selectedPartId}
              draggedPartId={draggedPartId}
              animatingPartId={animatingPartId}
              isBooting={isBooting}
              bootStep={bootStep}
              isPoweredOn={isPoweredOn}
              hasPsu={hasPsu}
              allInstalled={allInstalled}
              onAttemptInstall={attemptInstall}
              onClearDropState={() => {
                setDraggedPartId(null);
                setHoverSlotId(null);
              }}
              onPowerTest={handlePowerTest}
              onSelectPartFrom3D={(partId) => {
                const meta = PART_META[partId];
                if (meta) {
                  setFeedback({
                    type: 'info',
                    title: `Inspeksi 3D: ${meta.name}`,
                    message: meta.role,
                  });
                }
              }}
            />
          ) : (
            <div className="relative flex flex-col justify-between rounded-[20px] bg-[#F7F7FA] p-3.5 sm:p-5">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2 sm:mb-4">
                <div>
                  <div className="text-xs font-bold text-[#5F6472]">ASUS PRIME B650</div>
                  <div className="text-[10px] text-[#858894]">ATX &middot; Socket AM5 &middot; DDR5</div>
                </div>
                {selectedPartId && (
                  <span className="rounded-full bg-[#7D78E8] px-3 py-1 text-[10px] font-bold text-white">
                    Ketuk Slot Target
                  </span>
                )}
              </div>

              <div className="mx-auto w-full max-w-[430px]">
              <div
                onDragOver={(e) => {
                  if (!hasMainboard) {
                    e.preventDefault();
                    setHoverSlotId('mainboard');
                  }
                }}
                onDragLeave={() => setHoverSlotId(null)}
                onDrop={(e) => {
                  if (!hasMainboard) handleDropOnSlot(e, 'mainboard');
                }}
                onClick={() => {
                  if (!hasMainboard) handleClickSlot('mainboard');
                }}
                className={`relative rounded-[22px] border p-2.5 transition-all sm:rounded-[28px] sm:p-4 ${dropAnim('mainboard')} ${
                  hasMainboard
                    ? isPoweredOn
                      ? 'border-[#7D78E8] bg-[#E8EBF1] shadow-[0_0_28px_rgba(125,120,232,0.28)] animate-power-glow'
                      : 'border-[#D7DAE3] bg-[#E8EBF1]'
                    : hoverSlotId === 'mainboard'
                      ? 'cursor-pointer border-2 border-dashed border-[#38A779] bg-[#E8F7F0]'
                      : 'cursor-pointer border-2 border-dashed border-[#38A779]/70 bg-white/80 hover:bg-[#E8F7F0]/60'
                }`}
              >
                <div className="relative rounded-[18px] border border-[#DCE0E8] bg-[#F0F2F6] p-3 sm:rounded-[22px] sm:p-5">
                  {!hasMainboard && (
                    <div className="mb-2.5 flex items-center justify-center sm:mb-3">
                      <span className="rounded-full bg-[#E8F7F0] px-2.5 py-1 text-center text-[10px] font-bold text-[#38A779] sm:px-3">
                        Langkah 1: Pasang Mainboard di sini
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-12 gap-2 sm:gap-3">
                    <div className="col-span-8 flex flex-col gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHoverSlotId('cpu');
                        }}
                        onDragLeave={() => setHoverSlotId(null)}
                        onDrop={(e) => handleDropOnSlot(e, 'cpu')}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClickSlot('cpu');
                        }}
                        className={`flex h-24 flex-col items-center justify-center rounded-2xl border transition-all sm:h-32 ${dropAnim('cpu')} ${
                          installedParts.includes('cpu')
                            ? 'border-solid border-[#7D78E8] bg-[#7D78E8] text-white shadow-md'
                            : hoverSlotId === 'cpu'
                              ? 'border-2 border-dashed border-[#7D78E8] bg-[#EEEEFC]'
                              : 'border-dashed border-[#7D78E8] bg-white hover:bg-[#EEEEFC]/60'
                        }`}
                      >
                        <div
                          className={`flex h-16 w-20 flex-col items-center justify-center rounded-xl sm:h-20 sm:w-24 ${
                            installedParts.includes('cpu') ? 'bg-[#1E2025] text-white' : 'bg-[#EEEEFC] text-[#7D78E8]'
                          }`}
                        >
                          <span className="text-xs font-extrabold sm:text-sm">
                            {installedParts.includes('cpu') ? 'Ryzen 5' : 'CPU'}
                          </span>
                          <span className="text-[8px] font-bold tracking-wide sm:text-[9px]">
                            {installedParts.includes('cpu') ? 'AM5 OK' : 'SOKET CPU'}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHoverSlotId('ssd');
                        }}
                        onDragLeave={() => setHoverSlotId(null)}
                        onDrop={(e) => handleDropOnSlot(e, 'ssd')}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClickSlot('ssd');
                        }}
                        className={`flex h-9 items-center justify-center rounded-lg border text-[9px] font-bold transition-all sm:h-10 sm:text-[10px] ${dropAnim('ssd')} ${
                          installedParts.includes('ssd')
                            ? 'border-solid border-[#7D78E8] bg-[#7D78E8] text-white'
                            : hoverSlotId === 'ssd'
                              ? 'border-2 border-dashed border-[#7D78E8] bg-[#EEEEFC] text-[#7D78E8]'
                              : 'border-dashed border-[#7D78E8] bg-white text-[#7D78E8] hover:bg-[#EEEEFC]/60'
                        }`}
                      >
                        {installedParts.includes('ssd') ? 'NVMe 1 TB OK' : 'M.2 NVMe'}
                      </button>

                      <div className="flex flex-col gap-1.5 pt-0.5 sm:gap-2 sm:pt-1">
                        <div className="h-1.5 w-4/5 rounded-full bg-[#D8DCE5] sm:h-2" />
                        <div className="h-1.5 w-3/5 rounded-full bg-[#D8DCE5] sm:h-2" />
                      </div>
                    </div>

                    <div className="col-span-4 flex flex-col justify-between gap-2 sm:gap-3">
                      <button
                        type="button"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHoverSlotId('ram');
                        }}
                        onDragLeave={() => setHoverSlotId(null)}
                        onDrop={(e) => handleDropOnSlot(e, 'ram')}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClickSlot('ram');
                        }}
                        className={`flex flex-col items-center gap-1 rounded-xl p-0.5 sm:gap-1.5 sm:p-1 ${dropAnim('ram')}`}
                      >
                        <div className="flex gap-1.5 sm:gap-2">
                          {[0, 1].map((slotIdx) => (
                            <div
                              key={slotIdx}
                              className={`h-20 w-4 rounded-md border transition-all sm:h-28 sm:w-5 ${
                                installedParts.includes('ram')
                                  ? 'border-solid border-[#F79B59] bg-[#F79B59]'
                                  : hoverSlotId === 'ram'
                                    ? 'border-2 border-dashed border-[#F79B59] bg-[#FFF1E6]'
                                    : 'border-dashed border-[#F79B59] bg-white'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-center text-[8px] font-bold text-[#B87849] sm:text-[9px]">
                          {installedParts.includes('ram') ? 'DDR5 OK' : 'DIMM A1/A2'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHoverSlotId('psu');
                        }}
                        onDragLeave={() => setHoverSlotId(null)}
                        onDrop={(e) => handleDropOnSlot(e, 'psu')}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClickSlot('psu');
                        }}
                        className={`flex h-8 items-center justify-center rounded-lg border text-[8px] font-bold transition-all sm:h-9 sm:text-[9px] ${dropAnim('psu')} ${
                          installedParts.includes('psu')
                            ? 'border-solid border-[#F79B59] bg-[#F79B59] text-[#18191D]'
                            : hoverSlotId === 'psu'
                              ? 'border-2 border-dashed border-[#F79B59] bg-[#FFF1E6] text-[#B87849]'
                              : 'border-dashed border-[#F79B59] bg-white text-[#B87849] hover:bg-[#FFF1E6]/60'
                        }`}
                      >
                        {installedParts.includes('psu') ? '24-PIN OK' : '24-PIN'}
                      </button>

                      <div className="flex h-10 items-center justify-center rounded-xl bg-[#DDE1EA] text-[9px] font-bold text-[#7C8190] sm:h-12 sm:text-[10px]">
                        B650
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          )}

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

          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#F7F7FA] px-3 py-1.5 text-[11px] font-semibold text-[#18191D] sm:px-3.5 sm:py-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  isPoweredOn
                    ? 'bg-emerald-500 animate-pulse'
                    : isBooting
                      ? 'bg-[#7D78E8] animate-pulse'
                      : allInstalled
                        ? 'bg-[#7D78E8]'
                        : 'bg-[#F79B59]'
                }`}
              />
              <span>
                {isPoweredOn
                  ? 'Sistem menyala normal'
                  : isBooting
                    ? 'Menjalankan POST...'
                    : allInstalled
                      ? 'Semua komponen terpasang'
                      : 'Papan siap dirakit'}
              </span>
            </div>
          </div>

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

        <div className="flex flex-col gap-4 sm:gap-5 md:col-span-5 lg:col-span-3">
          <BentoCard className="flex flex-col gap-4 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">Status rakitan</h2>
              <span
                className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                  isPoweredOn
                    ? 'bg-emerald-100 text-emerald-700'
                    : isBooting
                      ? 'bg-[#EEEEFC] text-[#7D78E8]'
                      : allInstalled
                        ? 'bg-[#EEEEFC] text-[#7D78E8]'
                        : 'bg-[#F3F3F6] text-[#5F6472]'
                }`}
              >
                {isPoweredOn ? 'MENYALA' : isBooting ? 'POST' : allInstalled ? 'SIAP UJI' : 'MENUNGGU'}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-semibold text-[#5F6472]">Kompatibilitas</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-[#18191D] sm:text-3xl">
                  {compatPercent}%
                </span>
                <span className="text-[11px] text-[#5F6472]">
                  {allInstalled
                    ? 'Semua komponen cocok'
                    : `${totalParts - installedCount} komponen belum terpasang`}
                </span>
              </div>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ECECF2]">
              <div
                className="h-full rounded-full bg-[#7D78E8] transition-all duration-300"
                style={{ width: `${Math.max(5, compatPercent)}%` }}
              />
            </div>

            <div className="flex flex-col divide-y divide-[#ECECF1]">
              {PC_COMPONENTS.map((part) => {
                const done = installedParts.includes(part.id);
                return (
                  <div key={part.id} className="flex items-center justify-between py-2 text-[11px] sm:py-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                          done ? 'bg-emerald-100 text-emerald-600' : 'bg-[#F3F3F6] text-[#9A9BA4]'
                        }`}
                      >
                        {done ? '✓' : '·'}
                      </span>
                      <span className="font-medium text-[#18191D]">{part.compatText}</span>
                    </div>
                    <span className={`text-[10px] font-semibold ${done ? 'text-emerald-600' : 'text-[#777984]'}`}>
                      {done ? 'Cocok' : 'Belum'}
                    </span>
                  </div>
                );
              })}
            </div>
          </BentoCard>

          <BentoCard variant="peachTint" className="flex flex-col gap-3.5 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#F79B59] sm:h-11 sm:w-11">
                <Zap className={`h-5 w-5 ${hasPsu ? 'animate-pulse' : ''}`} />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#18191D]">Aliran daya</h2>
                <p className="text-[11px] font-medium text-[#AB744D]">
                  {hasPsu
                    ? isPoweredOn
                      ? 'Aktif • 650 W 80+ Gold'
                      : 'Tersambung • Siap dinyalakan'
                    : 'Belum terhubung'}
                </p>
              </div>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7D9C2]">
              <div
                className={`h-full rounded-full bg-[#F79B59] transition-all duration-300 ${
                  hasPsu ? 'animate-pulse' : ''
                }`}
                style={{ width: hasPsu ? (isPoweredOn ? '100%' : '75%') : '10%' }}
              />
            </div>

            <span className="text-[10px] font-medium text-[#91694C]">
              PSU &rarr; Motherboard &rarr; Komponen
            </span>
          </BentoCard>

          <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-4 sm:p-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white sm:text-[17px]">
                  {isPoweredOn ? 'PC Berhasil Menyala!' : 'Siap menyalakan PC?'}
                </h2>
                <Power className={`h-4 w-4 ${isPoweredOn ? 'text-emerald-400' : 'text-[#F79B59]'}`} />
              </div>
              <p className="text-[11px] leading-relaxed text-[#B9BAC2]">
                {isPoweredOn
                  ? 'Semua jalur daya dan komponen POST normal. Lanjut uji pemahaman di Mode Game & Kuis!'
                  : 'Pastikan semua komponen terpasang dan aliran daya tersambung.'}
              </p>
            </div>

            {isPoweredOn ? (
              <ActionButton variant="peach" onClick={onGoToGame} className="w-full rounded-2xl py-3">
                <Gamepad2 className="h-4 w-4" /> Uji di Mode Game &amp; Kuis
              </ActionButton>
            ) : (
              <ActionButton
                variant="periwinkle"
                onClick={handlePowerTest}
                disabled={isBooting}
                className="w-full justify-between rounded-2xl px-5 py-3"
              >
                <span>{isBooting ? 'Menjalankan POST...' : 'Uji Nyala PC'}</span>
                {isBooting ? (
                  <RotateCcw className="h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </ActionButton>
            )}

            <span className="text-[10px] text-[#A8A9B1]">
              Simulasi aman &middot; tidak ada komponen sungguhan
            </span>
          </BentoCard>
        </div>

        {/* Lab Visual: Simulasi Animasi Interaktif (Play & Stop) */}
        <SimulationAnimationsLab
          isPoweredOn={isPoweredOn}
          hasPsu={hasPsu}
          isBooting={isBooting}
        />
      </div>
    </div>
  );
}
