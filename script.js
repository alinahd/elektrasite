/* =====================================================================
   Elektra landing page

   HOW TO EDIT
   - Words, songs and photos live in ARTISTS just below.
   - To swap a photo: put the new file in assets/ and change `photo`.
       type "cutout" = a PNG with a see-through background (like The Doors);
                       `box` = [left, top, width, height] around the big circle's centre
       `credit` = small photo credit shown bottom right (leave out if none)
       type "circle" = any picture, cropped into the big circle
   - Music: Play Track streams Apple Music's free 30-second preview of the
     song named in `itunes` (needs the internet).
     To play your own full song instead, put the mp3 in assets/audio/ and add
     e.g. audio: "assets/audio/light-my-fire.mp3" to that artist.
   - `shapes` is where each background shape sits for that artist,
     measured in the same pixels as the 1672 x 916 design.
   ===================================================================== */

const ARTISTS = [
  {
    name: "The Doors",
    lines: ["THE", "DOORS"], tracking: -0.071,
    song: "LIGHT MY FIRE",
    audio: "assets/audio/lightmyfire.mp3",
    blurb: ["A DEFINING", "VOICE OF", "ELEKTRA", "RECORDS."],
    itunes: { artist: "The Doors", track: "Light My Fire", album: "The Doors" },
    photo: { type: "cutout", src: "assets/doors.png" },
    shapes: {
      top:  { x: 440, y: 130, r: 137 },
      half: { x: 5,   y: 512, r: 81 },
      rect: { x: 528, y: 118, w: 333, h: 589 },
      big:  { x: 1044, y: 474, r: 300 },
      triA: { x: 1185, y: 114, w: 320, h: 279 },
      triB: { x: 1205, y: 578, w: 279, h: 321 },
    },
  },
  {
    name: "Metallica",
    lines: ["METALLICA"], tracking: -0.05,
    song: "RIDE THE LIGHTNING",
    audio: "assets/audio/ridethelightning.mp3",
    blurb: ["SIGNED TO", "ELEKTRA", "IN 1984."],
    itunes: { artist: "Metallica", track: "Ride the Lightning", album: "Ride the Lightning" },
    photo: { type: "cutout", src: "assets/metallica-1983.png", box: [-400, -220, 810, 560] },
    credit: "PHOTO: MEGAFORCE RECORDS PRESS PHOTO, 1983 (PUBLIC DOMAIN)",
    shapes: {
      top:  { x: 700, y: 120, r: 92 },
      half: { x: 0,   y: 300, r: 118 },
      rect: { x: 610, y: 150, w: 290, h: 610 },
      big:  { x: 1060, y: 458, r: 300 },
      triA: { x: 1240, y: 108, w: 360, h: 300 },
      triB: { x: 1290, y: 640, w: 230, h: 260 },
    },
  },
  {
    name: "Tracy Chapman",
    lines: ["TRACY", "CHAPMAN"], tracking: -0.06,
    song: "FAST CAR",
    audio: "assets/audio/fastcar.mp3",
    blurb: ["HER DEBUT", "ARRIVED ON", "ELEKTRA", "IN 1988."],
    itunes: { artist: "Tracy Chapman", track: "Fast Car", album: "Tracy Chapman" },
    photo: { type: "cutout", src: "assets/chapman-2009.png", box: [-535, -225, 960, 610] },
    credit: "PHOTO: HANS HILLEWAERT, CC BY-SA 4.0",
    shapes: {
      top:  { x: 250, y: 120, r: 96 },
      half: { x: 8,   y: 700, r: 104 },
      rect: { x: 640, y: 92,  w: 420, h: 520 },
      big:  { x: 1032, y: 468, r: 308 },
      triA: { x: 1300, y: 96,  w: 250, h: 220 },
      triB: { x: 1150, y: 560, w: 360, h: 356 },
    },
  },
  {
    name: "Björk",
    lines: ["BJÖRK"], tracking: -0.07,
    song: "HUMAN BEHAVIOUR",
    audio: "assets/audio/humanbehaviour.mp3",
    blurb: ["DEBUT, 1993.", "RELEASED IN", "THE U.S. BY", "ELEKTRA."],
    itunes: { artist: "Björk", track: "Human Behaviour", album: "Debut" },
    photo: { type: "cutout", src: "assets/bjork-1992.png", box: [-330, -430, 560, 810] },
    credit: "PHOTO: MASAO NAKAGAMI, 1992, CC BY-SA 2.0",
    shapes: {
      top:  { x: 520, y: 170, r: 150 },
      half: { x: 0,   y: 640, r: 74 },
      rect: { x: 600, y: 330, w: 290, h: 440 },
      big:  { x: 1050, y: 462, r: 316 },
      triA: { x: 1255, y: 108, w: 270, h: 220 },
      triB: { x: 1260, y: 600, w: 300, h: 316 },
    },
  },
];

