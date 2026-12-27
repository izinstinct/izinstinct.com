// IZ Instinct's website: its two languages, the game server's door (api.izinstinct.com, the server's web.py), the players' flags as
// the game draws them, and the small movements every page has.
"use strict";
const API = window.IZ_API || "https://api.izinstinct.com/api/";
const PLAY = "https://play.google.com/store/apps/details?id=com.fingerduel.game";
const HERE = document.currentScript.src.replace(/page\.js.*$/, "");
const CALM = window.matchMedia("(prefers-reduced-motion: reduce)");

const WORDS = {
  en: {
    nav_player: "My player",
    get_it: "Get it on Google Play",
    my_player: "My player",
    lvl: "Level",
    footer_rights: "© 2026 IZ Instinct",
    privacy: "Privacy policy",
    delete_account: "Delete account",
    si_title: "My player",
    si_lead: "See your FINGER DUEL player: your fighter's numbers, your place in the ranking, your clan.",
    si_step1: "Open FINGER DUEL on your phone.",
    si_step2: "SETTINGS › ACCOUNT › WEBSITE.",
    si_step3: "Type the 6 letters here.",
    si_button: "Sign in",
    si_bad: "That code didn't work. Get a new one in the game (they last 10 minutes).",
    si_fast: "Too many tries. Wait a minute.",
    si_net: "Can't reach the game server. Try again soon.",
    si_wait: "Signing in…",
    sign_out: "Sign out",
    loading: "Loading your player…",
    rank: "Rank",
    trophies: "Trophies",
    best_trophies: "Best trophies",
    crowns: "Crowns",
    place: "World place",
    coins: "Coins",
    gems: "Gems",
    wins: "Wins",
    losses: "Losses",
    draws: "Draws",
    matches: "Fights",
    kos: "K.O.s",
    best_streak: "Best streak",
    finishers: "Finishers",
    bosses: "Bosses beaten",
    friends: "Friends",
    friend_code: "Friend code",
    fighter: "Fighter",
    record: "Record",
    clan: "Clan",
    no_clan: "No clan yet — make or join one in the game (CLAN).",
    clan_role: "Role",
    clan_members: "Members",
    clan_war: "This week's war",
    clan_mine: "Your war points",
    leader: "Leader",
    elder: "Elder",
    member: "Member",
    place_n: "#%s",
    no_place: "—",
    get_game: "Don't have the game yet?",
    points: "points",
    menu: "Menu",
    close: "Close",
    nav_ranking: "Ranking",
    nav_clans: "Clan war",
    nav_tour: "Tournament",
    nav_bosses: "Bosses",
    nav_home: "The game", hold: "Hold to confirm",
    hero_line: "Real people. Real fights. Two thumbs.",
    led_1: "YOU vs THE WORLD",
    led_top: "NUMBER 1 IN THE WORLD: %n",
    led_war: "CLAN WAR ENDS IN %c",
    led_xp: "DOUBLE XP NOW %c",
    led_coins: "DOUBLE COINS NOW %c",
    led_soon_xp: "DOUBLE XP IN %c",
    led_soon_coins: "DOUBLE COINS IN %c",
    led_tour: "TOURNAMENT IN %c",
    rank_title: "Who's on top",
    kd: "K/D",
    level: "Level",
    find: "Find a player",
    show_all: "Show all %n",
    show_less: "Show fewer",
    not_there: "Nobody by that name in the top %n.",
    rank_off: "The ranking can't be reached right now. Try again in a minute.",
    war_title: "Clan against clan",
    war_sub: "3 against 3, up to 6 against 6. Every fight against a real player wins your clan points, and on Monday the best clans take the prizes.",
    war_left: "The week ends in",
    f_west: "The western town",
    f_street: "The street",
    f_port: "The port",
    war_free: "This corner is open. Your clan?",
    tour_title: "Every Saturday, one champion",
    tour_sub: "Sign up during the week, the first time free. Everyone fights with the same power.",
    tour_when: "%d, your time",
    tour_now: "The tournament is on",
    tour_n: "%n signed up",
    tour_champ: "The last champion",
    tour_hearts: "Two hearts. A loss takes one.",
    tour_prize: "For the winner, with a champion's mark on the profile.",
    tour_live: "The final is live for everyone in the game.",
    boss_title: "15 ranks. 15 bosses.",
    boss_sub: "Every rank has a boss at its end. Beat it and you move up.",
    mom_title: "From the ring",
    m_ko: "The last blow",
    m_dive: "Off the top rope",
    m_fire: "The Fire Dragon", m_ice: "The Ice Dragon",
    m_all: "Everyone against everyone",
    m_final: "The final",
    m_clan: "A clan battle",
    last_title: "Your corner is waiting",
    last_sub: "Free on Google Play. The first fight is a minute away.",
  },
  he: {
    nav_player: "השחקן שלי",
    get_it: "להורדה מגוגל פליי",
    my_player: "השחקן שלי",
    lvl: "רמה",
    footer_rights: "© 2026 IZ Instinct",
    privacy: "מדיניות פרטיות",
    delete_account: "מחיקת חשבון",
    si_title: "השחקן שלי",
    si_lead: "רואים את השחקן שלך ב-FINGER DUEL: המספרים של הלוחם, המקום בדירוג והקלאן.",
    si_step1: "פותחים את FINGER DUEL בטלפון.",
    si_step2: "הגדרות › חשבון › אתר.",
    si_step3: "מקלידים כאן את 6 האותיות.",
    si_button: "כניסה",
    si_bad: "הקוד לא עבד. מקבלים קוד חדש במשחק (כל קוד טוב ל-10 דקות).",
    si_fast: "יותר מדי ניסיונות. חכה דקה.",
    si_net: "אין חיבור לשרת המשחק. נסה שוב בעוד רגע.",
    si_wait: "נכנס…",
    sign_out: "יציאה",
    loading: "טוען את השחקן שלך…",
    rank: "דרגה",
    trophies: "גביעים",
    best_trophies: "שיא גביעים",
    crowns: "כתרים",
    place: "מקום בעולם",
    coins: "מטבעות",
    gems: "יהלומים",
    wins: "ניצחונות",
    losses: "הפסדים",
    draws: "תיקו",
    matches: "קרבות",
    kos: "נוקאאוטים",
    best_streak: "רצף שיא",
    finishers: "מכות גמר",
    bosses: "בוסים שהובסו",
    friends: "חברים",
    friend_code: "קוד חבר",
    fighter: "הלוחם",
    record: "מאזן",
    clan: "קלאן",
    no_clan: "עוד אין קלאן — מקימים או מצטרפים במשחק (קלאן).",
    clan_role: "תפקיד",
    clan_members: "חברים",
    clan_war: "המלחמה השבוע",
    clan_mine: "הנקודות שלך במלחמה",
    leader: "מנהיג",
    elder: "סגן",
    member: "חבר",
    place_n: "מקום %s",
    no_place: "—",
    get_game: "עוד אין לך את המשחק?",
    points: "נקודות",
    menu: "תפריט",
    close: "סגירה",
    nav_ranking: "דירוג",
    nav_clans: "מלחמת קלאנים",
    nav_tour: "טורניר",
    nav_bosses: "בוסים",
    nav_home: "המשחק", hold: "מחזיקים כדי לאשר",
    hero_line: "אנשים אמיתיים. קרבות אמיתיים. שני אגודלים.",
    led_1: "אתה נגד העולם",
    led_top: "מספר 1 בעולם: %n",
    led_war: "מלחמת הקלאנים נגמרת בעוד %c",
    led_xp: "XP כפול עכשיו %c",
    led_coins: "מטבעות כפולים עכשיו %c",
    led_soon_xp: "XP כפול בעוד %c",
    led_soon_coins: "מטבעות כפולים בעוד %c",
    led_tour: "הטורניר בעוד %c",
    rank_title: "מי בפסגה",
    kd: "K/D",
    level: "רמה",
    find: "חיפוש שחקן",
    show_all: "כל ה-%n",
    show_less: "פחות",
    not_there: "אין שם כזה בין %n הראשונים.",
    rank_off: "אי אפשר להגיע לדירוג כרגע. נסו שוב בעוד דקה.",
    war_title: "קלאן נגד קלאן",
    war_sub: "3 נגד 3 ועד 6 נגד 6. כל קרב נגד שחקן אמיתי נותן נקודות לקלאן שלך, וביום שני הקלאנים הטובים לוקחים את הפרסים.",
    war_left: "השבוע נגמר בעוד",
    f_west: "העיירה במערב הפרוע",
    f_street: "הרחוב",
    f_port: "הנמל",
    war_free: "הפינה הזאת פנויה. הקלאן שלך?",
    tour_title: "כל שבת, אלוף אחד",
    tour_sub: "נרשמים במשך השבוע, בפעם הראשונה בחינם. כולם נלחמים באותו כוח.",
    tour_when: "%d, לפי השעון שלך",
    tour_now: "הטורניר עכשיו",
    tour_n: "%n נרשמו",
    tour_champ: "האלוף האחרון",
    tour_hearts: "שני לבבות. הפסד לוקח אחד.",
    tour_prize: "למנצח, וגם סימן של אלוף בפרופיל.",
    tour_live: "הגמר משודר בלייב לכל מי שבמשחק.",
    boss_title: "15 דרגות. 15 בוסים.",
    boss_sub: "בסוף כל דרגה מחכה בוס. מנצחים אותו ועולים.",
    mom_title: "רגעים מהזירה",
    m_ko: "המכה האחרונה",
    m_dive: "קפיצה מהחבל העליון",
    m_fire: "דרקון האש", m_ice: "דרקון הקרח",
    m_all: "כולם נגד כולם",
    m_final: "הגמר",
    m_clan: "קרב קלאנים",
    last_title: "הפינה שלך מחכה",
    last_sub: "בחינם בגוגל פליי. הקרב הראשון במרחק דקה.",
  },
};

