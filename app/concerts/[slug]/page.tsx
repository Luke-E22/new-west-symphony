import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/brand/SectionHeading";
import EventCard from "@/components/brand/EventCard";
import Badge from "@/components/core/Badge";
import Button from "@/components/core/Button";
import Card from "@/components/core/Card";
import JsonLd from "@/components/JsonLd";
import AddToCalendar from "@/components/sections/AddToCalendar";
import { upcomingConcertEntries } from "@/lib/calendar";
import { buildMetadata } from "@/lib/seo/metadata";
import { concertJsonLd } from "@/lib/seo/jsonld";
import {
  CONCERTS,
  PRICES_AS_OF,
  VENUES,
  VENUE_PRICES,
  concertFromPrice,
  eventBeforeConcert,
  eventDateLabel,
  getConcert,
  isConcertPast,
  ticketLinks,
  venueFromPrice,
} from "@/lib/data";
import { hasProgramDocs } from "@/lib/data/programs";
import { MEMBERSHIP_PURCHASE_URL } from "@/lib/config";

/**
 * ISR: this page is prerendered, so the upcoming/past split (computed from the
 * date at render time) would otherwise stay frozen at the last deploy. Regenerate
 * at most hourly so the buy buttons give way to “Past concert” within an hour of the final performance
 * without a redeploy; between regenerations it is served from cache as before.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return CONCERTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concert = getConcert(slug);
  if (!concert) return { title: "Concert not found" };
  return buildMetadata({
    title: concert.seoTitle ?? concert.title,
    description:
      concert.seoDescription ?? `${concert.blurb} ${concert.dateLabel}, ${concert.venuesLabel}.`,
    path: `/concerts/${concert.slug}`,
    // ogImage: null → use the per-concert opengraph-image.tsx + twitter-image.tsx
    // (branded 1200×630 cards) instead of the site default.
    ogImage: null,
  });
}

export default async function ConcertDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const concert = getConcert(slug);
  if (!concert) notFound();

  // "More this season" means this concert's season — otherwise a 2027 page
  // would recommend 2026 concerts that have already happened.
  const more = CONCERTS.filter(
    (c) => c.slug !== concert.slug && c.season === concert.season,
  ).slice(0, 3);
  const fromPrice = concertFromPrice(concert);
  // One buy per venue: Thousand Oaks and Camarillo ticket separately.
  const buys = ticketLinks(concert);
  const isPast = isConcertPast(concert);
  const calendarEntries = upcomingConcertEntries(concert);
  const eventBefore = eventBeforeConcert(concert.slug);
  // Upcoming concerts always have artists and a works list worth opening; a
  // past one only earns the link if its program or notes were posted.
  const showProgram = !isPast || hasProgramDocs(concert.slug);
  // On sale: the ticket panel leads with the theatres and rises into the hero.
  const onSale = !isPast && !concert.ticketsComingSoon;

  const poster = (
    <div className="ticket-panel__poster">
      <Image
        src={concert.poster}
        alt={`${concert.title}, New West Symphony concert poster`}
        fill
        sizes="380px"
        style={{ objectFit: "cover" }}
      />
    </div>
  );

  return (
    <>
      <JsonLd data={concertJsonLd(concert)} />

      {/* Hero */}
      <section className={onSale ? "hero hero--sm hero--tickets" : "hero hero--sm"}>
        <div className="hero__media">
          <Image
            src="/assets/photos/orchestra-performance.jpg"
            alt="The New West Symphony in performance"
            fill
            preload
            quality={55}
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 35%" }}
          />
        </div>
        <div className="hero__scrim" />
        <div className="container hero__inner">
          <div className="hero__content">
            <Badge tone={isPast ? "navy" : "gold"} solid>
              {isPast ? "Past concert" : concert.series}
            </Badge>
            <h1 className="hero__title hero__title--md" style={{ marginTop: "var(--space-4)" }}>
              {concert.title}
            </h1>
            <p className="hero__lead">{concert.program}</p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="section">
        <div className="container detail-body">
          {/* Left */}
          <div>
            <div className="info-grid">
              <div className="info-cell">
                <div className="info-cell__label">When</div>
                <div className="info-cell__value">
                  {concert.dateLabel}
                  <br />
                  {concert.timeLabel}
                </div>
              </div>
              <div className="info-cell">
                <div className="info-cell__label">Where</div>
                <div className="info-cell__value">
                  {concert.venueKeys.map((k) => (
                    <span key={k} style={{ display: "block" }}>
                      {VENUES[k].city}
                    </span>
                  ))}
                </div>
              </div>
              <div className="info-cell">
                <div className="info-cell__label">On the podium</div>
                <div className="info-cell__value">{concert.conductor}</div>
              </div>
            </div>

            {calendarEntries.length > 0 && (
              <div className="save-date">
                <div className="minilabel">Add to your calendar</div>
                {calendarEntries.map((entry) => (
                  <AddToCalendar key={entry.id} entry={entry} />
                ))}
              </div>
            )}

            {/* Buy opens the hall's 3D seat view first (lib/data/seatview.ts).
                This says so, and keeps a direct way to the ticket site. Here,
                not in the ticket panel, because the panel is hidden on phones. */}
            {onSale && buys.some((buy) => buy.viaSeatView) && (
              <div className="concert-extra seat-view-promo">
                <div>
                  <div className="minilabel">How buying works</div>
                  <p className="concert-extra__title">Choose your seat in 3D first</p>
                  <p className="muted">
                    Buy Tickets opens a model of the hall. Pick a seat, see the stage from it,
                    then finish on the ticket site.
                  </p>
                </div>
                <p className="seat-view-promo__skip">
                  Skip to the ticket site:{" "}
                  {buys.map((buy, i) => (
                    <span key={buy.venueKey}>
                      {i > 0 && " · "}
                      <a
                        href={buy.ticketHref}
                        className="quiet-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {buys.length > 1 ? buy.city : "buy directly"}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            )}

            <SectionHeading eyebrow="The Program" title="What to expect" />
            <p className="lead mt-6">{concert.blurb}</p>
            {concert.tbc && (
              <p className="footnote mt-4">
                Conductor, guest artists, and full program for this concert are still
                to be confirmed.
              </p>
            )}
            <ul className="program-list">
              {concert.programList.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {concert.guests && (
              <p className="lead">
                <strong>Guests:</strong> {concert.guests}
              </p>
            )}
            <div className="insight-note">
              <strong>Hear &amp; Now Live:</strong> a free 30-minute talk for ticket holders, one
              hour before each performance. <strong>Intermission Insights:</strong>{" "}
              Michael Christie&rsquo;s relaxed 10-minute Q&amp;A with the artists at each concert.
            </div>

            {eventBefore && (
              <div className="concert-extra">
                <div>
                  <div className="minilabel">Make it an evening</div>
                  <p className="concert-extra__title">{eventBefore.title}</p>
                  <p className="muted">
                    {eventDateLabel(eventBefore)}
                    {eventBefore.timeLabel && ` · ${eventBefore.timeLabel}`} ·{" "}
                    {eventBefore.venue.name}
                  </p>
                </div>
                <Button href={`/events/${eventBefore.slug}`} variant="ghost">
                  Event Details
                </Button>
              </div>
            )}

            {showProgram && (
              <div className="concert-extra">
                <div>
                  <div className="minilabel">Concert night</div>
                  <p className="muted">
                    The digital program, program notes, and artist bios, ready on your phone.
                  </p>
                </div>
                <Button href={`/concerts/${concert.slug}/program`} variant="ghost">
                  Program &amp; Artists
                </Button>
              </div>
            )}

            <div className="getting-there">
              <div>
                <div className="minilabel">Getting there</div>
                <p className="muted">
                  Parking is $16 per vehicle in the Thousand Oaks structure and free
                  on-campus in Camarillo. Doors open 60 minutes ahead.
                </p>
              </div>
              <div>
                <div className="minilabel">Bring the family</div>
                <p className="muted">
                  Students $20 with ID and a $120 Family 4-Pack make a first concert easy.
                </p>
              </div>
            </div>
          </div>

          {/* Right — sticky ticket panel (desktop). A div, not <aside>: a
              complementary landmark must be top-level, not nested in <main>. */}
          <div
            className={
              onSale
                ? "ticket-panel ticket-panel--raised detail-ticket-desktop"
                : "ticket-panel detail-ticket-desktop"
            }
          >
            <Card accent padding="var(--space-6)">
              {!onSale && poster}
              {isPast ? (
                <>
                  <h2 style={{ font: "var(--type-h2)", color: "var(--text-strong)", margin: 0 }}>
                    This concert has passed
                  </h2>
                  <p className="footnote mt-4">
                    Browse the season for upcoming dates.
                  </p>
                  <Button href="/concerts" variant="ghost" size="lg" fullWidth>
                    See upcoming concerts
                  </Button>
                </>
              ) : concert.ticketsComingSoon ? (
                <>
                  <div className="info-cell__label">Save the date</div>
                  <h2 style={{ font: "var(--type-h2)", color: "var(--text-strong)", margin: "var(--space-2) 0 0" }}>
                    Tickets coming soon
                  </h2>
                  <p className="footnote mt-4">
                    Single tickets for this concert aren&rsquo;t on sale yet. Join the
                    e-news below for on-sale dates, or get the whole season with a
                    subscription or membership.
                  </p>
                  <div className="buy-options mt-4">
                    <Button
                      href="/subscriptions"
                      variant="ghost"
                      size="lg"
                      fullWidth
                      track="subscribe_click"
                      trackParams={{ location: "concert-coming-soon", concert: concert.slug }}
                    >
                      Explore Subscriptions
                    </Button>
                    <Button href="/membership" variant="ghost" size="lg" fullWidth>
                      Explore Membership
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="info-cell__label">Tickets from {fromPrice}</div>
                  <h2 style={{ font: "var(--type-h2)", color: "var(--text-strong)", margin: "var(--space-2) 0 0" }}>
                    {buys.length > 1 ? "Choose your theatre" : "Choose your seats"}
                  </h2>
                  <div className="buy-options mt-4">
                    {buys.map((buy) => (
                      <div className="buy-option" key={buy.venueKey}>
                        <Button
                          href={buy.href}
                          variant="gold"
                          size="lg"
                          fullWidth
                          track="buy_tickets_click"
                          trackParams={{
                            location: "concert-detail",
                            concert: concert.slug,
                            venue: buy.venueKey,
                          }}
                        >
                          {buys.length > 1 ? `Buy for ${buy.city}` : "Buy Tickets"}
                        </Button>
                        <p className="buy-option__when">
                          {buy.when && `${buy.when} · `}from {venueFromPrice(buy.venueKey)}
                        </p>
                      </div>
                    ))}
                  </div>
                  {poster}
                  {/* Real per-venue prices (lib/data/concerts.ts, VENUE_PRICES),
                      folded away so the two buy buttons stay the first thing seen. */}
                  <details className="price-details">
                    <summary>Prices by section</summary>
                    {buys.map((buy) => (
                      <div key={buy.venueKey}>
                        {buys.length > 1 && <div className="minilabel">{buy.city}</div>}
                        <ul className="price-list">
                          {VENUE_PRICES[buy.venueKey].map((t) => (
                            <li key={t.tier}>
                              <span>{t.tier}</span>
                              <span className="price">{t.price}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </details>
                  <p className="footnote">
                    Per ticket, fees included, as of {PRICES_AS_OF}. The ticket page
                    shows the final price.
                  </p>
                  <p className="footnote mt-4" style={{ textAlign: "center" }}>
                    <a href={MEMBERSHIP_PURCHASE_URL} className="quiet-link">
                      Members save up to 15%. Join today.
                    </a>
                  </p>
                </>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* More this season */}
      <section className="section band-cream">
        <div className="container">
          <SectionHeading eyebrow="Keep listening" title="More this season" />
          <div className="grid grid-3 mt-6">
            {more.map((c) => (
              <EventCard
                key={c.slug}
                series={c.tag}
                title={c.title}
                composers={c.program}
                date={c.railDate}
                time={c.dateLabel}
                venue={c.venuesLabel}
                href={`/concerts/${c.slug}`}
                ctaLabel={
                  isConcertPast(c)
                    ? "Concert details"
                    : c.ticketsComingSoon
                      ? "Tickets coming soon"
                      : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile sticky Buy bar (upcoming only). The desktop ticket panel is
          hidden below 640px, so this bar is the only buy path on mobile — it
          has to carry every venue, not just the first. */}
      {!isPast &&
        (concert.ticketsComingSoon ? (
          <div className="buy-bar">
            <span className="buy-bar__price">
              Tickets coming soon
              <span className="buy-bar__hint"> · {concert.dateLabel}</span>
            </span>
          </div>
        ) : (
          <div className="buy-bar">
            {/* One theatre: one price line. Two: each theatre's own from-price
                sits over its button, since the two are priced differently. */}
            {buys.length === 1 && (
              <span className="buy-bar__price">Tickets from {fromPrice}</span>
            )}
            <div className="buy-bar__actions">
              {buys.map((buy) => (
                <div className="buy-bar__venue" key={buy.venueKey}>
                  {buys.length > 1 && (
                    <span className="buy-bar__price">
                      From {venueFromPrice(buy.venueKey)}
                    </span>
                  )}
                  <Button
                    href={buy.href}
                    variant="gold"
                    size="md"
                    fullWidth
                    aria-label={`Buy tickets for ${buy.city}${buy.when ? `, ${buy.when}` : ""}, from ${venueFromPrice(buy.venueKey)}`}
                    track="buy_tickets_click"
                    trackParams={{
                      location: "concert-sticky-bar",
                      concert: concert.slug,
                      venue: buy.venueKey,
                    }}
                  >
                    {buys.length > 1 ? buy.city : "Buy Tickets"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))}
    </>
  );
}