/* Two layouts: the wide design, and a stacked one for phones. */
const WIDE = {
  size: [1672, 916],
  title: { x: 172, base: 583, size: 223, max: 750, lead: 0.86 },
  song:  { x: 172, y: 655, size: 42 },
  blurb: { x: 1456, y: 468, size: 22, lead: 29 },
  count: { x: 358, y: 809, size: 18 },
  logo: "",
  rectStroke: 33,
  css: {},
};
const TALL = {
  size: [720, 1220],
  title: { x: 42, base: 990, size: 200, max: 660, lead: 0.86 },
  song:  { x: 42, y: 1056, size: 40 },
  blurb: { x: 500, y: 1096, size: 24, lead: 31 },
  count: { x: 42, y: 1189, size: 24 },
  logo: "translate(4 -4)",
  rectStroke: 28,
  css: {
    "--logo-x": 20, "--logo-y": 24, "--credit-bottom": 5, "--credit-x": 42,
    "--play-x": 42, "--play-y": 1085, "--play-size": 28, "--play-h": 40, "--play-gap": 16,
    "--dots-x": 142, "--dots-y": 1171, "--dot-w": 50,
    "--nav-size": 19, "--nav-gap": 24, "--nav-right": 24, "--nav-y": 120,
  },
  shapes: {
    top:  { x: 165, y: 150, r: 115 },
    half: { x: 0,   y: 640, r: 72 },
    rect: { x: 56,  y: 230, w: 270, h: 480 },
    big:  { x: 395, y: 450, r: 290 },
    triA: { x: 484, y: 66,  w: 240, h: 212 },
    triB: { x: 512, y: 560, w: 214, h: 246 },
  },
};

/* How each shape moves.  ax/ay = drift distance, rot = tilt, t = seconds per loop,
   depth = how far it shifts when the mouse moves. */
const MOTION = {
  top:  { ax: 11, ay: 15, rot: 0,   t: 9,    p: 0.0, depth: 26 },
  half: { ax: 7,  ay: 19, rot: 0,   t: 11,   p: 1.7, depth: 20 },
  rect: { ax: 9,  ay: 8,  rot: 1.1, t: 13,   p: 3.1, depth: 12 },
  big:  { ax: 4,  ay: 6,  rot: 0,   t: 12,   p: 4.4, depth: 7 },
  triA: { ax: 13, ay: 9,  rot: 1.4, t: 10,   p: 2.4, depth: 22 },
  triB: { ax: 9,  ay: 12, rot: 1.1, t: 11.5, p: 5.2, depth: 16 },
};

/* ---------------------------------------------------------------- */
const $ = (id) => document.getElementById(id);
const SVG = "http://www.w3.org/2000/svg";
const hero = $("hero"), art = $("art"), photo = $("photo"), titleG = $("title"), titleKnock = $("titleKnock"), words = $("words");
const mPhoto = $("mPhoto");
const mels = { top: $("mTop"), half: $("mHalf"), rect: $("mRect"), big: $("mBig"), triA: $("mTriA"), triB: $("mTriB") };
const els = { top: $("sTop"), half: $("sHalf"), rect: $("sRect"), big: $("sBig"), triA: $("sTriA"), triB: $("sTriB") };

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const tallQuery = window.matchMedia("(max-aspect-ratio: 1/1), (max-width: 700px)");

let layout = tallQuery.matches ? TALL : WIDE;
let index = 0;
let shown = 0;                 // which artist's words and photo are on screen right now

const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const copyShapes = (s) => JSON.parse(JSON.stringify(s));

/* Both triangles end on one shared vertical line, a fixed margin from the right edge,
   and the big circle follows part of the way so the group stays together. */
