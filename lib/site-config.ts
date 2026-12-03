/**
 * Central site configuration.
 *
 * Every canonical URL, sitemap entry, robots rule, structured-data block,
 * Open Graph tag, llms.txt line and contact link derives from this file.
 * Set NEXT_PUBLIC_SITE_URL in your environment to switch domains in one place.
 */
export const siteConfig = {
  name: "7edge Apps",
  shortName: "7edge",
  tagline: "Building useful digital products for everyday life.",
  description:
    "7edge Apps (Seven Edge) is an independent Android app studio founded in 2022: free apps for PDF and documents, video, file recovery, screen mirroring and more, plus app development you can hire.",
  foundingYear: 2022,
  email: "7edgetechnologies@gmail.com",
  /** Subject pre-filled on the "Send an Email" buttons. */
  emailSubject: "Project inquiry for 7edge Apps",
  /** Public Google Play developer profile. */
  playStoreDeveloperUrl:
    "https://play.google.com/store/apps/dev?id=7291930717928398074",
  /** Official 7edge Apps social profiles: footer icons and schema.org sameAs. */
  social: [
    { name: "Facebook", url: "https://www.facebook.com/7edgeapps" },
    { name: "Instagram", url: "https://www.instagram.com/7edgeapps" },
    { name: "X", url: "https://x.com/7edgeApps" },
    { name: "TikTok", url: "https://www.tiktok.com/@7edge.apps" },
    { name: "YouTube", url: "https://www.youtube.com/@7edgeapps" },
  ],
  /** Founder: shown in the Founder section and as schema.org Person. */
  founder: {
    name: "Tariq Hussain",
    role: "Founder & Mobile App Developer",
    image: "/founder/tariq-hussain.jpg",
    portfolio: "https://tariqhussain.vercel.app",
    linkedin: "https://www.linkedin.com/in/tariqhpk",
    github: "https://github.com/tariq2518",
  },
  /** Final production domain. Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sevenedge.app").replace(
    /\/$/,
    "",
  ),
} as const;

export type SiteConfig = typeof siteConfig;

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}

/** Pre-filled mailto link used by the "Send an Email" call-to-action. */
export const mailtoLink = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
  siteConfig.emailSubject,
)}`;
