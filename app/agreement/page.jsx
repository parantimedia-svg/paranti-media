import Link from "next/link";
import Logo from "@/components/Logo";
import { AGREEMENT } from "@/data/agreement";
import { SITE } from "@/data/site";

/* ==========================================================================
   /agreement — the service agreement, as a page

   Deliberately NOT the one-page shell. The home page carries a smooth-scroll
   driver, an intro film, a custom cursor, a scroll rail, an atmosphere layer
   and a dozen reveal animations; a contract wants none of that. Someone
   reading this is looking something up, probably with the signed PDF open
   beside them, and every one of those would be in the way.

   So: a server component, no client JavaScript at all, and a plain anchored
   list. It still inherits every brand token, which is why it follows the
   site's skin — including the Mughal one — without a line of its own.
   ========================================================================== */

export const metadata = {
  /* The layout already appends the studio name through its title
     template, so adding it here would print it twice. */
  title: `${AGREEMENT.title} — ${AGREEMENT.subtitle}`,
  description:
    "The terms Paranti Media provides social media and digital marketing services under.",
  alternates: { canonical: `${SITE.url}/agreement` },
};

/* A clause's body: paragraphs, sub-headings, and lead-ins with bullets. */
function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (b.h) {
      return (
        <h4 className="agr__sub" key={i}>
          {b.h}
        </h4>
      );
    }
    if (b.items) {
      return (
        <div key={i}>
          {b.lead && <p className="agr__p agr__lead">{b.lead}</p>}
          <ul className="agr__list">
            {b.items.map((it, j) => (
              <li key={j}>{it}</li>
            ))}
          </ul>
        </div>
      );
    }
    return (
      <p className="agr__p" key={i}>
        {b.p}
      </p>
    );
  });
}

export default function AgreementPage() {
  return (
    <div className="agr">
      <header className="agr__top">
        <Link href="/" className="agr__home" aria-label="Paranti Media — home">
          <Logo size={62} variant="cream" />
        </Link>
        <Link href="/" className="agr__back mono">
          ← BACK TO SITE
        </Link>
      </header>

      <main className="agr__main" id="main">
        <p className="label">{SITE.name}</p>
        <h1 className="agr__title">
          {AGREEMENT.title}
          <em className="accent"> {AGREEMENT.subtitle}</em>
        </h1>
        <p className="agr__standfirst">{AGREEMENT.standfirst}</p>

        {/* Contents. On a 22-clause document this is the difference between
            a page you read and a page you use. */}
        <nav className="agr__toc" aria-label="Contents">
          {AGREEMENT.parts.map((part) => (
            <div className="agr__tocpart" key={part.numeral}>
              <p className="agr__tocnum mono">PART {part.numeral}</p>
              <p className="agr__toctitle">{part.title}</p>
              <ul>
                {part.clauses.map((c) => (
                  <li key={c.n}>
                    <a href={`#clause-${c.n}`}>
                      <span className="agr__tocn mono">{c.n}</span>
                      {c.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {AGREEMENT.parts.map((part) => (
          <section className="agr__part" key={part.numeral}>
            <h2 className="agr__parthead">
              <span className="mono agr__partnum">PART {part.numeral}</span>
              {part.title}
            </h2>

            {part.clauses.map((c) => (
              <article className="agr__clause" id={`clause-${c.n}`} key={c.n}>
                <h3 className="agr__clausehead">
                  {/* The original number, kept so this page and the signed
                      copy can be read against each other. */}
                  <span className="agr__n mono">{c.n}</span>
                  {c.title}
                </h3>
                <Blocks blocks={c.blocks} />
              </article>
            ))}
          </section>
        ))}

        <section className="agr__sign">
          <p className="agr__p">
            Questions about any of the above? Write to{" "}
            <a className="link-u" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>{" "}
            or call{" "}
            <a className="link-u" href={`tel:${SITE.phoneHref}`}>
              {SITE.phoneDisplay}
            </a>
            .
          </p>
          <p className="agr__regards mono">
            THANKS AND REGARDS,
            <br />
            {SITE.name}
          </p>
        </section>
      </main>

      <footer className="agr__foot mono">
        <span>© {new Date().getFullYear()} PARANTI MEDIA.</span>
        <span>{SITE.tagline}</span>
      </footer>
    </div>
  );
}