const RIGHT_EDGE = 1620;
function tuckRight(s) {
  const shift = RIGHT_EDGE - (s.triA.x + s.triA.w);
  s.triA.x += shift;
  s.triB.x = RIGHT_EDGE - s.triB.w;
  s.big.x += shift * 0.4;
  s.rightShift = shift;
  return s;
}
function shapesFor(i) {
  const wide = ARTISTS[i].shapes;
  if (layout === WIDE) return tuckRight(copyShapes(wide));
  // phone: start from the phone arrangement and borrow part of each artist's change
  const out = copyShapes(TALL.shapes);
  for (const key in out) {
    for (const prop in out[key]) out[key][prop] += (wide[key][prop] - ARTISTS[0].shapes[key][prop]) * 0.3;
  }
  return out;
}

let from = shapesFor(0), to = shapesFor(0), now = shapesFor(0);
let morphStart = -1e9;
let drawnBig = to.big;          // the circle a cropped picture was drawn into
const MORPH_MS = 1100;

/* ---------- text and photo ---------- */
function node(tag, attrs, parent) {
  const n = document.createElementNS(SVG, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

const measureCtx = document.createElement("canvas").getContext("2d");
/* how far a glyph's ink starts from the point where the text is placed (so left edges line up on the ink) */
function inkLeft(str, size, italic, family) {
  measureCtx.font = `${italic ? "italic " : ""}500 ${size}px ${family}`;
  return measureCtx.actualBoundingBoxLeft !== undefined ? -measureCtx.measureText(str).actualBoundingBoxLeft : 0;
}
const fontFamily = () => getComputedStyle(document.body).fontFamily;

function drawTitle(a) {
  const T = layout.title;
  titleG.replaceChildren(); titleKnock.replaceChildren();
  const make = (parent, line) => {
    const t = node("text", { x: T.x, "font-size": T.size, "letter-spacing": `${a.tracking}em` }, parent);
    t.textContent = line;
    return t;
  };
  const texts = a.lines.map((line) => make(titleG, line));
  const copies = a.lines.map((line) => make(titleKnock, line));
  // shrink long names until they fit the same width as "DOORS"
  const widest = Math.max(...texts.map((t) => t.getBBox().width));
  const size = widest > T.max ? (T.size * T.max) / widest : T.size;
  const fam = fontFamily();
  [texts, copies].forEach((group) => group.forEach((t, i) => {
    t.setAttribute("font-size", size);
    t.setAttribute("x", T.x - inkLeft(a.lines[i][0], size, false, fam) - 0);
    t.setAttribute("y", T.base - (texts.length - 1 - i) * size * T.lead);
  }));
}

function drawPhoto(a) {
  photo.replaceChildren();
  mPhoto.replaceChildren();
  const p = a.photo;
  const big = (drawnBig = shapesFor(shown).big);
  if (p.type === "cutout") {
    // placed around the big circle's centre (the default box is the one from the design)
    const [bx, by, bw, bh] = p.box || [-274, -204, 630, 570];
    const k = big.r / 300;
    const dims = { href: p.src, x: big.x + bx * k, y: big.y + by * k, width: bw * k, height: bh * k };
    node("image", dims, photo);
    node("image", { ...dims, filter: "url(#toBlack)" }, mPhoto);
    return;
  }
  const r = big.r * p.inset;
  const clip = $("photoClipCircle");
  clip.setAttribute("cx", big.x);
  clip.setAttribute("cy", big.y);
  clip.setAttribute("r", r);
  node("circle", { cx: big.x, cy: big.y, r, fill: "#000" }, mPhoto);
  const holder = node("g", { "clip-path": "url(#photoClip)" }, photo);
  const img = node("image", { href: p.src, preserveAspectRatio: "none" }, holder);
  const probe = new Image();
  probe.onload = () => {
    const scale = Math.max((2 * r) / probe.naturalWidth, (2 * r) / probe.naturalHeight);
    const w = probe.naturalWidth * scale, h = probe.naturalHeight * scale;
    img.setAttribute("width", w);
    img.setAttribute("height", h);
    img.setAttribute("x", clamp(big.x - w * (p.focusX ?? 0.5), big.x + r - w, big.x - r));
    img.setAttribute("y", clamp(big.y - h * (p.focusY ?? 0.5), big.y + r - h, big.y - r));
  };
  probe.src = p.src;
}

function drawWords(a) {
  const S = layout.song, B = layout.blurb;
  const song = $("song");
  song.setAttribute("x", S.x - inkLeft(a.song[0], S.size, true, fontFamily())); song.setAttribute("y", S.y); song.setAttribute("font-size", S.size);
  song.textContent = a.song;
  const blurb = $("blurb");
  blurb.setAttribute("font-size", B.size);
  blurb.replaceChildren();
  const bx = layout === WIDE ? RIGHT_EDGE - 164 : B.x;     // sits inside the triangles' notch
  a.blurb.forEach((line, i) => {
    node("tspan", { x: bx, y: B.y + i * B.lead }, blurb).textContent = line;
  });
}

function showContent(i) {
  shown = i;
  const a = ARTISTS[i];
  drawPhoto(a);
  drawTitle(a);
  drawWords(a);
}

function updatePager() {
  const two = (n) => String(n).padStart(2, "0");
  $("count").textContent = `${two(index + 1)}/${two(ARTISTS.length)}`;
  [...$("pager").children].forEach((b, i) => {
    b.setAttribute("aria-current", String(i === index));
    b.classList.toggle("next", i === (index + 1) % ARTISTS.length);
  });
}

/* ---------- changing artist ---------- */
const OUT_MS = 260, IN_MS = 750;
let change = null;              // { dir, start }
let swapTimer = 0;

function go(i, dir) {
  const next = (i + ARTISTS.length) % ARTISTS.length;
  if (next === index) return;
  dir = dir || (next > index ? 1 : -1);
  index = next;
  stopTrack();
  updatePager();

  const t = performance.now();
  from = copyShapes(now);
  to = shapesFor(index);
  morphStart = t;
  change = { dir, start: t };
  for (const k in OFF) if (!(grab && grab.key === k)) OFF[k].home = true;   // moved shapes drift back home

  clearTimeout(swapTimer);
  swapTimer = setTimeout(() => showContent(index), reduceMotion.matches ? 0 : OUT_MS);

  const a = ARTISTS[index];
  $("heroName").textContent = a.name;
  $("live").textContent = `${a.name}, ${a.song}. ${index + 1} of ${ARTISTS.length}.`;
}
const nextArtist = () => go(index + 1, 1);
const prevArtist = () => go(index - 1, -1);

/* ---------- drag, trackpad, keyboard ---------- */
let drag = null, dragX = 0, dragTarget = 0;

/* ---------- grabbing the shapes ---------- */
// how far each shape has been moved by hand, and how fast it's still sliding
const OFF = Object.fromEntries(Object.keys(MOTION).map((k) => [k, { x: 0, y: 0, vx: 0, vy: 0, lift: 0 }]));
let grab = null;
const keyOf = (el) => Object.keys(els).find((k) => els[k] === el);

hero.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 || reveal < 1) return;
  const shape = e.target.closest("#shapes > *, #sTriB");
  if (!shape) return;
  const key = keyOf(shape), o = OFF[key];
  e.stopImmediatePropagation();          // don't also start an artist swipe
  o.home = false;
  o.vx = o.vy = 0;
  grab = { key, id: e.pointerId, x: e.clientX, y: e.clientY, ox: o.x, oy: o.y, lx: e.clientX, ly: e.clientY, lt: performance.now() };
  hero.setPointerCapture(e.pointerId);
  hero.classList.add("grabbing");
});
hero.addEventListener("pointermove", (e) => {
  if (!grab || e.pointerId !== grab.id) return;
  const upp = layout.size[0] / hero.clientWidth, o = OFF[grab.key], now_ = performance.now();
  o.x = grab.ox + (e.clientX - grab.x) * upp;
  o.y = grab.oy + (e.clientY - grab.y) * upp;
  const dt = Math.max(8, now_ - grab.lt);
  // remember the throw speed (design units per frame), smoothed
  o.vx = o.vx * 0.5 + ((e.clientX - grab.lx) * upp / dt) * 16 * 0.5;
  o.vy = o.vy * 0.5 + ((e.clientY - grab.ly) * upp / dt) * 16 * 0.5;
  grab.lx = e.clientX; grab.ly = e.clientY; grab.lt = now_;
});
function letGo(e) {
  if (!grab || e.pointerId !== grab.id) return;
  const o = OFF[grab.key];
  if (performance.now() - grab.lt > 90) o.vx = o.vy = 0;   // held still before letting go: no throw
  const speed = Math.hypot(o.vx, o.vy), MAX = 28;           // a gentle throw, never a rocket
  if (speed > MAX) { o.vx *= MAX / speed; o.vy *= MAX / speed; }
  grab = null;
  hero.classList.remove("grabbing");
}
hero.addEventListener("pointerup", letGo);
hero.addEventListener("pointercancel", letGo);

