import Image from "next/image";

const brandMarks: Partial<Record<string, { src: string; width: number; height: number; className: string }>> = {
  n8n: { src: "/brands/n8n-symbol.svg", width: 240, height: 96, className: "w-3/4" },
  ComfyUI: { src: "/brands/comfyui-logomark.svg", width: 142, height: 142, className: "w-3/4" },
};

export function ToolLogo({ name, size = "lg" }: { name: string; size?: "md" | "lg" }) {
  const box = size === "lg" ? "size-20 text-3xl sm:size-24" : "size-12 text-base";
  const brand = brandMarks[name];
  if (brand) {
    return (
      <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-lg border border-rule bg-white ${box}`}>
        <Image src={brand.src} alt="" width={brand.width} height={brand.height} className={`h-auto ${brand.className}`} />
      </span>
    );
  }

  const pieces = name.match(/[\p{L}\p{N}]+/gu) ?? [name];
  const initials = pieces.length > 1 ? pieces.slice(0, 2).map((piece) => piece[0]).join("") : pieces[0].slice(0, 2);

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-lg border border-rule bg-paper font-display font-bold tracking-tight text-accent ${box}`}>
      {initials.toLocaleUpperCase("es")}
    </span>
  );
}
