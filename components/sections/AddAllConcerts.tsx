"use client";

import { useId, useState } from "react";
import Button from "@/components/core/Button";

interface Hall {
  label: string;
  /** Season feed under /calendar/. */
  file: string;
}

const CALENDAR_NAME = "New West Symphony";

/**
 * Where each calendar app takes the feed. Apple, Google and Outlook subscribe
 * to its address, so later date changes reach the visitor too. The address
 * comes from the page being viewed, not SITE.url: the feed has to answer on
 * the host the visitor is on, also before the domain moves to this site.
 */
function calendarLinks(file: string) {
  const https = `${window.location.origin}/calendar/${file}`;
  const webcal = https.replace(/^https?:/, "webcal:");
  const outlook = (host: string) =>
    `https://${host}/calendar/0/addfromweb?url=${encodeURIComponent(https)}&name=${encodeURIComponent(CALENDAR_NAME)}`;
  // Google's Android app can't subscribe by link, but it can open the file.
  const android = /android/i.test(navigator.userAgent);
  return [
    { key: "apple", label: "Apple", href: webcal, target: "_self" },
    android
      ? { key: "google", label: "Google", href: `/calendar/${file}`, target: "_self" }
      : {
          key: "google",
          label: "Google",
          href: `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(webcal)}`,
        },
    { key: "outlook", label: "Outlook", href: outlook("outlook.live.com") },
    { key: "office365", label: "Outlook for work", href: outlook("outlook.office.com") },
    { key: "file", label: "Other (file)", href: `/calendar/${file}`, target: "_self" },
  ];
}

/** One button that puts every upcoming concert on the visitor's calendar. */
export default function AddAllConcerts({ halls }: { halls: Hall[] }) {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [hall, setHall] = useState(halls[0]);

  return (
    <div className="add-all">
      <button
        type="button"
        className="btn btn--gold btn--md"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        Add all concerts to my calendar
      </button>
      <div id={panelId} className="add-all__panel" hidden={!open}>
        {open && (
          <>
            <div className="minilabel" id={`${panelId}-hall`}>
              Which hall?
            </div>
            <div className="add-all__row" role="group" aria-labelledby={`${panelId}-hall`}>
              {halls.map((h) => (
                <button
                  key={h.file}
                  type="button"
                  className="filter-chip"
                  aria-pressed={h.file === hall.file}
                  onClick={() => setHall(h)}
                >
                  {h.label}
                </button>
              ))}
            </div>
            <div className="minilabel" id={`${panelId}-app`}>
              Which calendar?
            </div>
            <div className="add-all__row" role="group" aria-labelledby={`${panelId}-app`}>
              {calendarLinks(hall.file).map((link) => (
                <Button
                  key={link.key}
                  href={link.href}
                  target={link.target}
                  variant="ghost"
                  size="sm"
                  track="add_to_calendar"
                  trackParams={{ entry: hall.file, calendar: link.key }}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
