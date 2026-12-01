// IZ Instinct's website: its two languages and the game server's door (api.izinstinct.com, the server's web.py).
"use strict";
const API = window.IZ_API || "https://api.izinstinct.com/api/";
const PLAY = "https://play.google.com/store/apps/details?id=com.fingerduel.game";

const WORDS = {
  en: {
    nav_games: "Games", nav_player: "My player", lang: "עברית",
    hero_chip1: "Free on Google Play", hero_chip2: "Online fights",
    hero_title: "FINGER <span>DUEL</span>",
    hero_lead: "A fighting game you play with your fingers. Fight real players, beat the bosses, build your clan.",
    get_it: "Get it on Google Play", my_player: "My player",
    feat_title: "What's inside", feat_sub: "Short, fast fights on your phone — alone, with friends or against the world.",
    f1_t: "Real players", f1_p: "1 VS 1 against a player from your arena. Win crowns and trophies, climb the ranks.",
    f2_t: "2 VS 2 and free-for-all", f2_p: "Team up with strangers or fight everyone at once. Computer fighters fill the empty places.",
    f3_t: "Clans and clan wars", f3_p: "Make a clan or join one, chat with it, and win the weekly clan war together.",
    f4_t: "15 bosses", f4_p: "Each rank has its boss. Beat them to rank up and unlock evolutions that make you a giant.",
    f5_t: "Special attacks", f5_p: "Fire breath, ice beams, tornadoes, clones, time stop… upgrade them and paint them your colour.",
    f6_t: "Your own fighter", f6_p: "Your look, your flag, your gear and your stats. Every level makes you stronger.",
    shots_title: "From the game",
    top_title: "Best players", top_sub: "The world ranking, live from the game.", top_empty: "The ranking opens with the launch.",
    lvl: "Level", cta_title: "Ready for a fight?", footer_rights: "© 2026 IZ Instinct",
    privacy: "Privacy policy", delete_account: "Delete account",
    // my player
    si_title: "MY PLAYER", si_lead: "See your FINGER DUEL player: your fighter's numbers, your place in the ranking, your clan.",
    si_step1: "Open FINGER DUEL on your phone.", si_step2: "SETTINGS › ACCOUNT › WEBSITE.", si_step3: "Type the 6 letters here.",
    si_button: "SIGN IN", si_bad: "That code didn't work. Get a new one in the game (they last 10 minutes).",
    si_fast: "Too many tries. Wait a minute.", si_net: "Can't reach the game server. Try again soon.",
    si_wait: "Signing in…", sign_out: "SIGN OUT", loading: "Loading your player…",
    rank: "Rank", trophies: "Trophies", best_trophies: "Best trophies", crowns: "Crowns", place: "World place",
    coins: "Coins", gems: "Gems", wins: "Wins", losses: "Losses", draws: "Draws", matches: "Fights", kos: "K.O.s",
    best_streak: "Best streak", finishers: "Finishers", bosses: "Bosses beaten", friends: "Friends", friend_code: "Friend code",
    fighter: "Fighter", record: "Record", clan: "Clan", no_clan: "No clan yet — make or join one in the game (CLAN).",
    clan_role: "Role", clan_members: "Members", clan_war: "This week's war", clan_mine: "Your war points",
    leader: "Leader", elder: "Elder", member: "Member", place_n: "#%s", no_place: "—",
    get_game: "Don't have the game yet?",
    // the weekend events and the clan war (api.izinstinct.com/api/top)
    ev_coins: "DOUBLE COINS", ev_xp: "DOUBLE XP", ev_now: "Now in the game", ev_soon: "Coming",
    ev_coins_p: "Every fight pays its coins twice.", ev_xp_p: "Every fight gives its XP twice.",
    ev_ends: "Ends in %s", ev_starts: "Starts in %s",
    clans_title: "Clan war", clans_sub: "This week's best clans, live from the game.", clans_empty: "No clan has war points yet this week.",
    clans_ends: "This week's war ends in %s", points: "points",
    d: "d", h: "h", m: "min",
  },
  he: {
    nav_games: "משחקים", nav_player: "השחקן שלי", lang: "English",
    hero_chip1: "חינם ב-Google Play", hero_chip2: "קרבות אונליין",
    hero_title: "FINGER <span>DUEL</span>",
    hero_lead: "משחק קרבות שמשחקים עם האצבעות. נלחמים בשחקנים אמיתיים, מביסים את הבוסים, בונים קלאן.",
    get_it: "להורדה ב-Google Play", my_player: "השחקן שלי",
    feat_title: "מה יש במשחק", feat_sub: "קרבות קצרים ומהירים בטלפון — לבד, עם חברים או נגד כל העולם.",
    f1_t: "שחקנים אמיתיים", f1_p: "1 נגד 1 מול שחקן מהזירה שלך. זוכים בכתרים ובגביעים ועולים בדרגות.",
    f2_t: "2 נגד 2 וכל אחד לעצמו", f2_p: "מתאחדים עם זרים או נלחמים בכולם בבת אחת. לוחמי מחשב ממלאים מקומות פנויים.",
    f3_t: "קלאנים ומלחמות קלאנים", f3_p: "מקימים קלאן או מצטרפים לאחד, מדברים בצ'אט, ומנצחים יחד במלחמה השבועית.",
    f4_t: "15 בוסים", f4_p: "לכל דרגה יש בוס. מביסים אותו כדי לעלות בדרגה ולפתוח התפתחויות שהופכות אותך לענק.",
    f5_t: "התקפות מיוחדות", f5_p: "נשימת אש, קרני קרח, טורנדו, שיבוטים, עצירת זמן… משדרגים וצובעים בצבע שלך.",
    f6_t: "הלוחם שלך", f6_p: "המראה, הדגל, הציוד והתכונות שלך. כל רמה מחזקת אותך.",
    shots_title: "מתוך המשחק",
    top_title: "השחקנים הטובים", top_sub: "הדירוג העולמי, ישר מהמשחק.", top_empty: "הדירוג ייפתח עם ההשקה.",
    lvl: "רמה", cta_title: "מוכן לקרב?", footer_rights: "© 2026 IZ Instinct",
    privacy: "מדיניות פרטיות", delete_account: "מחיקת חשבון",
    si_title: "השחקן שלי", si_lead: "רואים את השחקן שלך ב-FINGER DUEL: המספרים של הלוחם, המקום בדירוג והקלאן.",
    si_step1: "פותחים את FINGER DUEL בטלפון.", si_step2: "הגדרות › חשבון › אתר.", si_step3: "מקלידים כאן את 6 האותיות.",
    si_button: "כניסה", si_bad: "הקוד לא עבד. מקבלים קוד חדש במשחק (כל קוד טוב ל-10 דקות).",
    si_fast: "יותר מדי ניסיונות. חכה דקה.", si_net: "אין חיבור לשרת המשחק. נסה שוב בעוד רגע.",
    si_wait: "נכנס…", sign_out: "יציאה", loading: "טוען את השחקן שלך…",
    rank: "דרגה", trophies: "גביעים", best_trophies: "שיא גביעים", crowns: "כתרים", place: "מקום בעולם",
    coins: "מטבעות", gems: "יהלומים", wins: "ניצחונות", losses: "הפסדים", draws: "תיקו", matches: "קרבות", kos: "נוקאאוטים",
    best_streak: "רצף שיא", finishers: "מכות גמר", bosses: "בוסים שהובסו", friends: "חברים", friend_code: "קוד חבר",
    fighter: "הלוחם", record: "מאזן", clan: "קלאן", no_clan: "עוד אין קלאן — מקימים או מצטרפים במשחק (קלאן).",
    clan_role: "תפקיד", clan_members: "חברים", clan_war: "המלחמה השבוע", clan_mine: "הנקודות שלך במלחמה",
    leader: "מנהיג", elder: "סגן", member: "חבר", place_n: "מקום %s", no_place: "—",
    get_game: "עוד אין לך את המשחק?",
    ev_coins: "מטבעות כפולים", ev_xp: "XP כפול", ev_now: "עכשיו במשחק", ev_soon: "בקרוב",
    ev_coins_p: "כל קרב נותן פי 2 מטבעות.", ev_xp_p: "כל קרב נותן פי 2 XP.",
    ev_ends: "נגמר בעוד %s", ev_starts: "מתחיל בעוד %s",
    clans_title: "מלחמת הקלאנים", clans_sub: "הקלאנים הטובים של השבוע, ישר מהמשחק.", clans_empty: "עוד אין לאף קלאן נקודות מלחמה השבוע.",
    clans_ends: "המלחמה של השבוע נגמרת בעוד %s", points: "נקודות",
    d: " י׳", h: " ש׳", m: " דק׳",
  },
};

