import Image from 'next/image';

const COUNT = 17;
const nums = Array.from({ length: COUNT }, (_, i) => String(i + 1).padStart(2, '0'));
const rowA = nums.slice(0, 9);
const rowB = nums.slice(9);

/**
 * Two slow rows of film and series posters drifting in opposite directions.
 * They pause on hover and focus; with reduced motion they stay still and
 * can be scrolled by hand.
 */
function Row({ ids, reverse }) {
  const list = [...ids, ...ids, ...ids, ...ids];
  return (
    <div className={`posters__viewport${reverse ? ' posters__viewport--rev' : ''}`}>
      <ul className="posters__track">
        {list.map((id, i) => (
          <li key={`${id}-${i}`} className="posters__item" aria-hidden={i >= ids.length ? 'true' : undefined}>
            <Image src={`/images/posters/vl-poster-${id}.webp`} alt="" width={380} height={560} sizes="150px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PosterStrip() {
  return (
    <div className="posters" role="group" aria-label="A sample of the films and series in the on-demand library">
      <Row ids={rowA} />
      <Row ids={rowB} reverse />
    </div>
  );
}
