import { Search } from "lucide-react";

export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      Buscar herramientas
      <span className="relative">
        <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="field pl-10" placeholder="Nombre o tarea"
        />
      </span>
    </label>
  );
}
