/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'VolarTV | Getting Started: Order, Login Types & EPG',
    metaDescription: 'VolarTV getting started: how the best IPTV subscription works, from your first order and Xtream or M3U login to the TV guide and 50,000+ channels.',
    intro: 'Your first day with VolarTV, from picking a plan to watching the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'Someone from the team answers in that chat, confirms the price and the payment method, and then activates your line. This website never charges you itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U link or MAG portal',
        body: [
          'You receive one of three login types. **Xtream Codes** is a server address plus a username and password. An **M3U link** is a playlist address most players accept. A **MAG portal** is a web address you enter on a MAG box.',
          'Xtream Codes is normally the smoothest option, since the app loads channel groups, the TV guide and the VOD library together. An M3U link is a handy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that shows what plays now and next on each channel. VolarTV includes it, and it shows up in every app that can read guide data.',
          'After the first sign-in the guide may need a few minutes to fill. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'VolarTV plays inside third-party player apps. The best one depends on your device, so the team names an app that works well on your model right now.',
          'Install it and follow the [guide for your device](/installation/). The player can go on several devices, and your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a trailing space triggers an error. The first sync downloads the channel list and the guide, which takes a minute or two.',
          'Afterwards, add the channels you watch most to your favourites so they sit at the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with your answers in place.',
          'The team replies with the trial login. It costs nothing, and you pick a plan only if you like what you see. Our [plan guide](/blog/choose-iptv-plan/) lists what to look for.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'VolarTV | IPTV Troubleshooting: Buffering & Login Fixes',
    metaDescription: 'VolarTV troubleshooting for the best IPTV subscription: fast fixes for buffering, a rejected login, an empty TV guide, a dead channel or a crashing app.',
    intro: 'Fixes for the problems we see most often. If none of them helps, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause large downloads, game updates and any other streams in the house.',
          'Also confirm you are inside your plan’s screen count, because a phone or a second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) goes through each check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The login is refused',
        body: [
          'Type the details again by hand. Look for capital letters, a zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We will check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide shows nothing',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether a different login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel fails',
        body: [
          'Try two or three other channels. If they play, the fault is that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps quitting',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the most common cause.',
          'If it still quits, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'VolarTV | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'VolarTV billing help for the best IPTV subscription value: renewals, extra screens and the 5-day refund window, with plans from $35 and no auto-renewal.',
    intro: 'Renewals, upgrades, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Write to the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need another screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot solve it within 5 days of purchase, you may ask for a refund. The conditions are set out in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
