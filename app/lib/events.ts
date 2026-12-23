export interface Event {
  slug: string;
  title: string;
  date: string;
  dateSort: string; // YYYY-MM-DD — start date
  endDateSort?: string; // YYYY-MM-DD — end date (multi-day events)
  startTime?: string; // HH:MM (24h, local) — defaults to 00:00
  endTime?: string;   // HH:MM (24h, local) — defaults to 23:59
  recurring: boolean;
  recurringNote?: string;
  /** The edition this page is about, e.g. '2027'. Shown in the H1 and title; the slug stays year-free. */
  edition: string;
  /** When the most recent edition ran, e.g. 'September 19, 2026'. */
  lastHeld?: string;
  /** Dates not yet published by the organizer: dateSort is only a placeholder for ordering, so no Event markup is emitted. */
  datesTba?: boolean;
  recurrencePattern?: "weekly" | "annual";
  recurrenceByDay?: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  venue: string;
  address: string;
  description: string;
  longDescription: string;
  image: string;
  category: 'Festival' | 'Market' | 'Community' | 'Entertainment' | 'Sports' | 'Holiday';
  free: boolean;
  website?: string;
  highlights: string[];
}

export const events: Event[] = [
  {
    slug: 'nickle-dickle-day',
    edition: '2027',
    lastHeld: 'September 19, 2026',
    title: 'Nickle Dickle Day',
    date: 'September 18, 2027',
    dateSort: '2027-09-18',
    startTime: '08:00',
    endTime: '17:00',
    recurring: true,
    recurringNote: 'Annual — every September',
    recurrencePattern: 'annual',
    venue: 'City Square Park',
    address: 'City Square Park, Waconia, MN 55387',
    description: "Waconia's beloved annual street festival — free fun for all ages in the heart of downtown.",
    longDescription: "Nickle Dickle Day is the Waconia Chamber's downtown festival, held since 1961 on the second Saturday after Labor Day at City Square Park, 8am to 5pm. The Chamber says it draws about 30,000 people. The 2026 program included a car show, duck races, a 10K and 5K, an arts and crafts fair, a book sale and 3-on-3 basketball. The night before, Nickle Dickle Eve brings a street dance to City Lot #1 at 1st and Vine Streets: $10, 21 and over, with the band playing 8 to 11:30pm.",
    image: '/images/event-harvest-festival.webp',
    category: 'Festival',
    free: true,
    website: 'https://destinationwaconia.org/events/chamber-hosted-community-events/nickle-dickle-day/',
    highlights: [
      'Free admission all day',
      'Saturday 8am to 5pm, City Square Park',
      'Car show, duck races, 10K and 5K',
      'Arts and crafts fair and book sale',
      'Street dance Friday night at 1st & Vine ($10, 21+)',
    ],
  },
  {
    slug: 'waconia-farmers-market',
    edition: '2027',
    lastHeld: 'June 4 to October 15, 2026 (Thursdays)',
    title: 'Waconia Farmers Market & Flea Market',
    date: '2027 dates not announced yet',
    dateSort: '2027-06-03', // placeholder for ordering only
    datesTba: true,
    endDateSort: '2027-10-14',
    startTime: '16:00',
    endTime: '19:00',
    recurring: true,
    recurringNote: 'Every Thursday, 4–7pm, June to October',
    recurrencePattern: 'weekly',
    recurrenceByDay: 'Thursday',
    venue: 'Waconia Square Parking Lot',
    address: '224 W 1st St, Waconia, MN 55387',
    description: 'Fresh local produce, artisan goods, and flea market finds every Thursday evening all summer long.',
    longDescription: "The Waconia Farmers Market & Flea Market meets every Thursday from 4 to 7pm in the Waconia Square parking lot at 224 W 1st St downtown. The 2026 season ran June 4 to October 15. Vendors sell local produce, products and handmade items, and the market runs a Power of Produce Club for kids.",
    image: '/images/event-farmers-market.webp',
    category: 'Market',
    free: true,
    highlights: [
      'Fresh local produce — fruits, vegetables, herbs',
      'Local eggs, jams, honey, and baked goods',
      'Artisan crafts and handmade items',
      'Flea market with vintage finds',
      'Every Thursday 4–7pm (the 2026 season ran June 4 to October 15)',
    ],
  },
  {
    slug: 'carver-county-fair',
    edition: '2027',
    lastHeld: 'August 12–16, 2026',
    title: 'Carver County Fair',
    date: 'August 11–15, 2027',
    dateSort: '2027-08-11',
    endDateSort: '2027-08-15',
    startTime: '09:00',
    endTime: '22:00',
    recurring: true,
    recurringNote: 'Annual — every August',
    recurrencePattern: 'annual',
    venue: 'Carver County Fairgrounds',
    address: '501 W 3rd St, Waconia, MN 55387',
    description: 'Five days at the fairgrounds every August. The 2026 fair was the 114th; 2027 runs August 11 to 15.',
    longDescription: "The Carver County Fair runs for five days every August at the fairgrounds, 501 W 3rd St in Waconia; the 2026 fair, August 12 to 16, was the 114th. The program includes 4-H and livestock shows, a demolition derby, a tractor pull and the midway. Gate admission in 2026 was $9 for ages 7 and up. Parking is on city streets; there is no public parking on the fairgrounds. The 2027 fair runs August 11 to 15.",
    image: '/images/event-fishing-tournament.webp',
    category: 'Festival',
    free: false,
    website: 'https://www.carvercountyfair.com',
    highlights: [
      '4-H shows and exhibits',
      'Livestock shows and sale',
      'Demolition derby and tractor pull',
      'Midway rides',
      '2027 dates: August 11 to 15',
    ],
  },
  {
    slug: 'sister-saturday',
    edition: '2027',
    lastHeld: 'May 9, 2026',
    title: 'Sister Saturday',
    date: 'May 15, 2027',
    dateSort: '2027-05-15',
    startTime: '09:00',
    endTime: '16:00',
    recurring: true,
    recurringNote: 'Annual — every May',
    recurrencePattern: 'annual',
    venue: 'Downtown Waconia',
    address: 'Downtown Waconia, MN 55387',
    description: 'Deals and steals all over downtown Waconia — a spring shopping celebration with specials at participating businesses.',
    longDescription: "Sister Saturday is Waconia's spring shopping celebration, running 9am to 4pm throughout downtown (the Chamber's 2027 hours). Participating businesses offer special deals, promotions, and events for the day. It's the perfect excuse to explore everything downtown Waconia has to offer — from boutiques and restaurants to local services. The event is organized by the Waconia Chamber of Commerce (Destination Waconia) and draws shoppers from across the region looking for a great day out.",
    image: '/images/event-acoustic-sessions.webp',
    category: 'Community',
    free: true,
    website: 'https://destinationwaconia.org/events/chamber-hosted-community-events/sister-saturday/',
    highlights: [
      'Deals at downtown businesses all day',
      'Special promotions at local restaurants',
      'Boutique shopping and local services',
      'Family-friendly, free to attend',
      '9am–4pm throughout downtown (2027)',
    ],
  },
  {
    slug: 'art-wander',
    edition: '2027',
    lastHeld: 'September 25–27, 2026',
    title: 'Edge of the Big Woods Art Wander',
    date: '2027 dates not announced yet',
    dateSort: '2027-09-24', // placeholder for ordering only
    datesTba: true,
    endDateSort: '2027-09-26',
    recurring: true,
    recurringNote: 'Annual — the last weekend of September',
    recurrencePattern: 'annual',
    venue: 'Studios across Carver County, including Waconia',
    address: 'Waconia, MN 55387',
    description: 'A self-guided studio tour across Carver County — over 15 art studios and 40+ artists, including stops in Waconia.',
    longDescription: "The Edge of the Big Woods Art Wander is a self-guided studio tour presented by the Arts Consortium of Carver County, now in its 15th year. Over the last weekend of September, more than 15 art studios and over 40 artists across Waconia, Watertown, Chanhassen, Chaska, and Mayer open their doors — potters, weavers, painters, glass artists, woodworkers, sculptors, and jewelers demonstrating their techniques and selling work directly. It's free to attend and self-paced: pick a route, stop at as many or as few studios as you like, and meet the artists behind the work. Check artwander.com for the current year's participating studio map before you go.",
    image: '/images/event-acoustic-sessions.webp',
    category: 'Community',
    free: true,
    website: 'https://artwander.com/',
    highlights: [
      '15+ art studios and 40+ artists across Carver County',
      'Self-guided — pick your own route and pace',
      'Meet potters, weavers, painters, glass artists, woodworkers, and jewelers',
      'Free to attend',
      'Last weekend of September, including Waconia stops',
    ],
  },
  {
    slug: 'fall-on-the-farm',
    edition: '2027',
    lastHeld: 'September 26, 2026',
    title: 'Fall on the Farm',
    date: '2027 dates not announced yet',
    dateSort: '2027-09-25', // placeholder for ordering only
    datesTba: true,
    startTime: '10:00',
    endTime: '15:00',
    recurring: true,
    recurringNote: 'Annual — late September',
    recurrencePattern: 'annual',
    venue: 'Historic Andrew Peterson Farmstead',
    address: 'Waconia, MN 55387',
    description: 'A free family day at the Historic Andrew Peterson Farmstead — farmyard animals, outdoor cooking demonstrations, and a look at 19th-century farm life.',
    longDescription: "Fall on the Farm brings families out to the Historic Andrew Peterson Farmstead, a preserved 19th-century farm site maintained by the Carver County Historical Society. The free event features farmyard animals, outdoor open-hearth cooking demonstrations, and hands-on activities that give kids a feel for what farm life looked like in territorial-era Minnesota. It pairs naturally with a stop at the Historical Society's museum in downtown Waconia for the fuller local-history picture.",
    image: '/images/event-harvest-festival.webp',
    category: 'Community',
    free: true,
    highlights: [
      'Farmyard animals and outdoor cooking demonstrations',
      'Hands-on 19th-century farm life activities for kids',
      'Run by the Carver County Historical Society',
      'Free admission',
      'Pairs well with the Historical Society museum downtown',
    ],
  },
  {
    slug: 'scarecrow-tour',
    edition: '2027',
    lastHeld: 'October 8–18, 2026',
    title: 'Scarecrow Tour',
    date: 'October 14–24, 2027',
    dateSort: '2027-10-14',
    endDateSort: '2027-10-24',
    recurring: true,
    recurringNote: 'Annual — every October',
    recurrencePattern: 'annual',
    venue: 'All around Waconia',
    address: 'Waconia, MN 55387',
    description: 'Creatively crafted scarecrows placed all over Waconia — tour them all and vote for your favorite.',
    longDescription: "The Waconia Scarecrow Tour is a beloved fall tradition that turns the whole town into an outdoor art gallery. Over ten days in October, creatively designed scarecrows are placed at businesses and landmarks throughout Waconia. Residents and visitors are invited to tour them all and vote for their favorite. It's a perfect family outing — grab a map, walk or drive the route, and enjoy the fall colors alongside some seriously creative scarecrow artistry. The 2027 tour runs October 14–24, per the Chamber; the 2026 tour ran October 8–18.",
    image: '/images/event-harvest-festival.webp',
    category: 'Community',
    free: true,
    website: 'https://destinationwaconia.org/events/chamber-hosted-community-events/scarecrows-tour/',
    highlights: [
      'Scarecrows at businesses all over town',
      'Self-guided walking or driving tour',
      'Vote for your favorite scarecrow',
      'Free to participate',
      'Perfect fall family activity',
    ],
  },
  {
    slug: 'trunk-or-treat',
    edition: '2027',
    lastHeld: 'October 25, 2026',
    title: 'Trunk or Treat at the Carver County Fairgrounds',
    date: '2027 dates not announced yet',
    dateSort: '2027-10-24', // placeholder for ordering only
    datesTba: true,
    startTime: '14:00',
    endTime: '16:00',
    recurring: false,
    venue: 'Carver County Fairgrounds, Main Gate',
    address: '501 West 3rd Street, Waconia, MN 55387',
    description: 'Free Halloween trunk-or-treat at the fairgrounds. The 2026 one ran 2 to 4pm on October 25; no 2027 date is posted yet.',
    longDescription: "The Carver County Junior Fair Board hosted a free Trunk or Treat at the Carver County Fairgrounds on Sunday, October 25, 2026, from 2pm to 4pm, at the Main Gate on West 3rd Street. Families can bring children in costume to collect candy from decorated vehicle trunks. If you want to decorate a trunk and hand out candy, the organizers asked you to sign up in advance; families only bringing kids did not need to register. Watch the Waconia Chamber's community calendar for a 2027 date.",
    image: '/images/event-harvest-festival.webp',
    category: 'Community',
    free: true,
    website: 'https://waconia.destinationwaconia.org/events/',
    highlights: [
      '2026: Sunday, October 25, 2pm to 4pm',
      'Carver County Fairgrounds, Main Gate',
      'Free; no registration was needed to bring kids',
      'Trunk decorators signed up in advance',
      'Hosted by the Carver County Junior Fair Board',
    ],
  },
  {
    slug: 'tree-lighting',
    edition: '2027',
    lastHeld: 'November 27, 2026',
    title: 'Tree Lighting in the Park',
    date: '2027 dates not announced yet',
    dateSort: '2027-11-26', // placeholder for ordering only
    datesTba: true,
    startTime: '18:00',
    endTime: '20:00',
    recurring: true,
    recurringNote: 'Annual — Black Friday evening',
    recurrencePattern: 'annual',
    venue: 'City Square Park Gazebo',
    address: 'City Square Park Gazebo, Waconia, MN 55387',
    description: 'Kick off the holiday season at the City Square Park Gazebo — family fun, cocoa, warm fires, and the official tree lighting.',
    longDescription: "The Tree Lighting in the Park is Waconia's official kickoff to the holiday season. On the Friday after Thanksgiving (Black Friday), the community gathers at City Square Park Gazebo at 6pm for warm cocoa, fire pits, festive music, and the ceremonial lighting of the community Christmas tree. It's a heartwarming evening that perfectly captures the small-town charm that makes Waconia special. Dress warmly, bring the whole family, and start your holiday season the right way.",
    image: '/images/event-acoustic-sessions.webp',
    category: 'Holiday',
    free: true,
    website: 'https://destinationwaconia.org/events/chamber-hosted-community-events/tree-lighting-in-the-park/',
    highlights: [
      'Official community Christmas tree lighting',
      'Free hot cocoa',
      'Warm fire pits',
      'Festive music and family fun',
      'Starts at 6pm — right after Thanksgiving',
    ],
  },
  {
    slug: 'deardorff-apple-season',
    edition: '2027',
    lastHeld: 'Labor Day weekend to late October 2026',
    title: 'Apple Season at Deardorff Orchards',
    date: '2027 dates not announced yet',
    dateSort: '2027-09-04', // placeholder for ordering only
    datesTba: true,
    endDateSort: '2027-10-31',
    recurring: true,
    recurringNote: 'Seasonal — opens Labor Day weekend, runs until the trees are picked out (typically late October)',
    venue: 'Deardorff Orchards & Vineyards',
    address: '8282 Parley Lake Rd, Waconia, MN 55387',
    description: 'Pick-your-own apples on an 1888 family farm — SweeTango, Honeycrisp, Zestar!, tractor rides, pumpkins, and Parley Lake Winery on-site.',
    longDescription: "Apple season is Waconia's biggest fall draw outside the Scarecrow Tour. Deardorff Orchards, a working family farm dating to 1888, opens for pick-your-own apples around Labor Day weekend and runs until the trees are picked out — usually late October. More than 3,000 trees grow Minnesota-bred varieties including SweeTango, Zestar!, Honeycrisp, and Haralson, ripening in roughly that order across September and October. Tractor rides are complimentary when you pick your own apples, and the farm stand adds pumpkins, mums, and local honey as the season turns. Parley Lake Winery pours estate wine on the same farmstead, which makes this the rare orchard trip that works for every generation of the car. Check the orchard's website or social pages before you go — open days and picking availability shift week to week with the crop.",
    image: '/images/event-farmers-market.webp',
    category: 'Market',
    free: true,
    website: 'https://www.deardorfforchards.com/',
    highlights: [
      'Pick-your-own SweeTango, Zestar!, Honeycrisp & Haralson apples',
      'Complimentary tractor rides when you pick',
      'Pumpkins, mums, and local honey in the farm stand',
      'Parley Lake Winery tasting room on the same farm',
      'Opens Labor Day weekend — season ends when the apples run out',
    ],
  },
  {
    slug: 'dear-hunting-day',
    edition: '2027',
    lastHeld: 'November 7, 2026',
    title: 'D.E.A.R. Hunting Shopping Day',
    date: 'November 6, 2027',
    dateSort: '2027-11-06',
    startTime: '09:00',
    endTime: '16:00',
    recurring: true,
    recurringNote: 'Annual — the Saturday of Minnesota deer opener, every November',
    recurrencePattern: 'annual',
    venue: 'Downtown Waconia',
    address: 'Downtown Waconia, MN 55387',
    description: "Divas Enjoying Awesome Retail — Waconia's deer-opener shopping day, with deals all over downtown and a Basket of Waconia drawing.",
    longDescription: "While half of Minnesota heads to the deer stand on opening weekend, Waconia runs its own kind of hunt. D.E.A.R. Hunting Day — Divas Enjoying Awesome Retail — is the Chamber's annual shopping event held on deer-opener Saturday, now in its 19th year. From 9am to 4pm, participating downtown businesses hide the letters D-E-A-R around their shops; find all four and you're entered to win the Basket of Waconia, a collection of gift cards and goodies from local shops, bars, and restaurants valued at over $400. Expect exclusive one-day deals while you shop, sip, and dine — with extra offers if you show up wearing blaze orange. It's the unofficial start of Waconia's holiday shopping season.",
    image: '/images/event-acoustic-sessions.webp',
    category: 'Community',
    free: true,
    website: 'https://destinationwaconia.org/events/chamber-hosted-community-events/dear-divas-enjoying-awesome-retail/',
    highlights: [
      'Find the letters D-E-A-R to enter the Basket of Waconia drawing ($400+ value)',
      'One-day deals at participating downtown businesses',
      'Extra offers for shoppers in blaze orange',
      'Held on Minnesota deer-opener Saturday — 19th annual in 2026',
      '9am–4pm throughout downtown',
    ],
  },
  {
    slug: 'pink-friday',
    edition: '2027',
    lastHeld: 'November 20, 2026',
    title: 'Pink Friday Shopping',
    date: '2027 dates not announced yet',
    dateSort: '2027-11-19', // placeholder for ordering only
    datesTba: true,
    startTime: '09:00',
    endTime: '17:00',
    recurring: true,
    recurringNote: 'Annual — the Friday before Black Friday',
    recurrencePattern: 'annual',
    venue: 'Downtown Waconia',
    address: 'Downtown Waconia, MN 55387',
    description: 'A nationwide shop-small day, the Friday before Black Friday — specials at downtown Waconia boutiques and shops.',
    longDescription: "Pink Friday is a nationwide shop-small event held the Friday before Black Friday, and downtown Waconia's boutiques and shops join in with special promotions for the day. It's a lower-key alternative to Black Friday crowds — support local shops before the holiday rush hits the big-box stores. Pair it with D.E.A.R. Hunting Day earlier in November and Small Business Saturday the week after, and you can do most of your holiday shopping without leaving downtown Waconia.",
    image: '/images/event-acoustic-sessions.webp',
    category: 'Community',
    free: true,
    highlights: [
      'Specials at downtown Waconia boutiques and shops',
      'The Friday before Black Friday — skip the big-box crowds',
      'Part of the nationwide shop-small Pink Friday movement',
      'Pairs with D.E.A.R. Hunting Day and Small Business Saturday',
    ],
  },
  {
    slug: 'small-business-saturday',
    edition: '2027',
    lastHeld: 'November 28, 2026',
    title: 'Small Business Saturday',
    date: '2027 dates not announced yet',
    dateSort: '2027-11-27', // placeholder for ordering only
    datesTba: true,
    startTime: '09:00',
    endTime: '17:00',
    recurring: true,
    recurringNote: 'Annual — the Saturday after Thanksgiving',
    recurrencePattern: 'annual',
    venue: 'Downtown Waconia',
    address: 'Downtown Waconia, MN 55387',
    description: 'Shop small in downtown Waconia the Saturday after Thanksgiving — specials and promotions at independent local businesses.',
    longDescription: "The Saturday after Thanksgiving, downtown Waconia joins the national Small Business Saturday movement with specials, promotions, and holiday cheer at its independent shops, boutiques, and restaurants. Coming the day after the Tree Lighting in the Park, it turns Thanksgiving weekend into a full downtown holiday kickoff: browse the boutiques, grab lunch or coffee on Main Street, and knock out holiday gifts while keeping your dollars in town. Pair it with Pink Friday (the shop-small Friday one week before Black Friday) and D.E.A.R. Hunting Day earlier in the month and you can finish your whole list without leaving Waconia.",
    image: '/images/event-acoustic-sessions.webp',
    category: 'Community',
    free: true,
    website: 'https://destinationwaconia.org/',
    highlights: [
      'Specials at independent downtown businesses',
      'The Saturday after Thanksgiving — day after the Tree Lighting',
      'Holiday shopping, dining, and coffee all within a walkable downtown',
      'Part of the national shop-small movement',
    ],
  },
  {
    slug: 'waconia-christkindlsmarkt',
    edition: '2027',
    title: 'Waconia Christkindlsmarkt',
    date: '2027 dates not announced yet',
    dateSort: '2027-12-03', // placeholder for ordering only
    endDateSort: '2027-12-12',
    recurring: true,
    recurringNote: 'Annual — typically the first two weekends of December',
    datesTba: true,
    venue: 'City Square Park',
    address: '104 E Main St, Waconia, MN 55387',
    description: 'A free German-style open-air Christmas market in City Square Park — Glühwein, live reindeer, a lantern parade, Krampus, and the Christkind.',
    longDescription: "The Christkindlsmarkt is a German-style open-air Christmas market that transformed City Square Park into a holiday village for the first time in 2025, after 19 years in Excelsior. Wooden vendor stalls sell handmade gifts and old-world food and drink — including mugs of warm Glühwein — while the entertainment lineup runs from live music, storytelling, and a magic show to visits with the Christkind, Saint Nicholas, and the mischievous Krampus. Kids can meet live reindeer, and the St. Martin's children's lantern parade lights up Saturday evenings. Admission is free. The market typically runs Friday through Sunday across the first two weekends of December; in 2025 that was December 5 to 7 and 12 to 14. The organizer has not posted 2027 dates yet, and we could not confirm the 2026 dates from the organizer either: as of December 2, 2026 its Chamber listing still showed the 2025 market. christmasinwaconia.com, the festival's old website, now belongs to an unrelated site. Call the organizer at (952) 292-8898 before you go.",
    image: '/images/event-harvest-festival.webp',
    category: 'Holiday',
    free: true,
    website: 'https://waconia.destinationwaconia.org/list/member/waconia-christkindlsmarkt-inc-1937',
    highlights: [
      'German-style open-air market with wooden vendor stalls',
      'Warm Glühwein, old-world food, and handmade gifts',
      'Live reindeer, Christkind, Saint Nicholas, and Krampus visits',
      "St. Martin's children's lantern parade on Saturdays",
      'Free admission — typically the first two weekends of December',
    ],
  },
];

