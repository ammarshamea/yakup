import { ContactForm } from "@/components/ContactForm";
import { copy, site, telHref } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";

export function ContactSection() {
  return (
    <section className="section contact" id="contact">
      <div className="contact-pattern" aria-hidden="true" />
      <div className="wrap">
        <img
          src={assetPath("/brand/logo-reversed.svg")}
          alt="يعقوب للمظلات"
          width={180}
          height={89}
          loading="lazy"
          fetchPriority="low"
        />
        <h2>{copy.contactTitle}</h2>
        <p className="lead">{copy.contactLead}</p>
        <div className="contact-layout">
          <ContactForm />
          <div className="contact-side">
            <div className="hero-actions contact-actions">
              <a className="btn btn-secondary" href={telHref(site.phones.primary)}>
                {copy.ctaCallPrimary}
              </a>
              <a className="btn btn-secondary" href={telHref(site.phones.secondary)}>
                {copy.ctaCall}
              </a>
            </div>
            <div className="contact-grid">
              <div className="contact-card">
                <h3>{copy.contactPhone}</h3>
                <p dir="ltr">
                  <a href={telHref(site.phones.primary)}>{site.phones.primary}</a>
                  {" - "}
                  <a href={telHref(site.phones.secondary)}>{site.phones.secondary}</a>
                </p>
              </div>
              <div className="contact-card">
                <h3>{copy.contactAddress}</h3>
                <p>{site.address}</p>
                <p>
                  <a href={site.maps} target="_blank" rel="noopener noreferrer">
                    {copy.mapsLabel}
                  </a>
                </p>
              </div>
              <div className="contact-card">
                <h3>{copy.contactSocial}</h3>
                <p>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" dir="ltr">
                    {site.instagramHandle}
                  </a>
                  {" | "}
                  <a href={site.facebook} target="_blank" rel="noopener noreferrer" dir="ltr">
                    fb.com/yakobjamal4
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
