export default function Footer({ onSelectTab }) {
  return (
    <footer className="mt-8 border-t border-[#E0BFB9] bg-[#FFF8F6]">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-4 py-5 text-xs sm:flex-row sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-[#58413C]">
          <span className="font-extrabold text-[#251916]">SIKOM</span>
          <span>&mdash; Sistem Komputer untuk Multimedia</span>
        </div>

        <nav aria-label="Footer Navigasi" className="flex flex-wrap items-center gap-5 text-[11px] font-semibold text-[#58413C]">
          <button type="button" onClick={() => onSelectTab('beranda')} className="hover:text-[#A6331B]">
            Beranda
          </button>
          <button type="button" onClick={() => onSelectTab('materi')} className="hover:text-[#A6331B]">
            Materi
          </button>
          <button type="button" onClick={() => onSelectTab('simulasi')} className="hover:text-[#A6331B]">
            Simulasi 3D
          </button>
          <button type="button" onClick={() => onSelectTab('game')} className="hover:text-[#A6331B]">
            Game &amp; Kuis
          </button>
        </nav>
      </div>
    </footer>
  );
}