export function getEventBySlug(slug: string): Event | undefined {
  return events.find(e => e.slug === slug);
}

/** Display name with the edition year, e.g. 'Nickle Dickle Day 2027'. The URL stays year-free so it keeps its rankings from one year to the next. */
export function eventHeading(e: Event): string {
  return `${e.title} ${e.edition}`;
}

/** The date line for cards: the edition's own date (or that it isn't announced yet); weekly events show their schedule. */
export function eventDateLine(e: Event): string {
  return e.recurrencePattern === 'weekly' && !e.datesTba ? (e.recurringNote ?? e.date) : e.date;
}

/**
 * Events still to come (or still running) first, soonest at the top. Annual
 * events that have already happened this year follow, so the page keeps them
 * as "returns next year" entries without opening on last spring's calendar.
 */
export function getUpcomingEvents(): Event[] {
  const today = new Date().toISOString().split('T')[0];
  const over = (e: Event) => (e.endDateSort ?? e.dateSort) < today;
  return [...events]
    .filter(e => e.recurring || !over(e))
    .sort((a, b) => Number(over(a)) - Number(over(b)) || a.dateSort.localeCompare(b.dateSort));
}

/**
 * Build an ISO 8601 datetime string in Central Time for Schema.org.
 * Uses -05:00 (CST) — close enough for SEO; Google parses both CST/CDT.
 */
export function toIsoDateTime(date: string, time?: string): string {
  return `${date}T${time ?? "00:00"}:00-05:00`;
}
