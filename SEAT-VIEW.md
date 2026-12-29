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

`<html>` of each `index.html` carries four switches, set by the copy step:

- `data-sales="unknown"`: the page says nothing about which seats are free or taken. It
  shows the hall, the view from each seat and the price, and sends the buyer to the ticket
  site for the rest. Remove it only when real availability is wired in.
- `data-site=""`: links to Subscriptions and Membership stay on this site.
- `data-home="/"`: the symphony's name at the top leads to the home page.
- `data-music="cleared"`: only clips whose rights are settled are in the folder.

## When the season changes

Concert dates, prices and ticket links live in the seat view's project, not in
`lib/data/concerts.ts`. After a change there, copy both halls again:

    node tools/make-web.mjs --to <this repo>/public/seat-view/<hall> \
      --base /seat-view/<hall>/ --description "..."

and add the new performance days to `SEAT_VIEW_CONCERTS` in `lib/data/seatview.ts`.
