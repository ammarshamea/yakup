"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { copy, whatsappHref } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";

function navLinks(pathname: string) {
  const onSolutions = pathname.startsWith("/solutions");
  return [
    { href: "/", label: copy.nav.home },
    { href: "/#about", label: copy.nav.about },
    { href: "/solutions/", label: copy.nav.solutions },
    { href: onSolutions ? "/solutions/#work" : "/#work", label: copy.nav.work },
    { href: "/#why", label: copy.nav.why },
    { href: "/#faq", label: copy.nav.faq },
    { href: "/#contact", label: copy.nav.contact },
  ];
}

export function SiteHeader() {
  const pathname = usePathname();
  const links = navLinks(pathname);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand-link" href="/" aria-label="يعقوب للمظلات">
          <img src={assetPath("/brand/logo-primary.svg")} alt="يعقوب للمظلات" width={132} height={66} fetchPriority="low" />
        </Link>
        <nav className="nav-desktop" aria-label="التنقل الرئيسي">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <a className="btn btn-primary header-cta" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
          {copy.ctaWhatsapp}
        </a>
        <details className="menu-details">
          <summary className="menu-btn" aria-label="فتح القائمة">
            <span />
          </summary>
          <nav id="mobile-nav" className="mobile-nav" aria-label="قائمة الجوال">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <a className="btn btn-primary" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
              {copy.ctaWhatsapp}
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
