/* Line-art sketch placeholders (iteration 3).
   Single-weight hand-drawn style: everyday objects on a pale panel, with an occasional
   flat matcha or ink fill. These are stand-ins until the team draws final illustrations. */
import type { ReactNode } from 'react';

const M = 'var(--matcha-200)';
const INK = 'var(--ink)';

const art: Record<string, ReactNode> = {
  // Drawing-tool holder: a cup with pencils
  pencils: <>
    <path d="M78 74c1 22 0 40 2 52 12 3 30 3 42 0 2-12 1-30 2-52" />
    <path d="M80 104c13 3 28 3 43 0l-1 22c-12 3-30 3-42 0z" fill={M} stroke="none" />
    <path d="M78 74c14 3 32 3 46 0" />
    <path d="M90 76 84 30l5-8 3 9 4 44M84 30l8 1" />
    <path d="M103 77 106 24l5-6 4 7-3 52M106 24l9 1" />
    <path d="M116 76l12-38 6-3 1 7-12 34" />
    <path d="M60 128c30 2 60 2 92-1" />
  </>,
  // Teapot and cup
  teapot: <>
    <path d="M62 64c-4 20 2 46 26 50 18 2 34-6 38-26 2-10 0-18-3-24" />
    <path d="M62 64c18 5 44 5 61 0" />
    <path d="M78 62c2-8 8-12 14-12s12 4 14 12" />
    <path d="M90 48c0-3 4-3 4 0" />
    <path d="M125 72c8-3 15 2 13 10s-8 10-14 10" />
    <path d="M63 76c-12-6-20-2-24-10" />
    <path d="M150 96c0 10 4 18 14 18s14-8 14-18z" fill={M} />
    <path d="M178 100c5 0 6 8 0 9" />
    <path d="M40 120c40 2 100 2 140 0" />
  </>,
  // Two hands holding a cup: care, support
  hands: <>
    <path d="M84 60c0 16 2 30 4 38 8 3 22 3 30 0 2-8 4-22 4-38" />
    <path d="M86 84c9 2 22 2 32 0l-2 14c-8 3-20 3-28 0z" fill={M} stroke="none" />
    <path d="M84 60c12 3 26 3 38 0" />
    <path d="M100 52c-2-6 4-8 2-14M108 52c-2-6 4-8 2-14" />
    <path d="M40 124c10-12 22-18 34-20 6-1 10 0 14 2l-2 8c-4 2-10 2-14 1" />
    <path d="M74 104c4-6 10-10 14-8" />
    <path d="M164 124c-10-12-22-18-34-20-6-1-10 0-14 2l2 8c4 2 10 2 14 1" />
    <path d="M130 104c-4-6-10-10-14-8" />
  </>,
  // Row of small houses and a car: local help
  houses: <>
    <path d="M40 112V76l14-12 14 12v36M68 112V84l16-10 16 10v28M100 112V70l12-14 12 14v42M124 112V88h22v24" />
    <path d="M50 92h8v10h-8zM80 94h8v8h-8zM108 80h8v10h-8z" />
    <path d="M132 96h8v8h-8z" fill={M} />
    <path d="M30 112h140" />
    <path d="M140 126h20c2 0 4-2 4-4v-2c0-2-2-3-4-3h-4l-4-4h-8l-4 4h-2c-2 0-3 1-3 3v2c0 2 2 4 5 4z" />
    <circle cx="146" cy="127" r="2.5" /><circle cx="158" cy="127" r="2.5" />
  </>,
  // Three bottles with coloured fills: materials, supplies
  jars: <>
    <path d="M52 64h4v-8h12v8h4c4 6 6 12 6 20v34H46V84c0-8 2-14 6-20z" />
    <path d="M46 96h32v22H46z" fill={M} stroke="none" />
    <path d="M94 60h12v12c6 4 8 10 8 16v30H86V88c0-6 2-12 8-16z" />
    <path d="M86 98h28v20H86z" fill="#e9e2b8" stroke="none" />
    <path d="M132 70h10v10c6 3 10 8 10 14v24h-30V94c0-6 4-11 10-14z" />
    <path d="M122 100h30v18h-30z" fill={INK} stroke="none" opacity=".75" />
    <path d="M36 118h128" />
  </>,
  // Stack of paper tied in a bundle: open files, templates
  box: <>
    <path d="M60 70l44-16 40 14-44 16z" />
    <path d="M60 70v40l40 14V84M144 68v40l-44 16" />
    <path d="M60 78l40 14 44-16M60 86l40 14 44-16M60 94l40 14 44-16M60 102l40 14 44-16" opacity=".55" />
    <path d="M82 62l40 14v14" />
    <path d="M118 86c4-2 8-2 10 2" />
    <path d="M128 110c4 0 8 2 8 6" />
  </>,
  // Potted plant: growth, showcase
  plant: <>
    <path d="M78 96h44l-6 30H84z" fill={M} />
    <path d="M76 96h48" />
    <path d="M100 96c0-20 0-40 2-56" />
    <path d="M100 72c-14-2-24-10-26-22 12 0 24 8 26 22z" />
    <path d="M101 60c10-4 22-2 28 6-10 6-22 4-28-6z" />
    <path d="M102 44c-6-8-4-16 2-22 6 8 4 16-2 22z" />
    <path d="M100 86c10-2 18 0 22 4" />
  </>,
  // Open sketchbook with a doodle: art and hobbies, ideas
  sketchbook: <>
    <path d="M40 112c20-6 40-6 60 0V52c-20-6-40-6-60 0zM100 112c20-6 40-6 60 0V52c-20-6-40-6-60 0z" />
    <path d="M56 92c6-14 14-20 22-12s10-6 14-10" />
    <circle cx="128" cy="78" r="12" fill={M} stroke="none" />
    <path d="M116 92c8 4 18 4 28-2" />
    <path d="M150 40l16 30-4 3-16-30zM146 43l-2-8 6 5" />
  </>,
  // Soft roll and folded pad: everyday care, stylised
  bandage: <>
    <ellipse cx="78" cy="96" rx="22" ry="22" />
    <ellipse cx="78" cy="96" rx="8" ry="8" fill={M} />
    <path d="M78 74h54c10 0 14 4 18 10" />
    <path d="M100 96h30" opacity=".5" />
    <path d="M132 74c4 8 4 18 0 26l26 10c4-8 4-18 0-26" />
    <path d="M118 120h46M128 112l30 0" />
    <path d="M36 128c40 2 100 2 134 0" />
  </>,
  // Two speech bubbles: community conversation
  chat: <>
    <path d="M46 46h70c4 0 6 2 6 6v32c0 4-2 6-6 6H72l-14 12v-12H46c-4 0-6-2-6-6V52c0-4 2-6 6-6z" />
    <path d="M56 62h44M56 74h30" />
    <path d="M96 84h60c4 0 6 2 6 6v26c0 4-2 6-6 6h-8v12l-14-12H96c-4 0-6-2-6-6V90" fill={M} />
    <circle cx="112" cy="104" r="1.5" fill={INK} /><circle cx="124" cy="104" r="1.5" fill={INK} /><circle cx="136" cy="104" r="1.5" fill={INK} />
  </>,
  // Folded map and pin: resources nearby
  map: <>
    <path d="M44 54l36-10 40 10 36-10v74l-36 10-40-10-36 10z" />
    <path d="M80 44v74M120 54v74" />
    <path d="M56 90c10-6 18 4 28-2s16-14 26-8 18 8 30 2" opacity=".55" />
    <path d="M128 66c0-8 6-14 12-14s12 6 12 14c0 10-12 22-12 22s-12-12-12-22z" fill={M} />
    <circle cx="140" cy="66" r="4" />
  </>,
  // Desk with a lamp and a notebook: accessible desk organisation
  desk: <>
    <path d="M30 104h140M44 104v28M156 104v28" />
    <path d="M60 104l6-24M66 80l20-22M86 58l-8-8 14-10 8 10z" />
    <path d="M100 50c4 6 2 12-4 14" opacity=".5" />
    <path d="M110 104V84h40v20" fill={M} />
    <path d="M118 92h24" />
    <path d="M56 104c-4-2-6-6-2-8h16c4 2 2 6-2 8" />
  </>,
  // Bowl: a quiet object for empty states
  bowl: <>
    <path d="M56 80c2 26 20 40 44 40s42-14 44-40z" />
    <path d="M56 80c28 6 60 6 88 0" />
    <path d="M84 120c0 6 4 8 16 8s16-2 16-8" />
    <path d="M70 92c10 4 20 6 30 6" opacity=".45" />
  </>,
};

