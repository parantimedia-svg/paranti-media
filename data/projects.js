/* ==========================================================================
   PARANTI MEDIA — PORTFOLIO DATA
   --------------------------------------------------------------------------
   This is the single source of truth for the WORK section and every case study.
   To publish a real project, fill in a slot below.

   FIELD REFERENCE
     id          string   unique slug, used in the URL hash (required)
     name        string   project title, shown huge (required)
     client      string   client name — leave "" until you have permission
     category    string   e.g. "COMMERCIAL" / "CORPORATE FILM" / "PHOTOGRAPHY"
     year        string   e.g. "2025"
     thumbnail   string   "/media/work/name.jpg"  (put files in public/media/work/)
     video       string   "/media/work/name.mp4"  or a YouTube/Vimeo embed URL
     youtube     string   YouTube link — watch, youtu.be or /shorts/ all work.
                          When set, the card plays it in a lightbox.
     size        string   "film" (16:9, its own row) or "short" (9:16) for
                          YouTube work; tall / wide / standard / full remain
                          for placeholder slots.
     poster      string   still frame shown before the video plays
     description string   1–3 sentences about the project
     credits     array    [{ role: "DIRECTOR", name: "..." }]
     results     array    ONLY real, verified numbers. Leave [] if you don't have any.
                          e.g. [{ value: "2.4M", label: "VIEWS" }]
     featured    boolean  show it in the WORK grid
     placeholder boolean  true = renders the clearly-labelled empty slot styling.
                          Set to false the moment you add real media.
   ========================================================================== */

