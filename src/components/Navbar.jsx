import { Cpu, Zap } from 'lucide-react';
import ActionButton from './ActionButton';

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'simulasi', label: 'Simulasi' },
  { id: 'game', label: 'Game & Kuis' },
];

export default function Navbar({ activeTab, onSelectTab, xp, onStartLearning }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#1E2025] text-white shadow-sm">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => onSelectTab('beranda')}
          className="flex items-center gap-3 text-left transition-opacity hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7D78E8] text-white shadow-md shadow-[#7D78E8]/25">
            <Cpu className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-white">SISKOM</span>
            <span className="text-[11px] font-medium text-[#A9B0BE]">Informatika SMA/SMK</span>
          </span>
        </button>

        <nav
          aria-label="Navigasi Utama"
          className="order-3 flex w-full items-center justify-center sm:order-2 sm:w-auto"
        >
          <div className="flex items-center gap-1 rounded-full bg-[#2B2E36] p-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:px-5 sm:text-sm ${
                    isActive
                      ? 'bg-[#7D78E8] text-white shadow-sm'
                      : 'text-[#A9B0BE] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="order-2 flex items-center gap-2.5 sm:order-3">
          <div className="flex items-center gap-1.5 rounded-full bg-[#2B2E36] px-3.5 py-2 text-xs font-bold text-white">
            <Zap className="h-3.5 w-3.5 fill-[#F79B59] text-[#F79B59]" />
            <span>{xp} XP</span>
          </div>
          <ActionButton variant="peach" onClick={onStartLearning} className="px-4 py-2 sm:px-5">
            Mulai Belajar
          </ActionButton>
        </div>
      </div>
    </header>
  );
}
