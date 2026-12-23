import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "../components/Breadcrumb";
import { buildMetadata } from "../lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "WaconiaGuide Changelog — What's New & Updated",
  description:
    "Recent updates to WaconiaGuide — new guides, directory expansions, structured-data improvements, and editorial corrections. Updated as the site evolves.",
  path: "/changelog",
});

interface ChangelogEntry {
  date: string; // ISO YYYY-MM-DD
  highlights: string[];
}

const ENTRIES: ChangelogEntry[] = [
  {
    date: "2026-12-22",
    highlights: [
      "Event pages now have addresses without a year (for example /events/waconia-christkindlsmarkt), so one page follows each event from year to year. The old 2026 addresses redirect to them.",
      "Every event page now covers the 2027 edition. Where the organizer has not posted 2027 dates, the page says so and lists when the event was last held.",
    ],
  },
  {
    date: "2026-10-06",
    highlights: [
      "Fact-checked every directory listing and guide against the businesses' and agencies' own websites. Many older entries had wrong addresses, phone numbers, hours or invented details; all are corrected.",
      "Removed listings for businesses we could not find any evidence of in Waconia (Lakeside Tavern, Mucho Mexican Restaurant, Lake Waconia Marine, Bayview Event Center, a Coborn's and a Westside Liquor), and for J. Carver Distillery, which is closing by the end of October 2026.",
      "Corrected the town's population (13,033 at the 2020 Census; about 14,100 estimated for 2025) and Lake Waconia's shoreline (about 11 miles, per the DNR).",
      "Lake Waconia Regional Park: corrected the size (164 acres), hours (6am to 10pm) and beach details. There are no lifeguards; swimming is at your own risk.",
      "Boat rentals guide rewritten: In Towne Marina rents pontoons, Carver County rents kayaks, paddleboards and canoes at the park, and the boating permit section now follows the DNR's phase-in schedule.",
      "Removed quotes and attributions we could not source, and removed the claim that Deardorff Orchards is pick-your-own, which the orchard's own site does not say.",
    ],
  },
  {
    date: "2026-10-05",
    highlights: [
      "Removed star ratings and review counts from directory and lodging pages. They were summaries of other sites' reviews with no date or source; this site collects no reviews of its own.",
      "Removed the \"interested\" counts from the events calendar. They were estimates, not measured attendance.",
      "Directory: added 7 places people look up by name, each checked against the business's own website: Johnson Funeral Home, Lakeview Clinic, Safari Island Community Center, Waconia Ice Arena, Pangea Cafe, Mackenthun's Fine Foods and Target. 39 directory listings total.",
      "Events: added Trunk or Treat at the Carver County Fairgrounds (Oct 25, 2 to 4pm, free), from the Waconia Chamber's community calendar. 14 events total.",
      "Old links from the previous version of this site (/listing/... pages) now redirect to the matching directory page instead of returning an error.",
      "Correction: AmeriVu Inn & Suites was listed with the wrong address and phone number. It is at 550 Cherry Drive, (952) 442-8787, per the hotel's own website. Example rental names were removed from the lodging page; it now links to live listings only.",
      "The events calendar now lists upcoming events first.",
    ],
  },
  {
    date: "2026-08-26",
    highlights: [
      "GSC-driven directory expansion: added 6 verified restaurants/bars with real unmet search demand — D'Vinci's Restaurant, Bode Gray's (and its attached speakeasy, The Brass Hat), Green Fox Grille, Culver's, and Caribou Coffee. 38 directory listings total.",
      "Editorial correction: Island View Golf Club's address was wrong (9320 Klein Cir); corrected to 7795 Laketown Parkway, the club's actual site — also home to its Green Fox Grille restaurant, now a separate listing.",
      "Updated /guides/best-restaurants-in-waconia with the new additions — a new Italian section (D'Vinci's & Bode Gray's), Green Fox Grille under lakeside dining, Caribou Coffee under breakfast/coffee, The Brass Hat under cocktails, and Culver's under family spots. 17 restaurants reviewed, up from 11.",
      "Events refresh: added the Edge of the Big Woods Art Wander (Sept 25–27), Fall on the Farm at the Historic Andrew Peterson Farmstead (Sept 26, cross-linked to the Carver County Historical Society listing), and Pink Friday Shopping (Nov 20) — all verified against Destination Waconia's official 2026 calendar. 13 events total.",
    ],
  },
  {
    date: "2026-08-13",
    highlights: [
      "Rest-of-2026 events refresh: added D.E.A.R. Hunting Shopping Day (Nov 7), Small Business Saturday (Nov 28), the Waconia Christkindlsmarkt holiday market (early December, 2026 dates TBA), and Deardorff Orchards apple season (Labor Day weekend–late October) to the events calendar.",
      "Added /guides/apple-orchards-near-waconia — apple picking at Deardorff Orchards + Parley Lake Winery, with variety timing (SweeTango, Zestar!, Honeycrisp, Haralson).",
      "Added /guides/waconia-christmas — the full holiday guide: Christkindlsmarkt, Tree Lighting, and November's shop-small days.",
      "Editorial correction: Waconia Brewing Co. (closed January 2026) and Schram Haus Brewery (closed December 2025) removed from the directory and all recommendations; the weekly trivia night listing was retired. Added Parley Lake Winery and Deardorff Orchards listings in their place.",
      "Refreshed the wineries & breweries day-tour (now Schram → Parley Lake → Sovereign → J. Carver), the fall and winter seasonal guides, best-of picks, and the dining roundup to reflect the 2026 craft-beverage lineup. 28 guides total.",
      "Refreshed the two oldest guides: the Lake Waconia fishing guide now documents the lake's special walleye regulation (16-inch minimum, one over 20 inches) and biennial fingerling stocking, plus a late-summer transition note; the Lake Waconia complete guide picks up the Crappie Contest and current town references.",
    ],
  },
  {
    date: "2026-06-26",
    highlights: [
      "Activated the two in-content ad units on every guide page (real AdSense slot IDs added to adSlots.ts). Auto Ads continues to run site-wide.",
    ],
  },
  {
    date: "2026-06-25",
    highlights: [
      "Added /guides/waconia-wedding-venues — lakefront, vineyard, and golf-club wedding venues in and around Waconia (high-intent local content), cross-linked to 4 directory listings.",
      "Added /guides/senior-living-in-waconia — a family's guide to care levels, what makes Waconia a fit (Ridgeview), costs, and how to verify communities through authoritative directories.",
      "Added /waconia-facts — a structured, citation-ready facts sheet (population, ZIP, county, coordinates, Lake Waconia stats, history, events) with City + FAQPage + Speakable schema. Built as a GEO citation magnet for AI engines.",
      "Added /guides/carver-county-fair — guide to the August fair (dates, what to see, tips), cross-linked to the event listing.",
      "Added /guides/waconia-farmers-market — Thursday-evening market guide (June–September), cross-linked to the event listing.",
      "Linked Waconia Facts in the footer and llms.txt; surfaced the new event guides from the summer seasonal rail. 24 guides total.",
    ],
  },
  {
    date: "2026-06-24",
    highlights: [
      "Added /guides/best-restaurants-in-waconia — a local's dining roundup (best overall, lakeside, breakfast, craft beer & wine, family) cross-linked to 11 directory listings.",
      "Added /guides/cost-of-living-in-waconia — category breakdown of housing, property taxes, groceries, utilities, transportation, and income tax.",
      "Added /guides/waconia-neighborhoods — area-by-area guide to downtown, lakefront, north-side, and rural-fringe living.",
      "Added /guides/nickle-dickle-day — editorial guide to Waconia's September street festival, cross-linked to the event listing.",
      "New 'Living in Waconia' cluster (moving + cost-of-living + neighborhoods + schools) and a new 'Events' guide section. 22 guides total.",
      "Added deliberate, CLS-safe in-content ad placements on the guide template (configurable via app/lib/adSlots.ts; Auto Ads remains the fallback).",
      "Published docs/CONTENT-STRATEGY.md — GEO/SEO content & AdSense monetization roadmap.",
    ],
  },
  {
    date: "2026-05-03",
    highlights: [
      "Launched /best-of-waconia annual editorial hub (12 picks, year-stamped 2026).",
      "Added /faqs aggregated FAQ page pulling every question across the site.",
      "Added /changelog (this page).",
      "Added /guides/waconia-wineries-breweries-tour day-tour guide.",
      "Added /guides/waconia-summer, /guides/waconia-winter, /guides/waconia-fall seasonal landing pages.",
      "Added 5 more topical guides — Waconia Schools, Getting to Waconia, Waconia Parks, Lake Waconia Depth Map, Lake Waconia vs Lake Minnetonka.",
      "Added 7 long-form guides — Coney Island, Things to Do, Regional Park, Boat Rentals, Ice Fishing, Waconia History, Moving to Waconia.",
      "Added /glossary with 15+ defined local terms (Waconia, Coney Island, ISD 110, AIS, DOW number, etc.).",
      "Added /about and /contact pages with editorial standards, author block, and tiered contact intents.",
      "Expanded directory from 9 to 26 listings (added Schram Vineyards, Sovereign Estate Wine, J. Carver Distillery, Lola's Lakehouse, Mocha Monkey, Mucho Mexican, Island View Golf Club, Carver County Historical Society, Waconia Public Library, Ridgeview Medical Center, Coborn's, Westside Liquor, Lake Waconia Marine, Bayview Event Center, Schram Haus Brewery, Lakeside Tavern, Waconia Public Schools).",
      "Added 6 directory category landing pages: Restaurants, Breweries & Wineries, Things to Do, Services, Shopping, Lodging.",
      "Added FAQ sections + FAQPage JSON-LD on /events, /hotels, /foreclosures, /directory, every guide, and the homepage.",
      "Added per-page Open Graph image generation via opengraph-image.tsx (root + per-guide).",
      "Added /events.ics calendar export (RFC 5545 with RRULE for recurring events).",
      "Added custom 404 page with branded popular-link grid.",
      "Schema upgrades: Organization, BreadcrumbList, Article (ISO dates + Speakable + keywords + articleSection), Event with EventSeries + eventSchedule, Place + BodyOfWater for Lake Waconia, HowTo for procedural guides, TouristDestination for things-to-do, DefinedTermSet for glossary.",
      "Added llms.txt and explicit AI bot allows in robots.txt (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, etc.).",
      "Removed dead newsletter UI from footer and guide sidebars; replaced with directory and correction CTAs.",
      "Reorganized /guides index with topic clustering and CollectionPage JSON-LD.",
      "Added glossary cross-link rail to high-traffic guides.",
      "Added SVG favicon + manifest.webmanifest + theme-color viewport.",
    ],
  },
  {
    date: "2026-04-16",
    highlights: [
      "Initial site launch (homepage, directory, events, guides, hotels, foreclosures).",
      "Google Analytics 4 + AdSense integration.",
      "Added 7 Waconia events with Event JSON-LD.",
      "Added 9 initial directory listings.",
      "Added 2 initial Lake Waconia long-form guides (general + fishing).",
    ],
  },
];

