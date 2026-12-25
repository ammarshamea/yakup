import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { Gallery } from "@/components/Gallery";
import { ServicePoints, SolutionCards, SpaceCards } from "@/components/OfferBoards";
import { PergolaMood } from "@/components/PergolaMood";
import { media, Photo } from "@/components/Photo";
import { SectionMotion } from "@/components/SectionMotion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyCta } from "@/components/StickyCta";
import { copy, site, whatsappHref } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";

export const metadata: Metadata = {
  title: `${copy.solutionsPageTitle} | ${site.name}`,
  description: copy.solutionsPageMeta,
  alternates: { canonical: "/solutions/" },
  openGraph: {
    title: `${copy.solutionsPageTitle} | ${site.name}`,
    description: copy.solutionsPageMeta,
    locale: "ar_SY",
    type: "website",
    url: `${site.url}/solutions/`,
    images: [{ url: "/og-solutions.jpg", width: 1200, height: 630, alt: "نظام ألمنيوم متحرك من أعمال يعقوب للمظلات" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${copy.solutionsPageTitle} | ${site.name}`,
    description: copy.solutionsPageMeta,
    images: ["/og-solutions.jpg"],
  },
};

const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: copy.solutionsPageTitle,
  description: copy.solutionsPageMeta,
  url: `${site.url}/solutions/`,
  inLanguage: "ar",
  isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  about: copy.solutions.map((item) => ({
    "@type": "Service",
    name: item.title,
    description: item.body,
    provider: { "@id": `${site.url}/#business` },
    areaServed: site.city,
  })),
};

export default function SolutionsPage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/aluminum-roof-640.avif")}
        type="image/avif"
        media="(max-width: 900px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/aluminum-roof-960.avif")}
        type="image/avif"
        media="(min-width: 901px)"
        fetchPriority="high"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <SectionMotion />
      <div className="stripe" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero page-hero" id="top">
          <div className="hero-media">
            <Photo
              stem="aluminum-roof"
              alt="نظام ألمنيوم متحرك من أعمال يعقوب للمظلات"
              widths={[...media["aluminum-roof"].widths]}
              width={media["aluminum-roof"].width}
              height={media["aluminum-roof"].height}
              sizes="100vw"
              priority
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-pattern" aria-hidden="true" />
          <div className="wrap page-hero-stage">
            <div className="hero-copy">
              <p className="kicker">{copy.heroKicker}</p>
              <h1>{copy.solutionsPageTitle}</h1>
              <p>{copy.solutionsPageLead}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  {copy.ctaWhatsapp}
                </a>
                <a className="btn btn-secondary" href="#work">
                  {copy.nav.work}
                </a>
              </div>
              <nav className="page-jumps" aria-label="أقسام الصفحة">
                <a href="#solutions">{copy.jumpSolutions}</a>
                <a href="#services">{copy.jumpServices}</a>
                <a href="#work">{copy.jumpWork}</a>
              </nav>
            </div>
          </div>
        </section>

        <section className="section" id="solutions">
          <div className="wrap">
            <h2>{copy.solutionsTitle}</h2>
            <p className="lead">{copy.solutionsLead}</p>
            <SolutionCards />
          </div>
        </section>

        <section className="section pergola" id="services">
          <div className="wrap split">
            <div>
              <h2>{copy.pergolaTitle}</h2>
              <p className="lead">{copy.pergolaLead}</p>
              <ServicePoints items={copy.pergolaPoints} />
            </div>
            <PergolaMood />
          </div>
        </section>

        <section className="section" id="awnings">
          <div className="wrap split">
            <Photo
              stem="garden-awning"
              alt="مظلة بذراع كهربائي فوق ممر خارجي"
              widths={[...media["garden-awning"].widths]}
              width={media["garden-awning"].width}
              height={media["garden-awning"].height}
              sizes="(min-width: 760px) 520px, 100vw"
            />
            <div>
              <h2>{copy.awningTitle}</h2>
              <p className="lead">{copy.awningLead}</p>
              <ServicePoints items={copy.awningItems} light />
            </div>
          </div>
        </section>

        <section className="section" id="spaces">
          <div className="wrap">
            <h2>{copy.spacesTitle}</h2>
            <p className="lead">{copy.spacesLead}</p>
            <SpaceCards />
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <h2>{copy.workTitle}</h2>
            <p className="lead">{copy.workLead}</p>
            <Gallery />
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
      <StickyCta />
    </>
  );
}
