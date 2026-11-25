import Image from "next/image";

export function ToolLogo({ name, size = "lg" }: { name: string; size?: "md" | "lg" }) {
  const box = size === "lg" ? "size-20 text-3xl sm:size-24" : "size-12 text-base";
  if (name === "n8n") {
    return (
      <span aria-hidden="true" className={`grid shrink-0 place-items-center border border-rule bg-white ${box}`}>
        <Image src="/brands/n8n-symbol.svg" alt="" width={240} height={96} className="h-auto w-3/4" />
      </span>
    );
  }
  const pieces = name.match(/[\p{L}\p{N}]+/gu) ?? [name];
  const initials = pieces.length > 1 ? pieces.slice(0, 2).map((piece) => piece[0]).join("") : pieces[0].slice(0, 2);

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center border border-rule bg-paper font-display font-bold tracking-tight text-accent ${box}`}>
      {initials.toLocaleUpperCase("es")}
    </span>
  );
}
