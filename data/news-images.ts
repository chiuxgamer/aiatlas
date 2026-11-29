import type { EditorialImage } from "@/data/editorial";

export const newsImages = {
  neon: {
    src: "/editorial/neon-reportaje.webp", width: 1280, height: 720,
    alt: "Portátil con código y teléfono sobre una mesa",
    source: { title: "Bayu Syaits / Unsplash", href: "https://unsplash.com/photos/laptop-and-phone-on-a-desk-with-coding-software-open-oYzjGQ7LCVE" },
  },
  fable: {
    src: "/editorial/fable-reportaje.webp", width: 1280, height: 720,
    alt: "Portátil con código junto a auriculares y un ratón",
    source: { title: "Daniil Komov / Unsplash", href: "https://unsplash.com/photos/laptop-with-code-headphones-phone-and-mouse-on-desk-41cG8-U74lc" },
  },
  nvidia: {
    src: "/editorial/nvidia-reportaje.webp", width: 1280, height: 720,
    alt: "Hileras de bastidores en un centro de datos",
    source: { title: "imgix / Unsplash", href: "https://unsplash.com/photos/server-racks-in-data-center-klWUhr-wPJ8" },
  },
  ignite: {
    src: "/editorial/ignite-reportaje.webp", width: 1280, height: 720,
    alt: "Personas trabajando con portátiles alrededor de una mesa",
    source: { title: "Compagnons / Unsplash", href: "https://unsplash.com/photos/people-working-on-laptops-at-a-table-Uywp-JHgVP4" },
  },
  astra: {
    src: "/editorial/astra-reportaje.webp", width: 1280, height: 720,
    alt: "Mesa de trabajo con monitor, teclado, ratón y cámara",
    source: { title: "Sora Sagano / Unsplash", href: "https://unsplash.com/photos/a-desk-with-a-monitor-keyboard-mouse-and-a-camera-kNqeQAtQafE" },
  },
} satisfies Record<string, EditorialImage>;