hero.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 || e.target.closest("button, a")) return;
  drag = { x: e.clientX, t: performance.now(), id: e.pointerId };
  hero.setPointerCapture(e.pointerId);
  hero.classList.add("dragging");
});
hero.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const unitsPerPixel = layout.size[0] / hero.clientWidth;
  dragTarget = clamp((e.clientX - drag.x) * unitsPerPixel, -500, 500);
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  const quick = performance.now() - drag.t < 300 && Math.abs(dx) > 30;
  const far = Math.abs(dx) > Math.min(110, hero.clientWidth * 0.18);
  drag = null; dragTarget = 0;
  hero.classList.remove("dragging");
  if (e.type === "pointerup" && (quick || far)) (dx < 0 ? nextArtist : prevArtist)();
}
hero.addEventListener("pointerup", endDrag);
hero.addEventListener("pointercancel", endDrag);
hero.addEventListener("dragstart", (e) => e.preventDefault());

// two-finger sideways swipe on a trackpad: one swipe = one artist
let wheelSum = 0, wheelLocked = false, wheelIdle = 0;
hero.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
  e.preventDefault();
  clearTimeout(wheelIdle);
  wheelIdle = setTimeout(() => { wheelSum = 0; wheelLocked = false; }, 180);
  if (wheelLocked) return;
  wheelSum += e.deltaX;
  if (Math.abs(wheelSum) > 50) {
    wheelLocked = true;
    (wheelSum > 0 ? nextArtist : prevArtist)();
  }
}, { passive: false });

