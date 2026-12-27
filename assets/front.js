// IZ Instinct's home page (2026-12-27): what is happening in the game right now (the game server's api/top) on the stadium's light
// board and in the corners: the ranking, the clan war, the tournament; and the moments from the ring.
"use strict";

let top50 = null;      // null: not heard yet; false: the server can't be reached
let war = null;
let party = null;      // the weekend event: {on, kind, left}
let tour = null;       // the tournament, when the server tells of one: {starts, on, n, champ}
let heardAt = Date.now();
let order = "trophies";
let open50 = false;
let wanted = "";

const $ = (id) => document.getElementById(id);
const since = () => (Date.now() - heardAt) / 1000;
const left = (seconds) => Math.max(0, Number(seconds || 0) - since());

// --- the light board ---
function boardWords() {
  const say = [t("led_1")];
  if (top50 && top50.length) say.push(esc(t("led_top")).replace("%n", "<bdi>" + esc(top50[0].name) + "</bdi>"));
  if (war && war.ends) say.push(t("led_war").replace("%c", '<span class="clk" data-left="war"></span>'));
  if (party) say.push(t((party.on ? "led_" : "led_soon_") + party.kind).replace("%c", '<span class="clk" data-left="party"></span>'));
  if (tour) say.push(tour.on ? t("tour_now") : t("led_tour").replace("%c", '<span class="clk" data-left="tour"></span>'));
  return say;
}
function drawBoard() {
  const run = $("led-run");
  const once = boardWords().map((w) => "<span>" + w + "</span>").join("");
  // as many copies as fill the widest screen twice, so the loop never shows its seam
  run.innerHTML = once;
  tick();
  const copies = Math.max(1, Math.ceil(innerWidth / Math.max(1, run.scrollWidth)));
  run.innerHTML = once.repeat(copies * 2);
  tick();
  run.style.setProperty("--t", Math.round(run.scrollWidth / 2 / 70) + "s");
}
function tick() {
  const now = { war: war ? left(war.ends) : 0, party: party ? left(party.left) : 0, tour: tour ? tour.starts - Date.now() / 1000 : 0 };
  const made = {};
  document.querySelectorAll("[data-left]").forEach((el) => {
    const key = el.dataset.left;
    if (!(key in made)) made[key] = clockHtml(now[key]);
    if (el.dataset.is !== made[key]) { el.innerHTML = made[key]; el.dataset.is = made[key]; }
  });
}

// --- the ranking ---
const VALUE = { trophies: (p) => p.trophies, crowns: (p) => p.crowns, kd: (p) => p.kd };
function ranked() {
  if (!top50) return [];
  const v = VALUE[order];
  const list = order === "kd" ? top50.filter((p) => p.wins + p.losses > 0) : order === "crowns" ? top50.filter((p) => p.crowns > 0) : top50.slice();
  return list.sort((a, b) => v(b) - v(a) || (order === "kd" ? b.wins - a.wins : 0) || a.place - b.place);
}
const shown = (p) => (order === "kd" ? Number(p.kd || 0).toFixed(1) : num(VALUE[order](p)));