function formatDate(iso: string): string {
  const d = new Date(iso + "T12:00:00Z");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function ChangelogPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Breadcrumb items={[{ label: "Changelog" }]} />

      <div className="mt-6 mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight mb-4">
          Changelog
        </h1>
        <p className="text-text-muted leading-relaxed text-lg max-w-2xl">
          What&apos;s new and updated on WaconiaGuide. We update this page when
          we ship new guides, expand the directory, or improve the way the
          site works.{" "}
          <Link href="/contact" className="text-primary hover:underline">
            Spotted something off?
          </Link>
        </p>
      </div>

      <div className="space-y-12">
        {ENTRIES.map((entry) => (
          <section key={entry.date} className="border-l-2 border-primary pl-6">
            <time
              dateTime={entry.date}
              className="block text-sm font-bold uppercase tracking-wider text-primary mb-3"
            >
              {formatDate(entry.date)}
            </time>
            <ul className="space-y-2.5">
              {entry.highlights.map((h) => (
                <li
                  key={h}
                  className="text-text-muted leading-relaxed text-sm flex items-start gap-3"
                >
                  <svg
                    className="w-4 h-4 text-primary mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-border text-sm text-text-muted">
        <p>
          For the underlying code-level history, our SEO/GEO progress is
          tracked in the repository&apos;s{" "}
          <code className="text-xs bg-surface px-2 py-0.5 rounded">
            docs/SEO-ROADMAP.md
          </code>
          .
        </p>
      </div>
    </div>
  );
}
