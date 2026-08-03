import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import BrandSpecialties from "../components/BrandSpecialties";
import ServiceAreasHub from "../components/ServiceAreasHub";
import { CONTACT } from "../data/contactInfo";
import { BRAND_TAGLINE } from "../data/brandMessaging";
import { SITE_NAME } from "../data/seoData";
import {
  PAGE_SEO,
  WEDDING_OCCASIONS,
  SEO_FAQ,
  getLocalBusinessSchema,
  getFaqSchema,
} from "../data/seoData";
import { SEO_IMAGES } from "../data/seoImages";
import { publicImage, WEDDING_IMAGES } from "../data/pageImages";
import "../styles/SeoPages.css";

const PERFORMANCE_SHOWCASE = [
  { src: WEDDING_IMAGES.ensemble, alt: "Live Chenda Melam ensemble" },
  { src: WEDDING_IMAGES.groomEntry, alt: "Procession and entry performance" },
  { src: WEDDING_IMAGES.ceremony, alt: "Wedding celebration melam" },
  { src: WEDDING_IMAGES.reception, alt: "Reception and hall performance" },
  { src: WEDDING_IMAGES.night, alt: "Evening wedding ensemble" },
  { src: WEDDING_IMAGES.temple, alt: "Temple and cultural stage" },
];

const WHY_BOOK = [
  {
    title: "Professional Chenda Melam Artists",
    text: "Experienced artists led by Thiruvambady Vineesh Maarar — 30+ years in Kerala temple melam and wedding performances.",
  },
  {
    title: "Premium & Affordable Packages",
    text: "From compact wedding-entry ensembles to full Panchari Melam — transparent pricing for every budget.",
  },
  {
    title: "All Chennai Areas Covered",
    text: "We travel across Chennai for weddings — punctual, professionally dressed artists for every neighbourhood.",
  },
];

