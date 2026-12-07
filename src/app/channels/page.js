import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'VolarTV Channels: 50,000+ Live TV & 200,000+ VOD';
const description =
  'VolarTV channels: the best IPTV subscription, with 50,000+ live channels and 200,000+ VOD movies & series in 4K and Full HD, from sport to news and kids TV.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="A line-up of 50,000+ channels and 200,000+ titles on demand"
        lead="VolarTV sorts its channels by type and country, which keeps live sport, news, children’s TV and world packages a few clicks apart. All of it sits inside every [plan](/pricing/), in 4K or Full HD, together with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="The line-up exactly as the player draws it" id="gallery-title">
            Every capture was taken in a player app signed in to the service: live games next to the guide, network and local stations, premium drama and the on-demand library. Click a screenshot to open it full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Fancy these channels on your own TV?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or make sure your <Link href="/devices/">device</Link> is supported first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="Five areas behind a single VolarTV login" id="groups-title">
            Channel names and bundles shift over time, so rather than a list that goes stale, this is how the line-up is laid out. After one specific channel? [Ask us](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image src="/images/player/vo-world-news-live.webp" alt="VolarTV player showing a world news channel with its current programme listed beside the live picture" width={1920} height={950} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What the picture and guide look like" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> A large share of channels and titles stream in 4K and the others in Full HD. Your line and your device set the limit, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> shows.</span></li>
              <li><Icon name="check" /> <span><strong>A guide with real data.</strong> Current and next programme per channel in apps that support EPG. See <Link href="/support/getting-started/#epg-guide">how the EPG works</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are built for busy evenings and big events. When one channel acts up, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try first.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Is your favourite channel in? Find out first"
        text="Message us before you buy, or hunt for it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'Compare VolarTV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
