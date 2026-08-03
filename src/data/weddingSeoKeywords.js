/**
 * Comprehensive wedding-page SEO keyword index.
 * Rendered via SeoCrawlerIndex — in DOM for crawlers, visually hidden for users.
 */
import { SITE_NAME } from "./seoData";
import {
  PRIMARY_KEYWORDS,
  CHENNAI_AREAS,
  TAMIL_NADU_CITIES,
  ANDHRA_PRADESH_CITIES,
  TELANGANA_CITIES,
  GLOBAL_ONLINE_REGIONS,
  WEDDING_OCCASIONS,
} from "./seoData";
import { CHENNAI_AREA_PAGES, getAreaPath } from "./chennaiAreaPages";
import { CITY_SEO_PAGES, getCityPath } from "./citySeoPages";

const LONG_TAIL_PHRASES = [
  "Kerala Chenda Melam for wedding",
  "Kerala style traditional Chenda Melam",
  "Chenda Melam Chennai",
  "Chenda Melam for Wedding",
  "Wedding Chenda Melam Chennai",
  "Kerala Chenda Melam Chennai",
  "Chenda Melam Booking Chennai",
  "Book Chenda Melam Chennai",
  "Chenda Melam Near Me",
  "Chenda Melam Team Chennai",
  "Traditional Chenda Melam Chennai",
  "Kerala Wedding Band Chennai",
  "Wedding Melam Chennai",
  "Chenda Melam Price Chennai",
  "Chenda Melam Cost Chennai",
  "Chenda Melam Artists Chennai",
  "Chenda Melam Group Chennai",
  "Book Chenda Melam",
  "Chenda Melam booking",
  "Chenda Melam near me",
  "Chenda Melam price Chennai",
  "Chenda Melam cost Chennai",
  "Chenda Melam contact number",
  "Chenda Melam WhatsApp booking",
  "Book Kerala Melam online",
  "luxury wedding Chenda Melam",
  "wedding entrance Chenda Melam Chennai",
  "groom entry Chenda Melam Chennai",
  "top Chenda Melam Chennai",
  "Kerala melam team",
  "Kerala traditional music group Chennai",
  "Kerala cultural band Chennai",
  "South Indian wedding band",
  "Panchari Melam Chennai",
  "Panchavadyam Chennai",
  "Chenda Melam wedding",
  "Chenda Melam marriage",
  "Chenda Melam function",
  "Chenda Melam event",
  "Chenda Melam for Muhurtham",
  "Wedding Chenda Melam Tamil Nadu",
  "Wedding Chenda Melam Andhra Pradesh",
  "Wedding Chenda Melam Telangana",
  "Chenda Melam for wedding Tamil Nadu",
  "Chenda Melam for wedding Andhra Pradesh",
  "Chenda Melam for wedding Telangana",
  "Online Chenda Melam Class",
  "Online Chenda Melam Classes Global",
  "Chenda Melam Classes Chennai",
  "Kerala Melam Chennai",
  "Kerala Band Chennai",
  "Kerala Wedding Orchestra",
  "Temple Melam Chennai",
  "Kerala Traditional Music Chennai",
  "Traditional Kerala Music",
  "Best Chenda Melam Chennai",
  "Affordable Chenda Melam Chennai",
  "Premium Chenda Melam Chennai",
  "Experienced Chenda Melam Artists",
  "Chenda Melam Chennai Price",
  "Kerala Melam Booking Chennai",
  "Chenda Melam Team Contact",
  "Temple Festival Band",
  "Wedding Entry Music",
  "Groom Entry Band",
  "Wedding Entertainment",
  "Best Chenda Melam team in Chennai",
  "Book Kerala Chenda Melam for wedding in Chennai",
  "Traditional Chenda Melam for marriage",
  "Affordable Chenda Melam booking Chennai",
  "Kerala Chenda Melam near me",
  "Premium Kerala Melam for weddings",
  "Chenda Melam artists for temple festivals",
  "Chenda Melam performance in Chennai",
  "Chenda Melam booking online Chennai",
  "Traditional Wedding Band Chennai",
  "Temple Music Band Chennai",
  "Live Percussion Band Chennai",
  "Indian Traditional Band",
  "Cultural Music Performance Chennai",
  "Wedding Drummers Chennai",
];

const EXTRA_OCCASION_KEYWORDS = [
  "Corporate Event Chenda Melam",
  "Inauguration Chenda Melam",
  "Birthday Chenda Melam",
  "Cultural Event Chenda Melam",
];

const buildAreaLinks = () =>
  CHENNAI_AREA_PAGES.map((a) => ({
    label: `Chenda Melam ${a.name}`,
    labelAlt: `Kerala Chenda Melam for wedding ${a.name} Chennai`,
    href: getAreaPath(a.slug),
  }));

const buildCityLinks = (cities, stateLabel) =>
  cities.map((city) => {
    const page = CITY_SEO_PAGES.find((c) => c.name === city);
    return {
      label: `Chenda Melam ${city}`,
      labelAlt: `Kerala Chenda Melam for wedding ${city} ${stateLabel}`,
      href: page ? getCityPath(page.slug) : null,
    };
  });

const buildChennaiAreaTags = () =>
  CHENNAI_AREAS.map((area) => {
    const page = CHENNAI_AREA_PAGES.find((a) => a.name === area);
    return {
      label: `Chenda Melam ${area}`,
      href: page ? getAreaPath(page.slug) : null,
    };
  });

export const WEDDING_SEO_INDEX = {
  siteName: SITE_NAME,
  primaryKeywords: [...new Set([...PRIMARY_KEYWORDS, ...LONG_TAIL_PHRASES])],
  occasions: [...WEDDING_OCCASIONS.map((o) => o.title), ...EXTRA_OCCASION_KEYWORDS],
  occasionDescriptions: WEDDING_OCCASIONS.map((o) => `${o.title} — ${o.desc}`),
  globalRegions: GLOBAL_ONLINE_REGIONS.map((r) => `Online Chenda Melam classes ${r}`),
  chennaiAreas: buildChennaiAreaTags(),
  chennaiAreaPages: buildAreaLinks(),
  tamilNadu: buildCityLinks(TAMIL_NADU_CITIES, "Tamil Nadu"),
  andhraPradesh: buildCityLinks(ANDHRA_PRADESH_CITIES, "Andhra Pradesh"),
  telangana: buildCityLinks(TELANGANA_CITIES, "Telangana"),
  allCityPages: CITY_SEO_PAGES.map((c) => ({
    label: `Chenda Melam ${c.name}`,
    labelAlt: `Kerala Chenda Melam for wedding ${c.name} ${c.state}`,
    href: getCityPath(c.slug),
  })),
};
