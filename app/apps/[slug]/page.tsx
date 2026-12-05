import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { apps, publishedApps, getAppBySlug } from "@/data/apps";
import { siteConfig, absoluteUrl } from "@/lib/site-config";
import PlayStoreButton from "@/components/PlayStoreButton";
import AppCard from "@/components/AppCard";

export function generateStaticParams() {
  return publishedApps.map((app) => ({ slug: app.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) return {};

  const title = `${app.name} for Android`;
  const images = [
    { url: app.icon, width: 512, height: 512, alt: `${app.name} app icon` },
    { url: "/og.png", width: 1200, height: 630, alt: siteConfig.name },
  ];

  return {
    title,
    description: app.seoDescription ?? app.shortDescription,
    keywords: [
      app.name,
      `${app.name} app`,
      `${app.name} Android`,
      `${app.category} app`,
      ...(app.features ?? []).slice(0, 4),
      siteConfig.name,
    ],
    alternates: { canonical: `/apps/${app.id}` },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description: app.shortDescription,
      url: absoluteUrl(`/apps/${app.id}`),
      siteName: siteConfig.name,
      type: "website",
      images,
    },
    twitter: {
      card: "summary",
      title: `${title} — ${siteConfig.name}`,
      description: app.shortDescription,
      images: [app.icon],
    },
    other: {
      "google-play-app": `app-id=${app.packageId}`,
    },
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app || app.status === "coming-soon") notFound();

  const related = apps.filter((a) => a.id !== app.id && a.status !== "coming-soon").slice(0, 3);

  // SoftwareApplication structured data — only listing-derived fields.
  const pageUrl = absoluteUrl(`/apps/${app.id}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MobileApplication",
        "@id": `${pageUrl}#app`,
        name: app.name,
        description: app.longDescription ?? app.shortDescription,
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: app.category,
        operatingSystem: "Android",
        url: pageUrl,
        image: absoluteUrl(app.icon),
        ...(app.screenshots?.length
          ? { screenshot: app.screenshots.map((src) => absoluteUrl(src)) }
          : {}),
        ...(app.features?.length ? { featureList: app.features } : {}),
        downloadUrl: app.playStoreUrl,
        installUrl: app.playStoreUrl,
        sameAs: [app.playStoreUrl, ...(app.website ? [app.website] : [])],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@id": `${siteConfig.url}/#organization` },
        publisher: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#organization`,
          name: siteConfig.name,
          url: siteConfig.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Apps", item: absoluteUrl("/#apps") },
          { "@type": "ListItem", position: 3, name: app.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="container-page py-28 lg:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-content-secondary"
      >
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <Link href="/#apps" className="hover:text-brand">
          Apps
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span className="text-content-primary">{app.name}</span>
      </nav>

      {/* Header */}
      <header className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Image
          src={app.icon}
          alt={`${app.name} app icon`}
          width={112}
          height={112}
          priority
          className="h-24 w-24 flex-none rounded-3xl border border-line"
        />
        <div className="flex flex-col gap-3">
          <span className="inline-block w-fit rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand">
            {app.category}
          </span>
          <h1 className="text-3xl font-semibold sm:text-4xl">{app.name}</h1>
          <p className="max-w-2xl text-base text-content-secondary">
            {app.shortDescription}
          </p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PlayStoreButton href={app.playStoreUrl} appName={app.name} />
            {app.website && (
              <a
                href={app.website}
                className="text-sm font-medium text-brand hover:underline"
              >
                {app.name.split(/[:\-]/)[0].trim()} website
              </a>
            )}
            {app.privacyPolicyUrl && (
              <a
                href={app.privacyPolicyUrl}
                {...(app.privacyPolicyUrl.startsWith("/")
                  ? { rel: "nofollow" }
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="text-sm font-medium text-content-secondary hover:text-brand hover:underline"
              >
                App privacy policy
              </a>
            )}
            {app.termsUrl && (
              <a
                href={app.termsUrl}
                {...(app.termsUrl.startsWith("/")
                  ? { rel: "nofollow" }
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="text-sm font-medium text-content-secondary hover:text-brand hover:underline"
              >
                Terms of use
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <section className="min-w-0">
          <h2 className="text-xl font-semibold">About this app</h2>
          <p className="mt-3 leading-relaxed text-content-secondary">
            {app.longDescription ?? app.shortDescription}
          </p>
        </section>

        {app.features && (
          <section className="min-w-0">
            <h2 className="text-xl font-semibold">Highlights</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {app.features.map((feature) => (
                <li
                  key={feature}
                  className="card flex items-start gap-2.5 p-4 text-sm text-content-secondary"
                >
                  <Check className="mt-0.5 h-4 w-4 flex-none text-brand" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Screenshots — full-width row that scrolls horizontally on its own */}
      {app.screenshots && app.screenshots.length > 0 && (
        <section aria-label="Screenshots" className="mt-14 min-w-0">
          <h2 className="text-xl font-semibold">Screenshots</h2>
          <div className="mt-4 flex snap-x gap-4 overflow-x-auto pb-3">
            {app.screenshots.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={`${app.name} screenshot ${i + 1}`}
                width={720}
                height={1280}
                sizes="(min-width: 640px) 13rem, 10rem"
                loading={i < 3 ? "eager" : "lazy"}
                className="aspect-[9/16] w-40 flex-none snap-start rounded-2xl border border-line bg-surface-muted object-cover sm:w-52"
              />
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20" aria-label="Related applications">
          <h2 className="text-xl font-semibold">More apps by 7edge</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <AppCard key={r.id} app={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
