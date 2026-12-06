import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Gamepad2,
  GripVertical,
  HardDrive,
  Info,
  Layers,
  MemoryStick,
  Power,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';
import { PC_COMPONENTS } from '../data/siskomData';

const PART_ICON_MAP = {
  cpu: Cpu,
  ram: MemoryStick,
  mainboard: Layers,
  ssd: HardDrive,
  psu: Zap,
};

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

  const totalParts = PC_COMPONENTS.length;
  const installedCount = installedParts.length;
  const compatPercent = Math.round((installedCount / totalParts) * 100);
  const allInstalled = installedCount === totalParts;
  const hasMainboard = installedParts.includes('mainboard');
  const hasPsu = installedParts.includes('psu');

  const attemptInstall = (targetSlotId, partId) => {
    if (!partId) return;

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
        message: `Pilih atau seret komponen ${target?.name} dari panel kiri ke slot ini.`,
      });
    }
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
    if (!isPoweredOn) {
      setIsPoweredOn(true);
      onBootSuccess();
      setFeedback({
        type: 'success',
        title: 'POST Berhasil — PC Menyala Normal!',
        message: 'Seluruh komponen terdeteksi kompatibel dan aliran daya 650W stabil (+50 XP).',
      });
    }
  };

  const handleReset = () => {
    onResetAssembly();
    setSelectedPartId(null);
    setDraggedPartId(null);
    setHoverSlotId(null);
    setIsPoweredOn(false);
    setFeedback({
      type: 'info',
      title: 'Mulai dari komponen utama',
      message: 'Pasang Mainboard terlebih dahulu, lalu tambahkan Processor, Memory, Storage, dan Power supply.',
    });
  };

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-5 px-5 py-6 sm:px-8 lg:px-12 lg:py-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#7D78E8] uppercase">
            Ruang praktik
          </span>
          <h1 className="text-2xl font-extrabold text-[#18191D] sm:text-[28px]">Rakit PC Impianmu</h1>
          <p className="mt-0.5 text-xs text-[#5F6472] sm:text-sm">
            Kenali komponen, pasang dengan tepat, lalu nyalakan rakitanmu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-[#E6E8EF] bg-white px-4 py-2 text-[11px] font-bold tracking-wider text-[#5F6472]">
            MISI 02 &bull; SISTEM KOMPUTER
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E8EF] bg-white px-4 py-2 text-xs font-bold text-[#18191D] hover:bg-[#F6F6F9]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <BentoCard className="flex flex-col justify-between gap-4 p-5 lg:col-span-3">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-[17px] font-bold text-[#18191D]">Komponen</h2>
                <p className="text-[11px] text-[#5F6472]">Seret atau klik lalu pilih slot</p>
              </div>
              <span className="rounded-full bg-[#EEEEFC] px-2.5 py-1 text-[10px] font-bold text-[#7D78E8]">
                {totalParts} ITEM
              </span>
            </div>

            <div className="flex flex-col gap-3">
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
                    className={`flex items-center justify-between gap-2.5 rounded-2xl border p-3 transition-all select-none ${
                      isInstalled
                        ? 'cursor-default border-emerald-200 bg-emerald-50/70 opacity-75'
                        : isSelected
                          ? 'cursor-grab border-2 border-[#7D78E8] bg-[#EEEEFC]/60 shadow-sm'
                          : 'cursor-grab border-[#E6E8EF] bg-white hover:border-[#7D78E8]/50 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: part.tintBg, color: part.accentColor }}
                      >
                        <IconComp className="h-5 w-5" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-[#18191D]">{part.name}</span>
                        <span className="text-[11px] text-[#5F6472]">{part.spec}</span>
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

          <div className="rounded-2xl bg-[#EEEEFC] p-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#7D78E8] text-white">
                <Info className="h-3 w-3" />
              </span>
              <span className="text-xs font-bold text-[#18191D]">Tips merakit</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#6763B8]">
              Cocokkan bentuk konektor dengan slot pada motherboard atau klik komponen lalu klik slot target.
            </p>
          </div>
        </BentoCard>

        <BentoCard className="flex flex-col justify-between gap-4 p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[17px] font-bold text-[#18191D]">Area perakitan</h2>
              <p className="text-[11px] text-[#5F6472]">Motherboard &middot; ATX</p>
            </div>
            <span className="rounded-full bg-[#F3F3F6] px-3.5 py-1.5 text-[11px] font-bold text-[#5F6472]">
              {installedCount} / {totalParts} TERPASANG
            </span>
          </div>

          <div className="relative flex flex-col justify-between rounded-[20px] bg-[#F7F7FA] p-5">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="text-xs font-bold text-[#5F6472]">ASUS PRIME B650</div>
                <div className="text-[10px] text-[#858894]">ATX &middot; Socket AM5 &middot; DDR5</div>
              </div>
              {selectedPartId && (
                <span className="rounded-full bg-[#7D78E8] px-3 py-1 text-[10px] font-bold text-white">
                  Mode Klik: Pilih Slot Target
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
                className={`relative rounded-[28px] border p-4 transition-all ${
                  hasMainboard
                    ? isPoweredOn
                      ? 'border-[#7D78E8] bg-[#E8EBF1] shadow-[0_0_28px_rgba(125,120,232,0.28)]'
                      : 'border-[#D7DAE3] bg-[#E8EBF1]'
                    : hoverSlotId === 'mainboard'
                      ? 'cursor-pointer border-2 border-dashed border-[#38A779] bg-[#E8F7F0]'
                      : 'cursor-pointer border-2 border-dashed border-[#38A779]/70 bg-white/80 hover:bg-[#E8F7F0]/60'
                }`}
              >
                <div className="relative rounded-[22px] border border-[#DCE0E8] bg-[#F0F2F6] p-5">
                  {!hasMainboard && (
                    <div className="mb-3 flex items-center justify-center">
                      <span className="rounded-full bg-[#E8F7F0] px-3 py-1 text-[10px] font-bold text-[#38A779]">
                        Langkah 1: Pasang Mainboard di sini
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-8 flex flex-col gap-3">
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
                        className={`flex h-32 flex-col items-center justify-center rounded-2xl border transition-all ${
                          installedParts.includes('cpu')
                            ? 'border-solid border-[#7D78E8] bg-[#7D78E8] text-white shadow-md'
                            : hoverSlotId === 'cpu'
                              ? 'border-2 border-dashed border-[#7D78E8] bg-[#EEEEFC]'
                              : 'border-dashed border-[#7D78E8] bg-white hover:bg-[#EEEEFC]/60'
                        }`}
                      >
                        <div
                          className={`flex h-20 w-24 flex-col items-center justify-center rounded-xl ${
                            installedParts.includes('cpu') ? 'bg-[#1E2025] text-white' : 'bg-[#EEEEFC] text-[#7D78E8]'
                          }`}
                        >
                          <span className="text-sm font-extrabold">
                            {installedParts.includes('cpu') ? 'Ryzen 5' : 'CPU'}
                          </span>
                          <span className="text-[9px] font-bold tracking-wide">
                            {installedParts.includes('cpu') ? 'AM5 TERPASANG' : 'SOKET PROSESOR'}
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
                        className={`flex h-10 items-center justify-center rounded-lg border text-[10px] font-bold transition-all ${
                          installedParts.includes('ssd')
                            ? 'border-solid border-[#7D78E8] bg-[#7D78E8] text-white'
                            : hoverSlotId === 'ssd'
                              ? 'border-2 border-dashed border-[#7D78E8] bg-[#EEEEFC] text-[#7D78E8]'
                              : 'border-dashed border-[#7D78E8] bg-white text-[#7D78E8] hover:bg-[#EEEEFC]/60'
                        }`}
                      >
                        {installedParts.includes('ssd') ? 'NVMe 1 TB TERPASANG' : 'M.2 NVMe'}
                      </button>

                      <div className="flex flex-col gap-2 pt-1">
                        <div className="h-2 w-4/5 rounded-full bg-[#D8DCE5]" />
                        <div className="h-2 w-3/5 rounded-full bg-[#D8DCE5]" />
                      </div>
                    </div>

                    <div className="col-span-4 flex flex-col justify-between gap-3">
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
                        className="flex flex-col items-center gap-1.5 rounded-xl p-1"
                      >
                        <div className="flex gap-2">
                          {[0, 1].map((slotIdx) => (
                            <div
                              key={slotIdx}
                              className={`h-28 w-5 rounded-md border transition-all ${
                                installedParts.includes('ram')
                                  ? 'border-solid border-[#F79B59] bg-[#F79B59]'
                                  : hoverSlotId === 'ram'
                                    ? 'border-2 border-dashed border-[#F79B59] bg-[#FFF1E6]'
                                    : 'border-dashed border-[#F79B59] bg-white'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[9px] font-bold text-[#B87849]">
                          {installedParts.includes('ram') ? '16 GB DDR5' : 'DIMM A1 / A2'}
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
                        className={`flex h-9 items-center justify-center rounded-lg border text-[9px] font-bold transition-all ${
                          installedParts.includes('psu')
                            ? 'border-solid border-[#F79B59] bg-[#F79B59] text-[#18191D]'
                            : hoverSlotId === 'psu'
                              ? 'border-2 border-dashed border-[#F79B59] bg-[#FFF1E6] text-[#B87849]'
                              : 'border-dashed border-[#F79B59] bg-white text-[#B87849] hover:bg-[#FFF1E6]/60'
                        }`}
                      >
                        {installedParts.includes('psu') ? '24-PIN OK' : '24-PIN'}
                      </button>

                      <div className="flex h-12 items-center justify-center rounded-xl bg-[#DDE1EA] text-[10px] font-bold text-[#7C8190]">
                        B650
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-[11px] font-semibold text-[#18191D] shadow-2xs">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isPoweredOn ? 'bg-emerald-500' : allInstalled ? 'bg-[#7D78E8]' : 'bg-[#F79B59]'
                  }`}
                />
                <span>
                  {isPoweredOn
                    ? 'Sistem menyala normal'
                    : allInstalled
                      ? 'Semua komponen terpasang'
                      : 'Papan siap dirakit'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-[18px] bg-[#1E2025] p-4 text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#33353C] text-[#F79B59]">
              <Sparkles className="h-5 w-5" />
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

        <div className="flex flex-col gap-5 lg:col-span-3">
          <BentoCard className="flex flex-col gap-4 p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[17px] font-bold text-[#18191D]">Status rakitan</h2>
              <span
                className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                  isPoweredOn
                    ? 'bg-emerald-100 text-emerald-700'
                    : allInstalled
                      ? 'bg-[#EEEEFC] text-[#7D78E8]'
                      : 'bg-[#F3F3F6] text-[#5F6472]'
                }`}
              >
                {isPoweredOn ? 'MENYALA' : allInstalled ? 'SIAP UJI' : 'MENUNGGU'}
              </span>
            </div>

            <div>
              <span className="text-[11px] font-semibold text-[#5F6472]">Kompatibilitas</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-[#18191D]">{compatPercent}%</span>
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
                  <div key={part.id} className="flex items-center justify-between py-2.5 text-[11px]">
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

          <BentoCard variant="peachTint" className="flex flex-col gap-3.5 p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#F79B59]">
                <Zap className="h-5 w-5" />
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
                className="h-full rounded-full bg-[#F79B59] transition-all duration-300"
                style={{ width: hasPsu ? (isPoweredOn ? '100%' : '75%') : '10%' }}
              />
            </div>

            <span className="text-[10px] font-medium text-[#91694C]">
              PSU &rarr; Motherboard &rarr; Komponen
            </span>
          </BentoCard>

          <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-bold text-white">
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
                className="w-full justify-between rounded-2xl px-5 py-3"
              >
                <span>Uji Nyala PC</span>
                <ArrowRight className="h-4 w-4" />
              </ActionButton>
            )}

            <span className="text-[10px] text-[#A8A9B1]">
              Simulasi aman &middot; tidak ada komponen sungguhan
            </span>
          </BentoCard>
        </div>
      </div>
    </div>
  );
}
