/** Extrai o ID de um link do YouTube (watch, youtu.be, shorts ou embed) */
export function getYouTubeId(url) {
  if (!url) return null;
  const padrao = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;
  return url.match(padrao)?.[1] ?? null;
}
