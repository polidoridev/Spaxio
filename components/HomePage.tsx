"use client";

import { useState } from "react";
import Image from "next/image";
import MarketingHero from "./MarketingHero";
import WebsiteOffer from "./WebsiteOffer";
import InquiryForm from "./InquiryForm";
import ScrollReveal from "./ScrollReveal";
import { projects } from "@/lib/projects";
import "./creator.css";

const INSTAGRAM = "https://www.instagram.com/polidori.dev/";
const copy = {
  en: {
    work: "Work", pricing: "Pricing", story: "About", contact: "Start a project", eyebrow: "Custom websites for businesses",
    headline: "Your business. A website that works.", lead: "Custom websites designed and built by Stefano Polidori. Fast, mobile-friendly, and set up to be found on Google.", explore: "See my work",
    selected: "Selected work.", selectedBody: "A few of the websites I have designed and built for businesses.", visit: "Visit site", empty: "New projects are being added here. Ask me for examples in the meantime.",
    aboutTitle: "A developer who builds it with you.", aboutBody: "I’m Stefano Polidori. I design and build custom websites for businesses that want to look credible online, explain what they do clearly, and turn visitors into inquiries. You work directly with me, from the first call to launch day.", aboutSecond: "No page builders or bloated templates. Every site is written by hand, so it loads fast, works on every screen, and is easy to grow later.",
    services: [["Website design", "Layouts built around how your customers decide, with your brand front and center.", "/website-design"], ["Website development", "Fast, responsive code with working forms, analytics, and clean structure.", "/website-development"], ["SEO", "The technical groundwork and page structure that help people find you on Google.", "/seo"], ["Hosting and care", "Hosting, updates, backups, and monthly reports once your site is live.", "/website-hosting"]],
    cta: "Let’s build your website.", ctaBody: "Tell me about your business and what you need. I’ll reply with next steps and a clear quote.", footer: "Custom websites for businesses.", privacy: "Privacy", theme: "Change color theme", nav: "Main navigation", skip: "Skip to work",
  },
  fr: {
    work: "Réalisations", pricing: "Tarifs", story: "À propos", contact: "Démarrer un projet", eyebrow: "Sites web sur mesure pour entreprises",
    headline: "Votre entreprise. Un site qui travaille pour vous.", lead: "Des sites web sur mesure conçus et développés par Stefano Polidori. Rapides, adaptés au mobile et prêts à être trouvés sur Google.", explore: "Voir mes réalisations",
    selected: "Réalisations choisies.", selectedBody: "Quelques sites que j’ai conçus et développés pour des entreprises.", visit: "Visiter le site", empty: "De nouveaux projets seront ajoutés ici. Demandez-moi des exemples en attendant.",
    aboutTitle: "Un développeur qui construit avec vous.", aboutBody: "Je suis Stefano Polidori. Je conçois et développe des sites sur mesure pour les entreprises qui veulent inspirer confiance, expliquer clairement leurs services et transformer les visites en demandes. Vous travaillez directement avec moi, du premier appel à la mise en ligne.", aboutSecond: "Pas de constructeur de pages ni de modèle alourdi. Chaque site est codé à la main pour être rapide, fonctionner sur tous les écrans et évoluer facilement.",
    services: [["Design de site web", "Des mises en page pensées pour vos clients, avec votre marque au premier plan.", "/website-design"], ["Développement web", "Un code rapide et adaptatif, avec formulaires, analytique et structure claire.", "/website-development"], ["SEO", "Les bases techniques et la structure qui aident les gens à vous trouver sur Google.", "/seo"], ["Hébergement et entretien", "Hébergement, mises à jour, sauvegardes et rapports mensuels après la mise en ligne.", "/website-hosting"]],
    cta: "Construisons votre site web.", ctaBody: "Parlez-moi de votre entreprise et de vos besoins. Je vous répondrai avec les prochaines étapes et une soumission claire.", footer: "Sites web sur mesure pour entreprises.", privacy: "Confidentialité", theme: "Changer le thème", nav: "Navigation principale", skip: "Aller aux réalisations",
  },
};

const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "fr">("en");
  const [theme, setTheme] = useState<"light" | "dark" | undefined>();
  const t = copy[lang];
  return (
    <main className="cr-page" data-theme={theme}>
    <ScrollReveal />
      <a className="cr-skip" href="#work">{t.skip}</a>
      <header className="cr-header">
        <a href="#top" className="cr-brand" aria-label="Polidori Dev"><Image src="/logo.png" alt="" width={32} height={32} /><span>Polidori Dev</span></a>
        <nav aria-label={t.nav}>
          <a href="#work">{t.work}</a><a className="aim-nav-extra" href="#pricing">{t.pricing}</a><a href="#about">{t.story}</a><a className="cr-nav-contact" href="#contact">{t.contact} <span aria-hidden="true">↗</span></a>
          <button onClick={() => { const next = lang === "en" ? "fr" : "en"; setLang(next); document.documentElement.lang = next; }} aria-label={lang === "en" ? "FR - Passer en français" : "EN - Switch to English"}>{lang === "en" ? "FR" : "EN"}</button>
          <button className="cr-theme" aria-label={t.theme} onClick={() => setTheme((theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark" ? "light" : "dark")}>◐</button>
        </nav>
      </header>
      <MarketingHero language={lang}>
        <div className="cr-hero-inner">
          <p className="cr-eyebrow">{t.eyebrow}</p>
          <h1>{t.headline}</h1>
          <div className="cr-hero-bottom"><p>{t.lead}</p><a className="cr-button cr-button-light" href="#work">{t.explore} <span aria-hidden="true">↗</span></a></div>
        </div>
      </MarketingHero>
      <section id="about" className="cr-about cr-wrap" aria-labelledby="about-title"><h2 id="about-title">{t.aboutTitle}</h2><div className="cr-about-body"><p>{t.aboutBody}</p><p>{t.aboutSecond}</p><div className="cr-services">{t.services.map(([title, desc, href]) => <a key={title} href={href} className="cr-service-link"><h3>{title} <span aria-hidden="true">↗</span></h3><p>{desc}</p></a>)}</div></div></section>
      <section id="work" className="cr-work cr-wrap" aria-labelledby="work-title">
        <div className="cr-section-intro"><h2 id="work-title">{t.selected}</h2><p>{t.selectedBody}</p></div>
        {projects.length > 0 ? <div className="cr-project-grid">{projects.map(project => <a key={project.url} className="cr-project" href={project.url} target="_blank" rel="noreferrer">
          <div className="cr-project-media">{project.image ? <Image src={project.image} alt={`${project.name} website`} width={1600} height={1000} sizes="(max-width: 767px) 100vw, 50vw" /> : <span>{domain(project.url)}</span>}</div>
          <div className="cr-film-caption"><h3>{project.name}</h3><span>{project.category[lang]}</span></div>
          <p>{project.description[lang]}</p>
          <span className="cr-text-link">{t.visit} ↗</span>
        </a>)}</div> : <p className="cr-project-empty">{t.empty}</p>}
      </section>
      <WebsiteOffer language={lang} />
      <section id="contact" className="cr-contact cr-wrap"><h2>{t.cta}</h2><p>{t.ctaBody}</p><InquiryForm language={lang} /><a className="cr-email" href="mailto:contact@polidori.dev">contact@polidori.dev</a></section>
      <footer className="cr-footer cr-wrap"><a href="#top" className="cr-footer-brand">Polidori Dev</a><p>{t.footer}</p><div><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram ↗</a><a href="/privacy-policy">{t.privacy}</a><span>© 2026</span></div></footer>
    </main>
  );
}