function cornerHtml(p, n) {
  if (!p) return '<span class="n">' + n + '</span><span class="flag sk"></span><span class="name sk">FINGER</span>';
  return '<span class="n">' + n + "</span>" + flagHtml(p.flag, p.vip) + '<bdi class="name">' + esc(p.name || "?") + "</bdi>";
}
const TAPE = [["trophies", (p) => p.trophies], ["level", (p) => p.level], ["crowns", (p) => p.crowns], ["wins", (p) => p.wins], ["kd", (p) => p.kd]];
function drawRing(a, b) {
  $("first").innerHTML = cornerHtml(a, 1);
  $("second").innerHTML = cornerHtml(b, 2);
  const tape = $("tape");
  if (!tape.children.length) {
    tape.innerHTML = TAPE.map((r) => "<div><dt></dt><dd class=\"l\"></dd><dd class=\"r\"></dd><span class=\"bars\"><i></i><i></i></span></div>").join("");
  }
  TAPE.forEach(([key, of], i) => {
    const line = tape.children[i], x = a ? Number(of(a) || 0) : 0, y = b ? Number(of(b) || 0) : 0, most = Math.max(x, y, 0.001);
    const say = (v) => (key === "kd" ? v.toFixed(1) : num(v));
    line.querySelector("dt").textContent = t(key);
    const l = line.querySelector(".l"), r = line.querySelector(".r");
    l.textContent = a ? say(x) : "000"; r.textContent = b ? say(y) : "000";
    l.classList.toggle("sk", !a); r.classList.toggle("sk", !b);
    line.querySelectorAll(".bars i").forEach((el, k) => el.style.setProperty("--k", a ? (k ? y : x) / most : 0));
  });
}
function rowHtml(p, n, most, i) {
  return '<li class="row come' + (wanted ? " hit" : "") + '" style="--i:' + Math.min(i, 14) + ";--k:" + (most ? VALUE[order](p) / most : 0).toFixed(4) + '"><span class="p">' + n + "</span>" + flagHtml(p.flag, p.vip) +
    '<span class="who"><bdi>' + esc(p.name || "?") + '</bdi></span><span class="lv">' + esc(t("lvl")) + " " + num(p.level) + '</span><span class="v">' + shown(p) + "</span></li>";
}
function drawRanking() {
  const rows = $("rows"), more = $("more");
  if (top50 === false) {
    drawRing(null, null);
    rows.innerHTML = '<li class="none">' + esc(t("rank_off")) + "</li>";
    more.hidden = true;
    return;
  }
  if (top50 === null) {
    drawRing(null, null);
    rows.innerHTML = '<li class="row"><span class="p sk">0</span><span class="flag sk"></span><span class="who"><span class="sk">FINGER DUEL</span></span><span class="lv sk">00</span><span class="v sk">000</span></li>'.repeat(6);
    more.hidden = true;
    return;
  }
  const list = ranked(), most = list.length ? VALUE[order](list[0]) : 0;
  drawRing(list[0], list[1]);
  let some = list.map((p, i) => [p, i + 1]);
  if (wanted) some = some.filter(([p]) => String(p.name || "").toLowerCase().includes(wanted));
  else some = some.slice(2, open50 ? list.length : 8);
  rows.innerHTML = some.length ? some.map(([p, n], i) => rowHtml(p, n, most, i)).join("") : (wanted ? '<li class="none">' + esc(t("not_there").replace("%n", num(list.length))) + "</li>" : "");
  more.hidden = Boolean(wanted) || list.length <= 8;
  more.textContent = open50 ? t("show_less") : t("show_all").replace("%n", num(list.length));
}
function setupRanking() {
  const tabs = $("orders");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.by === order) return;
    order = b.dataset.by;
    tabs.querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    placePill(tabs);
    drawRanking();
  });
  $("more").addEventListener("click", () => { open50 = !open50; drawRanking(); });
  // 8: the glass opens into a field; closed, it lets go of the name
  const box = $("find"), field = $("find-in"), button = $("find-btn");
  const set = (on) => {
    box.classList.toggle("open", on);
    button.setAttribute("aria-expanded", String(on));
    field.tabIndex = on ? 0 : -1;
    if (on) field.focus(); else { field.value = ""; field.blur(); if (wanted) { wanted = ""; drawRanking(); } }
  };
  button.addEventListener("click", () => set(!box.classList.contains("open")));
  field.addEventListener("input", () => { wanted = field.value.trim().toLowerCase(); drawRanking(); });
  field.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); button.focus(); } });
  box.addEventListener("submit", (e) => e.preventDefault());
}

// --- the clan war: the week's two best clans; an empty corner says it is open ---
function sideHtml(clan, red) {
  if (war && !clan) return '<div class="side free' + (red ? " red" : "") + '"><svg class="badge" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l25 7v19c0 15-10.5 25.5-25 30.500C17.5 55.5 7 45 7 30V11z" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 7" stroke-linejoin="round"/><path d="M32 22v20M22 32h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg><p class="name">' + esc(t("war_free")) + "</p></div>";
  if (!clan) return '<div class="side' + (red ? " red" : "") + '"><span class="name sk">FINGER</span><span class="pts sk">00</span></div>';
  return '<div class="side' + (red ? " red" : "") + '">' + badgeHtml(clan) + '<bdi class="name">' + esc(clan.name || "?") + '</bdi><span class="pts">' + num(clan.points) + '</span><span class="un">' + esc(t("points")) + "</span></div>";
}
function drawWar() {
  const list = (war && war.list) || [];
  $("score").innerHTML = sideHtml(list[0], false) + '<div class="mid"><span>' + esc(t("war_left")) + '</span><span class="clk" data-left="war"></span></div>' + sideHtml(list[1], true);
  $("war-rows").innerHTML = list.slice(2, 8).map((c, i) => '<li class="row" style="--k:' + (c.points / list[0].points).toFixed(4) + '"><span class="p">' + (i + 3) + "</span>" + badgeHtml(c) + '<span class="who"><bdi>' + esc(c.name || "?") + '</bdi></span><span class="v">' + num(c.points) + "</span></li>").join("");
  tick();
}

// a clan battle's three fields
function drawFields() {
  $("fields").innerHTML = [["f_west", "west"], ["f_street", "street"], ["f_port", "port"]].map(([key, file]) =>
    '<figure><button type="button" data-src="assets/pic/f_' + file + '.webp"><img src="assets/pic/f_' + file + '.webp" alt="' + esc(t(key)) + '" width="1280" height="720" loading="lazy"></button><p>' + esc(t(key)) + "</p></figure>").join("");
}

