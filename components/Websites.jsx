"use client";

import { WEBSITES } from "@/data/projects";

/* ==========================================================================
   WEBSITES
   WEBSITE DEVELOPMENT is one of the nine services. It was also the only one
   the site asserted and never showed, so here it is shown.

   An index, not a gallery. A screenshot of a home page costs a whole 16:9
   card to show something the visitor can simply go and look at, and two of
   them pushed everything below down by a screen and a half. So this is a
   ruled list in the same hand as the rest of the site: number, name, domain,
   and an arrow that leans out to say the link leaves.

   Each row is an anchor rather than a button, so it middle-clicks, opens in
   a new tab and shows where it goes in the status bar, like any other link.
   ========================================================================== */
export default function Websites() {
  if (!WEBSITES.length) return null;

  return (
    <section className="section web" id="websites">
      <div className="inner">
        <header className="web__head">
          <p className="label reveal">WEBSITES</p>
          <h2 className="h-section reveal">
            BUILT TO BE <em className="accent">USED.</em>
          </h2>
          <p className="lead reveal" data-reveal-delay="80">
            Designed and built in-house — structure, copy, build and launch.
          </p>
        </header>

        <ul className="web__list">
          {WEBSITES.map((w, i) => (
            <li
              key={w.id}
              className="web__row reveal"
              data-reveal-delay={Math.min(i * 70, 350)}
            >
              <a
                className="web__link"
                href={w.url}
                target="_blank"
                /* noopener so the new tab gets no handle back on this one;
                   noreferrer so a client's analytics is not filled with
                   traffic attributed to us. */
                rel="noopener noreferrer"
                data-cursor="VISIT"
                aria-label={`Visit ${w.name} at ${w.domain} — opens in a new tab`}
              >
                <span className="web__index mono">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="web__body">
                  <span className="web__name">{w.name}</span>
                  <span className="web__cat mono">
                    {[w.domain, w.category].filter(Boolean).join(" · ")}
                  </span>
                </span>

                {/* Said in words, not just implied by a chevron. A ruled row
                    does not look pressable on its own — people were reading
                    this as a list of names rather than as links — so the row
                    carries its own instruction, and carries it at rest
                    rather than only on hover, where a phone never sees it. */}
                <span className="web__action">
                  <span className="web__cta mono">VISIT SITE</span>
                  <span className="web__go" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
