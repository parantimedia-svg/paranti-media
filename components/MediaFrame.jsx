"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IS_DEV } from "@/lib/env";
import { usePrefersReducedMotion } from "@/lib/motion";
import { onReady } from "@/lib/ready";

/* ==========================================================================
   MEDIA FRAME
   One component for every image/video slot on the site. When the real asset
   hasn't been supplied yet it renders a clean, clearly-labelled placeholder
   instead of a broken file — so the build is never blocked waiting on media.

   Pass `src` (image) or `video` and the placeholder disappears automatically.
   ========================================================================== */

/* Videos live in their own component so the hooks below never run for the
   image and placeholder branches. */
function FrameVideo({
  video,
  videoMobile,
  mobileMaxWidth,
  poster,
  alt,
  label,
  fit,
  position,
}) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = usePrefersReducedMotion();

  /* Which cut to fetch. Deliberately null until the client has measured:
     `media` on a <source> inside <video> is not honoured the way it is inside
     <picture>, and it never re-evaluates on resize, so the only way to
     guarantee exactly one file is downloaded is to decide here and render a
     single element. The frame already reserves its space via aspect-ratio, so
     waiting one tick costs no layout shift. */
  const [src, setSrc] = useState(null);

  /* Chosen only once the intro has wiped away. A <video> begins fetching the
     moment it has a src, and `preload="metadata"` is a hint the browser is
     free to ignore — measured here, Chrome pulls a 650KB file down in full
     whatever the hint says, because a file that small is not worth a range
     request. So the film one and a half screens below the fold was fetching
     all of itself through the opening, the second of the visit already
     carrying hydration, the stills decoding and the intro's own timeline.

     Waiting costs the visitor nothing: the frame keeps its space from
     aspect-ratio, it is far below the fold while the stage is up, and by the
     time it is scrolled to it has long since loaded and plays on sight. For
     anyone who has already seen the opening, or who asked for less motion,
     the signal fires at once and this is the old behaviour exactly. */
  useEffect(() => {
    let mq = null;
    let pick = null;

    const begin = () => {
      if (!videoMobile) {
        setSrc(video);
        return;
      }

      mq = window.matchMedia(`(max-width: ${mobileMaxWidth}px)`);
      pick = () => {
        const next = mq.matches ? videoMobile : video;
        setSrc((prev) => {
          if (prev !== next) {
            setReady(false);
            setFailed(false);
          }
          return next;
        });
      };

      pick();
      mq.addEventListener("change", pick);
    };

    const leaveGate = onReady(begin);

    return () => {
      leaveGate();
      if (mq && pick) mq.removeEventListener("change", pick);
    };
  }, [video, videoMobile, mobileMaxWidth]);

  useEffect(() => {
    const el = ref.current;
    if (!el || failed || !src) return;

    /* A cached file can reach HAVE_CURRENT_DATA before React attaches
       onLoadedData, and the missed event would leave the frame faded out at
       opacity 0 forever. Catch up to whatever already happened. */
    if (el.readyState >= 2) setReady(true);

    /* Reduced motion: hold a still frame rather than loop. Nudging currentTime
       makes the browser paint an actual frame, so the slot still shows the
       film even with no poster supplied. */
    if (reduced) {
      el.pause();
      const paintStill = () => {
        try {
          el.currentTime = 0.05;
        } catch {
          /* seeking unsupported before data arrives — the poster covers it */
        }
      };
      if (el.readyState >= 1) paintStill();
      else el.addEventListener("loadedmetadata", paintStill, { once: true });
      return;
    }

    /* Play only while on screen — and, since the element carries no
       `autoPlay`, this is also what starts it in the first place. */
    let onScreen = true;

    const tryPlay = () => {
      if (onScreen) el.play().catch(() => {});
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) {
          tryPlay();
        } else if (entry.boundingClientRect.height > 0) {
          /* Height guard: the very first observation can land before the frame
             has been laid out, and a frame with no height yet is not a frame
             that scrolled away. Only pause one that genuinely did. */
          el.pause();
        }
      },
      /* A little ahead of the frame, so the film has begun loading by the
         time it is actually looked at rather than resolving in under the
         visitor's eyes. Safe to be generous now that the element does not
         exist until the opening is over: the head start is spent on the
         approach, not on the first second of the visit. */
      { threshold: 0.05, rootMargin: "200px 0px" }
    );
    io.observe(el);

    /* A play() attempted before the file had data rejects silently, so retry
       once there is something to show. */
    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);

    return () => {
      io.disconnect();
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
    };
  }, [reduced, failed, src]);

  /* A missing or unplayable file falls back to the poster still when there is
     one — the frame keeps its thumbnail — and only to the labelled
     placeholder when there is nothing to show at all. */
  if (failed && poster) {
    return (
      <Image
        src={poster}
        alt={alt || label}
        fill
        sizes="100vw"
        style={{ objectFit: fit, objectPosition: position }}
      />
    );
  }
  if (failed) {
    return (
      <div className="ph">
        <span className="ph__brackets" aria-hidden="true" />
        <div className="ph__inner">
          <span className="ph__label">{label}</span>
        </div>
      </div>
    );
  }

  /* Nothing chosen yet — the frame's ink ground holds the space. */
  if (!src) return null;

  return (
    <video
      /* Remount on a breakpoint crossing so the new cut loads and plays from
         its own first frame rather than inheriting the old one's position. */
      key={src}
      ref={ref}
      className="media__video"
      src={src}
      poster={poster || undefined}
      muted
      loop
      playsInline
      /* No `autoPlay`. It is the attribute that made this expensive: the
         browser honours an autoplaying video by fetching the whole file at
         once, which overrides `preload` entirely — a film a section and a
         half below the fold was pulling all of itself down during the
         opening, the busiest second of the visit. The observer below starts
         it instead, so `preload` is obeyed and only the first frames are
         fetched until the frame is actually approached. A frame that is on
         screen at load still starts immediately: the observer reports on
         being attached, not on the next scroll. */
      preload="metadata"
      aria-label={alt || label}
      data-ready={ready ? "true" : "false"}
      onLoadedData={() => setReady(true)}
      onError={() => setFailed(true)}
      style={{ objectFit: fit, objectPosition: position }}
    />
  );
}

