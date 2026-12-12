/* "A Living Archive": toolkit records, showcase pieces and community stories as one list,
   each with its own picture and the page it opens. Used by the home page shelf and the
   playground. Read only: it reuses the site's seed data and illustrations. */

import { resources, showcase, posts } from '../data/seed';
import { url, sceneFor, scenes } from '../data/illustrations';
import type { ShelfItem } from './components/SpineShelf';
import type { FanItem } from './components/FanStack';

/* Each record gets its own picture, so cards on the shelf are told apart at a glance:
   the best keyword match first, then any scene not used yet. */
const pool = Object.values(scenes);
const used = new Set<string>();
const img = (text: string, i: number, alt = false) => {
  const match = sceneFor(text, alt);
  if (match && !used.has(match)) {
    used.add(match);
    return match;
  }
  const free = pool.map(url).find((u) => !used.has(u)) ?? url(pool[i % pool.length]);
  used.add(free);
  return free;
};
/** secondary pictures (fan cards) may repeat */
const extra = (text: string, i: number, alt = false) => sceneFor(text, alt) ?? url(pool[(i * 3 + 1) % pool.length]);

export interface ArchiveRecord extends ShelfItem {
  summary: string;
  meta: string;
  /** the page this record opens */
  href: string;
  versions: { label: string; src: string }[];
}

export const archive: ArchiveRecord[] = [
  ...resources.map((r, i) => ({
    id: r.id,
    title: r.title,
    kind: 'Toolkit',
    src: img(r.title, i),
    alt: `Illustration for ${r.title}`,
    summary: r.public?.summary ?? r.draft?.summary ?? '',
    meta: `${r.licence} · ${r.origin}`,
    href: `/toolkit/${r.id}`,
    versions: [
      { label: r.public?.version ?? 'v0.1', src: extra(r.title, i + 1, true) },
      { label: r.draft?.version ?? 'Concept', src: extra('concept sketch', i + 2) },
    ],
  })),
  ...showcase.map((s, i) => ({
    id: s.id,
    title: s.title,
    kind: 'Showcase',
    src: img(s.title + ' ' + s.kind, i + 3),
    alt: `Illustration for ${s.title}`,
    summary: s.description,
    meta: `Showcase · ${s.kind}`,
    href: '/showcase',
    versions: [
      { label: 'Story', src: extra(s.title, i + 4, true) },
      { label: 'Process', src: extra(s.kind, i + 5) },
    ],
  })),
  ...posts.slice(0, 2).map((p, i) => ({
    id: p.id,
    title: p.title,
    kind: 'Community story',
    src: img(p.title, i + 6),
    alt: `Illustration for ${p.title}`,
    summary: p.body ?? '',
    meta: 'Community',
    href: `/community/${p.id}`,
    versions: [
      { label: 'Post', src: extra(p.title, i + 7, true) },
      { label: 'Reply', src: extra('community chat', i) },
    ],
  })),
];

export const fanItems: FanItem[] = archive.slice(0, 6).map((r) => ({
  id: r.id,
  title: r.title,
  meta: r.kind,
  main: { src: r.src, alt: r.alt },
  back: [
    { src: r.versions[0].src, label: r.versions[0].label },
    { src: r.versions[1].src, label: r.versions[1].label },
  ],
}));

export const heroImages = [url(scenes.sketch), url(scenes.kit), url(scenes.artwork), url(scenes.ramp)];
