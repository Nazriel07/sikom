import { Zap } from 'lucide-react';
import logoSiskom from '../assets/logo-siskom.jpg';
import ActionButton from './ActionButton';

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'simulasi', label: 'Simulasi' },
  { id: 'game', label: 'Game & Kuis' },
];

export default function Navbar({ activeTab, onSelectTab, xp, onStartLearning }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#3B2D2A] text-white shadow-sm">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:gap-4 lg:px-12 lg:py-3.5">
        <button
          type="button"
          onClick={() => onSelectTab('beranda')}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90 sm:gap-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#A6331B] p-0.5 shadow-md shadow-black/25 sm:h-10 sm:w-10">
            <img
              src={logoSiskom}
              alt="Logo SIKOM"
              className="h-full w-full rounded-[10px] object-cover"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-white sm:text-lg">
              SIKOM
            </span>
            <span className="text-[10px] font-medium text-[#D5CAC7] sm:text-[11px]">
              Informatika SMA/SMK
            </span>
          </span>
        </button>

        <nav
          aria-label="Navigasi Utama"
          className="order-3 flex w-full items-center justify-center lg:order-2 lg:w-auto"
        >
          <div className="grid w-full grid-cols-4 gap-1 rounded-full bg-[#291D1A] p-1 sm:flex sm:w-auto sm:p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`truncate rounded-full px-2 py-1.5 text-center text-[11px] font-semibold transition-all sm:px-4 sm:py-1.5 sm:text-xs ${
                    isActive
                      ? 'bg-[#A6331B] text-white shadow-sm'
                      : 'text-[#D5CAC7] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="order-2 flex items-center gap-2 sm:gap-2.5 lg:order-3">
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#291D1A] px-3 py-1.5 text-[11px] font-bold text-white sm:gap-1.5 sm:px-3.5 sm:text-xs">
            <Zap className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            <span>{xp} XP</span>
          </div>
          <ActionButton
            variant="primary"
            onClick={onStartLearning}
            className="px-3.5 py-2 text-[11px] sm:px-5 sm:py-2 sm:text-xs"
          >
            Mulai Belajar
          </ActionButton>
        </div>
      </div>
    </header>
  );
}
