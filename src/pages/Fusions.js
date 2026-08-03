import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import BrandSpecialties from "../components/BrandSpecialties";
import { PAGE_SEO } from "../data/seoData";
import { SEO_IMAGES } from "../data/seoImages";
import { CONTACT } from "../data/contactInfo";
import {
  fusionsIntro,
  fusionStyles,
  fusionHighlights,
  fusionFaqs,
} from "../data/fusionsData";
import "../styles/Fusions.css";

const Fusions = () => (
  <div className="fusions-page">
    <SEO
      title={PAGE_SEO.fusions.title}
      description={PAGE_SEO.fusions.description}
      path={PAGE_SEO.fusions.path}
      ogImage={SEO_IMAGES.fusions}
    />

    <header className="fusions-header">
      <span className="fusions-eyebrow">{fusionsIntro.eyebrow}</span>
      <h1 className="fusions-title">{fusionsIntro.title}</h1>
      <p className="fusions-subtitle">{fusionsIntro.subtitle}</p>
      <BrandSpecialties className="fusions-specialties" />
      <div className="fusions-hero-actions">
        <a
          href={CONTACT.whatsapp}
          className="fusions-btn primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Book Fusion Melam
        </a>
        <Link to="/chenda-melam-chennai" className="fusions-btn outline">
          Wedding Melam
        </Link>
      </div>
    </header>

    <section className="fusions-intro-note">
      <p>{fusionsIntro.note}</p>
    </section>

    <section className="fusions-highlights" aria-label="Why book fusion Melam">
      {fusionHighlights.map((item) => (
        <article className="fusions-highlight-card" key={item.title}>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
        </article>
      ))}
    </section>

    <section className="fusions-styles">
      <h2 className="fusions-section-title">Fusion Styles We Offer</h2>
      <p className="fusions-section-lead">
        Choose a ready format or tell us your mix — we build Chenda Melam fusion sets for Chennai weddings,
        temple stages, and cultural collaborations.
      </p>

      <div className="fusions-grid">
        {fusionStyles.map((style) => (
          <article className="fusion-card" id={style.id} key={style.id}>
            <span className="fusion-card-tag">{style.tag}</span>
            <h3 className="fusion-card-title">{style.title}</h3>
            <p className="fusion-card-summary">{style.summary}</p>
            <p className="fusion-card-details">{style.details}</p>

            <div className="fusion-card-block">
              <h4>Instruments</h4>
              <div className="fusion-tags">
                {style.instruments.map((inst) => (
                  <span key={inst}>{inst}</span>
                ))}
              </div>
            </div>

            <div className="fusion-card-block">
              <h4>Best for</h4>
              <ul>
                {style.occasions.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="fusions-links">
      <h2 className="fusions-section-title">Explore Related Pages</h2>
      <div className="fusions-link-row">
        <Link to="/instruments">Kerala Instruments</Link>
        <Link to="/melams">Melam Forms</Link>
        <Link to="/programs">All Programs</Link>
        <Link to="/gallery">Performance Gallery</Link>
        <Link to="/chenda-classes-chennai">Learn Chenda Melam</Link>
      </div>
    </section>

    <section className="fusions-faq">
      <h2 className="fusions-section-title">Fusion Melam FAQs</h2>
      <div className="fusions-faq-list">
        {fusionFaqs.map((item) => (
          <details className="fusions-faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>

    <section className="fusions-cta">
      <h2>Ready to book Chenda Melam fusion in Chennai?</h2>
      <p>
        Share your date, venue, and preferred instruments — we will suggest a fusion lineup and quote.
      </p>
      <div className="fusions-hero-actions">
        <a
          href={CONTACT.whatsapp}
          className="fusions-btn primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Now
        </a>
        <Link to="/contact?type=wedding&form=open" className="fusions-btn outline">
          Request a Quote
        </Link>
      </div>
    </section>
  </div>
);

export default Fusions;
