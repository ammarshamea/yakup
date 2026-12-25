import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { copy, site } from "@/content/ar";

export const metadata: Metadata = {
  title: `${copy.notFoundTitle} | ${site.name}`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <div className="stripe" />
      <SiteHeader />
      <main id="main" className="section" tabIndex={-1}>
        <div className="wrap">
          <h1>{copy.notFoundTitle}</h1>
          <p className="lead">{copy.notFoundLead}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/">
              {copy.notFoundHome}
            </Link>
            <Link className="btn btn-ghost" href="/solutions/">
              {copy.nav.solutions}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