// --- the tournament: on the site while the server tells of one ---
function drawTour() {
  const was = document.documentElement.classList.contains("tour-on"), is = Boolean(tour);
  if (is !== was && (is || top50 !== null)) {
    document.documentElement.classList.toggle("tour-on", is);
    try { if (is) localStorage.setItem("iz_tour", "1"); else localStorage.removeItem("iz_tour"); } catch (e) { /* (private mode) */ }
    drawMoments(); middleShot();
  }
  if (!tour) return;
  const day = new Intl.DateTimeFormat(lang() === "he" ? "he-IL" : "en-US", { weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(tour.starts * 1000));
  $("tour-when").textContent = tour.on ? t("tour_now") : t("tour_when").replace("%d", day);
  $("tour-n").textContent = tour.n ? t("tour_n").replace("%n", num(tour.n)) : "";
  const clock = $("tour-clk");
  clock.hidden = Boolean(tour.on);
  if (!tour.on) clock.dataset.left = "tour";
  const champ = $("champ"), who = tour.champ;
  champ.hidden = !who;
  if (who) champ.innerHTML = '<img src="assets/pic/i_trophy.webp" alt="" width="160" height="160"><span>' + esc(t("tour_champ")) + "</span>" + flagHtml(who.flag) + "<bdi>" + esc(who.name || "?") + "</bdi>";
  tick();
}
// 10: the two hearts, full of something that moves; a loss lets one run out
const HEART = "M37 66C14 48 4 36 4 22 4 11 12 4 21 4c7 0 13 4 16 10C40 8 46 4 53 4c9 0 17 7 17 18 0 14-10 26-33 44z";
function heartHtml(i) {
  return '<button type="button" class="heart" aria-label="' + (i + 1) + '"><svg viewBox="0 0 74 70" aria-hidden="true"><defs><clipPath id="hc' + i + '"><path d="' + HEART + '"/></clipPath></defs><path d="' + HEART + '" fill="#3a0d1c"/><g clip-path="url(#hc' + i + ')"><g class="wave"><path d="M-80 0q10-7 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v90H-80z" fill="#ff5d6c" opacity=".55"/><path d="M-90 3q10-7 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v90H-90z" fill="#ff2f47"/></g></g><path d="' + HEART + '" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M14 22c0-6 4-9 8-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></svg></button>';
}
function setupHearts() {
  const row = $("hearts");
  row.innerHTML = heartHtml(0) + heartHtml(1);
  const hearts = [...row.querySelectorAll(".heart")];
  const set = (i, full) => hearts[i].classList.toggle("gone", !full);
  let timer = 0;
  const show = () => { clearTimeout(timer); set(0, true); set(1, true); timer = setTimeout(() => set(1, false), 1500); };
  hearts.forEach((h, i) => h.addEventListener("click", () => { clearTimeout(timer); h.classList.toggle("gone"); }));
  if (!("IntersectionObserver" in window)) return;
  hearts.forEach((h) => h.classList.add("gone"));
  new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { show(); io.disconnect(); } }), { threshold: 0.8 }).observe(row);
}

