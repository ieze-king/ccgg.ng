import Link from "next/link";
import { festival } from "@/lib/content";

/**
 * Site-wide announcement strip, above the header.
 *
 * It carries whatever is next for the festival. Right now that is the Grand
 * Finale and Christmas Carol, so the strip gives the date, the time and the
 * venue rather than a registration prompt: the competition entries are in and
 * the remaining action is to turn up. Kept to one line on desktop and two on
 * phones.
 */
export default function FestivalBanner() {
  const { finale } = festival;

  return (
    <div className="bg-gold-500 text-forest-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2.5 text-center lg:px-8">
        <p className="text-[13px] font-bold">{finale.name}</p>
        <p className="text-[13px]">
          <time dateTime={finale.dateISO} className="font-bold">
            {finale.dateShort}
          </time>
          , {finale.timeShort}, {finale.venueShort}
        </p>
        <Link
          href="/festival"
          className="text-[13px] font-bold underline decoration-2 underline-offset-2 hover:text-forest-900"
        >
          Event details
        </Link>
      </div>
    </div>
  );
}
