"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { copy, site, telHref, whatsappHref } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";

export function SiteFooter() {
  const pathname = usePathname();
  const workHref = pathname.startsWith("/solutions") ? "/solutions/#work" : "/#work";
  const links = [
    { href: "/", label: copy.nav.home },
    { href: "/#about", label: copy.nav.about },
    { href: "/solutions/", label: copy.nav.solutions },
    { href: workHref, label: copy.nav.work },
    { href: "/#why", label: copy.nav.why },
    { href: "/#faq", label: copy.nav.faq },
    { href: "/#contact", label: copy.nav.contact },
  ];

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label={site.name}>
            <img src={assetPath("/brand/logo-reversed.svg")} alt={site.name} width={168} height={83} />
          </Link>
          <p className="footer-tagline">{site.tagline}</p>
          <p>{copy.footerLead}</p>
        </div>

        <nav className="footer-col" aria-label={copy.footerNav}>
          <h2>{copy.footerNav}</h2>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h2>{copy.footerContact}</h2>
          <p>
            <a href={site.maps} target="_blank" rel="noopener noreferrer">
              {site.address}
            </a>
          </p>
          <p className="footer-phones" dir="ltr">
            <a href={telHref(site.phones.primary)}>{site.phones.primary}</a>
            <a href={telHref(site.phones.secondary)}>{site.phones.secondary}</a>
          </p>
          <p className="footer-social">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" dir="ltr">
              {site.instagramHandle}
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" dir="ltr">
              fb.com/yakobjamal4
            </a>
          </p>
          <div className="footer-actions">
            <a className="btn btn-primary" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
              {copy.ctaWhatsapp}
            </a>
            <a className="btn btn-secondary" href={telHref(site.phones.secondary)}>
              {copy.ctaCall}
            </a>
          </div>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>{copy.footerNote}</p>
      </div>
    </footer>
  );
}
