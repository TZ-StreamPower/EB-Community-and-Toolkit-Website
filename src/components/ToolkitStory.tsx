import { sceneUrl } from '../data/illustrations';
import { sceneAlt } from './toolkit';

/* Maya's story on Toolkit 001: layout study after M6 p48 and p34 (handoff/references/m6_2156_jugendstil-layout).
   Jugendstil lives only in the plates: the illustration and the paper blocks. Text is HTML in reading order, so it
   reflows; nothing has a fixed height, and narrow screens, 200% zoom and Simple View get one column.
   Until Tony's Midjourney scenes arrive both plates use the same placeholder (gripAlt), as the handoff asks for p34.
   Swap the scene here once the new files are in illustrations.ts: storyMaya (p48) and storyMakingHers (p34). */
const plate = { src: sceneUrl('gripAlt'), alt: sceneAlt.gripAlt ?? '' };

// One decision per section, 40–80 words. Characters and quotes are a demonstration, not a real participant.
const chapters = [
  { id: 'everyday', title: 'Still drawing, on her own terms', body: ['Maya draws most evenings at the kitchen table. Her favourite fineliners are thin, and after twenty minutes the grip hurts where her skin is fragile. She does not want a special pen. She wants to keep the ones she already loves, and decide for herself when a session ends.'] },
  { id: 'difficulty', title: 'What gets in the way', body: ['Wrapping tape around each pen helped for a day, then rubbed. A thicker barrel helped more than softness. Maya wrote this down in her own words before asking anyone.'] },
  { id: 'maker', title: 'Talking with a maker', body: ['Alex, a volunteer maker, asked what Maya wanted to keep doing, not what was wrong. She chose to share her goal and test notes, and kept photos of her hands private.'] },
  { id: 'making', title: 'Making it together', body: ['They tried three sleeves. Two were too heavy. The third slid over any pen from 7 to 12 mm and needed no tools to swap.'] },
  { id: 'hers', title: 'Making it hers', body: [
    'Alex printed a sleeve that slips over any pen from 7 to 12 mm. Maya chose the angle and asked for less weight. The soft wrap stays removable until its material has been reviewed.',
    'Nothing about her hands was posted. Her notes went only to the design team, and the public record stayed at v0.1 while they worked on a lighter draft.',
  ] },
  { id: 'share', title: 'Sharing back', body: ['Maya posted what worked and what did not. Someone in another country printed the same file and wrote back that the elastic slipped on thin pencils, so v0.2 fixes that.'] },
];
const ch = (id: string) => chapters.find((c) => c.id === id)!;

export default function ToolkitStory() {
  const a = ch('everyday');
  const b = ch('hers');
  return (
    <section className="tk-story section" aria-labelledby="story-h">
      <div className="section-head">
        <div>
          <span className="kicker">Demo story · characters and quotes are illustrative</span>
          <h2 id="story-h">How Maya kept drawing</h2>
        </div>
        <a className="btn btn-quiet btn-sm" href="#decide-r-1-2" onClick={(e) => { e.preventDefault(); document.getElementById('decide-r-1-2')?.scrollIntoView({ block: 'center' }); document.querySelector<HTMLElement>('#decide-r-1-2 + ul button, #decide-r-1-2 + ul a')?.focus({ preventScroll: true }); }}>Skip to what you can do</a>
      </div>

      {/* p48: picture left about 60%, text right about 40%, figure and pen low on the left. */}
      <article className="tk-plate tk-plate-p48" aria-labelledby="st-everyday">
        <figure className="tk-plate-fig"><img src={plate.src} alt={plate.alt} loading="lazy" /></figure>
        <div className="tk-plate-text">
          <span className="tk-plate-no">I</span>
          <h3 id="st-everyday">{a.title}</h3>
          {a.body.map((p) => <p key={p}>{p}</p>)}
        </div>
      </article>

      {/* p34: one continuous picture, subject on the left; two paper blocks share an edge and step down on the right. */}
      <article className="tk-plate tk-plate-p34" aria-labelledby="st-hers">
        <figure className="tk-plate-fig"><img src={plate.src} alt="" loading="lazy" /></figure>
        <div className="tk-plate-text tk-p34-a">
          <span className="tk-plate-no">V</span>
          <h3 id="st-hers">{b.title}</h3>
          <p>{b.body[0]}</p>
        </div>
        <div className="tk-plate-text tk-p34-b"><p>{b.body[1]}</p></div>
      </article>

      <details className="tk-story-full">
        <summary>Read the whole story as text (6 short parts)</summary>
        <ol>{chapters.map((c) => <li key={c.id}><h3>{c.title}</h3>{c.body.map((p) => <p key={p}>{p}</p>)}</li>)}</ol>
      </details>
    </section>
  );
}
