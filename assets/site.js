// IZ Instinct's website: its two languages and the game server's door (api.izinstinct.com, the server's web.py).
"use strict";
const API = window.IZ_API || "https://api.izinstinct.com/api/";
const PLAY = "https://play.google.com/store/apps/details?id=com.fingerduel.game";

const WORDS = {
  en: {
    nav_games: "Games", nav_player: "My player", lang: "עברית",
    nav_modes: "Modes", nav_gallery: "Gallery", nav_ranking: "Ranking", by: "by IZ Instinct",
    chip_free: "Free on Google Play", chip_online: "Real players online",
    modes_title: "Pick your fight", modes_sub: "Short, fast fights on your phone: alone, with friends, or against the world.",
    m1_t: "Duel", m1_p: "One against one, a real player from your arena. Win crowns and trophies and climb the ranks.",
    m2_t: "Two against two", m2_p: "Team up with a friend or a stranger. Rush together, finish together.",
    m3_t: "Three against three", m3_p: "Bring two friends into your team. Fighters fill any empty place.",
    m4_vs: "FREE-FOR-ALL", m4_p: "Up to six fighters in one ring, everyone against everyone. The last one standing wins.",
    cap_dragon: "Eight special attacks: unleash your power",
    cap_ffa: "Free-for-all: up to six fighters, total chaos",
    cap_friends: "Play with your friends",
    cap_boss: "Take down the bosses, rank by rank",
    cap_dive: "Climb the corner and dive off the ropes",
    cap_home: "Fight real players, 1 vs 1 online",
    cap_attacks: "Upgrade your attacks and paint them",
    cap_party: "Party up with up to six friends",
    feat_title: "What's inside",
    f1_t: "Real players, live", f1_p: "Fight people from your arena in real time. Crowns, trophies and a world ranking.",
    f2_t: "Clans and clan wars", f2_p: "Make a clan or join one, chat, and win the weekly clan war together.",
    f3_t: "15 bosses, 15 ranks", f3_p: "Every rank has its boss. Beat it to rank up, break its bones and evolve into a giant.",
    f4_t: "Special attacks", f4_p: "Fire breath, ice beams, tornadoes, clones, time stop… Upgrade them and wear legendary colours: dragons and serpents too.",
    f5_t: "Your own fighter", f5_p: "Faces, gear, body finishes and your own flag. Every level makes you stronger.",
    f6_t: "Fight Pass and events", f6_p: "A new season every few weeks, missions every day and double-coin weekends.",
    cta_p: "Free on Google Play. Your first fight is a minute away.",
    hero_title: "FINGER <span>DUEL</span>",
    get_it: "Get it on Google Play", my_player: "My player",
    shots_title: "From the game",
    top_title: "Best players", top_sub: "The world ranking, live.", top_empty: "The ranking opens with the launch.",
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
    clans_title: "Clan war", clans_sub: "This week's best clans, live.", clans_empty: "No clan has war points yet this week.",
    clans_ends: "This week's war ends in %s", points: "points",

    // the home page of 2026-12-03
    nav_style: "Style",
    hero_lead: "The fighting game you play with your thumbs. Punch, kick, dodge and unleash a dragon: against real players, with your clan and your friends, or alone against 15 bosses.",
    n_modes: "ways to fight", n_bosses: "bosses to beat", n_attacks: "special attacks", n_items: "things to wear",
    modes_note: "Waiting for a rival? You warm up against the computer meanwhile, and the wait gives you XP.",
    m4_t: "Free-for-all",
    style_k: "New", style_title: "Your fighter. Your style.",
    style_sub: "Boy or girl. Hair, hats, shirts, pants, capes and kits in plaid, leopard, rainbow, galaxy and gold. Dress your fighter your way, then show it in the ring.",
    c_hair: "hairstyles", c_hats: "hats", c_shirts: "shirts", c_pants: "pants", c_kits: "girls' kits", c_capes: "capes and wings", c_faces: "faces", c_emotes: "victory emotes",
    sets_k: "Crown shop", sets_title: "Four sets. Only for winners.",
    sets_sub: "Every win against a real player gives you a crown. Crowns buy the King's, the Ninja's, the Pirate's and the Wizard's sets.",
    set_king: "King's set", set_ninja: "Ninja set", set_pirate: "Pirate set", set_wizard: "Wizard set",
    p1_k: "Special attacks", p1_t: "Unleash a dragon",
    p1_p: "Eight special attacks: fire breath, ice beams, tornadoes, clones, time stop and more. Upgrade them and wear legendary colours: dragons and serpents too.",
    p2_k: "Bosses", p2_t: "15 bosses, 15 ranks", p2_p: "Every rank has its boss. Beat it to rank up, break its bones and evolve into a giant.",
    p3_k: "Clans", p3_t: "Fight together", p3_p: "Make a clan or join one, chat, call your clan into battles and win the weekly clan war. Party up with up to six friends.",
    shots_sub: "Swipe through them; a tap shows one big.",
    live_k: "Live from the game", rank_title: "Who rules the arena",
    perks_title: "Something new every day",
    k1_t: "Fight Pass", k1_p: "A new season every few weeks, with a prize on every level.",
    k2_t: "Missions and events", k2_p: "Daily missions, and weekends of double coins and double XP.",
    k3_t: "Invite your friends", k3_p: "Send your link: when your friend reaches level 5, you both get 200 gems.",
    k4_t: "Gift codes", k4_p: "Codes for coins, gems and items, given out by us: enter them in SETTINGS.",
    k5_t: "Short challenges", k5_p: "One minute, one objective: counters, dodges, kicks, team rushes.",
    k6_t: "Crowns and trophies", k6_p: "Every win against a real player gives you a crown and trophies. Climb the world ranking.",
    ticker: "1 VS 1|2 VS 2|3 VS 3|FREE-FOR-ALL|CLANS|CLAN WARS|15 BOSSES|8 SPECIAL ATTACKS|BOYS AND GIRLS|370+ ITEMS|FIGHT PASS|8 LANGUAGES",
    d: "d", h: "h", m: "min",
  },
  he: {
    nav_games: "משחקים", nav_player: "השחקן שלי", lang: "English",
    nav_modes: "מצבים", nav_gallery: "גלריה", nav_ranking: "דירוג", by: "מבית IZ Instinct",
    chip_free: "חינם ב-Google Play", chip_online: "שחקנים אמיתיים אונליין",
    modes_title: "בוחרים קרב", modes_sub: "קרבות קצרים ומהירים בטלפון: לבד, עם חברים או נגד כל העולם.",
    m1_t: "דו־קרב", m1_p: "אחד על אחד מול שחקן אמיתי מהזירה שלך. זוכים בכתרים ובגביעים ועולים בדרגות.",
    m2_t: "שניים נגד שניים", m2_p: "מתאחדים עם חבר או עם שחקן זר. מסתערים יחד, מנצחים יחד.",
    m3_t: "שלושה נגד שלושה", m3_p: "מביאים שני חברים לקבוצה. לוחמי מחשב ממלאים כל מקום פנוי.",
    m4_vs: "כל אחד לעצמו", m4_p: "עד שישה לוחמים בזירה אחת, כולם נגד כולם. מי שנשאר אחרון מנצח.",
    cap_dragon: "שמונה התקפות מיוחדות: משחררים את הכוח",
    cap_ffa: "כל אחד לעצמו: עד שישה לוחמים, בלגן מוחלט",
    cap_friends: "משחקים עם החברים",
    cap_boss: "מביסים את הבוסים, דרגה אחרי דרגה",
    cap_dive: "מטפסים על הפינה וקופצים מהחבלים",
    cap_home: "קרבות מול שחקנים אמיתיים, 1 נגד 1 אונליין",
    cap_attacks: "משדרגים את ההתקפות וצובעים אותן",
    cap_party: "מתאספים לקרב עם עד שישה חברים",
    feat_title: "מה יש במשחק",
    f1_t: "שחקנים אמיתיים, בזמן אמת", f1_p: "קרבות מול שחקנים מהזירה שלך בזמן אמת. כתרים, גביעים ודירוג עולמי.",
    f2_t: "קלאנים ומלחמות קלאנים", f2_p: "מקימים קלאן או מצטרפים לאחד, מדברים בצ'אט, ומנצחים יחד במלחמה השבועית.",
    f3_t: "15 בוסים, 15 דרגות", f3_p: "לכל דרגה יש בוס. מביסים אותו כדי לעלות בדרגה, שוברים לו עצמות ומתפתחים לענק.",
    f4_t: "התקפות מיוחדות", f4_p: "נשימת אש, קרני קרח, טורנדו, שיבוטים, עצירת זמן… משדרגים ומלבישים צבעים אגדיים: גם דרקונים ונחשים.",
    f5_t: "הלוחם שלך", f5_p: "פרצופים, ציוד, ציפויי גוף והדגל שלך. כל רמה מחזקת אותך.",
    f6_t: "כרטיס קרב ואירועים", f6_p: "עונה חדשה כל כמה שבועות, משימות כל יום וסופי שבוע של מטבעות כפולים.",
    cta_p: "חינם ב-Google Play. הקרב הראשון במרחק דקה.",
    hero_title: "FINGER <span>DUEL</span>",
    get_it: "להורדה ב-Google Play", my_player: "השחקן שלי",
    shots_title: "מתוך המשחק",
    top_title: "השחקנים הטובים", top_sub: "הדירוג העולמי, בזמן אמת.", top_empty: "הדירוג ייפתח עם ההשקה.",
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
    clans_title: "מלחמת הקלאנים", clans_sub: "הקלאנים הטובים של השבוע, בזמן אמת.", clans_empty: "עוד אין לאף קלאן נקודות מלחמה השבוע.",
    clans_ends: "המלחמה של השבוע נגמרת בעוד %s", points: "נקודות",

    nav_style: "סטייל",
    hero_lead: "משחק הקרבות שמשחקים עם האגודלים. אגרופים, בעיטות, התחמקויות ודרקון שיוצא לתקוף: נגד שחקנים אמיתיים, עם הקלאן והחברים, או לבד מול 15 בוסים.",
    n_modes: "סוגי קרבות", n_bosses: "בוסים להביס", n_attacks: "התקפות מיוחדות", n_items: "פריטים ללבוש",
    modes_note: "מחכים ליריב? בינתיים מתחממים מול המחשב, וההמתנה נותנת XP.",
    m4_t: "כל אחד לעצמו",
    style_k: "חדש", style_title: "הלוחם שלך. הסטייל שלך.",
    style_sub: "בן או בת. שיער, כובעים, חולצות, מכנסיים, גלימות וסטים במשבצות, לאופרד, קשת בענן, גלקסיה וזהב. מלבישים את הלוחם בדיוק כמו שרוצים, ומראים אותו בזירה.",
    c_hair: "תסרוקות", c_hats: "כובעים", c_shirts: "חולצות", c_pants: "מכנסיים", c_kits: "סטים לבנות", c_capes: "גלימות וכנפיים", c_faces: "פרצופים", c_emotes: "תנועות ניצחון",
    sets_k: "חנות הכתרים", sets_title: "ארבעה סטים. רק למנצחים.",
    sets_sub: "כל ניצחון על שחקן אמיתי נותן כתר. בכתרים קונים את הסטים של המלך, הנינג'ה, הפיראט והקוסם.",
    set_king: "הסט של המלך", set_ninja: "סט הנינג'ה", set_pirate: "הסט של הפיראט", set_wizard: "הסט של הקוסם",
    p1_k: "התקפות מיוחדות", p1_t: "משחררים דרקון",
    p1_p: "שמונה התקפות מיוחדות: נשימת אש, קרני קרח, טורנדו, שיבוטים, עצירת זמן ועוד. משדרגים אותן ומלבישים צבעים אגדיים: גם דרקונים ונחשים.",
    p2_k: "בוסים", p2_t: "15 בוסים, 15 דרגות", p2_p: "לכל דרגה יש בוס. מביסים אותו כדי לעלות בדרגה, שוברים לו עצמות ומתפתחים לענק.",
    p3_k: "קלאנים", p3_t: "נלחמים ביחד", p3_p: "מקימים קלאן או מצטרפים לאחד, מדברים בצ'אט, קוראים לקלאן לקרבות ומנצחים במלחמה השבועית. מתאספים לקרב עם עד שישה חברים.",
    shots_sub: "מגלגלים ביניהן; נגיעה מגדילה.",
    live_k: "ישר מהמשחק", rank_title: "מי שולט בזירה",
    perks_title: "משהו חדש כל יום",
    k1_t: "כרטיס קרב", k1_p: "עונה חדשה כל כמה שבועות, עם פרס בכל רמה.",
    k2_t: "משימות ואירועים", k2_p: "משימות כל יום, וסופי שבוע של מטבעות כפולים ו-XP כפול.",
    k3_t: "מזמינים חברים", k3_p: "שולחים את הקישור שלך: כשהחבר מגיע לרמה 5, שניכם מקבלים 200 יהלומים.",
    k4_t: "קודי מתנה", k4_p: "קודים למטבעות, יהלומים ופריטים, שאנחנו מחלקים: מקלידים אותם בהגדרות.",
    k5_t: "אתגרים קצרים", k5_p: "דקה אחת, משימה אחת: מכות נגד, התחמקויות, בעיטות, הסתערות קבוצתית.",
    k6_t: "כתרים וגביעים", k6_p: "כל ניצחון על שחקן אמיתי נותן כתר וגביעים. מטפסים בדירוג העולמי.",
    ticker: "1 נגד 1|2 נגד 2|3 נגד 3|כל אחד לעצמו|קלאנים|מלחמות קלאנים|15 בוסים|8 התקפות מיוחדות|בנים ובנות|370+ פריטים|כרטיס קרב|8 שפות",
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
