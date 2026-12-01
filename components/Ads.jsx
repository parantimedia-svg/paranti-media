"use client";

import { useCallback, useState } from "react";
import MediaFrame from "./MediaFrame";
import VideoModal from "./VideoModal";
import { ADS } from "@/data/projects";
import { youTubeId } from "@/lib/youtube";

/* ==========================================================================
   ADVERTISEMENT SHOOTS
   Commercials, on their own. THE WORK above mixes short films and Shorts;
   a brand that came here for an ad should not have to pick one out of that.

   Built the same way as the work grid so the two read as the same site: the
   card is a button, the thumbnail comes from YouTube's CDN, and the film
   opens in the shared modal rather than sending anyone off to YouTube.

   The same state pair as Work, and for the same reason: `openId` drives the
   modal, `shownId` holds which ad it is showing. One value cannot do both,
   because the modal fades out after closing and would lose its film
   mid-fade, flashing an empty frame on the way out.
   ========================================================================== */
export default function Ads() {
  const [openId, setOpenId] = useState(null);
  const [shownId, setShownId] = useState(null);
  const shown = ADS.find((a) => a.id === shownId) || null;

  /* Stable, so the modal's scroll-lock effect is not torn down and rebuilt
     on every render while it is open. */
  const close = useCallback(() => setOpenId(null), []);

  if (!ADS.length) return null;

  return (
    <section className="section ads" id="ads">
      <div className="inner">
        <header className="ads__head">
          <p className="label reveal">ADVERTISEMENT SHOOTS</p>
          <h2 className="h-section reveal">
            SHOT TO <em className="accent">SELL.</em>
          </h2>
          <p className="lead reveal" data-reveal-delay="80">
            Commercials made end to end — concept, crew, shoot and grade.
          </p>
        </header>

        <ul className="ads__grid">
          {ADS.map((a, i) => (
            <li
              key={a.id}
              className="ads__item reveal"
              data-reveal-delay={Math.min(i * 70, 350)}
            >
              <button
                type="button"
                className="ads__card"
                onClick={() => {
                  setShownId(a.id);
                  setOpenId(a.id);
                }}
                data-cursor="PLAY"
                aria-label={`Play ${a.name} — ${a.category}`}
              >
                <MediaFrame
                  src={a.thumbnail}
                  label={a.name}
                  alt={`${a.name} — ${a.category}`}
                  ratio="16 / 9"
                  sizes="(max-width: 860px) 100vw, 45vw"
                  zoom
                />

                <span className="ads__index mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ads__play" aria-hidden="true" />

                <span className="ads__meta">
                  <span className="ads__name">{a.name}</span>
                  <span className="ads__cat mono">
                    {[a.client, a.category].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <VideoModal
        open={Boolean(openId)}
        onClose={close}
        youtubeId={shown ? youTubeId(shown.youtube) : null}
        label={shown ? shown.name : "Advertisement"}
      />
    </section>
  );
}
