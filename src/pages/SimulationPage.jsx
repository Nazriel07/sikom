import { useEffect, useRef, useState } from 'react';
import { Gamepad2, RotateCcw } from 'lucide-react';
import Pc3DViewer from '../components/Pc3DViewer';
import SimulationAnimationsLab from '../components/SimulationAnimationsLab';
import { PC_COMPONENTS } from '../data/siskomData';

const BOOT_STEP_COUNT = 5;
const BOOT_STEP_DELAY_MS = 550;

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

  const isBooting = bootStep >= 0;

  const installRef = useRef(onInstallPart);
  const bootSuccessRef = useRef(onBootSuccess);

  useEffect(() => {
    installRef.current = onInstallPart;
    bootSuccessRef.current = onBootSuccess;
  }, [onInstallPart, onBootSuccess]);

  // Jalankan urutan POST bertahap sebelum PC menyala penuh.
  useEffect(() => {
    if (bootStep < 0) return undefined;

    if (bootStep >= BOOT_STEP_COUNT) {
      const timer = setTimeout(() => {
        setIsPoweredOn(true);
        bootSuccessRef.current();
        setBootStep(-1);
      }, 320);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setBootStep((prev) => prev + 1);
    }, BOOT_STEP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [bootStep]);

  const handleInspectPart = (partId) => {
    setSelectedInspectId(partId);
    if (partId && PC_COMPONENTS.some((p) => p.id === partId) && !installedParts.includes(partId)) {
      installRef.current(partId);
    }
  };

  const handleTogglePower = () => {
    if (isBooting) return;

    if (isPoweredOn) {
      setIsPoweredOn(false);
      return;
    }

    PC_COMPONENTS.forEach((p) => {
      if (!installedParts.includes(p.id)) {
        installRef.current(p.id);
      }
    });
    setSelectedInspectId(null);
    setBootStep(0);
  };

  const handleReset = () => {
    onResetAssembly();
    setSelectedInspectId(null);
    setIsPoweredOn(false);
    setBootStep(-1);
    setWorkloadId('belajar');
  };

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
          <p className="mt-0.5 text-xs text-[#6E5E5A] sm:text-sm">
            Putar model 3D, klik komponen untuk inspeksi, dan simulasikan POST, kipas, airflow, serta daya.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {isPoweredOn && (
            <button
              type="button"
              onClick={onGoToGame}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#A6331B] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#C84B31] sm:px-4 sm:py-2"
            >
              <Gamepad2 className="h-3.5 w-3.5" /> Mode Game &amp; Kuis
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F0DBD7] bg-white px-3.5 py-1.5 text-xs font-bold text-[#251916] hover:bg-[#FFF0EE] sm:px-4 sm:py-2"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Model PC 3D Penuh */}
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

      {/* Lab Visual: Simulasi Animasi Interaktif (Play & Stop) */}
      <SimulationAnimationsLab
        isPoweredOn={isPoweredOn}
        hasPsu={true}
        isBooting={isBooting}
      />
    </div>
  );
}