window.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowRight") nextArtist();
  if (e.key === "ArrowLeft") prevArtist();
});

ARTISTS.forEach((a, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", `${a.name} (${i + 1} of ${ARTISTS.length})`);
  b.addEventListener("click", () => go(i));
  $("pager").appendChild(b);
});

$("logoLink").addEventListener("click", (e) => { e.preventDefault(); go(0, -1); });

/* ---------- music ---------- */
let player = null, noteTimer = 0;
const PLAY_ICON = "M9.5 6.5 18 12l-8.5 5.5z", PAUSE_ICON = "M8 7h3v10H8zM13 7h3v10h-3z";

function setPlaying(on) {
  $("playIcon").setAttribute("d", on ? PAUSE_ICON : PLAY_ICON);
  $("playLabel").textContent = on ? "PAUSE TRACK" : "PLAY TRACK";
}
function say(message) {
  const n = $("note");
  n.textContent = message;
  n.classList.toggle("show", Boolean(message));
  clearTimeout(noteTimer);
  if (message) noteTimer = setTimeout(() => n.classList.remove("show"), 4500);
}
let ask = 0;                    // changes whenever a new play request starts or the artist changes

// Apple's public search gives a 30-second preview and the album artwork for a song
const lookups = new Map(), found = new Map();   // found = answers already back
const plain = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
function lookup(a) {
  if (!lookups.has(a)) {
    const q = a.itunes;
    const url = "https://itunes.apple.com/search?" + new URLSearchParams({
      term: `${q.track} ${q.artist}`, media: "music", entity: "song", country: "US", limit: "25",
    });
    const job = fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((j) => {
        const hits = j.results.filter((x) => x.previewUrl &&
          plain(x.artistName) === plain(q.artist) && plain(x.trackName) === plain(q.track));
        const best = hits.find((x) => plain(x.collectionName).startsWith(plain(q.album))) || hits[0];
        if (!best) throw new Error("not found");
        const r = { preview: best.previewUrl, art: best.artworkUrl100.replace(/\/\d+x\d+bb\./, "/600x600bb.") };
        found.set(a, r);
        return r;
      });
    job.catch(() => lookups.delete(a));   // try again next time if it failed
    lookups.set(a, job);
  }
  return lookups.get(a);
}

