export function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
}

export function matchesSearch(haystack: string, query: string) {
  const text = normalizeSearch(haystack);
  return normalizeSearch(query).split(/\s+/).every((word) => text.includes(word));
}
