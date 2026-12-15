import { Fragment, useEffect, useRef, useState } from 'react';
import {
  Activity,
  Cpu,
  Database,
  Fan,
  HardDrive,
  Keyboard,
  Layers,
  MemoryStick,
  Monitor,
  Pause,
  Play,
  Square,
  Thermometer,
  Zap,
} from 'lucide-react';
import BentoCard from './BentoCard';
import {
  CPU_CYCLE_PRESETS,
  IPOS_SCENARIOS,
  POWER_WORKLOAD_PROFILES,
} from '../data/siskomData';

const STAGE_ICON_MAP = {
  input: Keyboard,
  process: Cpu,
  output: Monitor,
  storage: HardDrive,
};

const STAGE_STYLE_MAP = {
  input: { bg: '#EEEEFC', color: '#7D78E8' },
  process: { bg: '#FFF1E6', color: '#F79B59' },
  output: { bg: '#E8F7F0', color: '#38A779' },
  storage: { bg: '#EEF0F4', color: '#1E2025' },
};

const LAB_SPEEDS = [
  { id: 'lambat', label: 'Lambat', ms: 1900 },
  { id: 'normal', label: 'Normal', ms: 1200 },
  { id: 'cepat', label: 'Cepat', ms: 650 },
];

const CPU_UNITS = [
  { id: 'ram', title: 'RAM Memori', subtitle: 'Penyimpan Instruksi', icon: MemoryStick, color: '#F79B59', bg: '#FFF1E6' },
  { id: 'cu', title: 'Control Unit', subtitle: 'Fetch & Decode', icon: Layers, color: '#7D78E8', bg: '#EEEEFC' },
  { id: 'alu', title: 'ALU', subtitle: 'Aritmetika & Logika', icon: Cpu, color: '#38A779', bg: '#E8F7F0' },
  { id: 'register', title: 'Register ACC', subtitle: 'Hasil Sementara', icon: Database, color: '#1E2025', bg: '#EEF0F4' },
];

/** Shared Play / Pause / Stop control bar for interactive simulation cards. */
function SimulationControlBar({
  isPlaying,
  hasStarted,
  onTogglePlay,
  onStop,
  statusText,
  accentColor = '#7D78E8',
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F6F6F9] px-3 py-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onTogglePlay}
          style={{ backgroundColor: accentColor }}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold text-white transition hover:brightness-105"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" /> Jeda
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" /> {hasStarted ? 'Lanjutkan' : 'Play'}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onStop}
          disabled={!isPlaying && !hasStarted}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E8EF] bg-white px-3 py-1.5 text-[11px] font-bold text-[#18191D] transition hover:bg-[#ECECF2] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Square className="h-3 w-3 fill-current" /> Stop
        </button>
      </div>

      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#5F6472]">
        <span
          className={`h-2 w-2 rounded-full ${
            isPlaying ? 'animate-pulse bg-emerald-500' : hasStarted ? 'bg-[#F79B59]' : 'bg-[#A9B0BE]'
          }`}
        />
        {statusText}
      </span>
    </div>
  );
}

function BusConnector({ active, completed }) {
  return (
    <div className="flex w-7 shrink-0 items-center sm:w-9" aria-hidden="true">
      <div
        className={`relative h-1.5 w-full overflow-hidden rounded-full transition-colors ${
          active ? 'bg-[#F7D9C2]' : completed ? 'bg-[#7D78E8]/40' : 'bg-[#E6E8EF]'
        }`}
      >
        {active && (
          <span className="packet-dot absolute top-0 left-0 h-full w-4 rounded-full bg-[#F79B59]" />
        )}
      </div>
    </div>
  );
}

