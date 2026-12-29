import type { Concert, VenueKey } from "./types";

/**
 * The 3D "view from your seat" pages. They are not Next routes: each hall is a
 * self-contained static page in public/seat-view/<hall>/, built in the seat
 * view's own project (see SEAT-VIEW.md). next.config.ts serves
 * each folder's index.html at the folder address below.
 *
 * Link to them with a plain <a>, not <Link> or <Button>: the client router
 * has no page to fetch there.
 */
export const SEAT_VIEW_PATHS: Record<VenueKey, string> = {
  to: "/seat-view/thousand-oaks/",
  cam: "/seat-view/camarillo/",
};

/**
 * What the seat view calls each concert, by the day it plays in that hall.
 * Keyed by date so a renamed concert or slug here cannot break the link.
 */
const SEAT_VIEW_CONCERTS: Record<VenueKey, Record<string, string>> = {
  to: {
    "2027-01-30": "tchaikovsky",
    "2027-03-06": "chopin",
    "2027-04-10": "rossini",
    "2027-10-09": "star-wars",
    "2027-11-06": "beethoven",
    "2027-12-04": "winter",
  },
  cam: {
    "2027-01-31": "tchaikovsky",
    "2027-03-07": "chopin",
    "2027-04-11": "rossini",
    "2027-10-10": "star-wars",
    "2027-11-07": "beethoven",
    "2027-12-05": "winter",
  },
};

/**
 * Where a hall's seat view is. With a concert it opens on that concert (its
 * prices and its ticket link); a concert the seat view does not know opens
 * the hall alone.
 */
export function seatViewHref(venueKey: VenueKey, concert?: Concert): string {
  const perf = concert?.performances.find((p) => p.venueKey === venueKey);
  const id = perf && SEAT_VIEW_CONCERTS[venueKey][perf.startDate.slice(0, 10)];
  return id ? `${SEAT_VIEW_PATHS[venueKey]}#${id}` : SEAT_VIEW_PATHS[venueKey];
}
