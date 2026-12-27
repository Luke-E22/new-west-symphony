import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/core/Badge";
import Button from "@/components/core/Button";

interface EventCardProps {
  series?: string;
  title: string;
  composers?: string;
  date: { month: string; day: string; weekday: string };
  time?: string;
  venue?: string;
  /** Where the card goes: the concert or event page, or a partner's page. */
  href: string;
  /** Square concert poster. The card shows its top band, where the art sits. */
  poster?: string;
  ctaLabel?: string;
  soldOut?: boolean;
}

/**
 * The signature concert unit (§4): navy date rail, series Badge, serif title,
 * composers, venue, gold ticket CTA. Used in 3-up grids (home season strip,
 * "more this season").
 *
 * The title is the card's link and its ::after covers the whole card, so a click
 * anywhere opens the page while screen readers still hear one short link name.
 */
export default function EventCard({
  series,
  title,
  composers,
  date,
  time,
  venue,
  href,
  poster,
  ctaLabel = "Buy Tickets",
  soldOut = false,
}: EventCardProps) {
  return (
    <div className="event-card event-card--interactive">
      {poster && (
        <div className="event-card__media">
          {/* Decorative here: the title beside it already names the concert. */}
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px"
          />
        </div>
      )}
      <div className="event-card__row">
        <div className="event-card__rail" aria-hidden="true">
          <div className="event-card__month">{date.month}</div>
          <div className="event-card__day">{date.day}</div>
          <div className="event-card__weekday">{date.weekday}</div>
        </div>
        <div className="event-card__body">
          <div className="event-card__badges">
            {series && <Badge tone="gold">{series}</Badge>}
            {soldOut && (
              <Badge tone="navy" solid>
                Sold Out
              </Badge>
            )}
          </div>
          <h3 className="event-card__title">
            {href.startsWith("/") ? (
              <Link href={href} className="event-card__link">
                {title}
              </Link>
            ) : (
              <a
                href={href}
                className="event-card__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {title}
              </a>
            )}
          </h3>
          {composers && <div className="event-card__composers">{composers}</div>}
          {(time || venue) && (
            <div className="event-card__meta">
              {[time, venue].filter(Boolean).join(" · ")}
            </div>
          )}
          <div className="event-card__cta">
            <Button
              href={href}
              variant={soldOut ? "ghost" : "gold"}
              size="sm"
              disabled={soldOut}
            >
              {soldOut ? "Join Waitlist" : ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
