import type { Metadata } from "next";
import PosterCarousel from "@/components/PosterCarousel";
import { ButtonLink, Eyebrow, Headline, Section } from "@/components/ui";
import { festival } from "@/lib/content";
import { getSiteSettings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Civic Festival",
  description: `${festival.finale.name}, ${festival.finale.date} at ${festival.finale.venue}.`,
};

export const revalidate = 60;

export default async function Festival() {
  const settings = await getSiteSettings();
  const { finale } = festival;

  return (
    <>
      {/* The finale is days away, so it takes the hero rather than the
          festival overview it closes. */}
      <Section className="bg-forest-900 text-white">
        <Eyebrow>{festival.name}</Eyebrow>
        <Headline as="h1" className="mt-6 max-w-3xl text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.02] text-white">
          {finale.name}
        </Headline>
        <p className="mt-6 font-display text-lg font-bold tracking-[0.06em] text-gold-500 uppercase">
          {finale.tagline}
        </p>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/65">
          {finale.blurb} Prizes go to the parishes and individuals who came
          through the festival competition, and the evening closes with carols.
        </p>

        <dl className="mt-9 flex flex-wrap gap-x-12 gap-y-5">
          <div>
            <dt className="text-xs font-bold tracking-[0.16em] text-white/45 uppercase">Date</dt>
            <dd className="mt-1 font-display text-lg font-bold text-gold-500">
              <time dateTime={finale.dateISO}>{finale.date}</time>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold tracking-[0.16em] text-white/45 uppercase">Time</dt>
            <dd className="mt-1 font-display text-lg font-bold text-gold-500">{finale.time}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold tracking-[0.16em] text-white/45 uppercase">Venue</dt>
            <dd className="mt-1 font-display text-lg font-bold text-gold-500">{finale.venue}</dd>
          </div>
        </dl>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={festival.enquiryWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-forest-950 transition-colors hover:bg-gold-600"
          >
            Enquiries on WhatsApp
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <p className="text-sm text-white/55">Or call {festival.enquiryPhone}</p>
        </div>
      </Section>

      {/* The running order, then every flyer the organisers circulated, so
          whichever one somebody was sent on WhatsApp is recognisable here. */}
      <Section className="bg-forest-50">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>On the night</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <ul className="space-y-4">
              {finale.featuring.map((f) => (
                <li key={f} className="flex gap-4 border-b border-forest-900/10 pb-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                  <span className="text-[15px] leading-relaxed text-ink/75">{f}</span>
                </li>
              ))}
            </ul>
            {(settings.festivalDates || settings.festivalVenue) && (
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {settings.festivalDates && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.16em] text-ink/45 uppercase">Festival dates</dt>
                    <dd className="mt-1 font-display text-lg font-bold text-forest-900">{settings.festivalDates}</dd>
                  </div>
                )}
                {settings.festivalVenue && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.16em] text-ink/45 uppercase">Festival venue</dt>
                    <dd className="mt-1 font-display text-lg font-bold text-forest-900">{settings.festivalVenue}</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>

        <div className="mt-14">
          <Eyebrow>The Flyers</Eyebrow>
          <p className="mt-5 mb-9 max-w-2xl text-[15px] leading-relaxed text-ink/70">
            Share whichever one you like. They all carry the same date, time
            and venue.
          </p>
          <PosterCarousel
            items={finale.flyers}
            label="Grand Finale and Christmas Carol flyers"
            noun="flyer"
          />
        </div>
      </Section>

      <Section className="bg-white">
        <Eyebrow>Competition Categories</Eyebrow>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/70">
          {festival.theme}. Parishes across Enugu State competed across music,
          culture, civic intelligence, digital media, sport and community
          impact. The winners are announced at the Grand Finale.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {festival.categories.map((c) => (
            <article key={c.name} className="rounded-card border border-forest-900/10 p-6">
              <h2 className="font-display text-lg font-bold text-forest-900">{c.name}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{c.items}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-gold-500">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold tracking-[0.2em] text-forest-950/60 uppercase">
              Community Solution Challenge
            </p>
            <Headline as="h2" className="mt-4 text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1.07] text-forest-950">
              Identify a problem. Research it. Propose the fix.
            </Headline>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-forest-950/75">
              Each participating parish identifies one community problem,
              researches its causes, proposes a practical solution and presents an
              implementation plan. Finalists compete for a CCGG Community Impact Grant.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink href="/get-involved" variant="dark">Get involved</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
