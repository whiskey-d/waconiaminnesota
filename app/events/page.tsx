import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "../lib/metadata";
import { eventDateLine, eventHeading, getUpcomingEvents } from "../lib/events";

export const metadata: Metadata = buildMetadata({
  title: "Local Events — Waconia, Minnesota",
  description:
    "Upcoming events in Waconia, MN — Nickle Dickle Day, Farmers Market, Carver County Fair, Scarecrow Tour, and more community happenings.",
  path: "/events",
});

const categoryColors: Record<string, string> = {
  Festival:      "bg-amber-100 text-amber-700",
  Market:        "bg-emerald-100 text-emerald-700",
  Community:     "bg-blue-100 text-blue-700",
  Entertainment: "bg-purple-100 text-purple-700",
  Sports:        "bg-cyan-100 text-cyan-700",
  Holiday:       "bg-red-100 text-red-700",
};

// The order depends on today's date, so re-render a few times a day instead of
// freezing it at whatever day the site was last deployed.
export const revalidate = 21600;

export default function EventsPage() {
  const events = getUpcomingEvents();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
            Local Events
          </h1>
          <p className="text-text-muted mt-2">
            What&apos;s happening in Waconia — from lakeside festivals to weekly markets.
          </p>
        </div>
        <a
          href="/events.ics"
          className="inline-flex items-center gap-2 border border-border hover:border-primary/40 text-text-primary text-sm font-medium px-4 py-2 rounded-full transition-colors"
        >
          📅 Add to Calendar
        </a>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {["All", "Festival", "Market", "Community", "Entertainment", "Holiday"].map((f) => (
          <span
            key={f}
            className="px-4 py-2 text-sm font-medium text-text-muted bg-surface rounded-full border border-border"
          >
            {f}
          </span>
        ))}
      </div>

      {/* Event list */}
      <div className="space-y-6 mb-16">
        {events.map((event) => (
          <Link
            key={event.slug}
            href={`/events/${event.slug}`}
            className="block bg-white rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-all group"
          >
            <div className="flex flex-col sm:flex-row">
              {/* Image */}
              <div className="relative w-full sm:w-64 shrink-0 aspect-[4/3] sm:aspect-auto sm:h-auto min-h-[160px]">
                <Image
                  src={event.image}
                  alt={eventHeading(event)}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[event.category] ?? "bg-gray-100 text-gray-600"}`}>
                    {event.category}
                  </span>
                  {event.free && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                      Free
                    </span>
                  )}
                  {event.recurring && (
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-600">
                      Recurring
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                  {eventDateLine(event)}
                </p>

                <h2 className="text-xl font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">
                  {eventHeading(event)}
                </h2>
                <p className="text-sm text-text-muted flex items-center gap-1 mb-3">
                  📍 {event.venue}
                </p>
                <p className="text-sm text-text-muted leading-relaxed mb-4 line-clamp-2">
                  {event.description}
                </p>

                <div className="mt-auto flex items-center justify-end">
                  <span className="text-sm font-medium text-primary group-hover:text-primary/80 inline-flex items-center gap-1">
                    View Details <span aria-hidden="true">→</span>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* FAQ — Event-specific common questions */}
      <section className="border-t border-border pt-12 pb-4">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight mb-6">
          Frequently Asked Questions
        </h2>
        <dl className="space-y-5">
          {EVENTS_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="bg-surface rounded-xl p-6 border border-border"
            >
              <dt className="font-semibold text-text-primary mb-2">
                {faq.question}
              </dt>
              <dd className="text-text-muted leading-relaxed">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: EVENTS_FAQS.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />
    </div>
  );
}

const EVENTS_FAQS = [
  {
    question: "When is Nickle Dickle Day in Waconia?",
    answer:
      "Nickle Dickle Day is held on the second Saturday after Labor Day at City Square Park, 8am to 5pm. The 2027 date is Saturday, September 18. A street dance at 1st and Vine Streets ($10, 21+) runs the night before.",
  },
  {
    question: "When is the Carver County Fair?",
    answer:
      "The Carver County Fair runs for five days in mid-August at the fairgrounds in Waconia. The 2026 fair (August 12–16) was the 114th. The 2027 fair runs August 11–15.",
  },
  {
    question: "When does the Waconia Farmers Market run?",
    answer:
      "The Waconia Farmers Market & Flea Market meets every Thursday from 4 to 7pm in the Waconia Square parking lot at 224 W 1st St. The 2026 season ran June 4 to October 15.",
  },
  {
    question: "Are Waconia events free?",
    answer:
      "Most signature Waconia events are free, including Nickle Dickle Day, the Farmers Market, the Scarecrow Tour, Sister Saturday, the Tree Lighting in the Park, and the Christkindlsmarkt holiday market. The Carver County Fair charges admission.",
  },
  {
    question: "Where is the Tree Lighting in the Park?",
    answer:
      "The Waconia Tree Lighting is held at the City Square Park Gazebo on the Friday after Thanksgiving (Black Friday) at 6pm. Free hot cocoa, fire pits, and the official lighting of the community Christmas tree.",
  },
];
