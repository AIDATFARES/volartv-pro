export const faqCategories = [
  {
    id: 'basics',
    title: 'About VolarTV',
    items: [
      { q: 'What exactly is VolarTV?', a: 'VolarTV is a subscription for watching television over the internet (IPTV). There is no dish, aerial or cable box: your channels arrive through a player app on a Smart TV, streaming stick, phone or computer. One login unlocks 50,000+ live channels and 200,000+ VOD movies and series. Each screen type has its own [setup guide](/installation/).' },
      { q: 'Should I write VolarTV or Volar TV?', a: 'Either one finds us. The brand is spelled VolarTV, but plenty of people type Volar TV, Volar IPTV or VolarTV IPTV into a search bar, and every one of those lands on this website.' },
      { q: 'What do I get with every plan?', a: 'The same full service on every plan: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG guide. Plans differ only in how long they last and how many screens can play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I still need a dish, an aerial or a set-top box?', a: 'No. A working internet line, a [supported device](/devices/), a player app and the login we send are enough.' },
      { q: 'Is there a free trial?', a: 'Yes. Fill in the [free trial form](/free-trial/) and the team sends test access over WhatsApp, so you can judge the picture on your own TV and connection before paying.' },
      { q: 'Where is VolarTV meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, while the channel list is collected from around the world. Living elsewhere? [Ask the team](/contact/) first and you will get a plain answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'You can buy 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the total and the monthly cost of every option.' },
      { q: 'What is a screen?', a: 'A screen is any device that is streaming at that moment. You may install the app on many devices, and your plan sets how many of them can play together.' },
      { q: 'Does a 2-screen plan cost less than two single plans?', a: 'It does: two screens cost 10% less than buying two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Write to us](/contact/) with your current plan and the team explains how to add a screen or extend the term.' },
      { q: 'Does the plan renew on its own?', a: 'No. This website stores no card details, so nothing is charged automatically. You choose when to renew, in WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can play VolarTV?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. When you order, the team names an app that runs well on your model today. The [login types article](/support/getting-started/#login-types) explains what each kind of app expects.' },
      { q: 'Can I use it when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you keep within your plan’s number of screens.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in your WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'No. Install a player, type in the login and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG is part of the service and shows in apps that support it, with the current and the next programme. See the [EPG help article](/support/getting-started/#epg-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and switches on your line inside WhatsApp. This website never takes payments itself.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you from watching and our team cannot solve it within 5 days of purchase, you may request a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Count on roughly 10 Mbps per Full HD stream and 25 Mbps or more per 4K stream. A network cable beats Wi-Fi for steadiness. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.' },
      { q: 'One channel refuses to load. Now what?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes live on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'All day and night. Messages about setup, playback and your account are answered on WhatsApp 24/7.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Try live channels, the programme guide and the picture on your own device and line. List the channels you care about in the form, and read our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens at the end of the trial?', a: 'You are not charged. If you liked it, pick a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my prices?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get a panel?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are your clients’ first contact. VolarTV supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [setup guides](/installation/).' },
];
