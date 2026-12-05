"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Elements that fade up on their own as they scroll into view. */
const SINGLES = [
  ".cr-section-intro > *", ".cr-about > h2", ".cr-about-body > p", ".aim-direction", ".aim-faq > h2",
  ".cr-project-empty", ".cr-contact > h2", ".cr-contact > p", ".cr-contact .cr-inquiry", ".cr-email",
  ".cr-services-intro > *", ".cr-services-deliverables", ".cr-services-inquiry > h2", ".cr-services-inquiry .cr-inquiry",
].join(",");
/* Containers whose children arrive one after another. */
const GROUPS = [".cr-about .cr-services", ".cr-services-detail .cr-services", ".aim-benefits", ".aim-retainer-grid", ".aim-process", ".aim-faq > div", ".cr-project-grid"];

export default function ScrollReveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const singles = gsap.utils.toArray<HTMLElement>(SINGLES);
      const groups = GROUPS.flatMap(selector => gsap.utils.toArray<HTMLElement>(selector));

      gsap.set(singles, { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch(singles, {
        start: "top 88%",
        once: true,
        onEnter: batch => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12, overwrite: true }),
      });

      groups.forEach(group => {
        const items = Array.from(group.children) as HTMLElement[];
        gsap.set(items, { autoAlpha: 0, y: 48 });
        ScrollTrigger.create({
          trigger: group,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(items, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, overwrite: true }),
        });
      });

      // Project screenshots settle into place as their card arrives.
      gsap.utils.toArray<HTMLElement>(".cr-project-media img").forEach(img => {
        gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom 60%", scrub: true } });
      });

      // Large section headings drift slightly slower than the page.
      gsap.utils.toArray<HTMLElement>(".cr-section-intro > h2, .cr-contact > h2").forEach(heading => {
        gsap.to(heading, { yPercent: -18, ease: "none", scrollTrigger: { trigger: heading, start: "top bottom", end: "bottom top", scrub: true } });
      });

      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, []);
  return null;
}
