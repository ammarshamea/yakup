import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ContactSection } from "@/components/ContactSection";
import { FaqList } from "@/components/FaqList";
import { Gallery } from "@/components/Gallery";
import { HeroStage } from "@/components/HeroStage";
import { FaqJsonLd } from "@/components/JsonLd";
import { LogoIntro } from "@/components/LogoIntro";
import { ServicePoints, SolutionCards, WhyCards } from "@/components/OfferBoards";
import { PergolaMood } from "@/components/PergolaMood";
import { media, Photo } from "@/components/Photo";
import { SectionMotion } from "@/components/SectionMotion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyCta } from "@/components/StickyCta";
import { copy } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";

const introSvg = readFileSync(join(process.cwd(), "public/brand/logo-intro.svg"), "utf8");

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/hero-night-800.avif")}
        type="image/avif"
        media="(max-width: 900px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/hero-night-1280.avif")}
        type="image/avif"
        media="(min-width: 901px)"
        fetchPriority="high"
      />
      <FaqJsonLd />
      <LogoIntro svg={introSvg} />
      <SectionMotion />
      <div className="stripe" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="top">
          <div className="hero-media">
            <Photo
              stem="hero-night"
              alt="برغولا بإضاءة خطية ليلاً من أعمال يعقوب للمظلات"
              widths={[...media["hero-night"].widths]}
              width={media["hero-night"].width}
              height={media["hero-night"].height}
              sizes="100vw"
              priority
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-pattern" aria-hidden="true" />
          <HeroStage svg={introSvg} />
        </section>

        <section className="section about" id="about">
          <div className="wrap">
            <h2>{copy.aboutTitle}</h2>
            <p className="about-lead-title">{copy.aboutLead}</p>
            <p className="lead">{copy.aboutBody}</p>
            <div className="about-grid">
              <Photo
                stem="night-wide"
                alt="برغولا ليلية بإضاءة خطية من أعمال يعقوب للمظلات"
                widths={[...media["night-wide"].widths]}
                width={media["night-wide"].width}
                height={media["night-wide"].height}
                sizes="(min-width: 760px) 420px, 100vw"
              />
              <div className="about-copy">
                <div className="about-facts">
                  {copy.aboutFacts.map((item) => (
                    <article className="about-fact" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </article>
                  ))}
                </div>
                <div className="quotes">
                  <p className="quote">{copy.aboutQuote}</p>
                  <p className="quote">{copy.aboutQuote2}</p>
                </div>
              </div>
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

        <section className="section pergola" id="pergolas">
          <div className="wrap split">
            <div>
              <h2>{copy.pergolaTitle}</h2>
              <p className="lead">{copy.pergolaLead}</p>
              <ServicePoints items={copy.pergolaPoints} />
            </div>
            <PergolaMood />
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <h2>{copy.workTitle}</h2>
            <p className="lead">{copy.workLead}</p>
            <Gallery />
          </div>
        </section>

        <section className="section" id="why">
          <div className="wrap">
            <h2>{copy.whyTitle}</h2>
            <p className="lead">{copy.whyQuote}</p>
            <WhyCards />
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap">
            <h2>{copy.faqTitle}</h2>
            <FaqList />
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
      <StickyCta />
    </>
  );
}
