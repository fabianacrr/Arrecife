import { X } from "lucide-react";

const FILTERS = ["Todos", "Natal Afetivo", "Mesa & Afeto", "Fé & Memória", "Personalizados"];

export default function MobileFilterDrawer({
  open,
  value,
  onChange,
  onClose,
}: {
  open: boolean;
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] md:hidden" role="dialog" aria-modal="true" aria-label="Filtros de produtos">
      <button aria-label="Fechar filtros" onClick={onClose} className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-x-0 bottom-0 bg-cream px-4 pb-9 pt-5">
        <div className="flex items-center justify-between border-b border-ink/15 pb-4">
          <div><span className="editorial-eyebrow text-brown">Catálogo</span><h2 className="mt-1 font-heading text-3xl">Filtrar objetos</h2></div>
          <button aria-label="Fechar filtros" onClick={onClose} className="p-2 text-ink"><X size={18} strokeWidth={1.5} /></button>
        </div>
        <div className="pt-3">
          {FILTERS.map((filter, index) => (
            <button key={filter} onClick={() => { onChange(filter); onClose(); }} className={`flex w-full items-center justify-between border-b py-4 text-left font-sans text-[10px] font-semibold uppercase tracking-[0.1em] ${value === filter ? "border-brown text-brown" : "border-ink/10 text-ink/55"}`}>
              <span>{filter}</span><span className="text-[8px]">{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