export const PROJECTS = [
  /* Real work. Every title is the video's own YouTube title, uppercased to
     match the section — nothing here is invented. The Shorts are filed as
     SOCIAL because that is what their format establishes; no more specific
     category is claimed than the videos themselves make clear.

     Thumbnails come straight from YouTube's image CDN, so nothing is
     downloaded or hosted:
       maxresdefault  1280x720 — the short film's own 16:9 frame
       oardefault     the Shorts' native 9:16 frame. hqdefault, the usual
                      choice, is a 4:3 image with the vertical video
                      letterboxed inside it. */
  {
    id: "vibraksha",
    name: "VIBRAKSHA",
    client: "",
    category: "SHORT FILM",
    year: "",
    youtube: "https://youtu.be/tIL-XqjfXNk",
    thumbnail: "https://i.ytimg.com/vi/tIL-XqjfXNk/maxresdefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "film",
  },
  {
    id: "tirunageswaram-temple",
    name: "TIRUNAGESWARAM TEMPLE",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/yeOMvtxDUhQ",
    thumbnail: "https://i.ytimg.com/vi/yeOMvtxDUhQ/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "ai-video",
    name: "AI VIDEO",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/nPPcyUo0lWI",
    thumbnail: "https://i.ytimg.com/vi/nPPcyUo0lWI/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "restaurant",
    name: "RESTAURANT",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/W5VDf2vDBVU",
    thumbnail: "https://i.ytimg.com/vi/W5VDf2vDBVU/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "dental",
    name: "DENTAL",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/gSCSmU3L91c",
    thumbnail: "https://i.ytimg.com/vi/gSCSmU3L91c/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "kukke-subramanya-temple",
    name: "KUKKE SUBRAMANYA TEMPLE",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/okJnf9PFl4g",
    thumbnail: "https://i.ytimg.com/vi/okJnf9PFl4g/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "new-look",
    name: "NEW LOOK",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/1PNRAIeTXtU",
    thumbnail: "https://i.ytimg.com/vi/1PNRAIeTXtU/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "cheluvu",
    name: "CHELUVU",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/EtzqNnadaqw",
    thumbnail: "https://i.ytimg.com/vi/EtzqNnadaqw/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "restaurant-2",
    name: "RESTAURANT 2",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/9urfSzYyeLw",
    thumbnail: "https://i.ytimg.com/vi/9urfSzYyeLw/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "north-indian-food",
    name: "NORTH INDIAN FOOD",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/-jUUcMY0zc4",
    /* oar2, not oardefault: this one has no oardefault frame (YouTube returns
       404 for it), and oar2 is the same native 9:16 still, 1080x1920. */
    thumbnail: "https://i.ytimg.com/vi/-jUUcMY0zc4/oar2.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "pickle",
    name: "PICKLE",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/7OHexgr_cLo",
    thumbnail: "https://i.ytimg.com/vi/7OHexgr_cLo/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
  {
    id: "flaxseed-podi",
    name: "FLAXSEED PODI",
    client: "",
    category: "SOCIAL",
    year: "",
    youtube: "https://youtube.com/shorts/Zn77z-ccLzI",
    thumbnail: "https://i.ytimg.com/vi/Zn77z-ccLzI/oardefault.jpg",
    video: null,
    poster: null,
    description: "",
    credits: [],
    results: [],
    featured: true,
    placeholder: false,
    size: "short",
  },
];

export const getFeaturedProjects = () => PROJECTS.filter((p) => p.featured);
export const getProject = (id) => PROJECTS.find((p) => p.id === id) || null;

/* --------------------------------------------------------------------------
   SHOWREEL

   Two different jobs, deliberately served by two different files:

     `youtube`   WHERE THE FILM ACTUALLY PLAYS. Pressing PLAY REEL opens the
                 full reel in an embedded YouTube player. Paste the link in any
                 form you happen to copy — watch URL, youtu.be short link, or
                 the bare id — lib/youtube.js normalises all of them.

     `preview`   The silent 14-second loop that sits behind the PLAY REEL
                 button. 1080p and roughly 1.2MB, cut from 1:26–1:40 of the
                 master (the ride, "CINEMATIC CRAFT / MARKETING INSIGHT", the
                 road). It fades out at the end only, so its first frame is a
                 real picture — which is also the poster, so the still and the
                 loop meet without a jump.

   The 129MB master (public/media/showreel website.mov, 1:48) is the source
   both were cut from and the film on YouTube. It is never served, and it is
   not committed: GitHub rejects files over 100MB.
   -------------------------------------------------------------------------- */
export const SHOWREEL = {
  /* The film the section plays, self-hosted: "What is Paranti Media",
     31 seconds with sound. `full` wins over `youtube` in Showreel.jsx — the
     YouTube link is kept, not deleted, so switching back is one field.

     Three files, one film, because they do different jobs:
       full     1920x1080 with audio — what the modal plays, 9.8MB
       src      1280x720, silent — the muted loop in the page, 0.6MB
       poster   one frame — covers the instant before the loop decodes

     The preview matters: the loop autoplays for everyone who scrolls past,
     so shipping the 9.8MB master as the inline frame would put ten megabytes
     on the homepage to show a silent texture. Re-cut it with:
       ffmpeg -i what-is-paranti-media.mp4 -an -vf scale=1280:-2 \
              -c:v libx264 -preset slow -crf 30 -movflags +faststart \
              what-is-paranti-media-preview.mp4                              */
  full: "/media/what-is-paranti-media.mp4",
  youtube: "https://youtu.be/QlhymF7-sus",
  horizontal: {
    src: "/media/what-is-paranti-media-preview.mp4",
    poster: "/media/what-is-paranti-media-poster.jpg",
    label: "WHAT IS PARANTI MEDIA — 16:9",
  },
  vertical: {
    src: null, // e.g. "/media/reel-vertical.mp4"
    poster: null,
    label: "REEL — 9:16",
  },
};

/* --------------------------------------------------------------------------
   HERO MEDIA — one still or short muted loop. Leave null for the placeholder.
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   THE HERO BAND — the wheel
   The run of frames under the headline is a cylinder of 32 panels turning
   slowly on a vertical axis; about six of them are in view at once and the
   rest are round the back.

   Drop the stills into public/media/hero/ and list them here, in the order
   they should come past:

     { src: "/media/hero/01.jpg", alt: "What the frame shows" },

   HOW MANY: any number. The list is cycled to fill all 32 panels, so six
   stills repeat five times around the wheel and nobody sees the seam — the
   repeat is always on the far side. Twelve or more and a viewer is unlikely
   to notice a repeat at all.

   SHAPE: the panels are 4:5 portrait and the image is cropped to fill, so
   send portrait crops or expect the sides of a landscape shot to be lost.

   Left empty, the band renders as empty plates and keeps its shape, which is
   what it is doing now.
   -------------------------------------------------------------------------- */
export const HERO_STRIP = [
  { src: "/media/hero/01-office.jpg", alt: "A man lights a cigarette at his desk" },
  { src: "/media/hero/02-porch.jpg", alt: "Two people talking on a porch, facing each other" },
  { src: "/media/hero/03-window.jpg", alt: "A man's hand pressed to a car window at night" },
  { src: "/media/hero/04-night.jpg", alt: "A man working over a table, lit from the side at night" },
  { src: "/media/hero/05-leaf.jpg", alt: "Spices laid out in rows on a banana leaf" },
  { src: "/media/hero/06-dal.jpg", alt: "Dal falling from an open hand" },
  { src: "/media/hero/07-turmeric.jpg", alt: "Hands washing turmeric root in a steel bowl" },
  { src: "/media/hero/08-road.jpg", alt: "A rider stopped on a village road at dusk" },
  { src: "/media/hero/09-sofa.jpg", alt: "A man smoking on a sofa in a dim room" },
  { src: "/media/hero/10-portrait.jpg", alt: "Close portrait of a man in a red shirt" },
];

export const HERO_MEDIA = {
  image: null, // optional still; the video below takes precedence
  /* The vertical 1080x1920 cut, used at every width. The hero frame is 9:16 to
     match it exactly, so the film is never cropped — the landscape hero.mp4
     lost ~58% of its width to the portrait frame. Set `videoMobile` to a
     separate cut if a phone-specific edit is ever supplied; MediaFrame will
     switch sources at `mobileMaxWidth` and download only the one it needs. */
  video: "/media/mobilelogo.mp4",
  videoMobile: null,
  poster: null, // add "/media/hero-poster.jpg" to cover the first-load moment
  label: "HERO FRAME",
};

/* --------------------------------------------------------------------------
   ADVERTISEMENT SHOOTS
   Commercials, kept apart from THE WORK on purpose: a brand looking for an
   ad wants to see ads, not to hunt for one among short films and Shorts.

   Thumbnails come from YouTube's CDN, so nothing is downloaded or hosted.
   Note `hq720` rather than the usual `maxresdefault` — maxres only exists
   when the upload was large enough to generate it, and for this one it 404s.
   hq720 is the same 1280x720 16:9 frame and does exist. Do not reach for
   hqdefault as the fallback: that is a 4:3 image with the video letterboxed
   inside it, so it arrives with black bars baked in.
   -------------------------------------------------------------------------- */
export const ADS = [
  {
    id: "suchi-coconut-oil",
    /* The video's own YouTube title, uppercased to match the section. */
    name: "SUCHI PURE COCONUT OIL",
    client: "SUCHI",
    category: "COMMERCIAL",
    youtube: "https://youtu.be/UUCAhKWFbLw",
    thumbnail: "https://i.ytimg.com/vi/UUCAhKWFbLw/hq720.jpg",
  },
  {
    id: "cheluvu",
    /* The film is called "cheluvu Advertisment" on YouTube. Only the brand is
       carried over: the rest is the word the section is already headed with,
       spelled wrong, and the line below already says COMMERCIAL. No `client`
       for the same reason — it would print CHELUVU twice on the one card.
       If Cheluvu's product should sit in the name the way Suchi's does, it
       goes here and the client line comes back. */
    name: "CHELUVU",
    category: "COMMERCIAL",
    youtube: "https://youtu.be/fkMKWwiolLE",
    thumbnail: "https://i.ytimg.com/vi/fkMKWwiolLE/hq720.jpg",
  },
];

/* --------------------------------------------------------------------------
   WEBSITES

   WEBSITE DEVELOPMENT is one of the nine services, and until now the only
   one the site claimed without showing. These are the proof.

   Links, not pictures. A screenshot of a home page is a whole 16:9 card for
   something the visitor can simply go and look at, and two of them pushed
   the rest of the page down a screen and a half for no gain. The live site
   is the portfolio piece; this only has to point at it.

   `domain` rather than `client`: on a line like this the client's name and
   the site's name are usually the same word, and printing it twice reads as
   a fault. The domain says as much and is the part a visitor can check.
   -------------------------------------------------------------------------- */
export const WEBSITES = [
  {
    id: "hindu-pu-college-shirva",
    name: "HINDU PU COLLEGE, SHIRVA",
    category: "EDUCATION",
    domain: "hjcshirva.com",
    url: "https://www.hjcshirva.com/",
  },
  {
    id: "grafeika",
    name: "GRAFEIKA",
    category: "SOFTWARE PRODUCT",
    domain: "grafeika.com",
    url: "https://grafeika.com/",
  },
];

/* --------------------------------------------------------------------------
   CLIENT LOGOS

   Twelve real client marks, each its own file in public/media/logos/. They
   were supplied as a single 4x3 contact sheet; that sheet is split into
   individual files so every logo keeps its own aspect ratio and the marquee
   can size them independently — one flattened image would have stretched to
   whatever box it was given.

   Names below are what each mark actually reads, which differs from the
   supplied list in two places: "Kavitha's" (listed as Kaithra's) and
   "Jhonson's Academy" (listed as Johnson's).

   `w` and `h` are each file's real pixel size. The marquee needs every logo's
   box to be the same width before and after its image loads — otherwise the
   two looping tracks end up different widths and slide into each other.
   -------------------------------------------------------------------------- */
export const CLIENTS = [
  { id: "client-01", name: "Shuchi Coconut Oil", src: "/media/logos/shuchi-coconut-oil.png", w: 230, h: 230 },
  { id: "client-02", name: "Vipra Productions", src: "/media/logos/vipra-productions.png", w: 265, h: 230 },
  { id: "client-03", name: "Prime Dental & Aesthetic Clinic", src: "/media/logos/prime-dental.png", w: 334, h: 230 },
  { id: "client-04", name: "AyuSynk", src: "/media/logos/ayusynk.png", w: 307, h: 230 },
  { id: "client-05", name: "Cheluvu", src: "/media/logos/cheluvu.png", w: 274, h: 215 },
  { id: "client-06", name: "GLAM Family Beauty Salon", src: "/media/logos/glam-family-beauty-salon.png", w: 291, h: 215 },
  { id: "client-07", name: "Kavitha's", src: "/media/logos/kavithas.png", w: 284, h: 215 },
  { id: "client-08", name: "RMC Advanced Regenerative Medicine Centre", src: "/media/logos/rmc-regenerative-medicine.png", w: 242, h: 215 },
  { id: "client-09", name: "Jnana Chethana Education Trust", src: "/media/logos/jnana-chethana-education-trust.png", w: 205, h: 271 },
  { id: "client-10", name: "Jhonson's Academy", src: "/media/logos/jhonsons-academy.png", w: 185, h: 271 },
  { id: "client-11", name: "Ambara Gardenia", src: "/media/logos/ambara-gardenia.png", w: 218, h: 271 },
  { id: "client-12", name: "KAYA Healthcare Diagnostics", src: "/media/logos/kaya-healthcare-diagnostics.png", w: 309, h: 271 },
];

/* --------------------------------------------------------------------------
   TESTIMONIALS — replace the placeholder copy with real, approved quotes only.
   -------------------------------------------------------------------------- */
export const TESTIMONIALS = [
  {
    id: "t1",
    quote: "Client testimonial goes here.",
    name: "CLIENT NAME",
    role: "", // e.g. "MARKETING HEAD"
    placeholder: true,
  },
  {
    id: "t2",
    quote: "Client testimonial goes here.",
    name: "CLIENT NAME",
    role: "",
    placeholder: true,
  },
  {
    id: "t3",
    quote: "Client testimonial goes here.",
    name: "CLIENT NAME",
    role: "",
    placeholder: true,
  },
];
