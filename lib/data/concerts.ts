import { EXTERNAL } from "@/lib/config";
import { VENUES } from "./venues";
import { seatViewForConcert } from "./seatview";
import type { Concert, PriceTier, VenueKey } from "./types";

/**
 * Single-ticket prices by venue, per ticket with fees included. They are the
 * same at all six 2027 concerts. Read from each ticket site in December 2026:
 * Thousand Oaks from the Ticketmaster event pages (Dec 27), Camarillo from the
 * Salesforce ticket site (Dec 28). Check them again whenever the Ticket Office
 * changes a price, and update PRICES_AS_OF with them.
 */
export const VENUE_PRICES: Record<VenueKey, PriceTier[]> = {
  to: [
    { tier: "Founders Circle & Boxes", price: "$175.85", amount: 175.85 },
    { tier: "Orchestra", price: "$87.45 to $147.05", amount: 87.45 },
    { tier: "Mezzanine", price: "$87.45 to $124.45", amount: 87.45 },
    { tier: "Balcony", price: "$56.60 to $72", amount: 56.6 },
  ],
  cam: [
    { tier: "Orchestra Premium", price: "$159", amount: 159 },
    { tier: "Orchestra", price: "$87", amount: 87 },
    { tier: "Mezzanine Premium", price: "$109", amount: 109 },
    { tier: "Mezzanine", price: "$79", amount: 79 },
    { tier: "Front rows (A to C)", price: "$51", amount: 51 },
    { tier: "Balcony", price: "$47", amount: 47 },
  ],
};

/** When VENUE_PRICES was last read from the ticket sites. */
export const PRICES_AS_OF = "December 2026";

/**
 * A "from" price in whole dollars: $56.60 reads "$57". The exact prices stay
 * in the section list (VENUE_PRICES).
 */
function dollars(amount: number): string {
  return `$${Math.round(amount)}`;
}

/** The lowest price at a venue as a whole-dollar label, e.g. "$47". */
export function venueFromPrice(key: VenueKey): string {
  return dollars(Math.min(...VENUE_PRICES[key].map((t) => t.amount)));
}

/** The lowest price across a concert's venues, in whole dollars, e.g. "$47". */
export function concertFromPrice(concert: Concert): string {
  return dollars(
    Math.min(...concert.venueKeys.flatMap((k) => VENUE_PRICES[k].map((t) => t.amount))),
  );
}

/**
 * The REAL 2026 Masterpiece Series — six concerts (§8a).
 *
 * Pattern (from the confirmed Beethoven & Copland dates): Saturday 7 PM in
 * Thousand Oaks, Sunday 3 PM in Camarillo. Timezone offsets follow US Pacific
 * DST (PST −08:00; PDT −07:00 between Mar 8 and Nov 1, 2026).
 *
 * Concerts 1–3 take their conductor, guests and works from NWS's 2026 season
 * page and the press releases in /assets/press. The January soloist is left
 * out: the December 2025 release names Harmony Zhu and the January 2026 one
 * Janice Carissa. All photography is placeholder (§Assets) — swap for real imagery.
 */
/** A concert's poster is derived from its slug unless it names one, e.g. a
 *  shared "artwork to come" card (poster-tba-2027.jpg) before official art arrives. */
type SeasonEntry = Omit<Concert, "poster"> & { poster?: string };