function lang() {
  let saved = "";
  try { saved = localStorage.getItem("iz_lang") || ""; } catch (e) { /* (private mode) */ }
  if (saved === "en" || saved === "he") return saved;
  return (navigator.language || "en").toLowerCase().startsWith("he") ? "he" : "en";
}

function t(key) {
  const words = WORDS[lang()] || WORDS.en;
  return key in words ? words[key] : (WORDS.en[key] || key);
}

function applyWords(root) {
  const l = lang();
  document.documentElement.lang = l;
  document.documentElement.dir = l === "he" ? "rtl" : "ltr";
  (root || document).querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  (root || document).querySelectorAll("[data-th]").forEach((el) => { el.innerHTML = t(el.dataset.th); });
  document.querySelectorAll("a[data-play]").forEach((a) => { a.href = PLAY; });
}

function toggleLang() {
  try { localStorage.setItem("iz_lang", lang() === "he" ? "en" : "he"); } catch (e) { /* (private mode) */ }
  applyWords();
  if (typeof window.onLang === "function") window.onLang();
}

async function ask(what, payload) {
  const answer = await fetch(API + what, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(payload || {}) });
  let body = {};
  try { body = await answer.json(); } catch (e) { body = {}; }
  if (answer.status === 429) body = { ok: false, err: "too_fast" };
  return body;
}

