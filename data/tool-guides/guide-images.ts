import type { EditorialImage } from "@/data/editorial";

export const guideImages = {
  kling: {
    src: "/editorial/kling-reportaje.webp", width: 1280, height: 720,
    alt: "Cámara de vídeo profesional con monitor externo sobre un trípode",
    source: { title: "Jakub Żerdzicki / Unsplash", href: "https://unsplash.com/photos/professional-camera-rig-with-monitor-and-lenses-feySQdnLQv0" },
  },
  capcut: {
    src: "/editorial/capcut-reportaje.webp", width: 1280, height: 720,
    alt: "Monitor con la línea de tiempo de un editor de vídeo en una sala oscura",
    source: { title: "Rohit Kumar / Unsplash", href: "https://unsplash.com/photos/computer-monitor-displaying-video-editing-timeline-at-night-MEPpAPCXUL8" },
  },
  firefly: {
    src: "/editorial/firefly-reportaje.webp", width: 1280, height: 720,
    alt: "Persona que trabaja con un lápiz sobre una tableta gráfica",
    source: { title: "Jakub Żerdzicki / Unsplash", href: "https://unsplash.com/photos/a-woman-is-drawing-on-a-tablet-with-a-pencil-68ITkIiVOHs" },
  },
  poe: {
    src: "/editorial/poe-reportaje.webp", width: 1280, height: 720,
    alt: "Portátil, teléfono y cuaderno sobre una mesa de madera",
    source: { title: "Jakub Żerdzicki / Unsplash", href: "https://unsplash.com/photos/laptop-phone-and-notebook-on-a-wooden-desk-Qw_WS6EFY00" },
  },
  gamma: {
    src: "/editorial/gamma-reportaje.webp", width: 1280, height: 720,
    alt: "Público sentado ante una pantalla de proyección en una conferencia",
    source: { title: "Product School / Unsplash", href: "https://unsplash.com/photos/people-in-conference-with-projector-screen-in-front-xeEukPZjZi0" },
  },
  higgsfield: {
    src: "/editorial/higgsfield-reportaje.webp", width: 1280, height: 720,
    alt: "Estudio con cámaras, objetivos y monitores de edición",
    source: { title: "Jakub Żerdzicki / Unsplash", href: "https://unsplash.com/photos/filmmakers-setup-with-cameras-lenses-and-monitors-na8R4tWL73I" },
  },
  comfyui: {
    src: "/editorial/comfyui-reportaje.webp", width: 1280, height: 720,
    alt: "Tarjeta gráfica y ventiladores en el interior de un ordenador de sobremesa",
    source: { title: "Andrey Matveev / Unsplash", href: "https://unsplash.com/photos/inside-a-computer-case-with-graphics-card-and-fans-wdbXQaD6m_Y" },
  },
} satisfies Record<string, EditorialImage>;
