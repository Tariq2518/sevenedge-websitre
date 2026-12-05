import Link from "next/link";
import type { ReactNode } from "react";

/** Shared layout for per-app legal pages (privacy policy, terms). Matches /privacy. */
export function LegalPage({
  app,
  appHref,
  title,
  effective,
  children,
}: {
  app: string;
  appHref?: string;
  title: string;
  effective: string;
  children: ReactNode;
}) {
  return (
    <div className="container-page max-w-3xl py-28 lg:py-32">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-content-secondary">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        {appHref ? (
          <Link href={appHref} className="hover:text-brand">
            {app}
          </Link>
        ) : (
          <span>{app}</span>
        )}
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-content-primary">{title}</span>
      </nav>

      <h1 className="text-3xl font-semibold sm:text-4xl">
        {app} {title}
      </h1>
      <p className="mt-3 text-sm text-content-secondary">Effective date: {effective}</p>

      <div className="mt-10 flex flex-col gap-9 leading-relaxed text-content-secondary">
        {children}
      </div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-content-primary">{title}</h2>
      {children}
    </section>
  );
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="text-content-primary">{children}</strong>;
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-content-primary hover:text-brand hover:underline"
    >
      {children}
    </a>
  );
}
