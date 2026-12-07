import {
  ArrowRight,
  Cpu,
  Keyboard,
  Monitor,
  Network,
  PackageOpen,
  UserRound,
  Workflow,
} from 'lucide-react';

const ICON_MAP = {
  definisi: Network,
  input: Keyboard,
  process: Cpu,
  output: Monitor,
  software: PackageOpen,
  brainware: UserRound,
  'sistem-kerja': Workflow,
};

export default function CategoryCard({ module, onOpen, className = '' }) {
  const IconComponent = ICON_MAP[module.id] || Cpu;

  return (
    <button
      type="button"
      onClick={() => onOpen(module)}
      className={`group flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E8EF] bg-white p-5 text-left shadow-[0_8px_24px_rgba(24,25,29,0.04)] transition-all hover:-translate-y-1 hover:border-[#7D78E8]/40 hover:shadow-[0_12px_28px_rgba(24,25,29,0.08)] sm:rounded-3xl sm:p-6 ${className}`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-2xl sm:h-12 sm:w-12"
          style={{ backgroundColor: module.tintBg, color: module.accentColor }}
        >
          <IconComponent className="h-5 w-5 sm:h-6 sm:w-6" />
        </span>
        <span className="rounded-full bg-[#F6F6F9] px-3 py-1.5 text-[11px] font-semibold text-[#5F6472] sm:text-xs">
          {module.tag}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-bold text-[#18191D] sm:text-[19px]">{module.title}</h3>
        <p className="text-[13px] leading-relaxed text-[#5F6472]">{module.shortDesc}</p>
      </div>

      <div className="flex w-full items-center justify-between pt-1">
        <span className="text-xs font-semibold" style={{ color: module.accentColor }}>
          {module.meta}
        </span>
        <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#18191D] transition-transform group-hover:translate-x-0.5">
          Buka Materi <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
}