// A time in words: "1d 4h", "5h 12min", "40min".
function duration(seconds) {
  const s = Math.max(60, Math.floor(Number(seconds) || 0));
  const days = Math.floor(s / 86400), hours = Math.floor((s % 86400) / 3600), mins = Math.floor((s % 3600) / 60);
  if (days > 0) return days + t("d") + " " + hours + t("h");
  if (hours > 0) return hours + t("h") + " " + mins + t("m");
  return mins + t("m");
}

function esc(text) {
  return String(text == null ? "" : text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function num(n) {
  return Number(n || 0).toLocaleString(lang() === "he" ? "he-IL" : "en-US");
}

// A country's flag as an emoji (its two letters), "" for none.
function countryFlag(code) {
  if (!/^[A-Z]{2}$/.test(code || "")) return "";
  return String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

// The player's flag as the game makes it, simply: its two colours (the game's pattern drawn as halves).
function flagHtml(flag) {
  const f = flag || {};
  const c1 = /^#?[0-9a-fA-F]{6}$/.test(f.c1 || "") ? (f.c1[0] === "#" ? f.c1 : "#" + f.c1) : "#2457d6";
  const c2 = /^#?[0-9a-fA-F]{6}$/.test(f.c2 || "") ? (f.c2[0] === "#" ? f.c2 : "#" + f.c2) : "#ffffff";
  const country = countryFlag(f.country);
  const bg = "linear-gradient(180deg, " + c1 + " 0 50%, " + c2 + " 50% 100%)";
  return '<div class="flag" style="background:' + bg + '"><div class="emblem">' + (country || "🥊") + "</div></div>";
}

document.addEventListener("DOMContentLoaded", () => {
  applyWords();
  document.querySelectorAll(".lang").forEach((b) => b.addEventListener("click", toggleLang));
});