// --- the moments: short silent films from the game; the strip bends as fast as it is thrown (9), one opens out of its own place (7) ---
const MOMENTS = [["m_all", "all"], ["m_ice", "ice"], ["m_ko", "ko"], ["m_dive", "dive"], ["m_clan", "clan"]];
// (with a tournament on the site its final takes the place of the dive)
const moments = () => (document.documentElement.classList.contains("tour-on") ? MOMENTS.map((m) => (m[1] === "dive" ? ["m_final", "final"] : m)) : MOMENTS);
// (a visitor who asked for less movement, or who pays for his data, gets the pictures)
const STILL = CALM.matches || Boolean(navigator.connection && navigator.connection.saveData);
function filmHtml(file, alt) {
  const pic = "assets/film/" + file + ".webp";
  if (STILL) return '<img src="' + pic + '" alt="' + esc(alt) + '" width="960" height="540" loading="lazy">';
  return '<video src="assets/film/' + file + '.mp4" poster="' + pic + '" width="960" height="540" muted loop playsinline preload="none" aria-label="' + esc(alt) + '"></video>';
}
function drawMoments() {
  $("strip").innerHTML = moments().map(([key, file]) => '<figure class="shot"><button type="button" data-film="' + file + '">' + filmHtml(file, t(key)) + "</button><p>" + esc(t(key)) + "</p></figure>").join("");
  if (STILL || !("IntersectionObserver" in window)) return;
  // a film plays while it is seen, and is asked for only then
  const eye = new IntersectionObserver((all) => all.forEach((e) => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.35 });
  $("strip").querySelectorAll("video").forEach((v) => { v.muted = true; eye.observe(v); });
}
// (the middle one in the middle, as many to one side as to the other)
function middleShot() {
  const strip = $("strip"), mid = strip.children[Math.floor(MOMENTS.length / 2)];
  if (mid) strip.scrollBy({ left: mid.getBoundingClientRect().left + mid.offsetWidth / 2 - innerWidth / 2, behavior: "instant" });
}
function setupStrip() {
  const strip = $("strip");
  let last = 0, lastAt = 0, v = 0, frame = 0;
  middleShot();
  const settle = () => {
    v *= 0.86;
    if (Math.abs(v) < 0.05) v = 0;
    strip.style.setProperty("--v", v.toFixed(2));
    frame = v ? requestAnimationFrame(settle) : 0;
  };
  strip.addEventListener("scroll", () => {
    if (CALM.matches) return;
    const now = performance.now(), dt = Math.max(8, now - lastAt), dx = strip.scrollLeft - last;
    last = strip.scrollLeft; lastAt = now;
    if (dt > 200) return;
    v += (Math.max(-9, Math.min(9, (dx / dt) * -3.4)) - v) * 0.4;
    if (!frame) frame = requestAnimationFrame(settle);
  }, { passive: true });
}
function setupViewer() {
  const viewer = $("viewer"), box = $("viewer-box");
  let from = null;
  const place = (r) => { box.style.left = r.left + "px"; box.style.top = r.top + "px"; box.style.width = r.width + "px"; box.style.height = r.height + "px"; };
  const middle = () => { const w = Math.min(innerWidth - 24, (innerHeight - 40) * 16 / 9), h = w * 9 / 16; return { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2, width: w, height: h }; };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-src], [data-film]");
    if (!b) return;
    from = b;
    box.innerHTML = b.dataset.film ? filmHtml(b.dataset.film, "") : '<img src="' + b.dataset.src + '" alt="">';
    const film = box.querySelector("video"), here = b.querySelector("video");
    if (film) { film.muted = true; if (here) film.currentTime = here.currentTime; film.play().catch(() => {}); }
    box.style.transition = "none"; place(b.getBoundingClientRect());
    viewer.hidden = false; b.style.visibility = "hidden";
    void box.offsetWidth;
    box.style.transition = ""; viewer.classList.add("on"); place(middle());
  });
  const shut = () => {
    if (viewer.hidden || !from) return;
    viewer.classList.remove("on"); place(from.getBoundingClientRect());
    const b = from; from = null;
    setTimeout(() => { viewer.hidden = true; box.innerHTML = ""; b.style.visibility = ""; b.focus({ preventScroll: true }); }, CALM.matches ? 0 : 400);
  };
  viewer.addEventListener("click", shut);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") shut(); });
  addEventListener("resize", () => { if (from) place(middle()); });
}
// the opening's two fighters move once the page is here and at rest
function setupHero() {
  if (STILL) return;
  const film = $("hero-film");
  const begin = () => {
    film.src = "assets/film/" + (matchMedia("(max-aspect-ratio: 5/8)").matches ? "hero_tall" : "hero_wide") + ".mp4";
    film.addEventListener("playing", () => film.classList.add("on"), { once: true });
    film.play().catch(() => {});
  };
  if (document.readyState === "complete") begin(); else addEventListener("load", begin, { once: true });
  if ("IntersectionObserver" in window) new IntersectionObserver((all) => all.forEach((e) => { if (!film.src) return; if (e.isIntersecting) film.play().catch(() => {}); else film.pause(); })).observe(film);
}

function drawLive() { drawBoard(); drawRanking(); drawWar(); drawTour(); }
function drawAll() { drawLive(); drawFields(); drawMoments(); placePill($("orders")); }
window.onLang = () => { drawAll(); middleShot(); };

document.addEventListener("DOMContentLoaded", () => {
  drawAll();
  setupRanking();
  setupHearts();
  setupStrip();
  setupViewer();
  setupHero();
  setInterval(tick, 1000);
  addEventListener("resize", () => placePill($("orders")));
  if (document.fonts) document.fonts.ready.then(() => { placePill($("orders")); drawBoard(); });
  ask("top", {}).then((got) => {
    if (!got || !got.ok) throw new Error("top");
    heardAt = Date.now();
    top50 = got.list || [];
    war = got.clans || null;
    tour = got.tour || null;
    const e = got.event, n = got.next;
    if (e && (e.kind === "xp" || e.kind === "coins")) party = { on: true, kind: e.kind, left: e.left };
    else if (n && (n.kind === "xp" || n.kind === "coins")) { const wait = n.left - (n.ends - n.starts); if (wait > 0 && wait < 3 * 86400) party = { on: false, kind: n.kind, left: wait }; }
    drawLive();
  }).catch(() => { top50 = false; drawLive(); });
});
