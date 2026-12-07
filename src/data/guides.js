import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the VolarTV team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your VolarTV details',
  body: 'Use the [login type](/support/getting-started/#login-types) we sent you: Xtream Codes (server address, username, password) or an M3U link. Enter each value by hand and watch the capitals. A stray space after the password causes most “login failed” messages.',
};

const firstLoadStep = {
  title: 'Wait for the first load, then star your favourites',
  body: 'The first sign-in pulls down the channel list and the TV guide, which can take a minute or two. When it finishes, open a group, play a channel and mark the ones you watch most as favourites.',
};

const sharedRequirements = [
  'An active VolarTV plan or free trial and the login the team sent over WhatsApp',
  'A steady internet line (on a TV, a network cable is better than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details by hand rather than pasting. Check capital letters, a zero typed as the letter O, and that the server address begins with “http://” and carries its port. If it still fails, send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or stutter',
    a: 'Restart the device and the router, plug in a cable if you can and pause large downloads on the same network. Confirm you stay within the screens of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) covers each step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can take a few minutes to appear after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick lets nearly any TV with an HDMI port show VolarTV. You download one player from the Amazon Appstore, type your [login](/support/getting-started/#login-types) once, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Use Find, then Search', body: 'On the Fire TV home screen move to Find and pick Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Get the player', body: 'Open its page, press Get or Download and wait until the button reads Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts down on its own', a: 'Open Settings → Applications → Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. A nearly full stick is the usual culprit, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install players straight from Google Play. After you sign in, VolarTV behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV open the Apps tab and select Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Open Settings → Apps, pick the player and clear its cache and data. Restart through Settings → System → Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer several IPTV players in their store. Some apps accept your VolarTV login on the TV, others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) take almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Find Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install, then launch', body: 'Choose Install and then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or log in', body: 'For apps with a device code, open the player’s website on a phone or computer, enter the code and add your VolarTV M3U link or Xtream details. Other apps take the login directly on the TV. You can also send the code to the [VolarTV team](/contact/) and we will check it for you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and by model year. Ask us for a different app that supports your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player there and VolarTV plays on the TV without an extra box. The steps are close to the [Samsung TV guide](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Enter the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and start it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website along with your VolarTV playlist. Otherwise type the login on the TV itself.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wired line is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, VolarTV runs inside an App Store player that you steer with the Siri Remote, which makes for a very tidy living room. Other devices are covered in the [setup hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'On the home screen open the App Store and pick Search.' },
      { title: 'Download the player', body: 'Look up the player we suggested, choose Get and open it once the download is done.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that fails, delete the app and install it again, and [tell us](/contact/) if it repeats.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads VolarTV from a portal that knows the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#login-types) for you to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it normally begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to VolarTV [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Open the portal menu', body: 'On the box go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Call Portal 1 “VolarTV”, paste or type the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The VolarTV channel list loads as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, VolarTV comes along on your iPhone or iPad: to the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad running a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, look up the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: mirror to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video drops on mobile data', a: 'Go to Settings → Mobile Data (Cellular) and let the player use data. Live TV eats a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has tips to use less.' },
    ],
  },
  android: {
    intro: 'Google Play carries many IPTV players for Android phones and tablets, so VolarTV can go anywhere you have a [stable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen locks', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store, or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to show the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch VolarTV in a native Mac App Store player or open the playlist in VLC, exactly as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, type your VolarTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which app should I use on ${d.short}?`,
          a: 'Apps change often, so the [VolarTV team](/contact/) names one that works well on your exact model right now. Just ask on WhatsApp.',
        },
        {
          q: `Is ${d.short} covered by the same plan as my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