function stopTrack() {
  ask++;
  if (player) { player.pause(); player = null; }
  setPlaying(false);
  $("play").classList.remove("loading");
  $("prog").classList.remove("show");
  say("");
}
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
function showProgress(audio) {
  const dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
  $("progBar").style.width = dur ? `${(audio.currentTime / dur) * 100}%` : "0%";
  const tag = audio.dataset.preview ? "  ·  30-SECOND PREVIEW FROM APPLE MUSIC" : "";
  const n = $("note");
  n.textContent = `${fmt(audio.currentTime)}${dur ? " / " + fmt(dur) : ""}${tag}`;
  n.classList.add("show");
  clearTimeout(noteTimer);
}
function startAudio(src, preview, a, mine) {
  const audio = new Audio();
  audio.preload = "auto";
  audio.volume = 0.85;
  audio.dataset.preview = preview ? "1" : "";
  audio.addEventListener("timeupdate", () => { if (player === audio) showProgress(audio); });
  audio.addEventListener("ended", () => {
    if (player !== audio) return;
    player = null; setPlaying(false); $("prog").classList.remove("show"); say("");
  });
  audio.addEventListener("error", async () => {
    if (player !== audio || mine !== ask) return;
    player = null; setPlaying(false);
    if (!preview) {                     // your own file isn't there: fall back to Apple's preview
      try { const r = await lookup(a); if (mine === ask) startAudio(r.preview, true, a, mine); }
      catch { if (mine === ask) say("Couldn't load the song. Check the internet connection."); }
    } else say("Couldn't load the preview. Check the internet connection.");
  });
  player = audio;
  audio.src = src;
  audio.play().then(() => {
    if (player !== audio) return;
    setPlaying(true);
    $("prog").classList.add("show");
    showProgress(audio);
  }).catch((err) => {
    if (player !== audio || err.name === "AbortError") return;
    // an error event handles a missing file; this is the browser refusing to start sound
    if (audio.error) return;
    player = null; setPlaying(false);
    say("The browser blocked playback. Press play again.");
  });
}

$("play").addEventListener("click", async () => {
  if (player && !player.paused) { player.pause(); setPlaying(false); return; }
  if (player) {                         // paused: carry on from the same spot
    const audio = player;
    audio.play().then(() => { if (player === audio) setPlaying(true); }).catch(() => {});
    return;
  }
  const a = ARTISTS[index], mine = ++ask;
  // your own full song first, if you've added one
  if (a.audio) return startAudio(a.audio, false, a, mine);
  // Safari only allows sound straight after a click, so use the preview found at page load if it's there
  if (found.has(a)) return startAudio(found.get(a).preview, true, a, mine);
  $("play").classList.add("loading");
  try {
    const r = await lookup(a);
    if (mine !== ask) return;           // they changed artist while it loaded
    $("play").classList.remove("loading");
    startAudio(r.preview, true, a, mine);
  } catch {
    if (mine === ask) { $("play").classList.remove("loading"); say("Couldn't load the preview. Check the internet connection."); }
  }
});

/* ---------- the animation loop ---------- */
let mouseX = 0, mouseY = 0, lookX = 0, lookY = 0;
window.addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch") return;
  mouseX = (e.clientX / window.innerWidth) * 2 - 1;
  mouseY = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
});
document.documentElement.addEventListener("pointerleave", () => { mouseX = 0; mouseY = 0; });

const born = performance.now();
let reveal = 0, revealAt = 0, ready = false;
// ready once the font and all four photos have really loaded
Promise.all([
  document.fonts.ready,
  ...ARTISTS.map((a) => new Promise((ok) => { const im = new Image(); im.onload = im.onerror = ok; im.src = a.photo.src; })),
]).then(() => { ready = true; });
setTimeout(() => { ready = true; }, 6000);    // never wait forever

function centre(key, s) {
  if (s.r !== undefined) return { x: s.x, y: s.y };
  if (key === "rect") return { x: s.x + s.w / 2, y: s.y + s.h / 2 };
  return { x: s.x + s.w * 0.66, y: s.y + s.h * (key === "triA" ? 0.34 : 0.66) };
}
const INTRO = {};                 // loading animation: scale and spin of each shape

