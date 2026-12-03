import type { CollectionEntry } from 'astro:content';

/** Chiffres calculés automatiquement à partir des éditions SunLive. */
export function sunliveStats(editions: CollectionEntry<'sunlive'>[]) {
  const totalViews = editions.reduce((n, e) => n + (e.data.views ?? 0), 0);
  const names = new Set<string>();
  for (const e of editions) {
    e.data.guests.forEach((g) => names.add(g.trim().toLowerCase()));
    e.data.artists.forEach((a) => names.add(a.id));
  }
  return { totalViews, uniqueArtists: names.size };
}

export const fmtNumber = (n: number) => new Intl.NumberFormat('fr-FR').format(n);