const ChendaMelamChennai = () => (
  <>
    <SEO
      title={PAGE_SEO.wedding.title}
      description={PAGE_SEO.wedding.description}
      path={PAGE_SEO.wedding.path}
      ogImage={SEO_IMAGES.wedding}
      jsonLd={{ "@context": "https://schema.org", "@graph": [getLocalBusinessSchema(), getFaqSchema()] }}
    />

    <main className="seo-page">
      <section
        className="seo-hero-banner"
        style={{ backgroundImage: `url(${publicImage(WEDDING_IMAGES.hero)})` }}
      >
        <div className="seo-hero-banner__overlay" />
        <div className="seo-hero-banner__content">
          <span className="seo-eyebrow">{BRAND_TAGLINE}</span>
          <h1>Chenda Melam for Wedding in Chennai</h1>
          <p className="seo-hero-lead">
            Book <strong>Kerala style traditional Chenda Melam specialists</strong> for your marriage across{" "}
            <strong>Chennai</strong>, <strong>Tamil Nadu</strong>, <strong>Andhra Pradesh</strong>, and{" "}
            <strong>Telangana</strong>. {SITE_NAME} delivers authentic Kerala Chenda Melam for wedding — groom entry, bride entry, baraat, reception, and muhurtham.
          </p>
          <BrandSpecialties compact className="seo-hero-specialties" />
          <div className="seo-cta-row">
            <a href={CONTACT.whatsapp} className="seo-cta primary" target="_blank" rel="noopener noreferrer">
              WhatsApp Booking
            </a>
            <a href={`tel:${CONTACT.phoneTel}`} className="seo-cta secondary">Call {CONTACT.phone}</a>
            <Link to="/contact?type=wedding&form=open" className="seo-cta outline">Get Quote</Link>
          </div>
        </div>
      </section>

      <div className="seo-page-inner">
        <section className="seo-section">
          <h2>Why Book Our Chenda Melam Chennai Team?</h2>
          <div className="seo-cards">
            {WHY_BOOK.map((item) => (
              <article className="seo-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-section">
          <h2>Wedding Chenda Melam Services</h2>
          <p className="seo-section-intro">
            Traditional <strong>Kerala Chenda Melam for wedding</strong> and live percussion for every moment of your marriage celebration.
          </p>
          <div className="seo-grid-2">
            {WEDDING_OCCASIONS.map((o) => (
              <article className="seo-card" key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
              </article>
            ))}
          </div>
          <p className="seo-text-block">
            From groom entry and baraat to reception and muhurtham — we tailor every performance to your venue, guest count, and traditions.
          </p>
        </section>

        <section className="seo-section seo-photo-showcase" aria-label="Wedding performance photos">
          <h2>Our Wedding Melam in Action</h2>
          <p className="seo-section-intro">
            Moments from live Kerala Chenda Melam performances at weddings, processions, and celebrations across Chennai and South India.
          </p>
          <div className="seo-photo-showcase__grid">
            {PERFORMANCE_SHOWCASE.map((item) => (
              <figure className="seo-photo-showcase__item" key={item.src}>
                <img src={publicImage(item.src)} alt={item.alt} loading="lazy" />
              </figure>
            ))}
          </div>
          <div className="seo-link-hub">
            <Link to="/gallery">View full gallery →</Link>
          </div>
        </section>

        <section className="seo-section seo-coverage-summary">
          <h2>Where We Perform</h2>
          <p className="seo-section-intro">
            Kerala Chenda Melam for wedding across <strong>Chennai</strong>, <strong>Tamil Nadu</strong>,{" "}
            <strong>Andhra Pradesh</strong>, and <strong>Telangana</strong>. Share your date and venue — we will confirm team availability and pricing.
          </p>
          <div className="seo-cta-row">
            <a href={CONTACT.whatsapp} className="seo-cta primary" target="_blank" rel="noopener noreferrer">
              Check Availability on WhatsApp
            </a>
            <Link to="/contact?type=wedding&form=open" className="seo-cta outline">Request a Quote</Link>
          </div>
        </section>

        <ServiceAreasHub />

        <section className="seo-section">
          <h2>Kerala Melam & Traditional Music Chennai</h2>
          <p className="seo-text-block">
            Beyond wedding Chenda Melam, we offer <Link to="/melams">Panchari Melam Chennai</Link>,{" "}
            <Link to="/programs">Panchavadyam Chennai</Link>, and full <strong>Kerala traditional music group Chennai</strong> ensembles.
            As a leading <strong>Kerala cultural band Chennai</strong> and <strong>South Indian wedding band</strong>,
            we bring Thrissur Pooram-level artistry to your function.
          </p>
          <div className="seo-link-hub">
            <Link to="/melams">Panchari Melam & Melam Forms →</Link>
            <Link to="/programs">All Programs & Performances →</Link>
            <Link to="/fusions">Chenda Melam Fusion →</Link>
            <Link to="/chenda-classes-chennai">Online Chenda Melam Classes Global →</Link>
            <Link to="/gallery">Performance Gallery →</Link>
          </div>
        </section>

        <section className="seo-section">
          <h2>Booking & Pricing</h2>
          <p className="seo-text-block">
            Pricing depends on team size, duration, and travel. Contact us for a transparent quote — we respond quickly on WhatsApp.
          </p>
          <div className="seo-cta-row">
            <a href={CONTACT.whatsapp} className="seo-cta primary" target="_blank" rel="noopener noreferrer">
              Chenda Melam WhatsApp Booking
            </a>
            <Link to="/contact?type=wedding&form=open" className="seo-cta outline">Book Now</Link>
          </div>
        </section>

        <section className="seo-section seo-faq">
          <h2>Frequently Asked Questions</h2>
          {SEO_FAQ.map((item) => (
            <details className="seo-faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <section className="seo-section seo-internal-links">
          <h2>Explore {SITE_NAME}</h2>
          <nav className="seo-link-hub" aria-label="Related pages">
            <Link to="/">Home</Link>
            <Link to="/chenda-classes-chennai">Chenda Melam Classes Chennai</Link>
            <Link to="/courses">All Courses</Link>
            <Link to="/melams">Kerala Melam Forms</Link>
            <Link to="/fusions">Chenda Melam Fusion</Link>
            <Link to="/programs">Wedding & Event Programs</Link>
            <Link to="/testimonials">Client Testimonials</Link>
            <Link to="/contact">Contact & Booking</Link>
          </nav>
        </section>
      </div>
    </main>
  </>
);

export default ChendaMelamChennai;
