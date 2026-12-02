import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import HireForm from "@/components/HireForm";
import { services } from "@/data/services";
import { siteConfig, absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Hire an Android and Mobile App Developer",
  description:
    "Hire Tariq Hussain, the developer behind 7edge Apps: native Android and iOS apps, app fixes and updates, web apps and UI design. Send your project brief and get a reply by email.",
  alternates: { canonical: "/hire" },
  openGraph: {
    title: `Hire a mobile app developer | ${siteConfig.name}`,
    description:
      "Native Android and iOS apps, web apps and UI design from a developer with 20+ apps shipped and 10M+ downloads.",
    url: absoluteUrl("/hire"),
    images: [{ url: "/og.png", width: 1200, height: 630, alt: siteConfig.name }],
  },
};

/** Figures as published on the founder's portfolio site (same as the About section). */
const stats = [
  { value: "5+ yrs", label: "Android and iOS" },
  { value: "20+", label: "apps shipped" },
  { value: "10M+", label: "downloads" },
  { value: "11", label: "developers led" },
];

const steps = [
  { title: "Send your brief", body: "Tell me what you want to build, your budget and when you need it." },
  { title: "Get a plan", body: "I reply by email with questions, a suggested scope and an estimate." },
  { title: "Build and review", body: "Work happens in small steps, with builds you can try on your own phone." },
  { title: "Launch and support", body: "Release to Google Play or the App Store, then fixes and updates as you grow." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: `${siteConfig.name}: app development`,
      url: absoluteUrl("/hire"),
      email: siteConfig.email,
      founder: { "@type": "Person", name: siteConfig.founder.name },
      areaServed: "Worldwide",
      serviceType: services.map((s) => s.title),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Hire a developer", item: absoluteUrl("/hire") },
      ],
    },
  ],
};

export default function HirePage() {
  const f = siteConfig.founder;
  return (
    <div className="container-page py-28 lg:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-content-secondary">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-content-primary">Hire a developer</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow w-fit">Available for projects</span>
            <h1 className="mt-5 font-sans text-4xl font-semibold tracking-[-0.03em] text-content-primary sm:text-5xl">
              Hire a mobile app developer
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-content-secondary sm:text-lg">
              The same developer who builds every {siteConfig.name} app can build yours: a
              new Android or iOS app, fixes and features for an app you already have, a web
              app, or the UI design.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Image
                src={f.image}
                alt={f.name}
                width={112}
                height={112}
                className="h-14 w-14 flex-none rounded-full border border-line object-cover"
              />
              <div>
                <p className="font-semibold text-content-primary">{f.name}</p>
                <p className="text-sm text-content-secondary">{f.role}</p>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {stats.map((s) => (
                <div key={s.label} className="bg-surface p-4">
                  <dd className="text-2xl font-semibold tracking-[-0.03em] text-content-primary">{s.value}</dd>
                  <dt className="text-sm text-content-secondary">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7">
          <HireForm />

          <section className="mt-16" aria-labelledby="hire-services">
            <h2 id="hire-services" className="text-2xl font-semibold tracking-[-0.02em] text-content-primary">
              What you can hire me for
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {services.map((s) => (
                <div key={s.id} className="card p-5">
                  <s.icon className="h-5 w-5 text-brand" aria-hidden="true" />
                  <h3 className="mt-3 font-semibold text-content-primary">{s.title}</h3>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {s.capabilities.slice(0, 4).map((c) => (
                      <li key={c} className="flex gap-2 text-sm text-content-secondary">
                        <Check className="mt-0.5 h-4 w-4 flex-none text-brand" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16" aria-labelledby="hire-steps">
            <h2 id="hire-steps" className="text-2xl font-semibold tracking-[-0.02em] text-content-primary">
              How it works
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="card p-5">
                  <span className="text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-semibold text-content-primary">{s.title}</h3>
                  <p className="mt-1 text-sm text-content-secondary">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