/** Interactive visual simulations section with independent Play, Pause, and Stop controls. */
export default function SimulationAnimationsLab({ isPoweredOn, hasPsu, isBooting }) {
  // 1. Simulasi Alur Data IPOS + Storage
  const [iposScenarioId, setIposScenarioId] = useState(IPOS_SCENARIOS[0].id);
  const [iposPlaying, setIposPlaying] = useState(false);
  const [iposStep, setIposStep] = useState(-1);
  const [iposSpeedId, setIposSpeedId] = useState('normal');

  // 2. Simulasi Siklus CPU (Fetch - Decode - Execute - Store)
  const [cpuPresetId, setCpuPresetId] = useState(CPU_CYCLE_PRESETS[0].id);
  const [cpuPlaying, setCpuPlaying] = useState(false);
  const [cpuStep, setCpuStep] = useState(-1);

  // 3. Simulasi Daya PSU & Pendinginan Termal
  const [powerProfileId, setPowerProfileId] = useState(POWER_WORKLOAD_PROFILES[1].id);
  const [powerPlaying, setPowerPlaying] = useState(false);
  const [powerTick, setPowerTick] = useState(0);

  const prevPoweredRef = useRef(false);

  const iposScenario = IPOS_SCENARIOS.find((s) => s.id === iposScenarioId) || IPOS_SCENARIOS[0];
  const iposSpeed = LAB_SPEEDS.find((s) => s.id === iposSpeedId) || LAB_SPEEDS[1];
  const cpuPreset = CPU_CYCLE_PRESETS.find((p) => p.id === cpuPresetId) || CPU_CYCLE_PRESETS[0];
  const powerProfile =
    POWER_WORKLOAD_PROFILES.find((p) => p.id === powerProfileId) || POWER_WORKLOAD_PROFILES[1];

  // Mulai animasi IPOS & Daya otomatis saat PC baru selesai POST, namun tetap bisa di-Stop manual.
  useEffect(() => {
    if (isPoweredOn && !prevPoweredRef.current) {
      setIposStep(0);
      setIposPlaying(true);
      setPowerPlaying(true);
    } else if (!isPoweredOn && prevPoweredRef.current) {
      setIposPlaying(false);
      setIposStep(-1);
      setPowerPlaying(false);
      setPowerTick(0);
    }
    prevPoweredRef.current = isPoweredOn;
  }, [isPoweredOn]);

  // Loop langkah animasi IPOS
  useEffect(() => {
    if (!iposPlaying) return undefined;
    const timer = setTimeout(() => {
      setIposStep((prev) => (prev < 0 ? 0 : (prev + 1) % iposScenario.stages.length));
    }, iposSpeed.ms);
    return () => clearTimeout(timer);
  }, [iposPlaying, iposStep, iposScenario.stages.length, iposSpeed.ms]);

  // Loop langkah siklus CPU
  useEffect(() => {
    if (!cpuPlaying) return undefined;
    const timer = setTimeout(() => {
      setCpuStep((prev) => (prev < 0 ? 0 : (prev + 1) % cpuPreset.steps.length));
    }, 1300);
    return () => clearTimeout(timer);
  }, [cpuPlaying, cpuStep, cpuPreset.steps.length]);

  // Pulse telemetri kecil saat simulasi daya berjalan
  useEffect(() => {
    if (!powerPlaying) return undefined;
    const timer = setInterval(() => {
      setPowerTick((prev) => (prev + 1) % 6);
    }, 900);
    return () => clearInterval(timer);
  }, [powerPlaying]);

  const handleIposPlayToggle = () => {
    if (iposPlaying) {
      setIposPlaying(false);
      return;
    }
    if (iposStep < 0) setIposStep(0);
    setIposPlaying(true);
  };

  const handleIposStop = () => {
    setIposPlaying(false);
    setIposStep(-1);
  };

  const handleCpuPlayToggle = () => {
    if (cpuPlaying) {
      setCpuPlaying(false);
      return;
    }
    if (cpuStep < 0) setCpuStep(0);
    setCpuPlaying(true);
  };

  const handleCpuStop = () => {
    setCpuPlaying(false);
    setCpuStep(-1);
  };

  const handlePowerPlayToggle = () => {
    setPowerPlaying((prev) => !prev);
  };

  const handlePowerStop = () => {
    setPowerPlaying(false);
    setPowerTick(0);
  };

  const activeIposStage = iposStep >= 0 ? iposScenario.stages[iposStep] : null;
  const activeCpuStep = cpuStep >= 0 ? cpuPreset.steps[cpuStep] : null;

  const displayedWatts = powerPlaying
    ? powerProfile.watts + (powerTick % 2 === 0 ? 3 : -2)
    : 0;
  const displayedTemp = powerPlaying
    ? powerProfile.tempC + (powerTick >= 3 ? 1 : 0)
    : 28;
  const displayedRpm = powerPlaying ? powerProfile.rpm : 0;

  return (
    <div className="flex flex-col gap-4 sm:gap-5 md:col-span-12">
      {/* 1. Simulasi Alur Data IPOS + Storage */}
      <BentoCard
        className={`p-4 sm:p-5 ${iposPlaying || isPoweredOn ? 'flow-live' : ''} ${
          powerPlaying || hasPsu ? 'power-live' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#7D78E8] uppercase sm:text-[11px]">
              Lab visual 01 &bull; Siklus IPOS
            </span>
            <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">
              Simulasi Alur Data (Input &rarr; Proses &rarr; Output &rarr; Storage)
            </h2>
            <p className="mt-0.5 text-[11px] text-[#5F6472] sm:text-xs">
              Tekan Play untuk melihat perjalanan paket data biner, atau Stop untuk menghentikan animasi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-full bg-[#F3F3F6] p-1">
              {LAB_SPEEDS.map((speed) => (
                <button
                  key={speed.id}
                  type="button"
                  onClick={() => setIposSpeedId(speed.id)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                    iposSpeedId === speed.id
                      ? 'bg-white text-[#7D78E8] shadow-2xs'
                      : 'text-[#777984] hover:text-[#18191D]'
                  }`}
                >
                  {speed.label}
                </button>
              ))}
            </div>
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                iposPlaying
                  ? 'bg-emerald-100 text-emerald-700'
                  : isBooting
                    ? 'bg-[#EEEEFC] text-[#7D78E8]'
                    : iposStep >= 0
                      ? 'bg-[#FFF1E6] text-[#B87849]'
                      : 'bg-[#F3F3F6] text-[#5F6472]'
              }`}
            >
              {iposPlaying
                ? 'ALUR BERJALAN'
                : isBooting
                  ? 'POST BERJALAN'
                  : iposStep >= 0
                    ? 'DIJEDA'
                    : 'SIAP DIPUTAR'}
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {IPOS_SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                type="button"
                onClick={() => {
                  setIposScenarioId(scenario.id);
                  if (iposStep >= 0) setIposStep(0);
                }}
                className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                  iposScenarioId === scenario.id
                    ? 'border-[#7D78E8] bg-[#EEEEFC] text-[#7D78E8]'
                    : 'border-[#E6E8EF] bg-white text-[#5F6472] hover:border-[#7D78E8]/40'
                }`}
              >
                {scenario.label}
              </button>
            ))}
          </div>

          <SimulationControlBar
            isPlaying={iposPlaying}
            hasStarted={iposStep >= 0}
            onTogglePlay={handleIposPlayToggle}
            onStop={handleIposStop}
            statusText={
              iposPlaying
                ? `Tahap ${iposStep + 1}/${iposScenario.stages.length}: ${activeIposStage?.title}`
                : iposStep >= 0
                  ? `Dijeda di tahap ${activeIposStage?.title}`
                  : 'Animasi berhenti'
            }
          />
        </div>

        <div className="mt-1.5 flex items-stretch gap-2 overflow-x-auto px-1 pt-2.5 pb-4">
          {iposScenario.stages.map((stage, index) => {
            const FlowIcon = STAGE_ICON_MAP[stage.id] || Cpu;
            const style = STAGE_STYLE_MAP[stage.id] || STAGE_STYLE_MAP.process;
            const isActive = iposStep === index;
            const isCompleted = iposStep > index;

            return (
              <Fragment key={stage.id}>
                {index > 0 && (
                  <BusConnector
                    active={iposPlaying && iposStep === index}
                    completed={isCompleted || isActive}
                  />
                )}
                <div
                  className={`min-w-[195px] flex-1 rounded-2xl border p-3 transition-all duration-300 sm:p-3.5 ${
                    isActive
                      ? 'border-2 border-[#7D78E8] bg-[#EEEEFC]/45 shadow-[0_8px_20px_rgba(125,120,232,0.16)] -translate-y-0.5'
                      : isCompleted
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-[#E6E8EF] bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform ${
                          isActive ? 'scale-105' : ''
                        }`}
                        style={{ backgroundColor: style.bg, color: style.color }}
                      >
                        <FlowIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[#18191D]">
                          {stage.step} &middot; {stage.title}
                        </div>
                        <div className="text-[10px] font-bold" style={{ color: style.color }}>
                          {stage.device}
                        </div>
                      </div>
                    </div>
                    {isActive && (
                      <span className="rounded-full bg-[#7D78E8] px-2 py-0.5 text-[9px] font-bold text-white">
                        AKTIF
                      </span>
                    )}
                  </div>

                  <div
                    className={`mt-2.5 rounded-xl px-2.5 py-1.5 font-mono text-[10px] font-bold transition-colors ${
                      isActive
                        ? 'bg-[#1E2025] text-[#F79B59]'
                        : 'bg-[#F6F6F9] text-[#5F6472]'
                    }`}
                  >
                    {stage.packet}
                  </div>

                  <p className="mt-2 text-[10px] leading-relaxed text-[#5F6472]">{stage.detail}</p>
                </div>
              </Fragment>
            );
          })}
        </div>

        {activeIposStage && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#1E2025] px-3.5 py-2.5 text-white">
            <div className="flex items-center gap-2">
              <Activity className={`h-4 w-4 text-[#F79B59] ${iposPlaying ? 'animate-pulse' : ''}`} />
              <span className="text-[11px] font-bold">
                Paket Data Aktif ({activeIposStage.title}):
              </span>
              <span className="rounded-full bg-[#2B2E36] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F79B59]">
                {activeIposStage.packet}
              </span>
            </div>
            <span className="text-[10px] text-[#B7B8C0]">{activeIposStage.detail}</span>
          </div>
        )}
      </BentoCard>

      {/* 2 & 3: Dua Simulasi Animasi Tambahan (Siklus CPU & Aliran Daya/Termal) */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
        {/* Simulasi 2: Siklus Instruksi CPU */}
        <BentoCard className="flex flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#7D78E8] uppercase sm:text-[11px]">
                  Lab visual 02 &bull; Arsitektur CPU
                </span>
                <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">
                  Simulasi Siklus CPU (Fetch &ndash; Decode &ndash; Execute &ndash; Store)
                </h2>
                <p className="mt-0.5 text-[11px] text-[#5F6472]">
                  Amati bagaimana RAM, Control Unit, ALU, dan Register bekerja menjalankan 1 instruksi.
                </p>
              </div>
              <span className="rounded-full bg-[#EEEEFC] px-3 py-1 font-mono text-[10px] font-bold text-[#7D78E8]">
                {cpuPreset.instruction}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {CPU_CYCLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setCpuPresetId(preset.id);
                      if (cpuStep >= 0) setCpuStep(0);
                    }}
                    className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                      cpuPresetId === preset.id
                        ? 'border-[#7D78E8] bg-[#EEEEFC] text-[#7D78E8]'
                        : 'border-[#E6E8EF] bg-white text-[#5F6472] hover:border-[#7D78E8]/40'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <SimulationControlBar
              isPlaying={cpuPlaying}
              hasStarted={cpuStep >= 0}
              onTogglePlay={handleCpuPlayToggle}
              onStop={handleCpuStop}
              statusText={
                cpuPlaying
                  ? `Fase ${activeCpuStep?.phase || 'FETCH'}`
                  : cpuStep >= 0
                    ? `Dijeda di fase ${activeCpuStep?.phase}`
                    : 'Siklus berhenti'
              }
            />

            <div className="grid grid-cols-2 gap-2.5 pt-1 pb-1 sm:grid-cols-4">
              {CPU_UNITS.map((unit) => {
                const UnitIcon = unit.icon;
                const isUnitActive = activeCpuStep?.activeUnit === unit.id;
                return (
                  <div
                    key={unit.id}
                    className={`flex flex-col justify-between gap-2 rounded-2xl border p-3 transition-all duration-300 ${
                      isUnitActive
                        ? 'border-2 border-[#7D78E8] bg-[#EEEEFC]/50 shadow-sm -translate-y-0.5'
                        : 'border-[#E6E8EF] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-xl"
                        style={{ backgroundColor: unit.bg, color: unit.color }}
                      >
                        <UnitIcon className="h-4 w-4" />
                      </span>
                      {isUnitActive && (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#7D78E8] animate-ping" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#18191D]">{unit.title}</div>
                      <div className="text-[10px] text-[#5F6472]">{unit.subtitle}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#1E2025] p-3.5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-wider text-[#F79B59] uppercase">
                {activeCpuStep ? `${activeCpuStep.phase} • ${activeCpuStep.title}` : 'Siap menjalankan instruksi'}
              </span>
              <span className="rounded-full bg-[#2B2E36] px-2.5 py-0.5 font-mono text-[10px] text-[#B9BAC2]">
                {activeCpuStep ? activeCpuStep.activeBus : 'Bus Siaga'}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-[#2B2E36] px-2.5 py-2">
                <div className="text-[9px] font-bold text-[#A9B0BE]">PC (Alamat)</div>
                <div className="font-mono text-xs font-extrabold text-white">
                  {activeCpuStep ? activeCpuStep.pc : '0x00'}
                </div>
              </div>
              <div className="rounded-xl bg-[#2B2E36] px-2.5 py-2">
                <div className="text-[9px] font-bold text-[#A9B0BE]">IR (Instruksi)</div>
                <div className="truncate font-mono text-xs font-extrabold text-[#F79B59]">
                  {activeCpuStep ? activeCpuStep.ir : 'IDLE'}
                </div>
              </div>
              <div className="rounded-xl bg-[#2B2E36] px-2.5 py-2">
                <div className="text-[9px] font-bold text-[#A9B0BE]">ACC (Hasil)</div>
                <div className="font-mono text-xs font-extrabold text-emerald-400">
                  {activeCpuStep ? activeCpuStep.acc : '0'}
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-[11px] leading-relaxed text-[#B9BAC2]">
              {activeCpuStep
                ? activeCpuStep.detail
                : 'Pilih contoh instruksi di atas lalu tekan Play untuk mengamati siklus Fetch, Decode, Execute, dan Store.'}
            </p>
          </div>
        </BentoCard>

        {/* Simulasi 3: Sirkulasi Daya PSU & Pendinginan Termal */}
        <BentoCard
          className={`flex flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-5 ${
            powerPlaying ? 'power-live fan-running' : ''
          }`}
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#F79B59] uppercase sm:text-[11px]">
                  Lab visual 03 &bull; Daya &amp; Termal
                </span>
                <h2 className="text-base font-bold text-[#18191D] sm:text-[17px]">
                  Simulasi Aliran Daya &amp; Kipas CPU
                </h2>
                <p className="mt-0.5 text-[11px] text-[#5F6472]">
                  Uji perubahan daya PSU dan kecepatan putaran kipas saat beban kerja berubah.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {POWER_WORKLOAD_PROFILES.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setPowerProfileId(profile.id)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    powerProfileId === profile.id
                      ? 'border-[#F79B59] bg-[#FFF1E6] text-[#B87849]'
                      : 'border-[#E6E8EF] bg-white text-[#5F6472] hover:border-[#F79B59]/40'
                  }`}
                >
                  {profile.label}
                </button>
              ))}
            </div>

            <SimulationControlBar
              isPlaying={powerPlaying}
              hasStarted={powerPlaying}
              onTogglePlay={handlePowerPlayToggle}
              onStop={handlePowerStop}
              accentColor="#F79B59"
              statusText={powerPlaying ? `${displayedWatts}W aktif` : 'Daya dimatikan'}
            />

            <div className="grid grid-cols-12 items-center gap-3 rounded-2xl border border-[#E6E8EF] bg-[#F7F7FA] p-3">
              <div className="col-span-5 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white p-3">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E6E8EF] bg-[#F6F6F9]"
                  style={{ '--fan-duration': powerProfile.fanDuration }}
                >
                  <Fan
                    className={`fan-rotor h-10 w-10 transition-colors ${
                      powerPlaying ? 'text-[#7D78E8]' : 'text-[#A9B0BE]'
                    }`}
                  />
                </div>
                <span className="font-mono text-[11px] font-extrabold text-[#18191D]">
                  {displayedRpm} RPM
                </span>
                <span className="text-[9px] font-semibold text-[#5F6472]">Kipas Pendingin CPU</span>
              </div>

              <div className="col-span-7 flex flex-col gap-2.5">
                <div className="rounded-xl bg-white p-2.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#5F6472]">
                    <span className="inline-flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 text-[#F79B59]" /> Beban PSU
                    </span>
                    <span className="font-mono text-[#18191D]">
                      {displayedWatts} / {powerProfile.maxWatts} W
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F7D9C2]">
                    <div
                      className="h-full rounded-full bg-[#F79B59] transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.round((displayedWatts / powerProfile.maxWatts) * 100))}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-white p-2.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#5F6472]">
                    <span className="inline-flex items-center gap-1">
                      <Thermometer className="h-3.5 w-3.5 text-[#7D78E8]" /> Suhu CPU
                    </span>
                    <span className="font-mono text-[#18191D]">{displayedTemp}&deg;C</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#ECECF2]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        displayedTemp >= 70 ? 'bg-[#F79B59]' : 'bg-[#38A779]'
                      }`}
                      style={{ width: `${Math.min(100, Math.round((displayedTemp / 100) * 100))}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-2xl bg-[#FFF1E6] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#AB744D]">Jalur Tegangan PSU 80+ Gold</span>
              <span className="text-[10px] font-bold text-[#91694C]">
                {powerPlaying ? 'Mengalir' : 'Standby'}
              </span>
            </div>

            {powerProfile.rails.map((rail) => (
              <div key={rail.label} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[10px] font-semibold text-[#6F533D]">
                  <span>{rail.label}</span>
                  <span>{powerPlaying ? `${rail.percent}%` : '0%'}</span>
                </div>
                <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#F7D9C2]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: powerPlaying ? `${rail.percent}%` : '0%',
                      backgroundColor: rail.color,
                    }}
                  />
                  <span className="power-wave" />
                </div>
              </div>
            ))}

            <p className="mt-0.5 text-[10px] leading-relaxed text-[#91694C]">
              {powerPlaying
                ? powerProfile.summary
                : 'Tekan Play untuk mengaktifkan suplai tegangan PSU dan melihat putaran kipas CPU.'}
            </p>
          </div>
        </BentoCard>
      </div>
    </div>
  );
}