const SEASON: SeasonEntry[] = [
  {
    slug: "rachmaninoff-gershwin",
    title: "Rachmaninoff & Gershwin",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2026,
    image: "/assets/photos/photo-c-rach.jpg",
    dateLabel: "Jan 24 & 25, 2026",
    railDate: { month: "JAN", day: "24", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2026-01-24T19:00:00-08:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2026-01-25T15:00:00-08:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    program: "Rachmaninoff: Piano Concerto No. 2 · Gershwin: Suite from Porgy and Bess",
    programList: [
      "Key / Smith: The Star-Spangled Banner",
      "Sousa: The Stars and Stripes Forever",
      "Gershwin: Suite from Porgy and Bess (“Catfish Row”)",
      "Rachmaninoff: Piano Concerto No. 2 in C Minor, Op. 18",
    ],
    blurb:
      "The lush romanticism of Rachmaninoff meets the jazz-inflected American sound of Gershwin to open the new year.",
  },
  {
    slug: "mozart-american-voices",
    title: "Mozart and American Voices",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2026,
    image: "/assets/photos/photo-c-vienna.jpg",
    dateLabel: "Mar 7 & 8, 2026",
    railDate: { month: "MAR", day: "7", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2026-03-07T19:00:00-08:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2026-03-08T15:00:00-07:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    guests: "Angels Vocal Art · New West Symphony Chorus",
    program: "Mozart: The Marriage of Figaro · American opera and musical theater",
    programList: [
      "Mozart: Scenes and arias from The Marriage of Figaro",
      "Bernstein: Selections from Candide",
      "Gershwin: Selections from Porgy and Bess",
      "Works by Sondheim, Glass, Barber, and more",
    ],
    blurb:
      "Mozart's clarity and grace share the stage with bold American voices in a program that bridges centuries.",
  },
  {
    slug: "bernstein-brahms-blues",
    title: "Bernstein, Brahms & Blues",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2026,
    image: "/assets/photos/photo-c-family.jpg",
    dateLabel: "Apr 11 & 12, 2026",
    railDate: { month: "APR", day: "11", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2026-04-11T19:00:00-07:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2026-04-12T15:00:00-07:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    guests: "Tai Murray, violin",
    program: "Bernstein: West Side Story Suite · Brahms: Symphony No. 1",
    programList: [
      "Bernstein: West Side Story Suite for Violin and Orchestra",
      "Handy: Saint Louis Blues",
      "Ravel, arr. Miloradovic: Blues for string orchestra",
      "Brahms: Symphony No. 1, Op. 68",
    ],
    blurb:
      "The symphonic swagger of Bernstein, the depth of Brahms, and the soul of the blues in one electric night.",
  },
  {
    slug: "beethoven-copland",
    // Real per-venue ticketing (Ticketmaster / Salesforce; _gl tokens stripped).
    ticketUrls: {
      to: "https://www.ticketmaster.com/new-west-symphony-beethoven-copland-thousand-oaks-california-10-03-2026/event/0B00635AD1933956",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB000002hyNx2AI",
    },
    title: "Beethoven & Copland",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2026,
    image: "/assets/photos/photo-c-beethoven.jpg",
    dateLabel: "Oct 3 & 4, 2026",
    railDate: { month: "OCT", day: "3", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2026-10-03T19:00:00-07:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2026-10-04T15:00:00-07:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Francesco Lecce-Chong, conductor",
    guests: "Pacific Festival Ballet · Los Robles Children's Choir",
    program: "Copland: Appalachian Spring · Beethoven: Symphony No. 7",
    programList: [
      "Copland: Appalachian Spring",
      "Beethoven: Symphony No. 7",
    ],
    blurb:
      "American optimism meets Beethoven's most dance-driven symphony in a season-opening celebration of the nation's 250th.",
  },
  {
    slug: "symphony-goes-to-cirque",
    // Real per-venue ticketing (Ticketmaster / Salesforce; _gl tokens stripped).
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B00635AD196395D",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB000002hypN2AQ",
    },
    title: "Symphony Goes to Cirque",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2026,
    image: "/assets/photos/photo-c-cirque.jpg",
    dateLabel: "Nov 7 & 8, 2026",
    railDate: { month: "NOV", day: "7", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2026-11-07T19:00:00-08:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2026-11-08T15:00:00-08:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    guests: "Troupe Vertigo, aerial cirque",
    program: "Saint-Saëns, Khachaturian & cinematic favorites",
    programList: [
      "Saint-Saëns: orchestral favorites",
      "Khachaturian: Sabre Dance and more",
      "Cinematic favorites with aerial cirque",
    ],
    blurb:
      "Aerialists soar above the orchestra in a gravity-defying spectacle the whole family will remember.",
  },
  {
    slug: "too-hot-to-handel",
    // Real per-venue ticketing (Ticketmaster / Salesforce; _gl tokens stripped).
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B00635AD1983961",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB000002iVYP2A2",
    },
    title: "Too Hot to Handel",
    series: "Masterpiece Series",
    tag: "Holiday",
    season: 2026,
    image: "/assets/photos/photo-c-handel.jpg",
    dateLabel: "Dec 5 & 6, 2026",
    railDate: { month: "DEC", day: "5", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2026-12-05T19:00:00-08:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2026-12-06T15:00:00-08:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    guests:
      "NWS Chorus (Dr. Wyant Morton) · Alfreda Burke, soprano · Rodrick Dixon, tenor",
    program: "The jazz-gospel reinvention of Handel's Messiah",
    programList: [
      "Handel / Hayes: Too Hot to Handel (The Jazz-Gospel Messiah)",
    ],
    blurb:
      "Handel's Messiah reworked as jazz and gospel, with the New West Symphony Chorus, soprano Alfreda Burke, and tenor Rodrick Dixon.",
  },

  /**
   * The 2027 Masterpiece Series, from NWS's renewal programming sheet
   * ("2027 Programming for renewal.docx", July 2026): six Saturday evenings
   * 7 PM at BAPAC (Thousand Oaks) + six Sunday afternoons 3 PM at RCPAC
   * (Camarillo). "All programming, guest artists and dates subject to change."
   *
   * Offsets follow US Pacific DST in 2027 (starts Mar 14, ends Nov 7) — the
   * November weekend straddles the change: Sat is PDT, Sun is PST.
   *
   * Single tickets went on sale in December 2026: each ticketUrls pair is from
   * newwestsymphony.org/2027-masterpiece-series (read 2026-12-26). Each concert has
   * its official 2027 poster at poster-<slug>.jpg. The renewal sheet lists the
   * Tchaikovsky Violin Concerto as "Op. 64" — that opus is the Fifth Symphony's
   * and the concerto is Op. 35, so the opus is omitted here rather than
   * reproducing the typo.
   *
   * Titles and works follow that page as read on 2026-12-28. The slugs (and so
   * the page addresses and poster files) keep their earlier names, so three
   * slugs differ from their titles: star-wars, beethoven-in-havana, winter-wonderland.
   */
  {
    slug: "best-of-tchaikovsky",
    title: "Best of Tchaikovsky",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2027,
    image: "/assets/photos/orchestra-performance.jpg",
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B006582A802257D",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB000003zmSb2AI",
    },
    dateLabel: "Jan 30 & 31, 2027",
    railDate: { month: "JAN", day: "30", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2027-01-30T19:00:00-08:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2027-01-31T15:00:00-08:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    program:
      "Musical favorites of Tchaikovsky: 1812 Overture, The Nutcracker, Swan Lake & more",
    programList: [
      "Tchaikovsky: 1812 Overture",
      "Tchaikovsky: Music from The Nutcracker & Swan Lake",
      "Tchaikovsky: Violin Concerto in D Major (Allegro vivacissimo)",
      "Tchaikovsky: Souvenir de Florence (Allegro moderato)",
      "Tchaikovsky: Symphony No. 5 in E Minor, Op. 64 (Finale)",
    ],
    blurb:
      "Three ballets, five concertos, seven symphonies, ten operas. It's hard to pick a favorite. Michael Christie leads a grand tour through the popular works of one of music's most revered and prolific composers.",
  },
  {
    slug: "chopin-second",
    title: "Chopin Second",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2027,
    image: "/assets/photos/orchestra-performance.jpg",
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B006582A8062585",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB0000040Pov2AE",
    },
    dateLabel: "Mar 6 & 7, 2027",
    railDate: { month: "MAR", day: "6", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2027-03-06T19:00:00-08:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2027-03-07T15:00:00-08:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    guests: "Andrew von Oeyen, piano",
    program: "Chopin: Piano Concerto No. 2, with music by Bacewicz, Lutosławski & Beethoven",
    programList: [
      "Chopin: Piano Concerto No. 2 in F Minor, Op. 21",
      "Bacewicz: Concerto for String Orchestra",
      "Lutosławski: Six Children's Songs",
      "Beethoven: Symphony No. 2 in D Major, Op. 36 (third movement)",
    ],
    blurb:
      "Chopin's poetic Second Piano Concerto meets the early Beethoven symphony that spoke to his classical instincts, with internationally renowned, Malibu-based virtuoso Andrew von Oeyen at the piano and Polish masterworks in between.",
  },
  {
    slug: "rossini-meets-beethoven",
    title: "Rossini Meets Beethoven",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2027,
    image: "/assets/photos/orchestra-performance.jpg",
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B006582A8082587",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB0000040bzl2AA",
    },
    dateLabel: "Apr 10 & 11, 2027",
    railDate: { month: "APR", day: "10", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2027-04-10T19:00:00-07:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2027-04-11T15:00:00-07:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    program: "Rossini: The Barber of Seville & William Tell · Beethoven: Symphony No. 5",
    programList: [
      "Rossini: Overture to The Barber of Seville",
      "Rossini: Scenes from The Barber of Seville",
      "Rossini: Overture to William Tell",
      "Beethoven: Symphony No. 5",
    ],
    blurb:
      "Two musical titans who admired each other from very different lives: one feted in grand palaces, the other working away in a leaking attic. Rossini's pinnacle overtures beside Beethoven's Fifth Symphony.",
  },
  {
    slug: "star-wars",
    title: "Music from Star Wars",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2027,
    image: "/assets/photos/orchestra-performance.jpg",
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B006582A80A258A",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB0000040cCf2AI",
    },
    dateLabel: "Oct 9 & 10, 2027",
    railDate: { month: "OCT", day: "9", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2027-10-09T19:00:00-07:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2027-10-10T15:00:00-07:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    program: "John Williams' music from all nine episodes of the Skywalker saga",
    programList: [
      "Williams: Music from The Phantom Menace, Attack of the Clones, Revenge of the Sith, A New Hope, The Empire Strikes Back, Return of the Jedi, The Force Awakens, The Last Jedi, and The Rise of Skywalker",
    ],
    blurb:
      "It's hard to believe Star Wars premiered 50 years ago in 1977. Relive all nine episodes of the Skywalker saga in two hours of John Williams' Academy Award, BAFTA, Golden Globe, Grammy, and Saturn award-winning scores.",
  },
  {
    slug: "beethoven-in-havana",
    title: "Beethoven Seventh",
    series: "Masterpiece Series",
    tag: "Masterpiece",
    season: 2027,
    image: "/assets/photos/orchestra-performance.jpg",
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B006582A80C258C",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB0000040cSn2AI",
    },
    dateLabel: "Nov 6 & 7, 2027",
    railDate: { month: "NOV", day: "6", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      // DST ends 2am Sun Nov 7 2027: Saturday is PDT, Sunday afternoon is PST.
      { startDate: "2027-11-06T19:00:00-07:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2027-11-07T15:00:00-08:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    guests: "Joachim Horsley, piano",
    program: "Horsley: Beethoven in Havana · Beethoven: Symphony No. 7",
    programList: [
      "Key / Smith: The Star-Spangled Banner",
      "Wendel: Armed Forces March",
      "Horsley: Beethoven in Havana",
      "Beethoven: Symphony No. 7 in A Major, Op. 92",
    ],
    blurb:
      "Beethoven's joyful Seventh Symphony and a tribute to American military veterans, with Latin Grammy-nominated composer-pianist Joachim Horsley bringing Classical and Afro-Caribbean cultures together with utter delight.",
  },
  {
    slug: "winter-wonderland",
    title: "Winter Spectacular",
    series: "Masterpiece Series",
    tag: "Holiday",
    season: 2027,
    image: "/assets/photos/orchestra-performance.jpg",
    ticketUrls: {
      to: "https://www.ticketmaster.com/event/0B006582A80F2593",
      cam: "https://newwestsymphony.my.salesforce-sites.com/ticket/#/instances/a0FPB0000040grN2AQ",
    },
    dateLabel: "Dec 4 & 5, 2027",
    railDate: { month: "DEC", day: "4", weekday: "Sat" },
    timeLabel: "Sat 7 PM · Sun 3 PM",
    performances: [
      { startDate: "2027-12-04T19:00:00-08:00", venueKey: "to", timeLabel: "Sat 7 PM" },
      { startDate: "2027-12-05T15:00:00-08:00", venueKey: "cam", timeLabel: "Sun 3 PM" },
    ],
    venueKeys: ["to", "cam"],
    venuesLabel: "Thousand Oaks · Camarillo",
    conductor: "Michael Christie, conductor",
    guests: "New West Symphony Chorus · Los Robles Children's Choir",
    program: "Symphonic favorites meet holiday spirit",
    programList: [
      "Winter-inspired symphonic favorites and holiday classics",
      "Featuring the New West Symphony Chorus and Los Robles Children's Choir",
    ],
    blurb:
      "An annual New West Symphony holiday favorite: winter-inspired symphonic favorites meet holiday spirit in a program to launch the season, featuring the New West Symphony Chorus and Los Robles Children's Choir.",
  },
];

/** Each concert's official square poster lives at /assets/concerts/poster-<slug>.jpg. */
export const CONCERTS: Concert[] = SEASON.map((c) => ({
  ...c,
  poster: c.poster ?? `/assets/concerts/poster-${c.slug}.jpg`,
}));

/** Season years present in the data, soonest first (2026, 2027, …). */
export const SEASON_YEARS: number[] = [...new Set(CONCERTS.map((c) => c.season))].sort(
  (a, b) => a - b,
);

export const getConcert = (slug: string): Concert | undefined =>
  CONCERTS.find((c) => c.slug === slug);

export const concertSlugs = (): string[] => CONCERTS.map((c) => c.slug);

/** Where a venue's tickets are sold when a concert has no explicit link yet. */
const VENUE_TICKET_FALLBACK: Record<VenueKey, string> = {
  to: EXTERNAL.ticketsThousandOaks,
  cam: EXTERNAL.ticketsCamarillo,
};

const MONTHS_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * "2026-01-24T19:00:00-08:00" → "Jan 24". The UTC offset is already baked into
 * the string, so the date part is the local one — slice it rather than building
 * a Date, which would re-interpret the instant in the runtime's timezone.
 */
export function localDateLabel(iso: string): string {
  const [, month, day] = iso.slice(0, 10).split("-");
  return `${MONTHS_SHORT[Number(month) - 1]} ${Number(day)}`;
}

export interface TicketLink {
  venueKey: VenueKey;
  /** "Thousand Oaks" | "Camarillo" */
  city: string;
  /** When that venue's performance is, e.g. "Jan 24 · Sat 7 PM". */
  when?: string;
  /** Where Buy leads: the hall's 3D seat view on this concert when it knows
   *  the concert, otherwise the ticket site. */
  href: string;
  /** The ticket site itself (Ticketmaster or the Camarillo ticket site). */
  ticketHref: string;
  /** True when href is the seat view, so a direct ticket link is worth offering. */
  viaSeatView: boolean;
}

/**
 * The buy links for a concert — one per venue, in the concert's venue order.
 * The two halls sell through separate ticketing pages, so a concert playing
 * both offers two buys; a single-venue concert yields one. Buy opens the
 * hall's 3D seat view first (choose a seat, see the stage, then on to the
 * ticket site); ticketHref is the ticket site itself.
 */
export function ticketLinks(concert: Concert): TicketLink[] {
  return concert.venueKeys.map((key) => {
    const perf = concert.performances.find((p) => p.venueKey === key);
    const ticketHref = concert.ticketUrls?.[key] ?? VENUE_TICKET_FALLBACK[key];
    const seatView = seatViewForConcert(key, concert);
    return {
      venueKey: key,
      city: VENUES[key].city,
      when: perf ? `${localDateLabel(perf.startDate)} · ${perf.timeLabel}` : undefined,
      href: seatView ?? ticketHref,
      ticketHref,
      viaSeatView: seatView !== undefined,
    };
  });
}

/** Final performance datetime of a concert (its last show). */
function concertEnd(c: Concert): number {
  return new Date(c.performances[c.performances.length - 1].startDate).getTime();
}
function concertStart(c: Concert): number {
  return new Date(c.performances[0].startDate).getTime();
}

/**
 * Split the season into upcoming vs. past relative to `now` (defaults to the
 * render-time date). A concert counts as "past" only after its final show.
 * Upcoming is sorted soonest-first; past is sorted most-recent-first.
 */
export function splitSeason(now: Date = new Date()): {
  upcoming: Concert[];
  past: Concert[];
} {
  const t = now.getTime();
  const upcoming = CONCERTS.filter((c) => concertEnd(c) >= t).sort(
    (a, b) => concertStart(a) - concertStart(b),
  );
  const past = CONCERTS.filter((c) => concertEnd(c) < t).sort(
    (a, b) => concertStart(b) - concertStart(a),
  );
  return { upcoming, past };
}

/** Next upcoming concerts (for the home season strip). */
export function upcomingConcerts(now: Date = new Date()): Concert[] {
  return splitSeason(now).upcoming;
}

/** How long a concert stays "tonight's program" after its final show begins. */
const PROGRAM_GRACE_MS = 6 * 60 * 60 * 1000;

/** The concert the permanent /program link should open right now. */
export function currentProgramConcert(now: Date = new Date()): Concert | undefined {
  const t = now.getTime();
  return [...CONCERTS]
    .sort((a, b) => concertStart(a) - concertStart(b))
    .find((c) => concertEnd(c) + PROGRAM_GRACE_MS >= t);
}

/** True once a concert's final performance has passed. */
export function isConcertPast(c: Concert, now: Date = new Date()): boolean {
  return concertEnd(c) < now.getTime();
}
