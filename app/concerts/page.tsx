import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/core/Button";
import ConcertTabs from "@/components/sections/ConcertTabs";
import VenueFilter from "@/components/sections/VenueFilter";
import { buildMetadata } from "@/lib/seo/metadata";
import { concertSlugs, splitSeason } from "@/lib/data";
import { hasProgramDocs } from "@/lib/data/programs";

/**
 * ISR: this page is prerendered, so the upcoming/past split (computed from the
 * date at render time) would otherwise stay frozen at the last deploy. Regenerate
 * at most hourly so a concert moves to “Past concerts” within an hour of its final performance
 * without a redeploy; between regenerations it is served from cache as before.
 */
export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Concerts",
  description:
    "Six Masterpiece concerts a season, performed live in Thousand Oaks and Camarillo. Browse what's coming up and choose your night.",
  path: "/concerts",
});

export default function ConcertsPage() {
  const { upcoming, past } = splitSeason();

  return (
    <>
      {/* 1 — Photo banner hero */}
      <section className="hero hero--banner">
        <div className="hero__media">
          <Image
            src="/assets/photos/christie-conducting.jpg"
            alt="The New West Symphony performing under Michael Christie"
            fill
            preload
            quality={55}
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="hero__scrim hero__scrim--bottom" />
        <div className="container hero__banner-title">
          <h1 className="hero__title hero__title--md">Concerts</h1>
          <p className="hero__lead">
            Six Masterpiece concerts a season, each played twice: Saturday night in
            Thousand Oaks and Sunday afternoon in Camarillo.
          </p>
        </div>
      </section>

      <ConcertTabs active="concerts" />

      {/* 2 — Venue filter + Upcoming / Past poster galleries. The concerts come
          first; the membership note sits between upcoming and past. */}
      <VenueFilter
        upcoming={upcoming}
        past={past}
        programSlugs={concertSlugs().filter(hasProgramDocs)}
        afterUpcoming={
          <div className="upsell">
            <span className="medallion" aria-hidden="true">
              ♪
            </span>
            <p className="upsell__text">
              Members choose their own nights and pay $20 a seat. Subscribers keep the
              same seats at all six concerts.
            </p>
            <div className="upsell__actions">
              <Button href="/membership" variant="gold" size="lg">
                Explore Membership
              </Button>
              <Button
                href="/subscriptions"
                variant="ghost"
                size="lg"
                track="subscribe_click"
                trackParams={{ location: "concerts-upsell" }}
              >
                Explore Subscriptions
              </Button>
            </div>
          </div>
        }
      />
    </>
  );
}
