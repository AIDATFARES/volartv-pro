import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'VolarTV Features: 4K, EPG, 50,000+ Channels, 3 Screens';
const description =
  'VolarTV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD in 4K & Full HD, an EPG guide, Xtream, M3U and MAG logins, 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live television with a guide that is easy to read',
    text: 'Channels come grouped by type and country, each with its logo and the show on air. Flip between sport, news and entertainment from the remote and pin favourites to the top.',
    points: ['50,000+ live channels', 'Current and next show in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/vo-abc-morning-show.webp',
    alt: 'VolarTV player with local network stations listed by city, a morning show playing and the guide timeline below',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ on-demand titles for when live TV can wait',
    text: 'Films and series sit in sections of their own, with posters and ratings. Episodes follow season order, and most players pick up at the minute you left.',
    points: ['Films and complete series', 'Posters, ratings and short plots', 'Resume playback in most apps'],
    image: '/images/player/vo-netflix-4k-series.webp',
    alt: 'VolarTV 4K series category with rows of posters showing year and rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'A match on every evening',
    text: 'Basketball, hockey, baseball, football and motorsport each have their own groups, and many games get a channel to themselves, so the one you want is quick to spot.',
    points: ['Sports networks plus single-game channels', 'Start times in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/vo-nba-summer-league.webp',
    alt: 'VolarTV player showing a basketball game on its own channel next to the sports channel list',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything inside a VolarTV subscription"
        lead="A VolarTV subscription bundles live TV, an on-demand library, a TV guide and several login types. Here is what each part means in daily use, so you know what you are getting before you weigh up the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every VolarTV plan includes" id="all-features-title">
            They come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Choose how you sign in" id="login-title">
            We send the login that suits your device. The [login types article](/support/getting-started/#login-types) compares all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address with a username and password. It pulls in groups, the EPG and the VOD library in one go, which is why most modern players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player reads, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try each feature on your own screen"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
