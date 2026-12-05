import WebsiteOffer from "./WebsiteOffer";
import InquiryForm from "./InquiryForm";
import ScrollReveal from "./ScrollReveal";
import { seoServicePages, type SeoPage } from "@/lib/seoServiceContent";
import "./creator.css";

const SITE_URL = "https://polidori.dev";
const SITE_NAME = "Polidori Dev";
const EMAIL = "contact@polidori.dev";
const PHONE = "+15145160515";
const INSTAGRAM = "https://www.instagram.com/polidori.dev/";

function serviceJsonLd(content: SeoPage) {
  const pageUrl = `${SITE_URL}/${content.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: content.serviceName, item: pageUrl }] },
      {
        "@type": "Service", "@id": `${pageUrl}#service`, name: content.serviceName, serviceType: content.primaryKeyword, description: content.serviceDescription,
        provider: { "@type": "ProfessionalService", name: SITE_NAME, url: SITE_URL, telephone: PHONE, email: EMAIL, address: { "@type": "PostalAddress", addressCountry: "CA" } },
        areaServed: [{ "@type": "Country", name: "Canada" }],
        hasOfferCatalog: { "@type": "OfferCatalog", name: `${content.serviceName} deliverables`, itemListElement: content.deliverables.map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) },
      },
      { "@type": "FAQPage", mainEntity: content.faq.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
    ],
  };
}

export default function ServicesPage({ service }: { service?: SeoPage }) {
  return <main className="cr-page cr-services-page">
    <ScrollReveal />
    {service && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }} />}
    <header className="cr-services-header cr-wrap"><a className="cr-brand" href="/">Polidori Dev</a><a className="cr-text-link" href={service ? "/services" : "/#work"}>{service ? "All services" : "See my work"} ↗</a></header>
    <section className="cr-wrap cr-services-intro">
      {service ? <>
        <p className="cr-eyebrow">{service.eyebrow}</p>
        <h1>{service.title}</h1><p>{service.lead}</p>
      </> : <>
        <p className="cr-eyebrow">Services</p>
        <h1>Websites that<br/>work for you.</h1><p>Design, development, SEO, and hosting for businesses. You work directly with me from the first call to launch day.</p>
      </>}
      <a className="cr-button" href="#inquiry">Start your project ↗</a>
    </section>
    {service ? <>
      <section className="cr-wrap cr-services-detail" aria-label={service.serviceName}>
        <div className="cr-services">{service.sections.map(section => <div key={section.title}><h2>{section.title}</h2><p>{section.body}</p></div>)}</div>
        <div className="cr-services-deliverables"><h2>What you get</h2><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>
      <section className="cr-wrap aim-section aim-faq"><h2>Common questions</h2><div>{service.faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
    </> : <>
      <section className="cr-wrap cr-services-detail" aria-label="Website services">
        <div className="cr-services">{Object.values(seoServicePages).map(page => <a key={page.slug} href={`/${page.slug}`} className="cr-service-link"><h2>{page.serviceName} <span aria-hidden="true">↗</span></h2><p>{page.lead}</p></a>)}</div>
      </section>
      <WebsiteOffer contactHref="#inquiry" />
    </>}
    <section id="inquiry" className="cr-wrap cr-services-inquiry"><h2>Let’s talk about your website.</h2><InquiryForm /></section>
    <footer className="cr-footer cr-wrap"><a className="cr-footer-brand" href="/">Polidori Dev</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><div><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram ↗</a><a href="/privacy-policy">Privacy</a></div></footer>
  </main>;
}
