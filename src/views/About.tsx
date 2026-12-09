"use client";

import { useRef } from "react";
import MetaTags from "@/components/seo/MetaTags";
import { gsap, Icon, MOTION_OK, StLink, useGSAP } from "@/components/studio/motion";
import { PageHero } from "@/components/studio/PageHero";
import { CtaBlock } from "@/components/studio/CtaBlock";
import { useLocale } from "@/i18n/locale-context";
import { aboutCopy } from "@/i18n/studio-copy";

/** /about: the people behind the studio, how it started and what guides the work. */
const About = () => {
  const rootRef = useRef<HTMLElement>(null);
  const { locale } = useLocale();
  const c = aboutCopy[locale];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const photo = { trigger: ".st-about-photo", start: "top bottom", end: "center center", scrub: true };
        gsap.fromTo(
          ".st-about-photo-frame",
          { clipPath: "inset(10% 10% 10% 10% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 4px)", ease: "none", scrollTrigger: photo },
        );
        gsap.fromTo(".st-about-photo-frame img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: photo });

        gsap.fromTo(
          ".st-about-lead .w",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: { trigger: ".st-about-lead", start: "top 80%", end: "bottom 50%", scrub: true },
          },
        );

        gsap.utils.toArray<HTMLElement>(".st-principle").forEach((row) => {
          gsap.fromTo(
            row,
            { "--lit": 0 },
            {
              "--lit": 1,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 80%", end: "top 45%", scrub: true },
            },
          );
        });

        gsap.fromTo(
          ".st-about-net h2 .mask > span",
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: { trigger: ".st-about-net", start: "top 80%", end: "top 35%", scrub: true },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <>
      <MetaTags title={c.metaTitle} description={c.metaDesc} keywords="BoostAI, about, studio, AI consultant, web development" />
      <main id="contenu" tabIndex={-1} ref={rootRef}>
        <PageHero label={c.label} line1={c.line1} line2={c.line2} title={c.title} foot={<span>{c.foot}</span>}>
          <p>{c.hero}</p>
        </PageHero>

        <section className="st-about-photo" aria-label={c.photoAria}>
          <figure>
            <div className="st-about-photo-frame">
              <picture>
                <source media="(max-width: 700px)" srcSet="/images/studio/raphael-bureau.webp" />
                <img
                  src="/images/studio/raphael-bureau-large.webp"
                  alt={c.photoAlt}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <figcaption>
              <span>{c.photoCap}</span>
              <span className="serif">{c.photoRole}</span>
            </figcaption>
          </figure>
        </section>

        <section className="st-about-story" aria-labelledby="st-about-story-title">
          <div className="st-about-side">
            <p className="st-paren">{c.storySide}</p>
          </div>
          <div className="st-about-body">
            <h2 className="sr-only" id="st-about-story-title">
              {c.storyTitle}
            </h2>
            <p className="st-about-lead">
              {c.storyLead.split(" ").map((word, i) => (
                <span className="w" key={i}>
                  {word}{" "}
                </span>
              ))}
            </p>
            <div className="st-about-cols">
              <p>{c.storyP1}</p>
              <p>{c.storyP2}</p>
            </div>
            <p className="st-about-sign serif">Raphaël</p>
          </div>
        </section>

        <section className="st-about-principles" aria-labelledby="st-principles-title">
          <div className="st-about-principles-head">
            <p className="st-label">
              <b>01</b> {c.principlesLabel}
            </p>
            <h2 id="st-principles-title">
              {c.principlesTitle} <span className="serif">{c.principlesSerif}</span>
            </h2>
          </div>
          <ol className="st-principles">
            {c.principles.map((p, i) => (
              <li className="st-principle" key={p.word}>
                <span className="n">0{i + 1}</span>
                <h3>{p.word}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="st-about-net" aria-labelledby="st-net-title">
          <div className="st-about-stats">
            {c.stats.map((s) => (
              <div className="st-stat" key={s.value + s.text}>
                <b>{s.value}</b>
                <span>{s.text}</span>
              </div>
            ))}
          </div>
          <div className="st-about-net-body">
            <h2 id="st-net-title">
              <span className="mask">
                <span>{c.netTitle1}</span>
              </span>{" "}
              <span className="mask">
                <span className="serif">{c.netTitle2}</span>
              </span>
            </h2>
            <p>{c.netText}</p>
            <div className="st-about-links">
              <StLink href="/#methode" className="st-link" cursor="Lire">
                {c.methodLink} <Icon name="arrow" />
              </StLink>
              <StLink href="/realisations" className="st-link" cursor="Voir">
                {c.workLink} <Icon name="arrow" />
              </StLink>
            </div>
          </div>
        </section>

        <CtaBlock line1={c.cta1} line2={c.cta2} />
      </main>
    </>
  );
};

export default About;
