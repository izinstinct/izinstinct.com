// IZ Instinct's home page (2026-12-03): the live boards and the weekend event (the game server's api/top),
// the words running under the ring, the dressing stage, the numbers counting up, the gallery's reel and its viewer.
"use strict";

// --- the live boards and the weekend event ---
let topList = null;
let clanWar = null;
let weekendEvent = null;
let heardAt = Date.now();

function left(seconds) {
  return Math.max(0, Number(seconds || 0) - Math.floor((Date.now() - heardAt) / 1000));
}

function drawLeaders() {
  const box = document.getElementById("leaders");
  if (!topList || !topList.length) {
    box.innerHTML = '<li class="empty">' + esc(t("top_empty")) + "</li>";
    return;
  }
  box.innerHTML = topList.slice(0, 10).map((p) =>
    "<li><span class=\"place\">" + esc(p.place) + "</span><span class=\"who\">" + esc(countryFlag((p.flag || {}).country)) + " " + esc(p.name || "?") +
    "</span><span class=\"lvl\">" + esc(t("lvl")) + " " + esc(p.level) + "</span><span class=\"tro\">🏆 " + esc(num(p.trophies)) + "</span></li>").join("");
}

function drawClans() {
  const box = document.getElementById("clans");
  const list = clanWar && clanWar.list ? clanWar.list : [];
  if (!list.length) {
    box.innerHTML = '<li class="empty">' + esc(t("clans_empty")) + "</li>";
  } else {
    box.innerHTML = list.slice(0, 10).map((c) =>
      "<li><span class=\"place\">" + esc(c.place) + "</span><span class=\"who\">🛡️ " + esc(c.name || "?") +
      "</span><span class=\"lvl\"></span><span class=\"tro\">⚔️ " + esc(num(c.points)) + "</span></li>").join("");
  }
  document.getElementById("clans-ends").textContent = clanWar && clanWar.ends ? t("clans_ends").replace("%s", duration(left(clanWar.ends))) : "";
}

function drawEvent() {
  const box = document.getElementById("event");
  const ev = weekendEvent;
  if (!ev || !ev.e || (ev.e.kind !== "coins" && ev.e.kind !== "xp")) {
    box.classList.remove("on");
    return;
  }
  const kind = ev.e.kind;
  // (the next one: its "left" counts to its end; until it starts is that less its length)
  const until = ev.running ? left(ev.e.left) : Math.max(0, left(ev.e.left) - (Number(ev.e.ends) - Number(ev.e.starts)));
  if (ev.running ? until <= 0 : until > 24 * 3600) {
    box.classList.remove("on");
    return;
  }
  document.getElementById("ev-icon").src = kind === "xp" ? "assets/img/pass.png" : "assets/img/coin.png";
  document.getElementById("ev-k").textContent = t(ev.running ? "ev_now" : "ev_soon");
  document.getElementById("ev-t").textContent = t(kind === "xp" ? "ev_xp" : "ev_coins");
  document.getElementById("ev-p").textContent = t(kind === "xp" ? "ev_xp_p" : "ev_coins_p") + " " + t(ev.running ? "ev_ends" : "ev_starts").replace("%s", duration(until));
  box.classList.add("on");
}

// --- the words running under the ring (twice over, so the loop never shows its seam) ---
function drawTicker() {
  const run = document.getElementById("ticker");
  const words = String(t("ticker")).split("|");
  const he = lang() === "he" ? " he" : "";
  const once = words.map((w) => '<span class="' + he.trim() + '">' + esc(w.trim()) + ' <i>★</i></span>').join("");
  run.innerHTML = once + once;
}

