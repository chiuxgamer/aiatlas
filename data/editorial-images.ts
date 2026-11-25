import type { EditorialImage } from "@/data/editorial";

function photo(file: string, alt: string, author: string, original: string): EditorialImage {
  return {
    src: `/editorial/${file}.webp`,
    width: 1280,
    height: 720,
    alt,
    source: { title: `${author} / Unsplash`, href: `https://unsplash.com/photos/${original}` },
  };
}

export const editorialImages = {
  estudiar: photo("cuaderno-apuntes-estudio", "Cuaderno abierto con apuntes y un bolígrafo sobre una mesa de madera", "Gabriel Cox", "an-open-notebook-with-a-pen-on-a-wooden-desk-6e7F96dBlAA"),
  gratis: photo("escritorio-portatil-herramientas-ia", "Vista superior de un escritorio con teclado, tableta y portátil", "Jakub Żerdzicki", "a-desk-with-a-laptop-keyboard-mouse-and-a-plant-drgAjPfOXdE"),
  documentos: photo("revision-documentos-portatil", "Manos escribiendo en un ordenador portátil junto a libros y una lámpara", "Jodie Cook", "a-person-typing-on-a-laptop-on-a-desk-O5CN3J3r_L8"),
  terra: photo("bastidores-centro-datos", "Bastidores azules de un centro de datos con servidores y cableado", "Eric Stoynov", "two-server-racks-filled-with-electronic-components-and-wires-k27hkqXuveo"),
  hydrogen: photo("mesa-programacion-portatil", "Portátil elevado junto a un teclado y una calculadora sobre una mesa roja", "Jakub Żerdzicki", "a-laptop-computer-sitting-on-top-of-a-desk-next-to-a-keyboard-o9srZw5wDaE"),
};
