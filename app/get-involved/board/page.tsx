import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/brand/SectionHeading";
import Button from "@/components/core/Button";
import Card from "@/components/core/Card";
import BoardInterestForm from "@/components/sections/BoardInterestForm";
import BoardRoster from "@/components/sections/BoardRoster";
import { SkillIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo/metadata";
import { boardJsonLd } from "@/lib/seo/jsonld";
import {
  TRUSTEE_DUTIES,
  BOARD_SKILLS,
  GOVERNANCE_CONTACT,
  BOARD_MEMBERS,
} from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Join Our Board",
  description:
    "Help lead the New West Symphony. Learn what directors do, who we're looking for, and express your interest in board service.",
  path: "/get-involved/board",
});

export default function BoardPage() {
  return (
    <>
      {/* 1 — Hero */}
      <section className="hero hero--sm">
        <div className="hero__media">
          <Image
            src="/assets/photos/photo-hero-hall.jpg"
            alt="The New West Symphony performing to a full house"
            fill
            preload
            quality={55}
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="hero__scrim" />
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__eyebrow">Board service</div>
            <hr className="hero__rule" />
            <h1 className="hero__title hero__title--md">
              Help lead your symphony
            </h1>
            <p className="hero__lead">
              Our volunteer board of directors sets the New West Symphony&rsquo;s
              direction and oversees its finances. If you love this music and want to
              help lead it, we&rsquo;d like to hear from you.
            </p>
            <div className="hero__actions">
              <Button href="#eoi" variant="gold" size="lg">
                Express Your Interest
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Why serve */}
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              eyebrow="Board service"
              title="Why serve"
              subtitle="Directors help steer an orchestra that plays for thousands of people across the region each year."
            />
            <div className="prose mt-6">
              <p>
                You help set strategy, oversee the finances, and open doors for the
                symphony across the region.
              </p>
              <p>
                You need a love of this music and time for about six meetings a
                year.
              </p>
            </div>
          </div>
          <div>
            <div className="media-frame">
              <Image
                src="/assets/photos/nws-chorus.jpg"
                alt="The New West Symphony and chorus performing on stage"
                fill
                quality={60}
                sizes="(max-width: 960px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <p className="caption">
              The New West Symphony and chorus on stage.
            </p>
          </div>
        </div>
      </section>

      {/* 3 — What directors do */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The role"
            title="What directors do"
            subtitle="We ask four things of directors."
          />
          <div className="duties-grid mt-6">
            {TRUSTEE_DUTIES.map((duty) => (
              <Card key={duty.k} padding="var(--space-5)">
                <div className="minilabel">{duty.k}</div>
                <h3 className="program-card__t">{duty.t}</h3>
                <p className="program-card__b">{duty.b}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Who we're looking for */}
      <section className="section band-cream">
        <div className="container">
          <SectionHeading
            eyebrow="Fit"
            title="Who we're looking for"
            subtitle="We want directors with a range of skills and backgrounds from across the region."
          />
          <div className="chip-row mt-6">
            {BOARD_SKILLS.map((skill) => (
              <span className="chip" key={skill}>
                <SkillIcon skill={skill} />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — Current board */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Governance"
            title="Current board"
            subtitle="The directors who guide the New West Symphony today."
          />
          <div className="mt-6">
            <BoardRoster />
          </div>
          <JsonLd data={boardJsonLd(BOARD_MEMBERS)} />
          <div className="hero__actions mt-6" style={{ justifyContent: "center" }}>
            <Button href="/about" variant="link">
              Meet the orchestra &amp; staff →
            </Button>
          </div>
        </div>
      </section>

      {/* 6 — Express your interest */}
      <section className="section band-navy anchor-target" id="eoi">
        <div className="container split">
          <div>
            <SectionHeading
              onDark
              eyebrow="Get in touch"
              title="Express your interest"
              subtitle="Tell us about yourself and what draws you to the symphony. There's no formal application. Your note starts a conversation."
            />
            <div className="contact-card mt-6">
              <div className="minilabel">Your point of contact</div>
              <div className="roster-person__name" style={{ color: "var(--text-on-dark)" }}>
                {GOVERNANCE_CONTACT.name}
              </div>
              <div className="on-dark-muted">{GOVERNANCE_CONTACT.role}</div>
            </div>
          </div>
          <div>
            <BoardInterestForm />
          </div>
        </div>
      </section>
    </>
  );
}