// --- the dressing stage: a tap shows that fighter big; on its own it goes through them ---
const LOOKS = 12;
let lookAt = 0;
let lookTimer = null;
function lookSrc(i) { return "assets/img/look_" + String(i + 1).padStart(2, "0") + ".webp"; }
function showLook(i, byHand) {
  lookAt = (i + LOOKS) % LOOKS;
  const big = document.getElementById("dress-big");
  big.classList.add("swap");
  setTimeout(() => {
    big.src = lookSrc(lookAt);
    big.onload = () => big.classList.remove("swap");
    setTimeout(() => big.classList.remove("swap"), 400);
  }, 180);
  document.querySelectorAll("#looks button").forEach((b, k) => b.classList.toggle("on", k === lookAt));
  if (byHand && lookTimer) { clearInterval(lookTimer); lookTimer = null; }
}
function buildLooks() {
  const box = document.getElementById("looks");
  let html = "";
  for (let i = 0; i < LOOKS; i++) {
    html += '<button type="button" aria-label="' + (i + 1) + '"' + (i === 0 ? ' class="on"' : "") + '><img src="' + lookSrc(i) + '" alt="" width="600" height="800"></button>';
  }
  box.innerHTML = html;
  box.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => showLook(i, true)));
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lookTimer = setInterval(() => showLook(lookAt + 1, false), 3200);
  }
}

// --- the numbers count up once they come into view; things rise into view ---
function countUp(el) {
  const to = Number(el.dataset.count || 0);
  const plus = el.dataset.plus ? "+" : "";
  const start = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - start) / 1100);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(to * eased) + (k >= 1 ? plus : "");
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function watchScroll() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rise = document.querySelectorAll(".mode, .counts li, .set, .power, .perk, .board, .num, .dressup");
  if (reduced || !("IntersectionObserver" in window)) return;
  rise.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const n = e.target.querySelector("[data-count]");
      if (n) countUp(n);
      io.unobserve(e.target);
    });
  }, { threshold: 0.18 });
  rise.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
}

// --- the gallery's reel: its arrows; a tap opens a picture big ---
function setupReel() {
  const reel = document.getElementById("shots");
  const by = () => Math.min(660, reel.clientWidth * 0.8) * (document.dir === "rtl" ? -1 : 1);
  document.querySelector(".rn.prev").addEventListener("click", () => reel.scrollBy({ left: -by(), behavior: "smooth" }));
  document.querySelector(".rn.next").addEventListener("click", () => reel.scrollBy({ left: by(), behavior: "smooth" }));
  const shots = [...reel.querySelectorAll("figure")];
  const viewer = document.getElementById("viewer");
  const img = document.getElementById("viewer-img");
  const cap = document.getElementById("viewer-cap");
  let at = 0;
  function show(i) {
    at = (i + shots.length) % shots.length;
    img.src = shots[at].querySelector("img").src;
    cap.textContent = shots[at].querySelector("figcaption").textContent;
  }
  shots.forEach((f, i) => f.addEventListener("click", () => { show(i); viewer.hidden = false; document.body.classList.add("viewing"); }));
  function close() { viewer.hidden = true; document.body.classList.remove("viewing"); }
  viewer.querySelector(".v-close").addEventListener("click", close);
  viewer.querySelector(".v-prev").addEventListener("click", (e) => { e.stopPropagation(); show(at - 1); });
  viewer.querySelector(".v-next").addEventListener("click", (e) => { e.stopPropagation(); show(at + 1); });
  viewer.addEventListener("click", (e) => { if (e.target === viewer) close(); });
  document.addEventListener("keydown", (e) => {
    if (viewer.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(at + (document.dir === "rtl" ? -1 : 1));
    if (e.key === "ArrowLeft") show(at + (document.dir === "rtl" ? 1 : -1));
  });
  let x0 = null;
  viewer.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

function drawAll() {
  drawLeaders();
  drawClans();
  drawEvent();
  drawTicker();
}
window.onLang = drawAll;

document.addEventListener("DOMContentLoaded", () => {
  drawAll();
  buildLooks();
  watchScroll();
  setupReel();
  ask("top", {}).then((got) => {
    heardAt = Date.now();
    topList = got && got.ok ? got.list : [];
    clanWar = got && got.ok ? got.clans : null;
    weekendEvent = got && got.ok && got.event ? { running: true, e: got.event } : (got && got.ok && got.next ? { running: false, e: got.next } : null);
    drawAll();
  }).catch(() => { topList = []; drawAll(); });
  setInterval(() => { drawClans(); drawEvent(); }, 30000);
});
