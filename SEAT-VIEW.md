# The 3D seat views

`/seat-view/thousand-oaks/` and `/seat-view/camarillo/` are not Next pages. Each is a
self-contained static page (HTML, JavaScript, pictures, music) in `public/seat-view/<hall>/`.
They are built in the seat view's own project and copied here; do not edit them by hand,
the next copy overwrites them.

## How the site serves them

- `next.config.ts` rewrites the folder address to its `index.html`.
- `lib/data/seatview.ts` holds the addresses and `seatViewHref(venueKey, concert)`, which
  opens a hall on one concert (`/seat-view/camarillo/#chopin`). The concert is found by
  the day it plays, so renaming a concert here does not break the link.
- The Buy Tickets buttons open them: `ticketLinks(concert)` in `lib/data/concerts.ts`
  gives the seat view as `href` when it knows the concert, and the ticket site itself
  as `ticketHref`. The purchase finishes on the ticket site, from inside the seat view.
  A concert the seat view does not know keeps its direct ticket link.
- `<Button>` knows these paths and renders a plain `<a>` in the same tab. Elsewhere use
  `<a>`, not `<Link>`.
- They run under the site's Content-Security-Policy as it is (no workers, no outside hosts).
- ESLint skips the folder.

## What the pages are told

`<html>` of each `index.html` carries its switches, set by the copy step:

- `data-site=""`: links to Subscriptions and Membership stay on this site.
- `data-home="/"`: the symphony's name at the top leads to the home page.
- `data-music="cleared"`: only clips whose rights are settled are in the folder.

## Open seats

Both pages show which seats were open at each concert on the day they were read, and say
so: "1,301 seats open as of December 29" on the map, "Open seats as of December 29" in the
list of concerts, and a line under About. It is a snapshot inside `js/main.js`, not a live
feed: it goes out of date until somebody reads the seats again and copies both halls anew.

- Read on 2026-12-29: Thousand Oaks from the six Ticketmaster event pages, Camarillo from
  the seat maps of the symphony's ticket site.
- To show no open seats at all (a reading that is too old, a hall nobody has read), the
  copy step takes `--sales unknown`: the page then carries `data-sales="unknown"`, shows
  the hall, the view from each seat and the price, and leaves the rest to the ticket site.
- Live numbers need a small route on this site that asks the ticket system; the pages have
  a hook for it.

## The short tour

On a first visit a three-step tour opens by itself on the first page of either hall: how many
tickets, which section, and that the view can be seen before buying. Visitors can skip it, and
it shows once per browser (it keeps `seatview-tour` in localStorage, shared by both halls).
"About" has "Show the short tour" to see it again. It is switched on by `data-tour="first"` on
`<html>` in each hall's `index.html`, which `tools/make-web.mjs` writes; take the attribute away
and the tour only opens from "About". Phones on their side and very small windows have no tour.

## Text size

The audience is older, so the pages follow the site's text sizes: text 18px, small print and
labels 16px, nothing under 14px. Phones on their side and the smallest phones use 16 and 14.
The sizes live in the seat view's project (`app/styles/tokens.css`, `--size-text` and
`--size-small`), not in this site's styles.

## When the season changes

Concert dates, prices and ticket links live in the seat view's project, not in
`lib/data/concerts.ts`. After a change there, copy both halls again:

    node tools/make-web.mjs --to <this repo>/public/seat-view/<hall> \
      --base /seat-view/<hall>/ --description "..."

and add the new performance days to `SEAT_VIEW_CONCERTS` in `lib/data/seatview.ts`.