function lang() { return document.documentElement.lang === "he" ? "he" : "en"; }
function t(key) { const w = WORDS[lang()]; return key in w ? w[key] : (WORDS.en[key] || key); }

function setLang(l) {
  document.documentElement.lang = l;
  document.documentElement.dir = l === "he" ? "rtl" : "ltr";
  try { localStorage.setItem("iz_lang", l); } catch (e) { /* (private mode) */ }
  applyWords();
  if (typeof window.onLang === "function") window.onLang();
}

function applyWords(root) {
  (root || document).querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("a[data-play]").forEach((a) => { a.href = PLAY; });
  document.querySelectorAll(".sw.lang").forEach((b) => { b.setAttribute("aria-checked", String(lang() === "he")); b.setAttribute("aria-label", lang() === "he" ? "English" : "עברית"); });
}

async function ask(what, payload) {
  const answer = await fetch(API + what, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(payload || {}) });
  let body = {};
  try { body = await answer.json(); } catch (e) { body = {}; }
  if (answer.status === 429) body = { ok: false, err: "too_fast" };
  return body;
}

function esc(text) {
  return String(text == null ? "" : text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function num(n) { return Number(n || 0).toLocaleString("en-US"); }

// --- a flag, as the game draws it (ui/widgets/flag_art.gd): a pattern in two colours and an emblem in a third, or a country's ---
const EMBLEMS = {"glove":["M19 41 C13 34 12.5 22 19 14.5 C25 8 38 6 46 11 C53 15.5 55.5 26 51.5 35 C50 38.5 47.5 41 45 42 L21 42 Z M21 42 H45 V54.5 Q45 57 42.5 57 H23.5 Q21 57 21 54.5 Z","M22.5 37 C15.5 38 12 31.5 14.8 26.5 C16.8 23 22 22.8 24 27 C25.8 31 25.2 34.6 22.5 37 Z M21 46.2 H45 V48.8 H21 Z"],"fist":["M14 22 C14 18 16.5 16 19.5 16 C21.6 16 23.2 17 24 18.4 C24.9 16.6 26.8 15.4 29 15.4 C31.3 15.4 33.2 16.7 34 18.6 C34.9 16.7 36.8 15.6 39 15.6 C41.3 15.6 43.2 16.9 44 18.8 C44.9 17.3 46.6 16.4 48.4 16.4 C51.4 16.4 54 18.8 54 22.6 L54 44 C54 52.5 47.5 58 39.5 58 L26.5 58 C19.5 58 14 52.5 14 45.5 Z","M23.6 19 L24.4 19 L24.4 31 L23.6 31 Z M33.6 19 L34.4 19 L34.4 31 L33.6 31 Z M43.6 19 L44.4 19 L44.4 31 L43.6 31 Z M14 33 C20 30.5 30 30.5 38.5 33.5 C41.5 34.6 42.2 37.6 40 39.6 C38.6 40.9 36.4 41.2 34.4 40.6 C28 38.8 20 39 14 40.5 Z"],"crown":["M11 46 L8 20 L21 31 L32 12 L43 31 L56 20 L53 46 Z M11 49 H53 V54 Q53 57 50 57 H14 Q11 57 11 54 Z M4.4 20 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 M28.4 11 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 M52.4 20 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0","M28.6 39 a3.4 3.4 0 1 0 6.8 0 a3.4 3.4 0 1 0 -6.8 0 M17 40.5 a2.6 2.6 0 1 0 5.2 0 a2.6 2.6 0 1 0 -5.2 0 M41.8 40.5 a2.6 2.6 0 1 0 5.2 0 a2.6 2.6 0 1 0 -5.2 0"],"lightning":["M37 3 L13 36 L28 36 L21 61 L51 24 L35.5 24 L45 3 Z","M37 3 L45 3 L35.5 24 L31 24 Z"],"flame":["M32 3 C35 14 50 21 50 38 C50 51.5 42 60 32 60 C22 60 14 51.5 14 40 C14 31 19 25 24.5 19 C24 26.5 26.5 31 30 32.5 C27.5 22 29.5 12 32 3 Z","M32 31 C35.5 37.5 41 42 41 49 C41 54.5 37 58 32 58 C27 58 23 54.5 23 49.5 C23 43.5 28 39.5 32 31 Z"],"skull":["M32 6 C46.5 6 56 16 56 29.5 C56 37.5 52.5 42.5 47 45.5 L47 53.5 C47 56.5 45 58 42 58 L22 58 C19 58 17 56.5 17 53.5 L17 45.5 C11.5 42.5 8 37.5 8 29.5 C8 16 17.5 6 32 6 Z M14.5 30 a7.5 7.5 0 1 0 15 0 a7.5 7.5 0 1 0 -15 0 M34.5 30 a7.5 7.5 0 1 0 15 0 a7.5 7.5 0 1 0 -15 0 M32 37.5 L36 45 L28 45 Z M26.2 50 H27.8 V58 H26.2 Z M31.2 50 H32.8 V58 H31.2 Z M36.2 50 H37.8 V58 H36.2 Z",""],"star":["M32.0 7.0 L38.8 24.7 L57.7 25.7 L42.9 37.6 L47.9 55.8 L32.0 45.5 L16.1 55.8 L21.1 37.6 L6.3 25.7 L25.2 24.7 Z","M32.0 7.0 L38.8 24.7 L32 34 Z M57.7 25.7 L42.9 37.6 L32 34 Z M47.9 55.8 L32.0 45.5 L32 34 Z M16.1 55.8 L21.1 37.6 L32 34 Z M6.3 25.7 L25.2 24.7 L32 34 Z"],"wolf":["M32 17 L38 16 L50 3 L48 20 L53 25 L60 32 L52 33 L57 41 L47 42 L41 51 L35 59 L32 60 L29 59 L23 51 L17 42 L7 41 L12 33 L4 32 L11 25 L16 20 L14 3 L26 16 Z M36 30 L45 27 L42 33 Z M28 30 L19 27 L22 33 Z","M28 48 L36 48 L32 53 Z M40 16.5 L48.5 7 L46.5 19 Z M24 16.5 L15.5 7 L17.5 19 Z M32 20 L34.5 24 L32 34 L29.5 24 Z"],"eagle":["M32 9 C35.5 9 38 11.5 38 15 L38 23 L61 13 L56 25 L62 26 L52 34 L57 38 L41 41 L38 50 L43 59 L32 54 L21 59 L26 50 L23 41 L7 38 L12 34 L2 26 L8 25 L3 13 L26 23 L26 15 C26 11.5 28.5 9 32 9 Z","M32 15.5 L36.5 18 L32 21 Z M38 23 L56 16.5 L53 23 L38 28 Z M26 23 L8 16.5 L11 23 L26 28 Z"],"swords":["M49.4 12.3 L47.9 19.0 L29.3 41.2 L24.4 37.1 L43.0 14.9 Z M18.4 32.1 L35.3 46.2 L32.7 49.3 L15.9 35.1 Z M22.6 40.8 L26.0 43.6 L20.2 50.5 L16.8 47.7 Z M12.7 51.8 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 M14.6 12.3 L21.0 14.9 L39.6 37.1 L34.7 41.2 L16.1 19.0 Z M28.7 46.2 L45.6 32.1 L48.1 35.1 L31.3 49.3 Z M38.0 43.6 L41.4 40.8 L47.2 47.7 L43.8 50.5 Z M44.1 51.8 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0","M44.7 18.8 L29.2 37.2 L28.3 36.4 L43.8 18.1 Z M20.2 18.1 L35.7 36.4 L34.8 37.2 L19.3 18.8 Z"],"shield":["M32 5 L54 11.5 L54 30 C54 44 44.5 53.5 32 59.5 C19.5 53.5 10 44 10 30 L10 11.5 Z","M32 17 L46 25.5 L46 32.5 L32 24 L18 32.5 L18 25.5 Z M32 31 L46 39.5 L46 44 C43 47.5 38.5 50.5 32 53 C25.5 50.5 21 47.5 18 44 L18 39.5 Z"],"bull":["M32 59 C26.5 59 22.5 54.5 22.5 49 L20.5 34 C13.5 32 7 25.5 4.5 14 C11 20.5 17 23 23.5 23 L40.5 23 C47 23 53 20.5 59.5 14 C57 25.5 50.5 32 43.5 34 L41.5 49 C41.5 54.5 37.5 59 32 59 Z M23.5 33 L29.5 36 L24 38 Z M40.5 33 L34.5 36 L40 38 Z","M26.5 51.5 a2.6 2.2 0 1 0 5.2 0 a2.6 2.2 0 1 0 -5.2 0 M32.3 51.5 a2.6 2.2 0 1 0 5.2 0 a2.6 2.2 0 1 0 -5.2 0"]};
const FLAG_PICTURES = "AD AF BN BO BT BZ CR DO EC EG ES FJ GT HR HT KG LI LK MD ME MT MX NI OM PE PY RS SA SM SV TM".split(" ");
const PATTERNS = {
  bands: (c) => '<path d="M0 32h96v32H0z" fill="' + c + '"/>',
  stripes: (c) => '<path d="M0 21.33h96v21.34H0z" fill="' + c + '"/>',
  columns: (c) => '<path d="M32 0h32v64H32z" fill="' + c + '"/>',
  diagonal: (c) => '<path d="M96 0v64H0z" fill="' + c + '"/>',
  cross: (c) => '<path d="M26 0h12v26h58v12H38v26H26V38H0V26h26z" fill="' + c + '"/>',
  saltire: (c) => '<path d="M0 0h9l87 55v9h-9L0 9zM96 0h-9L0 55v9h9L96 9z" fill="' + c + '"/>',
  chevron: (c) => '<path d="M0 0l34 32L0 64z" fill="' + c + '"/>',
};
function hex(c, or) { const m = /^#?([0-9a-fA-F]{6})$/.exec(c || ""); return m ? "#" + m[1] : or; }
function shade(c) {
  const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const light = (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255;
  return "rgb(" + v.map((x) => Math.round(light > 0.18 ? x * 0.62 : x + (255 - x) * 0.45)).join(",") + ")";
}
function flagHtml(flag, vip) {
  const f = flag || {};
  let inside;
  if (/^[A-Z]{2}$/.test(f.country || "")) {
    inside = '<img src="' + HERE + "flags/" + f.country + (FLAG_PICTURES.includes(f.country) ? ".webp" : ".svg") + '" alt="' + esc(f.country) + '" width="96" height="64" loading="lazy">';
  } else {
    const c1 = hex(f.c1, "#0b4bd6"), c2 = hex(f.c2, "#f4f4f0"), ec = hex(f.ec, "#c8102e");
    const e = EMBLEMS[f.emblem] || EMBLEMS.glove;
    const ground = f.pattern === "border" ? '<path d="M0 0h96v64H0z" fill="' + c2 + '"/><path d="M7 7h82v50H7z" fill="' + c1 + '"/>'
      : '<path d="M0 0h96v64H0z" fill="' + c1 + '"/>' + (PATTERNS[f.pattern] ? PATTERNS[f.pattern](c2) : "");
    inside = '<svg viewBox="0 0 96 64" preserveAspectRatio="none" aria-hidden="true">' + ground + '<g transform="translate(27 11) scale(.65625)"><path d="' + e[0] + '" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="6" stroke-linejoin="round"/><path d="' + e[0] + '" fill="' + ec + '" fill-rule="evenodd"/>' +
      (e[1] ? '<path d="' + e[1] + '" fill="' + shade(ec) + '" fill-rule="evenodd"/>' : "") + "</g></svg>";
  }
  return '<span class="flag' + (vip ? " gold" : "") + '">' + inside + "</span>";
}

// a clan's own emblem (emblem.js), or the badge of one that has none: a shield in its colour
const BADGE_COLORS = ["#e8424f", "#f0a020", "#3c8cff", "#2fbf71", "#9b5cff", "#ff6fa8", "#16b8c8", "#ff8a3a", "#6c7bff", "#c0c43a", "#e8424f", "#3c8cff"];
function badgeHtml(clan) {
  if (clan.emblem && typeof emblemHtml === "function") return emblemHtml(clan.emblem);
  const c = BADGE_COLORS[Math.abs(Number(clan.badge) || 0) % BADGE_COLORS.length];
  return '<svg class="badge" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3l26 7v20c0 16-11 26-26 31C17 56 6 46 6 30V10z" fill="' + c + '" stroke="#0c0b2a" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M32 8v48C18.5 51 10.5 42.5 10.5 30V13.5z" fill="#fff" opacity=".18"/><path d="M32 16l4.7 10.2 11.1 1.2-8.300 7.500 2.400 11L32 40.300l-9.900 5.600 2.400-11-8.300-7.500 11.100-1.200z" fill="#fff"/></svg>';
}

// a live clock: each digit in a cell of its own
function clockHtml(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const two = (n) => String(n).padStart(2, "0");
  const d = Math.floor(s / 86400);
  const text = (d ? d + ":" : "") + two(Math.floor(s % 86400 / 3600)) + ":" + two(Math.floor(s % 3600 / 60)) + ":" + two(s % 60);
  return text.replace(/\d/g, "<b>$&</b>").replace(/:/g, "<s>:</s>");
}

// --- movements every page has ---
// 3: a button leans to the pointer that comes near it (a mouse only)
function magnets() {
  if (CALM.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const all = [...document.querySelectorAll(".magnet")];
  let near = null;
  const rest = (b) => { b.classList.remove("near"); b.style.setProperty("--mx", "0px"); b.style.setProperty("--my", "0px"); };
  addEventListener("pointermove", (e) => {
    let to = null;
    for (const b of all) {
      const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      if (Math.abs(dx) < r.width / 2 + 70 && Math.abs(dy) < r.height / 2 + 60) { to = b; b.classList.add("near"); b.style.setProperty("--mx", dx * 0.16 + "px"); b.style.setProperty("--my", dy * 0.24 + "px"); break; }
    }
    if (near && near !== to) rest(near);
    near = to;
  }, { passive: true });
  document.addEventListener("pointerleave", () => { if (near) rest(near); near = null; });
}
// 4: the pill of a row of tabs under the chosen one
function placePill(tabs) {
  const on = tabs.querySelector('[aria-selected="true"]'), pill = tabs.querySelector(".pill");
  if (!on || !pill) return;
  pill.style.setProperty("--x", on.offsetLeft + "px");
  pill.style.setProperty("--w", on.offsetWidth + "px");
}
// 7: the menu of a phone
function setupMenu() {
  const button = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
  if (!button || !menu) return;
  const shut = () => {
    if (menu.hidden) return;
    button.setAttribute("aria-expanded", "false");
    menu.classList.add("shut");
    setTimeout(() => { menu.hidden = true; menu.classList.remove("shut"); }, CALM.matches ? 0 : 190);
  };
  button.addEventListener("click", (e) => { e.stopPropagation(); if (!menu.hidden) { shut(); return; } menu.hidden = false; button.setAttribute("aria-expanded", "true"); });
  menu.addEventListener("click", shut);
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) shut(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") shut(); });
  addEventListener("scroll", shut, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  applyWords();
  document.querySelectorAll(".sw.lang").forEach((b) => b.addEventListener("click", () => setLang(lang() === "he" ? "en" : "he")));
  setupMenu();
  magnets();
});
