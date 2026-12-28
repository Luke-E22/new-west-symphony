import { allCalendarEntries, buildIcs, concertFeeds } from "@/lib/calendar";

/** Hourly, so played concerts leave the season feeds without a redeploy. */
export const revalidate = 3600;

const fileName = (id: string) => `${id}.ics`;

export function generateStaticParams() {
  return [
    ...concertFeeds().map(({ file }) => ({ file })),
    ...allCalendarEntries().map((entry) => ({ file: fileName(entry.id) })),
  ];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const feed = concertFeeds().find((f) => f.file === file);
  const entry = allCalendarEntries().find((e) => fileName(e.id) === file);
  if (!feed && !entry) return new Response("Not found", { status: 404 });
  return new Response(feed ? buildIcs(feed.entries, feed.name) : buildIcs([entry!]), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      // "inline" lets iPhones open the Add to Calendar sheet directly.
      "Content-Disposition": `inline; filename="${file}"`,
    },
  });
}