function place(key, s, t) {
  const m = MOTION[key], el = els[key];
  const still = reduceMotion.matches;
  const w = (Math.PI * 2 * t) / m.t;
  const dx = still ? 0 : Math.sin(w + m.p) * m.ax - lookX * m.depth + dragX * m.depth * 0.006;
  const dy = still ? 0 : Math.cos(w * 0.83 + m.p * 1.4) * m.ay - lookY * m.depth * 0.7;
  const rot = still ? 0 : Math.sin(w * 0.7 + m.p) * m.rot;
  let cx, cy;

  if (s.r !== undefined) {
    el.setAttribute("cx", s.x); el.setAttribute("cy", s.y); el.setAttribute("r", s.r);
    cx = s.x; cy = s.y;
  } else if (key === "rect") {
    const k = layout.rectStroke;
    el.setAttribute("x", s.x + k / 2); el.setAttribute("y", s.y + k / 2);
    el.setAttribute("width", s.w - k); el.setAttribute("height", s.h - k);
    el.setAttribute("stroke-width", k);
    cx = s.x + s.w / 2; cy = s.y + s.h / 2;
  } else {
    const right = s.x + s.w, bottom = s.y + s.h;
    el.setAttribute("points", key === "triA"
      ? `${s.x},${s.y} ${right},${s.y} ${right},${bottom}`
      : `${s.x},${bottom} ${right},${s.y} ${right},${bottom}`);
    cx = s.x + s.w * 0.66; cy = s.y + s.h * (key === "triA" ? 0.34 : 0.66);
  }
  const o = OFF[key], I = INTRO[key] || { s: 1, r: 0 }, sc = Math.max(0.0001, (1 + 0.045 * o.lift) * I.s);
  el.setAttribute("transform",
    `translate(${(dx + o.x).toFixed(2)} ${(dy + o.y).toFixed(2)}) rotate(${(rot + I.r).toFixed(3)} ${cx} ${cy}) ` +
    `translate(${cx} ${cy}) scale(${sc.toFixed(4)}) translate(${-cx} ${-cy})`);
  const m2 = mels[key];
  for (const at of ["cx", "cy", "r", "x", "y", "width", "height", "stroke-width", "points", "transform"]) {
    const v = el.getAttribute(at);
    if (v !== null) m2.setAttribute(at, v);
  }
  return { dx, dy, cx, cy };
}

