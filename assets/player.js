// IZ Instinct's MY PLAYER page (2026-12-27): signing in with the six letters the game gives, and the player's numbers.
"use strict";
const KEY = "iz_fd_session";
let player = null;
let note = "";

function session() { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
function keep(token) { try { if (token) localStorage.setItem(KEY, token); else localStorage.removeItem(KEY); } catch (e) { /* (private mode) */ } }
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

function draw() {
  const main = document.getElementById("main");
  if (player) { main.innerHTML = playerHtml(player); holdToConfirm(document.getElementById("out"), document.getElementById("hold-hint"), signOut); return; }
  if (session() && !note) {
    // 5: grey lines where the player will be
    main.innerHTML = '<div class="me"><div class="me-head"><span class="flag sk"></span><h1 class="sk">FINGER</h1><p class="me-line"><span class="sk">' + esc(t("loading")) + '</span></p></div><div class="stats">' + '<div class="stat"><span class="v sk">0000</span></div>'.repeat(8) + "</div></div>";
    return;
  }
  main.innerHTML = '<div class="card"><h1>' + esc(t("si_title")) + "</h1><p>" + esc(t("si_lead")) + "</p>" +
    '<ol class="steps"><li><b>1</b><span>' + esc(t("si_step1")) + "</span></li><li><b>2</b><span>" + esc(t("si_step2")) + "</span></li><li><b>3</b><span>" + esc(t("si_step3")) + "</span></li></ol>" +
    '<form id="form"><input class="code-in" id="code" maxlength="7" autocomplete="one-time-code" inputmode="text" spellcheck="false" placeholder="ABC-DEF" aria-label="' + esc(t("si_step3")) + '">' +
    '<button class="btn go" id="go" type="submit"><svg class="ring-svg" viewBox="0 0 34 34" aria-hidden="true"><circle class="turn" cx="17" cy="17" r="13"/><path class="tick" d="M9 18l6 6 11-13"/></svg><span>' + esc(t("si_button")) + "</span></button></form>" +
    '<p class="note" role="status">' + esc(note) + "</p><p>" + esc(t("get_game")) + ' <a data-play href="#">' + esc(t("get_it")) + "</a></p></div>";
  applyWords(main);
  document.getElementById("form").addEventListener("submit", (e) => { e.preventDefault(); signIn(document.getElementById("code").value); });
}

async function signIn(code) {
  const clean = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (clean.length !== 6) { note = t("si_bad"); draw(); return; }
  const button = document.getElementById("go");
  button.classList.add("busy");
  let got = {};
  try { got = (await Promise.all([ask("login", { code: clean }), wait(500)]))[0]; } catch (e) { got = { ok: false, err: "net" }; }
  if (got.ok) {
    keep(got.t);
    history.replaceState(null, "", location.pathname);
    button.classList.replace("busy", "done");
    await wait(CALM.matches ? 0 : 750);
    player = got.player;
    note = "";
  } else {
    note = t(got.err === "too_fast" ? "si_fast" : got.err === "net" ? "si_net" : "si_bad");
  }
  draw();
}

async function refresh() {
  const token = session();
  if (!token) return;
  let got = {};
  try { got = await ask("me", { t: token }); } catch (e) { got = { ok: false, err: "net" }; }
  if (got.ok) player = got.player; else if (got.err === "signed_out") { keep(""); note = ""; } else note = t("si_net");
  draw();
}

async function signOut() {
  const token = session();
  keep("");
  player = null;
  note = "";
  draw();
  try { await ask("logout", { t: token }); } catch (e) { /* (the session ends there by itself) */ }
}

// 2: a button that asks to be held (the keyboard's Enter does it at once)
function holdToConfirm(button, hint, then) {
  const LONG = 700;
  let from = 0, frame = 0, fill = 0;
  const show = () => button.style.setProperty("--f", fill.toFixed(3));
  const step = (now) => {
    fill = Math.min(1, (now - from) / LONG); show();
    if (fill >= 1) { frame = 0; if (navigator.vibrate) navigator.vibrate(20); then(); return; }
    frame = requestAnimationFrame(step);
  };
  const empty = () => { fill = Math.max(0, fill - 0.09); show(); if (fill > 0) frame = requestAnimationFrame(empty); };
  button.addEventListener("pointerdown", (e) => { e.preventDefault(); cancelAnimationFrame(frame); from = performance.now() - fill * LONG; frame = requestAnimationFrame(step); });
  const leave = () => { if (!frame || fill >= 1) return; cancelAnimationFrame(frame); hint.classList.add("on"); setTimeout(() => hint.classList.remove("on"), 1800); frame = requestAnimationFrame(empty); };
  ["pointerup", "pointerleave", "pointercancel"].forEach((k) => button.addEventListener(k, leave));
  button.addEventListener("contextmenu", (e) => e.preventDefault());
  button.addEventListener("keydown", (e) => { if (e.key === "Enter") then(); });
}

const PICTURE = { trophies: "trophy", crowns: "crown", place: "", bosses: "", coins: "coin", gems: "gem", wins: "", kos: "" };
function stat(key, value) {
  const pic = PICTURE[key] ? '<img src="' + HERE + "pic/i_" + PICTURE[key] + '.webp" alt="" width="160" height="160">' : "";
  return '<div class="stat">' + pic + '<div class="v">' + esc(value) + '</div><div class="k">' + esc(t(key)) + "</div></div>";
}
function row(key, value) { return "<div><span>" + esc(t(key)) + "</span><span>" + value + "</span></div>"; }
const nth = (n) => (n ? t("place_n").replace("%s", num(n)) : t("no_place"));

function playerHtml(p) {
  const head = '<div class="me-head">' + flagHtml(p.flag, p.vip) + '<h1><bdi>' + esc(p.name || "?") + '</bdi></h1><p class="me-line"><span>' + esc(t("lvl")) + " " + num(p.level) + "</span><span>" + esc(t("rank")) + " " + num(p.rank) + "</span>" + (p.vip ? '<span class="vip">VIP</span>' : "") + "</p></div>";
  const stats = '<div class="stats">' + stat("trophies", num(p.trophies)) + stat("crowns", num(p.crowns)) + stat("coins", num(p.coins)) + stat("gems", num(p.gems)) +
    stat("place", nth(p.place)) + stat("bosses", num(p.bosses)) + stat("wins", num(p.wins)) + stat("kos", num(p.kos)) + "</div>";
  const record = '<div class="box"><h3>' + esc(t("record")) + '</h3><div class="rows">' + ["matches", "wins", "losses", "draws", "best_streak", "finishers", "best_trophies", "friends"].map((k) => row(k, num(p[k]))).join("") + row("friend_code", "<bdi>" + esc(p.code || "") + "</bdi>") + "</div></div>";
  let clan = '<div class="box"><h3>' + esc(t("clan")) + "</h3>";
  if (p.clan) {
    const c = p.clan;
    clan += badgeHtml(c) + '<p class="clan-name"><bdi>' + esc(c.name) + '</bdi></p><div class="rows">' + row("clan_role", esc(t(c.role || "member"))) + row("clan_members", num(c.members) + "/30") +
      row("clan_war", esc(nth(c.war_place))) + row("points", num(c.war_points)) + row("clan_mine", num(c.my_points)) + "</div>";
  } else clan += '<p style="text-align:center">' + esc(t("no_clan")) + "</p>";
  return '<div class="me">' + head + stats + '<div class="two">' + record + clan + '</div></div><button class="btn red small hold out" id="out" type="button"><span>' + esc(t("sign_out")) + '</span></button><p class="hold-hint" id="hold-hint">' + esc(t("hold")) + "</p></div>";
}

window.onLang = draw;
document.addEventListener("DOMContentLoaded", () => {
  const given = new URLSearchParams(location.search).get("code");
  if (given && !session()) { draw(); signIn(given); return; }
  draw();
  refresh();
});
