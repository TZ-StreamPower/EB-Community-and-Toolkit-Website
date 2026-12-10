/* Illustration library (iteration 4). Images supplied by Tony (generated with GPT),
   split from composite sheets and compressed to WebP under public/illustrations/.
   Scenes come in two renders (-a, -b) of the same set of moments. */

const base = `${import.meta.env.BASE_URL}illustrations/`;

export const scenes = {
  table: 'scenes/table-a.webp',
  tableAlt: 'scenes/table-b.webp',
  sofaChat: 'scenes/sofa-chat-a.webp',
  sofaChatAlt: 'scenes/sofa-chat-b.webp',
  sketch: 'scenes/sketch-together-a.webp',
  sketchAlt: 'scenes/sketch-together-b.webp',
  grip: 'scenes/grip-on-desk-a.webp',
  gripAlt: 'scenes/grip-on-desk-b.webp',
  ramp: 'scenes/ramp-entrance-a.webp',
  rampAlt: 'scenes/ramp-entrance-b.webp',
  artwork: 'scenes/hang-artwork-a.webp',
  artworkAlt: 'scenes/hang-artwork-b.webp',
  kit: 'scenes/share-kit-a.webp',
  kitAlt: 'scenes/share-kit-b.webp',
  care: 'scenes/care-at-home.webp',
  videoCall: 'scenes/codesign-video-call.webp',
} as const;

export const backgrounds = {
  coast: 'backgrounds/coast.webp',
  canopy: 'backgrounds/canopy.webp',
  water: 'backgrounds/water.webp',
  meadow: 'backgrounds/meadow.webp',
  clouds: 'backgrounds/clouds.webp',
  tiles: 'backgrounds/tiles.webp',
} as const;

export const botanicals = {
  deer: 'botanicals/deer.webp',
  bird: 'botanicals/bird.webp',
  bouquet: 'botanicals/bouquet.webp',
  vine: 'botanicals/vine.webp',
  blossom: 'botanicals/blossom.webp',
  tree: 'botanicals/tree.webp',
} as const;

export type Scene = keyof typeof scenes;
export const url = (path: string) => base + path;
export const sceneUrl = (s: Scene) => url(scenes[s]);

/** Pick a scene that fits a piece of content, by keywords. Undefined = keep the placeholder. */
export function sceneFor(text: string, alt = false): string | undefined {
  const t = text.toLowerCase();
  const rules: [RegExp, Scene, Scene][] = [
    [/uniform|clothing|seam|professional|clinic|specialist|review/, 'videoCall', 'videoCall'],
    [/dressing|bath|skin|wound|care routine/, 'care', 'care'],
    [/holder|grip|drawing tool|pen|pencil/, 'grip', 'gripAlt'],
    [/template|concept|sketch|idea|design|guide|making/, 'sketch', 'sketchAlt'],
    [/supplies|organis|organiz|kit|material|supplier/, 'kit', 'kitAlt'],
    [/art|colour|color|creat|handmade|showcase|paint/, 'artwork', 'artworkAlt'],
    [/access|ramp|local|maker|studio|location|desk|school|class|uni/, 'ramp', 'rampAlt'],
    [/carer|break|community|together|talk|chat|organisation|peer/, 'sofaChat', 'sofaChatAlt'],
  ];
  for (const [re, a, b] of rules) if (re.test(t)) return sceneUrl(alt ? b : a);
  return undefined;
}
