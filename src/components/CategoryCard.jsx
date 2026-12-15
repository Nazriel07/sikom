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
      className={`group flex flex-col justify-between gap-4 rounded-2xl border border-[#E0BFB9] bg-white p-5 text-left shadow-[0_6px_22px_rgba(37,25,22,0.03)] transition-all hover:-translate-y-1 hover:border-[#A6331B]/45 hover:shadow-[0_12px_28px_rgba(166,51,27,0.09)] sm:rounded-3xl sm:p-6 ${className}`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11"
          style={{
            backgroundColor: module.tintBg,
            color: module.iconColor || module.accentColor,
          }}
        >
          <IconComponent className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-[#E0BFB9] bg-[#FFF8F6] px-3 py-1 text-[11px] font-semibold text-[#58413C]">
          {module.tag}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-base font-extrabold text-[#251916] sm:text-[18px]">{module.title}</h3>
        <p className="text-[13px] leading-relaxed text-[#58413C]">{module.shortDesc}</p>
      </div>

      {module.subTopics?.length > 0 && (
        <ul className="flex flex-col gap-1 border-t border-[#F4E2DF] pt-3 text-xs text-[#251916]">
          {module.subTopics.slice(0, 2).map((sub) => (
            <li key={sub.name} className="truncate font-medium text-[#5A4B47]">
              &bull; {sub.name}
            </li>
          ))}
        </ul>
      )}

      <div className="flex w-full items-center justify-between pt-1">
        <span className="font-mono text-[11px] font-semibold" style={{ color: module.accentColor }}>
          {module.meta}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#251916] transition-transform group-hover:translate-x-0.5">
          Buka Materi <ArrowRight className="h-3.5 w-3.5 text-[#A6331B]" />
        </span>
      </div>
    </button>
  );
}