function frame(time) {
  const t = (time - born) / 1000;
  lookX += (mouseX - lookX) * 0.045;
  lookY += (mouseY - lookY) * 0.045;
  dragX += (dragTarget - dragX) * (drag ? 0.35 : 0.14);

  // shapes glide from the previous artist's arrangement to the new one
  const m = reduceMotion.matches ? 1 : easeInOut(clamp((time - morphStart) / MORPH_MS, 0, 1));
  let bigDrift = { dx: 0, dy: 0 };

  // loading screen: the shapes pop in one by one, then the page fades up around them
  const loadSecs = t;
  const ORDER = ["big", "rect", "top", "triA", "triB", "half"];
  ORDER.forEach((key, i) => {
    const p = reduceMotion.matches ? 1 : clamp((loadSecs - 0.15 - i * 0.16) / 0.95, 0, 1);
    const back = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);   // overshoots, then settles
    INTRO[key] = { s: p === 0 ? 0 : back(p), r: (1 - easeOut(p)) * (i % 2 ? 140 : -140) };
  });
  if (!revealAt && ready && (loadSecs > 2.4 || reduceMotion.matches)) revealAt = time;
  reveal = revealAt ? clamp((time - revealAt) / 700, 0, 1) : 0;

  const [W, H] = layout.size;
  for (const key in OFF) {
    const o = OFF[key], held = grab && grab.key === key;
    o.lift += ((held ? 1 : 0) - o.lift) * 0.2;
    if (held) continue;
    if (o.home) {
      o.x *= 0.9; o.y *= 0.9; o.vx = o.vy = 0;
      if (Math.abs(o.x) + Math.abs(o.y) < 0.5) { o.x = o.y = 0; o.home = false; }
      continue;
    }
    o.x += o.vx; o.y += o.vy;
    o.vx *= 0.94; o.vy *= 0.94;
    // soft walls: a thrown shape bounces back before it leaves the hero
    const c = centre(key, now[key]);
    if (c.x + o.x < -0.05 * W) { o.x = -0.05 * W - c.x; o.vx = Math.abs(o.vx) * 0.5; }
    if (c.x + o.x > 1.05 * W) { o.x = 1.05 * W - c.x; o.vx = -Math.abs(o.vx) * 0.5; }
    if (c.y + o.y < -0.05 * H) { o.y = -0.05 * H - c.y; o.vy = Math.abs(o.vy) * 0.5; }
    if (c.y + o.y > 1.05 * H) { o.y = 1.05 * H - c.y; o.vy = -Math.abs(o.vy) * 0.5; }
  }
  for (const key in els) {
    for (const prop in to[key]) now[key][prop] = mix(from[key][prop], to[key][prop], m);
    const d = place(key, now[key], t);
    if (key === "big") bigDrift = d;
  }

  // words and photo: slide out one side, slide in from the other
  let slide = 0, fade = 1, lag = 0;
  if (change && !reduceMotion.matches) {
    const e = time - change.start;
    if (e < OUT_MS || shown !== index) {
      const p = clamp(e / OUT_MS, 0, 1);
      slide = -change.dir * 90 * p * p;
      fade = 1 - p;
    } else {
      const p = clamp((e - OUT_MS) / IN_MS, 0, 1);
      slide = change.dir * 130 * (1 - easeOut(p));
      lag = change.dir * 80 * (1 - easeOut(clamp((e - OUT_MS - 70) / IN_MS, 0, 1)));
      fade = easeOut(clamp(p * 1.5, 0, 1));
      if (p >= 1 && e > OUT_MS + IN_MS + 80) change = null;
    }
  }
  // cropped pictures stay locked to their circle; cut-outs float a little behind it
  const k = ARTISTS[shown].photo.type === "circle" ? 1 : 0.5;
  const px = slide + dragX * 0.28 + bigDrift.dx * k + (now.big.x - drawnBig.x) + OFF.big.x;
  const py = bigDrift.dy * k + (now.big.y - drawnBig.y) + OFF.big.y;
  photo.setAttribute("transform", `translate(${px.toFixed(2)} ${py.toFixed(2)})`);
  titleG.setAttribute("transform", `translate(${(slide + lag + dragX * 0.42 - (reduceMotion.matches ? 0 : lookX * 5)).toFixed(2)} 0)`);
  words.setAttribute("transform", `translate(${(slide * 0.5 + dragX * 0.2).toFixed(2)} 0)`);
  titleKnock.setAttribute("transform", titleG.getAttribute("transform"));
  mPhoto.setAttribute("transform", photo.getAttribute("transform"));
  photo.style.opacity = titleG.style.opacity = titleKnock.style.opacity = words.style.opacity = fade * reveal;
  $("logo").style.opacity = reveal;
  $("count").style.opacity = 0.55 * reveal;
  hero.style.setProperty("--reveal", reveal);
  if (reveal >= 1 && !document.body.classList.contains("ready")) document.body.classList.add("ready");

  requestAnimationFrame(frame);
}

/* ---------- music lookups ---------- */
// ask Apple for all four previews as the page opens, so Play Track starts instantly
ARTISTS.forEach((a) => lookup(a).catch(() => {}));

/* ---------- start ---------- */
function applyLayout() {
  layout = tallQuery.matches ? TALL : WIDE;
  art.setAttribute("viewBox", `0 0 ${layout.size[0]} ${layout.size[1]}`);
  hero.removeAttribute("style");
  hero.style.setProperty("--vw", layout.size[0]);
  for (const k in layout.css) hero.style.setProperty(k, layout.css[k]);
  $("logo").setAttribute("transform", layout.logo);
  const C = layout.count, count = $("count");
  count.setAttribute("x", C.x); count.setAttribute("y", C.y); count.setAttribute("font-size", C.size);
  from = shapesFor(index); to = shapesFor(index); now = shapesFor(index);
  for (const key in els) place(key, now[key], 0);
  showContent(index);
}
tallQuery.addEventListener("change", applyLayout);

applyLayout();
updatePager();
// measure the big names again once the font has really loaded
document.fonts.ready.then(() => drawTitle(ARTISTS[shown]));
ARTISTS.forEach((a) => { new Image().src = a.photo.src; });
requestAnimationFrame(frame);

/* top-right menu: these are placeholders until the pages exist */
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
