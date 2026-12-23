/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // URLs from the old WordPress site that search engines still rank or link to.
  // Bing's top URL for this domain was /listing/johnsons-funeral-home-waconia-mn/
  // (16.7k impressions, position ~6) and it returned 404 until round 16.
  // Specific rules first; the wildcards catch whatever else is still indexed.
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      to("/listing/johnsons-funeral-home-waconia-mn", "/directory/johnson-funeral-home"),
      to("/listing/lolas-lakehouse-waconia", "/directory/lolas-lakehouse"),
      to("/listing/aldi-waconia-minnesota", "/directory/aldi-waconia"),
      to("/listing/dmv-waconia-mn", "/directory/dmv-waconia-mn"),
      // Waconia Brewing Co. closed in January 2026; the tour guide explains what replaced it.
      to("/listing/waconia-brewing-company", "/guides/waconia-wineries-breweries-tour"),
      to("/directory/waconia-brewing-company", "/guides/waconia-wineries-breweries-tour"),
      // Listings removed in round 18 (2026-10-05): no evidence these businesses exist,
      // no Coborn's or Westside Liquor store in Waconia, and J. Carver Distillery closing by end of October 2026.
      to("/directory/lake-waconia-marine", "/guides/lake-waconia-boat-rentals"),
      to("/directory/lakeside-tavern-waconia", "/directory/restaurants"),
      to("/directory/mucho-mexican", "/directory/restaurants"),
      to("/directory/coborns-waconia", "/directory/mackenthuns-fine-foods"),
      to("/directory/j-carver-distillery", "/directory/breweries-wineries"),
      to("/directory/westside-liquor-waconia", "/directory/shopping"),
      to("/directory/bayview-event-center", "/guides/waconia-wedding-venues"),
      to("/directory/breweries", "/directory/breweries-wineries"),
      to("/listing/:slug*", "/directory"),
      to("/listing-category/:slug*", "/directory"),
      to("/waconia-minnesota-movie-theaters", "/directory/emagine-waconia"),
      to("/lake-waconia", "/guides/lake-waconia"),
      // 2026-12-22: event pages went year-free so each keeps its rankings from one
      // year to the next (the Christkindlsmarkt page had 356 Google clicks in 90 days).
      to("/events/nickle-dickle-day-2026", "/events/nickle-dickle-day"),
      to("/events/waconia-farmers-market-2026", "/events/waconia-farmers-market"),
      to("/events/carver-county-fair-2026", "/events/carver-county-fair"),
      to("/events/sister-saturday-2026", "/events/sister-saturday"),
      to("/events/art-wander-2026", "/events/art-wander"),
      to("/events/fall-on-the-farm-2026", "/events/fall-on-the-farm"),
      to("/events/scarecrow-tour-2026", "/events/scarecrow-tour"),
      to("/events/trunk-or-treat-2026", "/events/trunk-or-treat"),
      to("/events/tree-lighting-2026", "/events/tree-lighting"),
      to("/events/deardorff-apple-season-2026", "/events/deardorff-apple-season"),
      to("/events/dear-hunting-day-2026", "/events/dear-hunting-day"),
      to("/events/pink-friday-2026", "/events/pink-friday"),
      to("/events/small-business-saturday-2026", "/events/small-business-saturday"),
      to("/events/waconia-christkindlsmarkt-2026", "/events/waconia-christkindlsmarkt"),
    ];
  },
};

module.exports = nextConfig;