export type Art = keyof typeof art;
const order: Art[] = ['pencils', 'teapot', 'hands', 'houses', 'jars', 'box', 'plant', 'sketchbook', 'chat', 'map', 'desk', 'bowl'];

/** Pick a sketch from an explicit name, an icon hint or the label text. */
export function pickArt(label: string, icon?: string): Art {
  const l = label.toLowerCase();
  const rules: [RegExp, Art][] = [
    [/drawing|pencil|holder|paint|grip/, 'pencils'],
    [/organis|organiz|supplies|supplier|material/, 'jars'],
    [/desk|lamp|work/, 'desk'],
    [/template|file|package|guide|pattern|open /, 'box'],
    [/dressing|care|bandage|bath|skin/, 'bandage'],
    [/location|map|area|local|access preview/, 'map'],
    [/maker|studio|workshop|lab/, 'houses'],
    [/community|people|together|talk|share/, 'chat'],
    [/art|creat|hobb|sketch|illustr|music/, 'sketchbook'],
    [/garden|plant|grow/, 'plant'],
    [/tea|kitchen|cup|daily/, 'teapot'],
    [/support|help|hand|carer/, 'hands'],
  ];
  for (const [re, a] of rules) if (re.test(l)) return a;
  const byIcon: Record<string, Art> = { tool: 'pencils', users: 'chat', map: 'map', leaf: 'plant', spark: 'sketchbook', alert: 'bandage', heart: 'hands' };
  if (icon && byIcon[icon]) return byIcon[icon];
  let h = 0;
  for (const c of label) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return order[h % order.length];
}

export function LineArt({ name, className = 'line-art' }: { name: Art; className?: string }) {
  return (
    <svg className={className} viewBox="20 20 170 120" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {art[name]}
    </svg>
  );
}

/** Organic blob used behind line icons. */
export function Blob({ seed = 0 }: { seed?: number }) {
  const shapes = [
    'M34 3c15 1 27 10 27 26S51 61 33 61 4 51 4 33 18 2 34 3z',
    'M30 4c18-2 32 8 31 27S48 62 30 60 3 46 5 28 14 6 30 4z',
    'M36 5c14 3 24 14 22 30S44 62 28 60 4 44 6 28 22 2 36 5z',
  ];
  return <svg className="blob" viewBox="0 0 64 64" aria-hidden="true"><path d={shapes[seed % shapes.length]} /></svg>;
}