/* ==========================================================================
   THE SHUTTER
   Six bars of the page's own ground laid across the frame, which lift in
   sequence the moment the frame's reveal fires — the picture opens the way a
   shutter opens rather than fading up.

   Driven entirely by the `.reveal` / `.is-in` pair the rest of the site
   already uses, and from the closed side: the bars sit *open* by default, and
   are only held shut while an un-revealed `.reveal` is an ancestor. A frame
   that sits outside the reveal system therefore shows its picture normally
   instead of staying behind a shutter that nothing will ever lift.
   ========================================================================== */
const SHUTTER_BARS = 6;

function Shutter() {
  return (
    <span className="media__shutter" aria-hidden="true">
      {Array.from({ length: SHUTTER_BARS }, (_, i) => (
        <span key={i} style={{ "--i": i }} />
      ))}
    </span>
  );
}

export default function MediaFrame({
  src = null,
  video = null,
  videoMobile = null,
  mobileMaxWidth = 768,
  poster = null,
  alt = "",
  label = "MEDIA",
  hint = null,
  ratio = "16 / 9",
  sizes = "100vw",
  priority = false,
  className = "",
  zoom = false,
  fit = "cover",
  position = "center",
}) {
  /* Exposed as a custom property rather than a hard aspect-ratio so media
     queries can re-crop a frame for small screens without !important. */
  const style = { "--ratio": ratio };

  if (video) {
    return (
      <div
        className={`media ${zoom ? "media--zoom" : ""} ${className}`}
        style={style}
      >
        <FrameVideo
          video={video}
          videoMobile={videoMobile}
          mobileMaxWidth={mobileMaxWidth}
          poster={poster}
          alt={alt}
          label={label}
          fit={fit}
          position={position}
        />
        <Shutter />
      </div>
    );
  }

  if (src) {
    return (
      <div
        className={`media ${zoom ? "media--zoom" : ""} ${className}`}
        style={style}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: fit, objectPosition: position }}
        />
        <Shutter />
      </div>
    );
  }

  return (
    <div className={`media ${className}`} style={style}>
      <div className="ph">
        <span className="ph__brackets" aria-hidden="true" />
        <div className="ph__inner">
          <span className="ph__label">{label}</span>
          {hint && IS_DEV && <span className="ph__hint">{hint}</span>}
        </div>
      </div>
      <Shutter />
    </div>
  );
}
