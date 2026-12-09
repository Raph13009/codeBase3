"use client";

import MetaTags from "@/components/seo/MetaTags";
import { PageHero } from "@/components/studio/PageHero";
import { Contact as ContactForm } from "@/components/studio/sections/Contact";
import { useLocale } from "@/i18n/locale-context";
import { contactCopy } from "@/i18n/studio-copy";

/** /contact: short hero, then the brief form with the email and what happens next. */
const Contact = () => {
  const { locale } = useLocale();
  const c = contactCopy[locale];

  return (
    <>
      <MetaTags title={c.metaTitle} description={c.metaDesc} keywords={c.keywords} />
      <main id="contenu" tabIndex={-1}>
        <PageHero
          label={c.label}
          line1={c.line1}
          line2={c.line2}
          title={c.title}
          height="md"
          foot={<span className="st-badge">{c.badge}</span>}
        >
          <p>{c.hero}</p>
        </PageHero>
        <ContactForm variant="page" />
      </main>
    </>
  );
};

export default Contact;
