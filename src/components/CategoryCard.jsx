import { ArrowRight, Cpu, MemoryStick, Monitor } from 'lucide-react';

const ICON_MAP = {
  cpu: Cpu,
  ram: MemoryStick,
  io: Monitor,
};

export default function CategoryCard({ module, onOpen }) {
  const IconComponent = ICON_MAP[module.id] || Cpu;

  return (
    <button
      type="button"
      onClick={() => onOpen(module)}
      className="group flex flex-col justify-between gap-4 rounded-3xl border border-[#E6E8EF] bg-white p-6 text-left shadow-[0_8px_24px_rgba(24,25,29,0.04)] transition-all hover:-translate-y-1 hover:border-[#7D78E8]/40 hover:shadow-[0_12px_28px_rgba(24,25,29,0.08)]"
    >
      <div className="flex w-full items-center justify-between">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-2xl"
          style={{ backgroundColor: module.tintBg, color: module.accentColor }}
        >
          <IconComponent className="h-6 w-6" />
        </span>
        <span className="rounded-full bg-[#F6F6F9] px-3 py-1.5 text-xs font-semibold text-[#5F6472]">
          {module.tag}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-[19px] font-bold text-[#18191D]">{module.title}</h3>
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
