/** Marketing content blocks. Every claim in this file must stay accurate for VolarTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'League nights, cup ties and international breaks. The guide lists each kick-off ahead of time, so you never hunt for the right channel at 7:55.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'Network feeds and one-game channels sit side by side, which helps on busy nights when a dozen fixtures overlap.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and cage fights are filed in their own groups and appear when the event goes live.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films, old and new', text: 'Recent releases and long-time favourites share one 200,000+ title VOD library, with poster art and a short synopsis for each.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series from episode one', text: 'Open a show, choose the season and press play. Most apps remember where you stopped, so tomorrow night starts at the right scene.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K corner', text: 'Ultra HD channels and titles are grouped together, with Full HD versions nearby for older TVs and slower lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News, round the clock', text: 'Home and international bulletins, from the early briefing to live breaking coverage late at night.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and regional stations', text: 'Major networks and their local affiliates are listed by city, each with the current programme and the one after it.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Nature, travel, food, reality and music channels for evenings when there is no match to follow.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoons and kids’ programming live in their own group, and most player apps can hide the adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Weekend movies for everyone', text: 'Animated features and family comedies on demand, ready for a lazy Sunday on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes that switch between two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 3, 6 or 12 months and 1, 2 or 3 screens on the [pricing page](/pricing/). Want to see it first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already written. When payment is settled, your [Xtream, M3U or MAG login](/support/getting-started/) comes back in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install the app and press play', text: 'Open the [guide for your device](/installation/), paste the login and the channel list fills in. If anything stalls, a person answers on WhatsApp.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'vo-netflix-4k-series': [1920, 952], 'vo-anime-library': [1920, 951], 'vo-disney-series': [1920, 951],
  'vo-college-football-live': [1920, 951], 'vo-nba-summer-league': [1920, 946], 'vo-mlb-at-bat': [1920, 946],
  'vo-general-news-hour': [1920, 947], 'vo-world-news-live': [1920, 950], 'vo-sports-studio-talk': [1920, 946],
  'vo-f1-paddock': [1920, 946], 'vo-ucl-replay-night': [1920, 952], 'vo-ucl-replay-day': [1920, 950],
  'vo-hbo-drama': [1920, 918], 'vo-abc-morning-show': [1920, 980], 'vo-cbs-saturday-feature': [1920, 971],
  'vo-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('vo-tsn-hockey'), title: 'A hockey game with tonight’s schedule', text: 'An NHL match in the preview, the sports channel list on the left and the evening line-up running underneath.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('vo-netflix-4k-series'), title: 'Poster shelves for 4K series', text: 'Tiles with year and rating fill a 4K series category, beside a long column of other series groups.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('vo-abc-morning-show'), title: 'One network, every local station', text: 'Regional affiliates are listed by city while a morning show plays and the timeline guide shows the next slot.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('vo-college-football-live'), title: 'A Saturday college football game', text: 'A live game on a sports network, with the other fixtures of the group and their start times in the list.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('vo-anime-library'), title: 'Anime in poster form', text: 'Long-running shows and fresh seasons sit together, each tile marked with a rating and a release year.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('vo-ucl-replay-night'), title: 'Club football replayed at night', text: 'A replay channel with the match clock and the score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('vo-hbo-drama'), title: 'A premium channel, a period drama', text: 'A costume drama in the preview window and the rest of that premium group listed alongside.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('vo-mlb-at-bat'), title: 'One channel for each ball game', text: 'Baseball channels named after the teams and the first pitch, with a batter stepping up in the live window.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('vo-disney-series'), title: 'Cartoons and family shows', text: 'A family category ordered by date added, with animated and live-action artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('vo-f1-paddock'), title: 'Race weekend, paddock side', text: 'A motorsport group with channels in several languages, showing a paddock interview ahead of the start.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('vo-general-news-hour'), title: 'General channels at bulletin time', text: 'A set of general-entertainment channels, each showing what is on now, while an evening news bulletin plays.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('vo-nba-summer-league'), title: 'Basketball, a channel per game', text: 'Separate feeds for each match, with the player showing the last minutes of a summer-league game.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('vo-world-news-live'), title: 'International news all day', text: 'A news category where each channel shows its current programme beside the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('vo-ucl-replay-day'), title: 'An afternoon match replay', text: 'Another club-football replay channel, caught mid-game with the scoreline across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('vo-cbs-saturday-feature'), title: 'A weekend story on a local channel', text: 'A regional station running a Saturday feature, with the shows that follow lined up in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('vo-sports-studio-talk'), title: 'A numbered sports package', text: 'Premium sports channels in a numbered list, with a studio analysis programme on air in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles play in 4K Ultra HD, the rest in Full HD. What you actually see depends on your screen and on [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real programme guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you read what is on tonight instead of channel-hopping.' },
  { icon: 'devices', title: 'Uses the gear you have', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) shows which one suits which app.' },
  { icon: 'grid', title: 'Sorted channel groups', text: 'Sport, news, movies, kids and world TV are arranged by type and by country, so the [channel line-up](/channels/) stays quick to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Install the app on as many devices as you wish. The [number of screens in your plan](/pricing/) is how many can stream at once.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A real person checks your setup and replies with a fix.' },
  { icon: 'gift', title: 'Trial before you pay', text: 'Ask for a [free trial](/free-trial/) and see how the picture behaves on your own TV and connection first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it first', text: 'A [free trial](/free-trial/) lets you test VolarTV on your own screen before you spend anything.' },
  { icon: 'plans', title: 'Prices without tricks', text: '[Every plan](/pricing/) lists its length, its screens and its monthly cost. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
