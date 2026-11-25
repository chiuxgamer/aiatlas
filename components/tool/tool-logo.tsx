import Image from "next/image";

const localLogos = new Set([
  "canva-ai", "chatgpt", "claude", "cursor", "elevenlabs", "gemini",
  "github-copilot", "midjourney", "notion-ai", "perplexity", "runway",
]);

export function ToolLogo({ logo, slug, size = "lg" }: {
  logo: string;
  slug: string;
  size?: "md" | "lg";
}) {
  const box = size === "lg" ? "size-24 text-3xl sm:size-28" : "size-12 text-base";
  const imageSize = size === "lg" ? 72 : 32;
  const hasImage = localLogos.has(slug);

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-xl font-bold ${box} ${hasImage ? "bg-white" : "bg-violet-800 text-white"}`}>
      {hasImage ? (
        <Image src={`/logos/${slug}.svg`} alt="" width={imageSize} height={imageSize} />
      ) : logo}
    </span>
  );
}
