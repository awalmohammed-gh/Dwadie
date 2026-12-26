// Where this copy of the site lives, e.g. "https://dwadie.example". Link
// previews and the sitemap need whole addresses: WhatsApp and Google can't
// use "/amasfashion" on its own.
//
// Set SITE_ADDRESS where the site is built once the domain is bought. Until
// then a copy on Vercel uses the address Vercel gives it. The placeholder
// dwadie.co (R9) is never used here: it may be someone else's website.

type Settings = Record<string, string | undefined>;

// The address for work on this computer.
const localAddress = "http://localhost:3000";

/** The site's address, without a "/" at the end. */
export function siteAddress(settings: Settings = process.env): string {
  const chosen = settings.SITE_ADDRESS || vercelAddress(settings);
  if (!chosen) {
    return localAddress;
  }
  // "https://" can be left out, as Vercel does. Anything that isn't an
  // address stops the build here, before wrong links can go live.
  const withProtocol = /^https?:\/\//.test(chosen) ? chosen : `https://${chosen}`;
  return new URL(withProtocol).origin;
}

/** The live site's domain, or a preview copy's own address, so a preview's
    links show that preview. */
function vercelAddress(settings: Settings): string | undefined {
  if (settings.VERCEL_ENV === "production") {
    return settings.VERCEL_PROJECT_PRODUCTION_URL;
  }
  return settings.VERCEL_BRANCH_URL || settings.VERCEL_URL;
}
