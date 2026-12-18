// Critters overview website. Reads critters.json (game data) + critters-data.json (export from Streamer.bot).
"use strict";
let META, DATA, LANG = localStorage.getItem("critters-lang") || "en";
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const TXT = {
  en: { find: "Find a player…", tagline: "Explore in chat, collect all {0} critters, hunt for shinies.",
        species: "Most critters", shinies: "Most shinies", dust: "Most Stardust", caught: "caught", shiny: "shiny",
        stardust: "Stardust", since: "explores since last shiny", buddy: "Buddy", nobuddy: "No buddy yet", perk: "Buddy perk", noperk: "No perk, just a good friend 🐾",
        dex: "Critterdex", coll: "Collection", all: "All", newest: "newest first", foundby: "found by",
        more: "Show more", none: "Nothing here yet.", notfound: "No player called “{0}” yet.",
        updated: "Updated {0}", now: "Now:", players: "players", complete: "complete", unknown: "???",
        hab: "explores here", stats: "Statistics", home: "Leaderboards", totals: "Totals", explores: "explores",
        discovered: "critters discovered", legendary: "legendary", elemental: "with element", perspecies: "Every critter",
        firstby: "first found by", elements: "Elements", habitats: "Habitats", hall: "Shiny Hall of Fame",
        tries: "tries", records: "Records", luckiest: "Luckiest shiny", unluckiest: "Longest shiny hunt",
        dry: "Longest current dry streak", hoarder: "Biggest stack of one critter", groupsDone: "Groups completed",
        players_done: "players", activity: "Finds per day", nodata: "No shinies yet.", share: "share",
        fav: "Favourite critter", favhab: "Favourite habitat", first: "First find", luck: "Shiny luck",
        luckNote: "{0} found · {1} expected", luckier: "{0}× luckier than average 🍀", luckAvg: "right on average", luckLess: "a bit unlucky so far", howto: "How to play", howtoNote: "Type the commands in Twitch chat at twitch.tv/elundef. 1 in 256 critters is shiny ✨, the habitat changes every 45 minutes 🗺️, and every find gives Stardust.", playerStats: "Statistics", perStream: "explores", expected: "expected",
        tree: "Skill tree", treeNote: "Buy skills with Stardust in chat. Unlocks open up once a branch is high enough.", needs: "needs {0} level {1}", needsAll: "needs all four base skills at max", learned: "learned", copy: "copy", copied: "copied!", next: "next level",
        duels: "Duels", duelNote: "{0} won · {1} lost", vs: "vs", friendly: "friendly", stakeDust: "{0} Stardust", stakeCritter: "for {0}", adv: "💥 element advantage", won: "Won", lost: "Lost", showHist: "show history", hideHist: "hide history",
        none0: "–", found: "found", nobody: "nobody yet",
        perks: "Perks", perksNote: "Your buddy (!buddy #12) gives you a perk from its element. Legendaries have an extra perk of their own, and both stack: a legendary with an element gives you two perks!",
        elPerks: "Element perks", legPerks: "Legendary perks", perkCmd: "In chat: !perks · !perks legendary · !perks yeti", perkOwners: "{0} found",
        berries: "strawberries spent", mostBerries: "Most strawberries spent", shop: "Bought in the shop",
        items: { explore: "Explore", stardust: "Stardust", bait: "Bait", lure: "Lure", charm: "Shiny Charm", habitat: "Habitat", starfall: "Starfall" },
        normal: "Normal", allOf: "show all in the collection ↓", kinds: "{0} kinds", enlarge: "Enlarge", clickClose: "click anywhere to close",
        lookShown: "shown", lookPicked: "picked with !look", lookHint: "pick the version your Critterdex shows: <code>{0} {1}</code> in chat",
        duelsTab: "Duels", duelIntro: "Your buddy fights for you. Challenge someone in chat, they have 2 minutes to !accept. Best of three rounds wins.",
        duelKinds: "Three kinds of duel", dFriendly: "Friendly", dFriendlyT: "just for glory: no Stardust, no risk",
        dDust: "For Stardust", dDustT: "both put the same amount in, the winner takes it all", dCritter: "For critters", dCritterT: "you each bet one critter, the winner keeps both. Shinies and legendaries need !accept shiny",
        power: "How strong is my buddy?", powerT: "Every round both buddies roll: power + a dice from 0 to 6. With an element advantage the roll counts ×1.5. The higher roll wins the round.",
        rarity: "Rarity", starsT: "Stars", starsNote: "★ 3 of the same critter · ★★ 9 · ★★★ 27: each star is +1 power", notCount: "Doesn't count: shiny (looks only) and buddy perks.",
        wheel: "Element wheel", wheelNote: "An arrow means “beats”. Hover an element to see only its arrows.", strongVs: "strong against", weakVs: "weak against",
        noEl: "Critters without an element have no advantage and no weakness.", common: "common", uncommon: "uncommon", rare: "rare",
        rareTab: "Rare moments", rareIntro: "The luckiest things that happened in chat, with the odds of them happening. The odds are worked out from the game's real chances (shiny 1 in 256, legendary 1 in 128 in its habitat, double finds from the skill tree).",
        oneIn: "1 in {0}", rmShinyLeg: "✨ shiny and 👑 legendary only {0} finds apart", rmShinyLegSame: "a ✨ shiny 👑 legendary!",
        rmDoubleLeg: "👑 legendary in a double find (Double Find chance then: {0}%)", rmDoubleLegOld: "👑 legendary in a double find (chance then unknown, today {0}%)", rmTwoShiny: "two ✨ shinies only {0} finds apart", rmTwoLeg: "two 👑 legendaries only {0} finds apart",
        rmFastShiny: "✨ shiny after only {0} tries", rmSame: "{0}× {1} in a row", rmPlain: "{0}× {1} in a row, none of them with an element",
        rmNone: "Nothing rare yet. Keep exploring!", noneEl: "Normal", deletedPlayer: "deleted player" },
  de: { find: "Spieler suchen…", tagline: "Erkunde im Chat, sammle alle {0} Critter, jage Shinies.",
        species: "Meiste Critter", shinies: "Meiste Shinies", dust: "Meister Sternenstaub", caught: "gefangen", shiny: "Shiny",
        stardust: "Sternenstaub", since: "Erkundungen seit dem letzten Shiny", buddy: "Buddy", nobuddy: "Noch kein Buddy", perk: "Buddy-Bonus", noperk: "Kein Bonus, einfach ein guter Freund 🐾",
        dex: "Critterdex", coll: "Sammlung", all: "Alle", newest: "neueste zuerst", foundby: "gefunden von",
        more: "Mehr zeigen", none: "Noch nichts hier.", notfound: "Noch kein Spieler namens „{0}“.",
        updated: "Stand {0}", now: "Jetzt:", players: "Spieler", complete: "komplett", unknown: "???",
        hab: "Erkundungen hier", stats: "Statistik", home: "Bestenlisten", totals: "Insgesamt", explores: "Erkundungen",
        discovered: "Critter entdeckt", legendary: "legendär", elemental: "mit Element", perspecies: "Alle Critter",
        firstby: "zuerst gefunden von", elements: "Elemente", habitats: "Lebensräume", hall: "Shiny-Ruhmeshalle",
        tries: "Versuche", records: "Rekorde", luckiest: "Glücklichstes Shiny", unluckiest: "Längste Shiny-Jagd",
        dry: "Längste aktuelle Pechsträhne", hoarder: "Größter Stapel eines Critters", groupsDone: "Gruppen komplett",
        players_done: "Spieler", activity: "Funde pro Tag", nodata: "Noch keine Shinies.", share: "Anteil",
        fav: "Lieblings-Critter", favhab: "Lieblings-Lebensraum", first: "Erster Fund", luck: "Shiny-Glück",
        luckNote: "{0} gefunden · {1} erwartet", luckier: "{0}× mehr Glück als der Durchschnitt 🍀", luckAvg: "genau im Durchschnitt", luckLess: "bisher etwas Pech", howto: "So wird gespielt", howtoNote: "Tippe die Befehle im Twitch-Chat auf twitch.tv/elundef. 1 von 256 Crittern ist shiny ✨, der Lebensraum wechselt alle 45 Minuten 🗺️ und jeder Fund gibt Sternenstaub.", playerStats: "Statistik", perStream: "Erkundungen", expected: "erwartet",
        tree: "Skilltree", treeNote: "Skills kaufst du im Chat mit Sternenstaub. Freischaltungen öffnen sich, sobald ein Zweig hoch genug ist.", needs: "braucht {0} Stufe {1}", needsAll: "braucht alle vier Grundskills auf Max", learned: "gelernt", copy: "kopieren", copied: "kopiert!", next: "nächste Stufe",
        duels: "Duelle", duelNote: "{0} gewonnen · {1} verloren", vs: "gegen", friendly: "freundlich", stakeDust: "{0} Sternenstaub", stakeCritter: "um {0}", adv: "💥 Elementvorteil", won: "Gewonnen", lost: "Verloren", showHist: "Verlauf anzeigen", hideHist: "Verlauf ausblenden",
        none0: "–", found: "gefunden", nobody: "noch niemand",
        perks: "Boni", perksNote: "Dein Buddy (!buddy #12) gibt dir einen Bonus seines Elements. Legendäre haben zusätzlich einen eigenen Bonus, und beide zählen: ein Legendärer mit Element gibt dir zwei Boni!",
        elPerks: "Element-Boni", legPerks: "Legendäre Boni", perkCmd: "Im Chat: !perks · !perks legendär · !perks yeti", perkOwners: "{0} gefunden",
        berries: "Erdbeeren ausgegeben", mostBerries: "Meiste Erdbeeren ausgegeben", shop: "Im Shop gekauft",
        items: { explore: "Erkunden", stardust: "Sternenstaub", bait: "Lockfutter", lure: "Köder", charm: "Glücksbringer", habitat: "Lebensraum", starfall: "Sternenfall" },
        normal: "Normal", allOf: "alle in der Sammlung zeigen ↓", kinds: "{0} Sorten", enlarge: "Vergrößern", clickClose: "irgendwo klicken zum Schließen",
        lookShown: "gezeigt", lookPicked: "mit !aussehen gewählt", lookHint: "wähle, welche Version dein Critterdex zeigt: <code>{0} {1}</code> im Chat",
        duelsTab: "Duelle", duelIntro: "Dein Buddy kämpft für dich. Fordere jemanden im Chat heraus, er hat 2 Minuten für !accept. Wer zuerst 2 Runden gewinnt, siegt.",
        duelKinds: "Drei Arten von Duell", dFriendly: "Freundlich", dFriendlyT: "nur für die Ehre: kein Sternenstaub, kein Risiko",
        dDust: "Um Sternenstaub", dDustT: "beide setzen gleich viel, der Sieger nimmt alles", dCritter: "Um Critter", dCritterT: "jeder setzt einen Critter, der Sieger behält beide. Shinies und Legendäre brauchen !accept shiny",
        power: "Wie stark ist mein Buddy?", powerT: "In jeder Runde würfeln beide Buddys: Stärke + ein Würfel von 0 bis 6. Mit Elementvorteil zählt der Wurf ×1,5. Der höhere Wurf gewinnt die Runde.",
        rarity: "Seltenheit", starsT: "Sterne", starsNote: "★ 3 gleiche Critter · ★★ 9 · ★★★ 27: jeder Stern ist +1 Stärke", notCount: "Zählt nicht: Shiny (nur Optik) und Buddy-Boni.",
        wheel: "Element-Rad", wheelNote: "Ein Pfeil heißt „schlägt“. Fahr über ein Element, um nur seine Pfeile zu sehen.", strongVs: "stark gegen", weakVs: "schwach gegen",
        noEl: "Critter ohne Element haben keinen Vorteil und keine Schwäche.", common: "häufig", uncommon: "ungewöhnlich", rare: "selten",
        rareTab: "Seltene Momente", rareIntro: "Die glücklichsten Momente im Chat, mit der Chance, dass so etwas passiert. Gerechnet mit den echten Chancen des Spiels (Shiny 1 zu 256, Legendär 1 zu 128 im eigenen Lebensraum, Doppelfunde aus dem Skilltree).",
        oneIn: "1 zu {0}", rmShinyLeg: "✨ Shiny und 👑 Legendär nur {0} Funde auseinander", rmShinyLegSame: "ein ✨ shiny 👑 Legendärer!",
        rmDoubleLeg: "👑 Legendär in einem Doppelfund (Doppelfund-Chance damals: {0} %)", rmDoubleLegOld: "👑 Legendär in einem Doppelfund (Chance damals unbekannt, heute {0} %)", rmTwoShiny: "zwei ✨ Shinies nur {0} Funde auseinander", rmTwoLeg: "zwei 👑 Legendäre nur {0} Funde auseinander",
        rmFastShiny: "✨ Shiny nach nur {0} Versuchen", rmSame: "{0}× {1} hintereinander", rmPlain: "{0}× {1} hintereinander, kein einziger mit Element",
        rmNone: "Noch nichts Seltenes. Weiter erkunden!", noneEl: "Normal", deletedPlayer: "gelöschter Spieler" },
};
const t = (k, ...a) => TXT[LANG][k].replace(/\{(\d)\}/g, (_, i) => a[i]);
const berries = p => p.berries || 0;

// duel rules, same as the game (CrittersGame: Beats, Power, STAR_AT)
const STAR_AT = [3, 9, 27];                 // copies for ★ / ★★ / ★★★: each star is 3 of the one below
const BEATS = { fire: ["nature", "flower", "ice"], water: ["fire", "crystal"], nature: ["water", "storm"], flower: ["water", "shadow"],
  ice: ["nature", "flower"], storm: ["water", "ice"], crystal: ["storm", "ice"], light: ["shadow"], shadow: ["cosmic"], cosmic: ["light", "fire"] };
const RARITY_POWER = { common: 1, uncommon: 2, rare: 3, legendary: 5 };
const nm = o => o[LANG] || o.en;

const SPECIES = {}, ORDER = [];
// Christmas hats: 1 = red (1 in 16), 2-4 = the rare colours (1 in 64)
const HAT_COLORS = ["red", "blue", "pink", "cyan"];
// special looks (Dec 2026): own rolls per find, all stack. Glitched odds are a secret ("???").
const LOOKS = { tiny: ["🔍", 1 / 128], giant: ["🐘", 1 / 128], retro: ["📼", 1 / 512], holo: ["🌈", 1 / 2048], ghost: ["👻", 1 / 1024], glitch: ["👾", 0] };
const looksOf = c => String(c.mods || "").split(",").filter(m => LOOKS[m]);
const lookIcons = c => looksOf(c).map(m => LOOKS[m][0] + " ").join("");
const HAT_NAMES = { red: ["red", "rote"], blue: ["blue", "blaue"], pink: ["pink", "pinke"], cyan: ["cyan", "türkise"] };
function sprite(species, variant = "normal", { scale = 3, shiny = false, unknown = false, xmas = false, mod = "" } = {}) {
  const mods = unknown ? [] : String(mod || "").split(",").filter(Boolean), glitch = mods.includes("glitch");
  const sx = shiny && !unknown && META.sprite_rows.includes("shiny_" + variant);        // ✨ shiny + element: its own shiny colours
  const glow = sx ? (META.shiny_element_glow || {})[variant] || META.element_glow[variant] : META.element_glow[variant];
  const cls = ["spr", shiny ? "shiny" : "", unknown ? "unknown" : "", glow && !unknown ? "glow" : ""].join(" ");
  const row = Math.max(0, META.sprite_rows.indexOf(sx ? "shiny_" + variant : variant));
  // particles: element critters get their element's effect, shinies gold twinkles
  let fx = "", fxCls = "";
  if (!unknown && (glow || shiny)) {
    fxCls = glow ? " fx-" + variant : " fx-shiny";
    const n = glow ? 9 : 0;
    for (let i = 0; i < n; i++) fx += `<i class="pt" style="--i:${i};--x:${(i * 29 + species.length * 11) % 84 + 4}%"></i>`;
    if (shiny) for (let i = 0; i < 4; i++) fx += `<i class="tw" style="--i:${i};--x:${[12, 78, 20, 70][i]}%;--y:${[18, 26, 72, 64][i]}%"></i>`;
  }
  // 🎅 Christmas critters wear their hat as a layer on top (it may stick out above the box)
  if (xmas && !unknown) {
    const hr = Math.max(0, (META.hat_colors || HAT_COLORS).indexOf(xmas === true ? "red" : xmas));
    fx += `<i class="hat" style="--hr:${hr};--hh:${32 + (META.hat_headroom || 12)};background-image:url('sprites/hats/${species}.png')"></i>`;
  }
  // 👾 glitched critters: red/blue split copies that jump around, and pixels breaking off
  let gl = "";
  if (glitch && !unknown) {
    gl = `<i class="gs gs-a"></i><i class="gs gs-b"></i>`;
    for (let i = 0; i < 6; i++) gl += `<i class="gp" style="--i:${i};--y:${[18, 34, 52, 66, 41, 78][i]}%;--c:${["#ff2a6d", "#05d9e8", "#ffffff", "#ff2a6d", "#05d9e8", "#d1f7ff"][i]}"></i>`;
  }
  // holo: a rainbow foil sheen cut to the critter's shape, plus glints
  const url = `sprites/${species}.png?r=${META.sprite_rows.length}`;
  if (mods.includes("holo")) {
    gl += `<i class="hm" style="-webkit-mask-image:url('${url}');mask-image:url('${url}')"></i>`;
    for (let i = 0; i < 5; i++) gl += `<i class="hs" style="--i:${i};--x:${[14, 70, 40, 82, 26][i]}%;--y:${[20, 30, 62, 70, 48][i]}%"></i>`;
  }
  let out = `<div class="${cls}${fxCls}${glitch ? " glitch flick" : ""}" style="--s:${scale};--row:${row};--rows:${META.sprite_rows.length};${glow ? `--g:${glow};` : ""}background-image:url('${url}')">${fx}${gl}</div>`;
  // the other looks wrap the sprite, one layer each, so they can all stack: retro (colours), ghost (fade + float), tiny/giant (size)
  for (const m of ["retro", "ghost", "tiny", "giant"]) if (mods.includes(m)) out = `<div class="mw mod-${m}" style="--s:${scale}">${out}</div>`;
  return out;
}
let CROWN = new Set(), HID = new Set();        // HID: players who left the leaderboards with !critterhide
const vis = name => !HID.has(name);
let TAGGED = {};                                // 🏷️ name -> bought name tag colour (Stardust shop)
const TAG_IDS = ["red", "orange", "green", "blue", "pink", "purple", "gold", "galaxy", "rainbow"];
const ntag = n => TAGGED[n] ? ` class="nt nt-${TAGGED[n]}"` : "";
const crowned = n => (CROWN.has(n) ? "👑 " : "") + n;
const variantOf = c => c.element || (c.shiny ? "shiny" : "normal");
const rowOf = c => { const r = META.sprite_rows || [], k = c.element && c.shiny && r.includes("shiny_" + c.element) ? "shiny_" + c.element : variantOf(c); return Math.max(0, r.indexOf(k)); };
// !look in chat: the version a player picked for a species ("normal", "shiny" or an element)
const lookMatch = (c, look) => look === "shiny" ? c.shiny : look === "normal" ? !c.element && !c.shiny : c.element === look;
function critterName(c) {
  const sp = nm(SPECIES[c.species].name);
  const el = c.element ? META.elements[c.element].icon + " " + nm(META.elements[c.element]) + (LANG === "de" ? "-" : " ") : "";
  return (c.xmas ? "🎅 " : "") + lookIcons(c) + (c.shiny ? "✨ Shiny " : "") + el + sp;
}

// On GitHub Pages (<owner>.github.io/<repo>/) the live data lives on the repo's "data" branch, uploaded by Streamer.bot.
function dataUrls() {
  const urls = [];
  const h = location.hostname;
  if (h.endsWith(".github.io")) {
    const owner = h.split(".")[0];
    const repo = location.pathname.split("/").filter(Boolean)[0] || h;
    // GitHub API first: no CDN cache, so new catches show up within a minute (60 requests/hour per visitor).
    urls.push([`https://api.github.com/repos/${owner}/${repo}/contents/critters-data.json?ref=data&t=${Date.now()}`,
               { headers: { Accept: "application/vnd.github.raw" } }]);
    // fallback when the API limit is used up: raw file (cached by GitHub for up to 5 minutes)
    urls.push(`https://raw.githubusercontent.com/${owner}/${repo}/data/critters-data.json?t=${Date.now()}`);
  }
  urls.push("critters-data.json");
  return urls;
}

async function load() {
  META = await (await fetch("critters.json")).json();
  if (META.weathers) WEATHER = META.weathers;
  META.critters.forEach(c => { SPECIES[c.id] = c; ORDER.push(c.id); });
  DATA = null;
  for (const url of dataUrls()) {
    const [u, opts] = Array.isArray(url) ? url : [url, {}];
    try { const r = await fetch(u, { cache: "no-store", ...opts }); if (r.ok) { DATA = await r.json(); break; } } catch { /* next */ }
  }
  if (!DATA) DATA = { players: [], updated: null };
  DATA.players.forEach(p => {
    p.list = p.critters.map(([num, species, element, shiny, finder, date, habitat, nick, fx, xmas, mods, pers, food, gid, fed, friend]) =>
      ({ num, species, element, shiny: !!shiny, tries: shiny || 0, finder, time: date, date: String(date).slice(0, 10), habitat, nick: nick || "", fx: fx || "", xmas: xmas ? HAT_COLORS[xmas - 1] || "red" : false, mods: mods || "",
         pers: pers == null ? -1 : pers, food: food == null ? -1 : food, fixedId: gid || 0, fed: fed || 0, friend: friend || "" }))
      .filter(c => SPECIES[c.species]);
    IDX = null;
    p.speciesSet = new Set(p.list.map(c => c.species));
    p.shinyCount = p.list.filter(c => c.shiny).length;
    p.xmasCount = p.list.filter(c => c.xmas).length;
    p.skills = p.skills || {};
    // duel: [date, opponent, won, score, stake, mine, theirs, advantage]; critters as "species/element/shiny/nick"
    const cr = s => { const [species, element, shiny, nick] = String(s).split("/"); return { species, element: element || "", shiny: shiny === "1", nick: nick || "" }; };
    p.duelList = (p.duels || []).map(([date, opp, won, score, stake, mine, theirs, adv]) =>
      ({ date: String(date).slice(0, 10), opp, won: !!won, score, stake, mine: cr(mine), theirs: cr(theirs), adv: !!adv }))
      .filter(d => SPECIES[d.mine.species] && SPECIES[d.theirs.species]);
  });
  CROWN = new Set(DATA.players.filter(p => p.crown).map(p => p.name));
  TAGGED = Object.fromEntries(DATA.players.filter(p => TAG_IDS.includes(p.tag)).map(p => [p.name, p.tag]));
  HID = new Set(DATA.players.filter(p => p.hidden).map(p => p.name));
  $("#players").innerHTML = DATA.players.map(p => `<option value="${esc(p.name)}">`).join("");
  route();
}

// a Critter Swarm running right now (from the last upload)
function swarmNow() {
  const s = DATA && DATA.swarm;
  return s && SPECIES[s.species] && new Date(s.until) > new Date() ? s : null;
}

// 👣 a legendary from another habitat visiting the current one (only in the data while it lasts)
function visitorNow() {
  const v = DATA && DATA.visitor;
  return v && SPECIES[v.species] ? v : null;
}

function header() {
  document.documentElement.lang = LANG;
  $("#lang").textContent = LANG === "en" ? "EN" : "DE";
  $("#q").placeholder = t("find");
  document.querySelector('[data-nav][href="#"]').textContent = "🏠 " + L("Home", "Start");
  document.querySelector('[data-nav][href="#stats"]').textContent = "📊 " + t("stats");
  document.querySelector('[data-nav][href="#perks"]').textContent = "🎁 " + t("perks");
  document.querySelector('[data-nav][href="#duels"]').textContent = "⚔️ " + t("duelsTab");
  const shopNav = document.querySelector('[data-nav][href="#shop"]');
  if (shopNav) shopNav.textContent = "🛍️ " + "Shop";
  document.querySelector('[data-nav][href="#rare"]').textContent = "🍀 " + t("rareTab");
  document.querySelector('[data-nav][href="#db"]').textContent = "🔎 " + L("Database", "Datenbank");
  const habNav = document.querySelector('[data-nav][href="#habitats"]');
  if (habNav) habNav.textContent = "🗺️ " + L("Habitats", "Lebensräume");
  const recNav = document.querySelector('[data-nav][href="#recap"]');
  if (recNav) recNav.textContent = "📅 Streams";
  const howNav = document.querySelector('[data-nav][href="#howto"]');
  if (howNav) howNav.textContent = "❓ " + L("How to play", "So geht's");
  const h = META.habitats[DATA.habitat];
  const sw = swarmNow(), vi = visitorNow(), wx = weatherNow();
  $("#habitat").innerHTML = (h ? `<a href="#habitats">${t("now")} <b>${h.icon} ${esc(nm(h))}</b> <span class="habcd"></span></a>` : "")
    + (vi ? ` <a href="#habitats" class="swarmtag visittag" title="${esc(L("A legendary from another habitat is visiting: a legendary find can be it or the local one (50/50, same total odds), with this habitat's element chances", "Ein Legendärer aus einem anderen Lebensraum ist zu Besuch: ein legendärer Fund kann er oder der heimische sein (50/50, gleiche Gesamtchance), mit den Element-Chancen von hier"))}">👣 <b>${esc(nm(SPECIES[vi.species].name))}</b></a>` : "")
    + (DATA.bounty && SPECIES[DATA.bounty.species] ? ` <a href="#howto" class="swarmtag bountytag" title="${esc(L("Wanted this stream: the first finder gets 50 Stardust, everyone else who finds it 15", "Gesucht in diesem Stream: wer es zuerst findet, bekommt 50 Sternenstaub, alle anderen Finder 15")
      + (DATA.bounty.first && vis(DATA.bounty.first) ? L(". First found by ", ". Zuerst gefunden von ") + DATA.bounty.first : ""))}">📜 ${esc(L("Wanted:", "Gesucht:"))} <b>${esc(nm(SPECIES[DATA.bounty.species].name))}</b>${DATA.bounty.hunters ? " ✅" : ""}</a>` : "")
    + (wx ? ` <a href="#habitats" class="swarmtag wxtag" title="${esc(L("Weather: for 20 minutes this element shows up much more often", "Wetter: 20 Minuten lang taucht dieses Element viel öfter auf"))}">${WEATHER[wx.kind][0]} <b>${esc(L(WEATHER[wx.kind][2], WEATHER[wx.kind][3]))}</b> ${META.elements[WEATHER[wx.kind][1]].icon}+</a>` : "")
    + (sw ? ` <a href="#habitats" class="swarmtag" title="${esc(L("Critter Swarm: every !explore has a 50% chance of a bonus critter", "Critter-Schwarm: jedes !explore hat 50 % Chance auf einen Bonus-Critter"))}">🌀 <b>${esc(nm(SPECIES[sw.species].name))}</b> ${esc(L("swarm", "Schwarm"))}</a>` : "");
  $("#updated").textContent = DATA.updated ? t("updated", new Date(DATA.updated).toLocaleString(LANG)) : "";
  habCountdown();
  renderTicker();
}

// 🐾 live strip of the latest finds: new critters slide in. The bot also sends every find to a small
// Cloudflare Worker (the live feed), which this page asks every 5 s, so finds show up within seconds.
const LIVE_URL = "https://critters-live.critters-worker.workers.dev/latest";
let TICK = null, TICK_SEEN = null, LIVE = [], LIVE_AT = 0;
async function pollLive() {
  if (document.hidden) return;
  try {
    const r = await fetch(LIVE_URL, { cache: "no-store" });
    if (!r.ok) return;
    const j = await r.json();
    if (!j.updated || j.updated === LIVE_AT) return;
    LIVE_AT = j.updated; LIVE = Array.isArray(j.finds) ? j.finds : [];
    if (DATA) { TICK = tickerItems(DATA); renderTicker(); }
  } catch { /* live feed down: the GitHub data still updates the strip */ }
}
setInterval(pollLive, 5000);
function tickerItems(d) {
  const live = LIVE.filter(x => x && x.p && Array.isArray(x.c)).map(x => ({ name: x.p, critters: [x.c] }));
  const seen = new Set();
  return [...(d.players || []), ...live].flatMap(p => (p.critters || []).map(a => ({ num: a[0], species: a[1], element: a[2] || "", shiny: !!a[3],
      finder: a[4], time: a[5], xmas: a[9] ? HAT_COLORS[a[9] - 1] || "red" : false, mods: a[10] || "", key: p.name + "#" + a[0] })))
    .filter(c => SPECIES[c.species] && c.finder && c.finder !== "-" && !seen.has(c.key) && seen.add(c.key))
    .sort((a, b) => String(b.time).localeCompare(String(a.time)) || b.num - a.num).slice(0, 20);
}
function renderTicker(d) {
  const box = $("#ticker");
  if (!box) return;
  if (d) TICK = tickerItems(d);
  else if (!TICK && DATA) TICK = tickerItems(DATA);
  if (!TICK || !TICK.length) { box.innerHTML = ""; return; }
  const fresh = TICK_SEEN ? new Set(TICK.filter(c => !TICK_SEEN.has(c.key)).map(c => c.key)) : new Set();
  TICK_SEEN = new Set(TICK.map(c => c.key));
  box.innerHTML = `<span class="tk-h">🐾 ${esc(L("Latest finds", "Neueste Funde"))}</span>` + TICK.map((c, i) =>
    `<a class="tk${fresh.has(c.key) ? " tk-new" : ""}${i === 0 ? " tk-first" : ""}" href="#player=${encodeURIComponent(c.key.slice(0, c.key.lastIndexOf("#")))}" data-k="${esc(c.key)}" title="${esc(c.finder)}">
      ${sprite(c.species, variantOf(c), { scale: 1.5, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}
      <span><b>${esc(critterName(c))}</b><small>${esc(c.finder)} · ${esc(ago(Math.max(0, Date.now() - new Date(c.time))))}</small></span></a>`).join("");
  if (fresh.size) box.scrollTo({ left: 0, behavior: "smooth" });
  // clicking a find opens its owner's page with that critter's card open
  box.onclick = e => {
    const a = e.target.closest(".tk[data-k]"); if (!a) return;
    e.preventDefault();
    const k = a.dataset.k, owner = k.slice(0, k.lastIndexOf("#"));
    PENDING_CARD = +k.slice(k.lastIndexOf("#") + 1);
    const h = "#player=" + encodeURIComponent(owner);
    if (location.hash === h) openPendingCard(); else location.hash = h;
  };
}
let PENDING_CARD = null, SHOW_P = null;
function openPendingCard() {
  const n = PENDING_CARD; PENDING_CARD = null;
  if (n == null || !$("#list")) return;
  setTimeout(() => {
    let it = $(`#list .item[data-num="${n}"]`);
    if (!it && SHOW_P && invFiltered()) { invReset(); renderFilters(SHOW_P); renderList(SHOW_P); it = $(`#list .item[data-num="${n}"]`); }
    if (!it && SHOW_P) { SHOWN = 1e9; renderList(SHOW_P); it = $(`#list .item[data-num="${n}"]`); }    // further down the list
    if (!it) return;
    if (!it.classList.contains("open")) it.click();
    it.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 60);
}
// live updates, two sources, the newer one wins:
//  · raw file every 20 s (no limit; GitHub may cache it for a while)
//  · GitHub API (always fresh, 60 asks/hour per visitor): spaced by the limit it reports, about once a minute
let POLL_LAST = "", API_NEXT = 20000;
function applyData(d) {
  if (!d || !d.updated || (POLL_LAST && d.updated <= POLL_LAST)) return;
  POLL_LAST = d.updated;
  Object.assign(DATA, { habitat: d.habitat, habitatSince: d.habitatSince, swarm: d.swarm, visitor: d.visitor, weather: d.weather });   // keeps the countdown right
  (d.players || []).forEach(n => {                          // cooldown bar: newest cooldown + last find
    const p = DATA.players.find(x => x.name === n.name); if (!p) return;
    p.cd = n.cd; p.lastSeen = (n.critters || []).filter(a => a[4] === n.name).reduce((m, a) => a[5] > m ? a[5] : m, "");
  });
  header();
  renderTicker(d);
}
async function pollSource(api) {
  if (document.hidden || !DATA) return;
  if (!POLL_LAST) POLL_LAST = DATA.updated || "";
  const urls = dataUrls().filter(x => (Array.isArray(x) ? x[0] : x).includes(api ? "api.github.com" : "raw.githubusercontent.com"));
  if (!urls.length && !api) urls.push("critters-data.json");                    // local preview
  for (const url of urls) {
    const [u, opts] = Array.isArray(url) ? url : [url, {}];
    try {
      const r = await fetch(u, { cache: "no-store", ...opts });
      if (api) {
        const left = r.headers.get("x-ratelimit-remaining"), reset = +r.headers.get("x-ratelimit-reset") * 1000;
        API_NEXT = left != null && reset ? Math.min(600000, Math.max(20000, (reset - Date.now()) / Math.max(1, +left - 6))) : 120000;
      }
      if (r.ok) applyData(await r.json());
    } catch { if (api) API_NEXT = 120000; }
  }
}
const pollData = () => Promise.all([pollSource(false), pollSource(true)]);
setInterval(() => pollSource(false), 20000);
(function apiLoop() { setTimeout(async () => { await pollSource(true); apiLoop(); }, API_NEXT); })();
document.addEventListener("visibilitychange", () => { if (!document.hidden) pollSource(false); });   // back on the tab: check right away
setInterval(() => renderTicker(), 30000);   // "x min ago"

// ⏳ habitat countdown: a new habitat every 45 min (from the last change Streamer.bot exported)
function habCountdown() {
  const el = document.querySelector(".habcd");
  if (!el || !DATA || !DATA.habitatSince) return;
  const left = Math.round((new Date(DATA.habitatSince).getTime() + (DATA.habitatMinutes || 45) * 60000 - Date.now()) / 1000);
  el.textContent = left > (DATA.habitatMinutes || 45) * 60 ? "" : left > 0 ? `· ⏳ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`
    : left > -300 ? "· ⏳ " + L("changing…", "wechselt gleich…") : "";   // stream offline: no stale timer
  el.title = L("time until the next habitat", "Zeit bis zum nächsten Lebensraum");
  const big = $("#hm-cd"); if (big) big.textContent = el.textContent.replace(/^· /, "");
  const now = $("#hm-now"); if (now && now.dataset.sig !== nowSig()) renderNow();       // habitat, weather or swarm changed
}
setInterval(habCountdown, 1000);

// ⏳ !explore cooldown on a player's page: from their newest find (live feed or data) + their own cooldown.
// Shown for an hour after their last explore; hidden players aren't in the live feed, so they get no bar.
function cooldownBar() {
  const el = $("#cdbar"), p = SHOW_P;
  if (!el || !p) return;
  const times = p.list.filter(c => c.finder === p.name).map(c => c.time)
    .concat(LIVE.filter(x => x && x.p === p.name && Array.isArray(x.c)).map(x => x.c[5]), p.lastSeen || "").filter(Boolean).sort();
  const last = times.length ? Date.parse(times[times.length - 1]) : 0, ago = (Date.now() - last) / 1000;
  const cd = p.cd || 300 - 10 * (p.skills.quick || 0);
  el.hidden = !!p.hidden || !last || ago > 3600;
  if (el.hidden) return;
  const left = Math.min(cd, Math.ceil(cd - ago)), ready = left <= 0;
  el.classList.toggle("ready", ready);
  el.innerHTML = `<span>${ready ? "✅ " + L("Ready to <code>!explore</code>", "Bereit für <code>!explore</code>")
    : `⏳ ${L("Next <code>!explore</code> in", "Nächstes <code>!explore</code> in")} <b>${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}</b>`}</span>
    <div class="bar"><i style="width:${ready ? 100 : Math.max(0, 100 - left / cd * 100)}%"></i></div>`;
}
setInterval(cooldownBar, 1000);

function route() {
  header();
  let m = location.hash.match(/^#player=(.+)$/);
  const cm = location.hash.match(/^#critter=(\d+)$/);        // 🔗 direct link to one critter: its owner's page, card open
  if (cm && DATA.players.length) {
    if (!IDX) buildIdx();
    const c = IDX.all.find(x => x.gid === +cm[1]);
    if (c) { m = [0, encodeURIComponent(c.owner)]; PENDING_CARD = c.num; }
    else {
      closePop(); document.querySelectorAll("[data-nav]").forEach(a => a.classList.remove("on"));
      $("#app").innerHTML = `<section class="board"><h2>🔎 ${esc(L(`Critter #${cm[1]} isn't here`, `Critter #${cm[1]} ist nicht hier`))}</h2><p class="hint">${esc(L("It may not have been found yet, or its owner deleted their data.", "Vielleicht wurde er noch nicht gefunden, oder die Daten der Person wurden gelöscht."))}</p></section>`;
      return;
    }
  }
  closePop();
  if (location.hash === "#odds") history.replaceState(null, "", "#habitats");
  const tab = ["#stats", "#perks", "#duels", "#shop", "#rare", "#habitats", "#howto", "#db", "#recap"].includes(location.hash) ? location.hash : /^#recap=/.test(location.hash) ? "#recap" : m ? "-" : "#";
  if (m) showPlayer(decodeURIComponent(m[1])); else if (tab === "#stats") showStats(); else if (tab === "#perks") showPerks();
  else if (tab === "#duels") showDuels(); else if (tab === "#shop") showShop(); else if (tab === "#rare") showRare(); else if (tab === "#habitats") showHabitats(); else if (tab === "#howto") showHowto(); else if (tab === "#db") showDb(); else if (tab === "#recap") showRecap(); else showHome();
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.getAttribute("href") === tab));
  window.scrollTo(0, 0);
}

// chat commands, same as !critterhelp
const CMD_GROUPS = [
  ["🧭", "Explore & collect", "Erkunden & sammeln", [
    ["!explore", "find critters in the current habitat (every 5 minutes, short: !e)", "Critter im aktuellen Lebensraum finden (alle 5 Minuten, kurz: !e)"],
    ["!bounty", "the wanted critter of this stream: 50 Stardust for the first finder, 15 for everyone else who finds it", "der gesuchte Critter dieses Streams: 50 Sternenstaub für den ersten Finder, 15 für alle anderen (!kopfgeld)"],
    ["!recap", "the stream so far, in one message (posted by itself at the end)", "der Stream bis jetzt in einer Nachricht (kommt am Ende von allein)"],
    ["!habitat", "where we are now and when it changes", "wo wir gerade sind und wann es wechselt"],
    ["!critterdex", "your collection in chat (!critterdex @name for someone else's)", "deine Sammlung im Chat (!critterdex @name für die von jemand anderem)"],
    ["!critters 2", "list your critters (page 2, 3 …)", "deine Critter auflisten (Seite 2, 3 …)"],
    ["!critter #12", "details of one critter by its number: personality, favourite food and dex entry too", "Details zu einem Critter über seine Nummer, auch Persönlichkeit, Lieblingsessen und Dex-Eintrag"],
    ["!show #12", "show one of your critters big on stream", "einen deiner Critter groß im Stream zeigen"]]],
  ["🐾", "Your critters", "Deine Critter", [
    ["!feed", "give your buddy its favourite food (you sometimes find some while exploring with it)", "deinem Buddy sein Lieblingsessen geben (manchmal findest du welches beim Erkunden mit ihm)"],
    ["!buddy #12", "pick your buddy: it gives a perk from its element, legendaries an extra one of their own", "Buddy wählen: er gibt einen Bonus seines Elements, Legendäre zusätzlich einen eigenen"],
    ["!perks", "what every element and legendary buddy gives (!perks legendary, !perks yeti)", "was jedes Element und jeder legendäre Buddy bringt (!perks legendär, !perks yeti)"],
    ["!name #12 Fluffy", "give one of your critters a name", "einem deiner Critter einen Namen geben"],
    ["!showcase #12 #45 #7", "your 3 favourites, big on your profile here (!showcase off)", "deine 3 Lieblinge groß auf deinem Profil hier (!vitrine #12 #45 #7, !vitrine aus)"],
    ["!mytitle Lucky Day", "wear one of your achievements as a title (!mytitle shows yours)", "einen deiner Erfolge als Titel tragen (!meintitel zeigt deine)"],
    ["!look cat fire", "pick which version of a critter your Critterdex here shows (!look #12, !look cat auto)", "wählen, welche Version eines Critters dein Critterdex hier zeigt (!aussehen katze feuer, !aussehen #12)"]]],
  ["🤝", "With others", "Mit anderen", [
    ["!give @name #12", "gift a critter (then !confirm)", "einen Critter verschenken (dann !confirm)"],
    ["!trade @name #12 #5", "offer your #12 for their #5", "dein #12 gegen sein #5 anbieten"],
    ["!trade random @name", "dare someone: you swap one random critter each, even shinies and legendaries (only buddies are safe)", "fordere jemanden heraus: ihr tauscht je einen zufälligen Critter, auch Shinys und Legendäre (nur Buddys sind sicher)"],
    ["!duel @name", "buddies fight: friendly, for Stardust (!duel @name 50) or for critters (!duel @name #12 #5)", "Buddys kämpfen: freundlich, um Sternenstaub (!duel @Name 50) oder um Critter (!duel @Name #12 #5)"],
    ["!accept / !decline", "answer a trade or duel (rare ones: !accept shiny)", "Tausch oder Duell beantworten (seltene: !accept shiny)"]]],
  ["⭐", "Grow stronger", "Stärker werden", [
    ["!skills", "your skill tree and Stardust", "dein Skilltree und Sternenstaub"],
    ["!learn quick", "spend Stardust on the next skill level", "Sternenstaub für die nächste Skill-Stufe ausgeben"],
    ["!shop", "what you can buy with Stardust (!shop tags for the name tags)", "was es für Sternenstaub gibt (!laden, Namensschilder mit !laden namen)"],
    ["!buy gold", "coloured name tag, here and on stream: 750 a colour, Gold 1,500, Galaxy 2,500, Rainbow 4,000 (!nametag to change)", "buntes Namensschild, hier und im Stream: Farben 750, Gold 1.500, Galaxie 2.500, Regenbogen 4.000 (!kaufen gold, wechseln mit !namensschild)"],
    ["!buy ball", "a toy for your buddy in the meadow on stream: ball 2,000, kite 3,000", "ein Spielzeug für deinen Buddy auf der Wiese im Stream: Ball 2.000, Drachen 3.000 (!kaufen ball)"],
    ["!buy stars", "footprints your buddy leaves in the meadow: flowers 750, frost 750, stars 1,250", "Spuren, die dein Buddy auf der Wiese hinterlässt: Blumen 750, Frost 750, Sterne 1.250 (!kaufen sterne)"],
    ["!wear kite", "put one of your things on or away", "eins deiner Sachen nehmen oder wegpacken (!tragen drachen)"]]],
  ["⚙️", "Settings & more", "Einstellungen & mehr", [
    ["!critterslanguage DE", "the game answers you in German (EN = English)", "das Spiel antwortet dir auf Deutsch (EN = Englisch)"],
    ["!link", "the link to this site and to your own page (also !website)", "der Link zu dieser Seite und zu deiner eigenen Seite (auch !webseite)"],
    ["!critterhide", "leave the leaderboards and rankings here (your profile stays); again to come back", "aus den Bestenlisten und Ranglisten hier verschwinden (dein Profil bleibt); nochmal, um zurückzukommen"],
    ["!critterhelp", "all commands in chat", "alle Befehle im Chat"],
    ["!critterdelete", "delete all your Critters data for good, also here (asks first and gives you a code to type)", "alle deine Critters-Daten endgültig löschen, auch hier (fragt vorher und gibt dir einen Code zum Eintippen)"]]]];
const SHOP = [
  ["explore", 500, "explore right now, no waiting", "sofort erkunden, ohne Warten"],
  ["stardust", 750, "+50 Stardust", "+50 Sternenstaub"],
  ["bait", 1000, "rare critters twice as likely for your next 3 explores", "seltene Critter doppelt so wahrscheinlich für deine nächsten 3 Erkundungen"],
  ["lure", 1500, "pick an element: half your critters get it for 3 explores", "Element wählen: die Hälfte deiner Critter bekommt es für 3 Erkundungen"],
  ["charm", 3000, "shiny chance ×1.5 for 15 minutes", "Shiny-Chance ×1,5 für 15 Minuten"],
  ["habitat", 3500, "switch the habitat for everyone", "den Lebensraum für alle wechseln"],
  ["starfall", 15000, "open Starfall Peak: every critter, cosmic ones, the Star Whale", "den Sternenfall-Gipfel öffnen: jeder Critter, kosmische, der Sternenwal"]];
let SEEN_HOWTO = false;
try { SEEN_HOWTO = localStorage.getItem("critters.howto") === "1"; } catch { /* private mode */ }
function markHowto() { SEEN_HOWTO = true; try { localStorage.setItem("critters.howto", "1"); } catch { /* ignore */ } }

function showHowto() {
  markHowto();
  const parade = ["fox", "cat", "axolotl", "chick", "penguin", "spider"].filter(s => SPECIES[s])
    .map((s, i) => sprite(s, ["normal", "flower", "normal", "light", "ice", "cosmic"][i], { scale: 2 })).join("");
  const nEl = Object.keys(META.elements).length;
  const groups = CMD_GROUPS.map(([icon, en, de, list]) => `<div class="board cmdgroup"><h3>${icon} ${L(en, de)}</h3><ul class="cmds">${
    list.map(([c, e, d]) => `<li><code>${esc(LANG === "de" ? c.replace("!look cat fire", "!aussehen katze feuer") : c)}</code><span>${esc(L(e, d))}</span></li>`).join("")}</ul></div>`).join("");
  const steps = [
    [L("Type <code>!explore</code> in chat.", "Tippe <code>!explore</code> in den Chat."), L("You find a critter from the current habitat. Your very first explore of a stream finds two.", "Du findest einen Critter aus dem aktuellen Lebensraum. Die erste Erkundung eines Streams findet zwei.")],
    [L("Wait 5 minutes, explore again.", "5 Minuten warten, wieder erkunden."), L("Every 45 minutes the habitat changes and other critters live there.", "Alle 45 Minuten wechselt der Lebensraum, und dort leben andere Critter.")],
    [L("Pick a buddy with <code>!buddy #1</code>.", "Wähle einen Buddy mit <code>!buddy #1</code>."), L("Your buddy's element gives you a perk, for example a shorter wait.", "Das Element deines Buddys gibt dir einen Bonus, zum Beispiel kürzere Wartezeit.")],
    [L("Collect Stardust, then <code>!learn</code>.", "Sammle Sternenstaub, dann <code>!learn</code>."), L("Every explore gives Stardust. Spend it on skills in your skill tree.", "Jede Erkundung gibt Sternenstaub. Gib ihn für Skills in deinem Skilltree aus.")],
    [L("Look yourself up here.", "Such dich hier."), L("Type your name in the search at the top to see your Critterdex, every find and your stats.", "Gib oben in der Suche deinen Namen ein und sieh dein Critterdex, jeden Fund und deine Statistik.")]];
  $("#app").innerHTML = `
    <section class="hero"><div><h1>🐾 ${L("What is Critters?", "Was ist Critters?")}</h1>
      <p>${L(`A collecting game you play in Twitch chat at <a href="https://twitch.tv/elundef" target="_blank" rel="noopener">twitch.tv/elundef</a>. Type <code>!explore</code> and you find a little pixel critter. There are ${ORDER.length} of them, and each can come with one of ${nEl} elements or as a rare ✨ shiny.`,
        `Ein Sammelspiel, das du im Twitch-Chat auf <a href="https://twitch.tv/elundef" target="_blank" rel="noopener">twitch.tv/elundef</a> spielst. Tippe <code>!explore</code> und du findest einen kleinen Pixel-Critter. Es gibt ${ORDER.length} davon, und jeder kann eines von ${nEl} Elementen haben oder als seltenes ✨ Shiny kommen.`)}</p>
      <p>${L("Where you are decides what you find: the habitat changes every 45 minutes. Fill your Critterdex, pick a buddy, grow your skill tree, and trade or duel with the others in chat. It's free: you only need chat. Strawberries 🍓 (channel points) buy extras.",
        "Wo ihr gerade seid, entscheidet, was du findest: der Lebensraum wechselt alle 45 Minuten. Füll dein Critterdex, wähl einen Buddy, bau deinen Skilltree aus und tausch oder kämpf mit den anderen im Chat. Kostenlos: du brauchst nur den Chat. Erdbeeren 🍓 (Kanalpunkte) kaufen Extras.")}</p></div>
      <div class="parade">${parade}</div></section>
    <h2>🚀 ${L("Your first 5 minutes", "Deine ersten 5 Minuten")}</h2>
    <ol class="steps">${steps.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol>
    ${makerBlock()}
    <h2>💬 ${L("Commands", "Befehle")} <small>${L("type them in Twitch chat", "im Twitch-Chat tippen")}</small></h2>
    <div class="cmdgrid">${groups}</div>
    <h2>🛍️ ${"Shop"}</h2>
    <div class="board"><p class="hint" style="margin:0">${L("Name tags, toys and footprints for Stardust ✨, and extras for strawberries 🍓.", "Namensschilder, Spielzeug und Spuren für Sternenstaub ✨, und Extras für Erdbeeren 🍓.")} <a href="#shop">${L("See everything in the shop →", "Alles im Shop ansehen →")}</a></p></div>
    <h2>📌 ${L("Good to know", "Gut zu wissen")}</h2>
    <div class="board"><ul class="facts">
      <li>✨ ${L("1 in 256 critters is shiny, for every critter alike.", "1 von 256 Crittern ist shiny, für jeden Critter gleich.")}</li>
      <li>👑 ${L("Each habitat has its own legendary, 1 in 128 per critter found there.", "Jeder Lebensraum hat seinen eigenen Legendären, 1 zu 128 pro Critter dort.")} <a href="#habitats">${L("All chances →", "Alle Chancen →")}</a></li>
      <li>★ ${L(`Find the same critter ${STAR_AT[0]}, ${STAR_AT[1]} and ${STAR_AT[2]} times for stars: they make it stronger in duels.`, `Finde denselben Critter ${STAR_AT[0]}-, ${STAR_AT[1]}- und ${STAR_AT[2]}-mal für Sterne: sie machen ihn in Duellen stärker.`)} <a href="#duels">${L("Duels →", "Duelle →")}</a></li>
      <li>🎁 ${L("Every element gives its buddy a perk, legendaries a special one.", "Jedes Element gibt seinem Buddy einen Bonus, Legendäre einen besonderen.")} <a href="#perks">${L("Perks →", "Boni →")}</a></li>
      <li>👀 ${L("Lurker's Dust: once you've played, you get +5 Stardust every 10 minutes you're in chat while live, even without typing. The skill makes it 10.", "Zuschauerstaub: Wenn du schon gespielt hast, bekommst du +5 Sternenstaub alle 10 Minuten im Chat während des Streams, auch ohne zu schreiben. Der Skill macht 10 daraus.")}</li>
      <li>🌀 ${L("Critter Swarm: now and then (and on every raid) one critter swarms for 15 minutes. Every !explore then has a 50% chance of a bonus one, on top of your normal find.", "Critter-Schwarm: ab und zu (und bei jedem Raid) schwärmt ein Critter 15 Minuten lang. Jedes !explore hat dann 50 % Chance auf einen Bonus-Critter, zusätzlich zum normalen Fund.")}</li>
      <li>🌦️ ${L("Weather: now and then, for 20 minutes, the weather brings out one element much more often. Every element has its own weather, like 🌧️ rain for water, 🌡️ a heatwave for fire or 🌑 an eclipse for shadow, and each habitat gets the weathers that fit it.", "Wetter: ab und zu holt das Wetter 20 Minuten lang ein Element viel öfter hervor. Jedes Element hat sein eigenes Wetter, etwa 🌧️ Regen für Wasser, 🌡️ eine Hitzewelle für Feuer oder 🌑 eine Sonnenfinsternis für Schatten, und jeder Lebensraum bekommt das Wetter, das zu ihm passt.")} <a href="#habitats">${L("Which where →", "Welches wo →")}</a></li>
      <li>🎅 ${L("Christmas: from 1 to 31 December, 1 in 16 critters you find wears a Santa hat. 1 in 64 gets a rare blue, pink or cyan hat instead.", "Weihnachten: vom 1. bis 31. Dezember trägt 1 von 16 gefundenen Crittern eine Weihnachtsmütze. 1 von 64 bekommt stattdessen eine seltene blaue, pinke oder türkise Mütze.")}</li>
      <li>❓ ${L("And sometimes… a critter just looks different. Nobody knows how often. Some say there is something very, very special out there.", "Und manchmal… sieht ein Critter einfach anders aus. Niemand weiß, wie oft. Manche sagen, da draußen gibt es etwas ganz, ganz Besonderes.")}</li>
    </ul></div>`;
  $("#mk-go").onclick = makerPlay;
}

// ---------- 🥚 "How a critter is made": every roll of one !explore in slow motion, with the basic odds of the current habitat ----------
// Whatever nobody has found yet stays a silhouette. Tiny / giant are shown, the other special looks aren't mentioned here.
const MK_EL = { fire: "#d9582b", water: "#2f7fd1", nature: "#3f9a4a", flower: "#d065a0", ice: "#4fa9c4", storm: "#7a5cd6", crystal: "#35a39a", light: "#b8902c", shadow: "#4b3f77", cosmic: "#8c4bd0" };
const MK_RAR = { common: "#5b6b8f", uncommon: "#3f8f6b", rare: "#8a5bd6", legendary: "#b8902c" }, MK_NO = "#3a3360";
let MK_RUN = 0;
const mkSteps = () => [
  ["leg", "👑 " + L("Legendary?", "Legendär?"), L("a tiny chance", "eine winzige Chance")],
  ["sp", "🐾 " + L("Which critter?", "Welcher Critter?"), L("wider = more common", "breiter = häufiger")],
  ["el", "🌈 " + L("Element?", "Element?"), L("depends on the habitat", "hängt vom Lebensraum ab")],
  ["shiny", "✨ Shiny?", L("only the 0 wins", "nur die 0 gewinnt")],
  ...(new Date().getMonth() === 11 ? [["hat", "🎅 " + L("Christmas hat?", "Weihnachtsmütze?"), L("only in December", "nur im Dezember")]] : []),
  ["size", "🔍 " + L("Tiny or giant?", "Winzig oder riesig?"), L("1 in 64", "1 zu 64")]];
const mkHab = () => META.habitats[DATA.habitat] ? DATA.habitat : "misty_forest";
function makerRows() {
  return mkSteps().map(([id, a, b]) => `<div class="mk-st" id="mk-${id}"><div class="mk-hd"><b>${a}</b><small>${esc(b)}</small><span class="mk-res"></span></div><div class="mk-bw"><div class="mk-bar"></div><i class="mk-mark"></i></div></div>`).join("");
}
function makerBlock() {
  const H = META.habitats[mkHab()];
  return `<h2>🥚 ${L("How a critter is made", "So entsteht ein Critter")} <small>${L("one !explore in slow motion", "ein !explore in Zeitlupe")}</small></h2>
    <div class="board mk"><div class="mk-stage" id="mk-stage"><div class="mk-box" id="mk-box"><div class="mk-egg">🥚</div></div>
      <div class="mk-nm" id="mk-nm">${H.icon} ${esc(nm(H))}</div><div class="mk-od" id="mk-od">${L("What will it be?", "Was es wohl wird?")}</div>
      <button class="mk-go" id="mk-go">🐾 !explore</button></div>
      <div id="mk-steps">${makerRows()}</div></div>
    <p class="hint">${L("Just for fun: this isn't a real find. It shows the basic odds; skills, buddies, shop items, weather and swarms can change some of them.", "Nur zum Spaß: das ist kein echter Fund. Gezeigt werden die Grundchancen; Skills, Buddys, Shop-Sachen, Wetter und Schwärme können manche davon ändern.")}</p>`;
}
// the marker runs back and forth over a bar and stops inside one part (at = 0..1 within it); fast() = jump to the end
function mkSpin(bar, mark, seg, at, live, fast, tick) {
  const W = bar.clientWidth, goal = seg.offsetLeft + at * seg.offsetWidth, t0 = performance.now(), turns = 2 + Math.floor(Math.random() * 2);   // thin parts are drawn a bit wider: land inside them
  mark.style.display = "block";
  return new Promise(done => { const f = now => {
    if (!live()) return done();
    const q = fast() ? 1 : Math.min(1, Math.max(0, (now - t0) / 1100)), e = 1 - Math.pow(1 - q, 3); let pos = (goal + 2 * W * turns * (1 - e)) % (2 * W); if (pos > W) pos = 2 * W - pos;
    mark.style.left = (q === 1 ? goal : pos) + "px"; if (tick) tick(q === 1);
    if (q < 1) requestAnimationFrame(f); else done(); }; if (fast()) f(t0); else requestAnimationFrame(f); });
}
async function makerPlay() {
  const me = ++MK_RUN, hab = mkHab(), H = META.habitats[hab], stage = $("#mk-stage"), live = () => me === MK_RUN && stage.isConnected;
  const quick = matchMedia("(prefers-reduced-motion: reduce)").matches, wait = ms => new Promise(done => setTimeout(done, quick ? 80 : ms)), R = n => Math.floor(Math.random() * n);
  const all = DATA.players.flatMap(p => p.list), known = new Set(all.map(c => c.species)), kinds = new Set(all.map(c => c.species + "|" + (c.element || "") + "|" + (c.shiny ? 1 : 0)));
  const spName = s => known.has(s) ? nm(SPECIES[s].name) : "???";
  const c = { species: "", element: "", shiny: false, xmas: false, mods: "" }; let odds = 1;
  // before any extra roll, knowing the species is enough; an element or shiny version has to be found once too
  const seen = () => known.has(c.species) && ((!c.element && !c.shiny) || kinds.has(c.species + "|" + c.element + "|" + (c.shiny ? 1 : 0)));
  const draw = hide => { const un = hide || !seen();
    $("#mk-box").innerHTML = `<div class="mk-pop">${sprite(c.species, un ? "normal" : variantOf(c), { scale: 5, shiny: c.shiny && !un, unknown: un, xmas: c.xmas, mod: c.mods })}</div>`;
    $("#mk-nm").textContent = un ? "???" : critterName(c); };
  $("#mk-steps").innerHTML = makerRows(); $("#mk-box").innerHTML = `<div class="mk-egg">🥚</div>`; stage.classList.add("mk-roll");
  $("#mk-nm").textContent = H.icon + " " + nm(H); $("#mk-od").textContent = L("rolling…", "würfelt…");
  // one roll: a bar of n numbers split into parts { k, w, label, col }; the marker shows where the number landed
  const step = async (id, parts, n, text) => {
    const el = $("#mk-" + id), bar = el.querySelector(".mk-bar"), mark = el.querySelector(".mk-mark"), res = el.querySelector(".mk-res"), tot = parts.reduce((a, p) => a + p.w, 0);
    let at = 0; parts.forEach(p => { p.a = at / tot; at += p.w; p.b = at / tot; });
    const num = R(n), x = (num + .5) / n, part = parts.find(p => x >= p.a && x < p.b) || parts[parts.length - 1];
    el.classList.add("now");
    bar.innerHTML = parts.map(p => `<span style="flex:${p.w / tot} 1 0;background:${p.col}" title="${esc(p.label)}">${p.b - p.a > .055 ? esc(p.label) : ""}</span>`).join("");
    await mkSpin(bar, mark, bar.children[parts.indexOf(part)], (x - part.a) / (part.b - part.a), live, () => quick, end => { res.innerHTML = `<span class="mk-num">${end ? num : R(n)}</span>`; });
    if (!live()) return null;
    el.classList.remove("now"); el.classList.add("done"); if (part.k && part.b - part.a < .02) el.classList.add("win");
    odds *= part.b - part.a; res.innerHTML = `${esc(text(part))} <span class="mk-num">${num}</span>`;
    return part;
  };
  const no = L("no", "nein"), o = habOdds(hab), ids = Object.keys(o), leg = ids.filter(s => isLegSp(s)), norm = ids.filter(s => !isLegSp(s)).sort((a, b) => o[b] - o[a]);
  const spParts = l => l.map(s => ({ k: s, w: o[s], label: spName(s), col: MK_RAR[SPECIES[s].rarity] })), legN = hab === "starfall_peak" ? 3 : leg.length ? 2 : 0;
  let p = await step("leg", [...(legN ? [{ k: 1, w: legN, label: "👑", col: "#ffd75e" }] : []), { k: 0, w: 256 - legN, label: no, col: MK_NO }], 256, q => q.k ? L("YES!", "JA!") : no);
  if (!p) return; await wait(380); if (!live()) return;
  const pool = p.k ? (hab === "starfall_peak" ? leg : leg.slice(0, 1)) : norm;
  if (pool.length === 1) {                                  // a legendary in a normal habitat: there is only one, nothing left to roll
    const el = $("#mk-sp"); el.classList.add("done", "win"); c.species = pool[0];
    el.querySelector(".mk-bar").innerHTML = `<span style="flex:1 1 0;background:${MK_RAR.legendary}">👑 ${esc(spName(c.species))}</span>`;
    el.querySelector(".mk-res").textContent = L("only one lives here", "hier lebt nur einer");
  } else { p = await step("sp", spParts(pool), 1000, q => q.label); if (!p) return; c.species = p.k; }
  stage.classList.remove("mk-roll"); draw(true); await wait(900); if (!live()) return; draw(); await wait(700); if (!live()) return;
  p = await step("el", Object.entries(elOdds(hab)).map(([e, w]) => ({ k: e, w, label: e ? META.elements[e].icon + " " + nm(META.elements[e]) : L("no element", "kein Element"), col: e ? MK_EL[e] : MK_NO })), 1000, q => q.k ? q.label : no);
  if (!p) return; c.element = p.k; draw(); await wait(p.k ? 900 : 380); if (!live()) return;
  p = await step("shiny", [{ k: 1, w: 1, label: "✨", col: "#ffd75e" }, { k: 0, w: 255, label: no, col: MK_NO }], 256, q => q.k ? "SHINY!" : no);
  if (!p) return; c.shiny = !!p.k; draw(); await wait(p.k ? 900 : 380); if (!live()) return;
  if ($("#mk-hat")) {
    const hat = { blue: L("blue", "blau"), pink: L("pink", "pink"), cyan: L("cyan", "türkis"), red: L("red", "rot") };
    p = await step("hat", [["blue", 16 / 3, "#4a7dff"], ["pink", 16 / 3, "#ff7ac0"], ["cyan", 16 / 3, "#3fd6e0"], ["red", 63, "#d8343f"]].map(([k, w, col]) => ({ k, w, col, label: hat[k] })).concat({ k: 0, w: 945, label: no, col: MK_NO }), 1024, q => q.k ? "🎅 " + q.label : no);
    if (!p) return; c.xmas = p.k || false; draw(); await wait(p.k ? 900 : 380); if (!live()) return;
  }
  const size = { tiny: L("tiny", "winzig"), giant: L("giant", "riesig") };
  p = await step("size", [{ k: "tiny", w: 1, label: size.tiny, col: "#ffd75e" }, { k: "giant", w: 1, label: size.giant, col: "#ff9d4a" }, { k: 0, w: 126, label: no, col: MK_NO }], 128, q => q.k ? q.label + "!" : no);
  if (!p) return; c.mods = p.k || ""; draw();
  $("#mk-od").textContent = seen() ? L("exactly this one: 1 in ", "genau dieser: 1 zu ") + Math.round(1 / odds).toLocaleString(LANG) : L("Nobody has found this one yet!", "Den hat noch niemand gefunden!");
  $("#mk-go").textContent = "🐾 " + L("!explore again", "!explore nochmal");
}

// ------------------------------------------------------------------ 🛍️ the shop page. Items and prices come from the game code (META.shop: [id, price, en, de, kind, icon])
const SHOP_BUDDY = { ball: "cat", kite: "fox", flowers: "rabbit", frost: "penguin", stars: "red_panda" };
function strawberryShop() {
  const it = TXT[LANG].items;
  return `<h2>🍓 ${L("Strawberry shop", "Erdbeer-Shop")} <small>${L("channel point rewards", "Kanalpunkte-Belohnungen")}</small></h2>
    <div class="board"><ul class="shop">${SHOP.map(([k, p, en, de]) => `<li><b>${esc(it[k] || k)}</b><span>${esc(L(en, de))}</span><em>🍓 ${fmt(p)}</em></li>`).join("")}</ul></div>`;
}
function showShop() {
  const items = (META.shop || []).map(([id, price, en, de, kind, icon]) => ({ id, price, name: L(en, de), word: LANG === "de" ? de.toLowerCase() : id, kind, icon }));
  const buy = L("!buy", "!kaufen");
  const card = (x, pic) => `<div class="sitem">${pic}<div class="sitem-b"><b>${x.icon ? x.icon + " " : ""}${esc(x.name)}</b><em>${fmt(x.price)} ✨</em>
    <code>${buy} ${esc(x.word)}</code><button class="copy" data-copy="${buy} ${esc(x.word)}">${t("copy")}</button></div></div>`;
  const pics = {
    tag: x => `<div class="stag"><span class="nt nt-${x.id}">${L("YourName", "DeinName")}</span></div>`,
    toy: x => `<canvas class="sscene" data-scene="${x.id}" width="360" height="240"></canvas>`,
    steps: x => `<canvas class="sscene" data-scene="${x.id}" width="360" height="240"></canvas>` };
  const part = (kind, icon, title, note) => `<h2>${icon} ${title}</h2><p class="howto-note">${note}</p>
    <div class="sgrid sgrid-${kind}">${items.filter(x => x.kind === kind).map(x => card(x, pics[kind](x))).join("")}</div>`;
  $("#app").innerHTML = `<section class="hero shophero"><div><h1>🛍️ ${L("Stardust shop", "Sternenstaub-Shop")}</h1>
      <p>${L("Spend your Stardust ✨ on something pretty. Everything here is just for looks: no bonus, no better odds.", "Gib deinen Sternenstaub ✨ für etwas Schönes aus. Alles hier ist nur fürs Aussehen: kein Bonus, keine besseren Chancen.")}</p>
      <p>${L("You get Stardust with every <code>!explore</code>. Type the command in Twitch chat to buy. <code>!shop</code> shows how much you have.", "Sternenstaub bekommst du mit jedem <code>!explore</code>. Zum Kaufen tippst du den Befehl im Twitch-Chat. <code>!shop</code> zeigt, wie viel du hast.")}</p></div></section>
    ${part("tag", "🏷️", L("Name tags", "Namensschilder"), L("Your name in colour, on this website and in the meadow on stream. Change it with <code>!nametag gold</code>, or <code>!nametag off</code>.", "Dein Name in Farbe, auf dieser Webseite und auf der Wiese im Stream. Wechseln mit <code>!namensschild gold</code> oder <code>!namensschild aus</code>."))}
    ${part("toy", "🪁", L("Toys", "Spielzeug"), L("Your buddy plays with it in the meadow on stream.", "Dein Buddy spielt damit auf der Wiese im Stream."))}
    ${part("steps", "👣", L("Footprints", "Spuren"), L("Your buddy leaves them behind in the meadow on stream.", "Dein Buddy hinterlässt sie auf der Wiese im Stream."))}
    <p class="howto-note">${L("You keep everything you buy. Put things on or away with <code>!wear kite</code>, one of each kind at a time.", "Alles Gekaufte gehört dir für immer. Mit <code>!tragen drachen</code> nimmst du etwas oder packst es weg, von jeder Art eins.")}</p>
    ${strawberryShop()}`;
  $("#app").querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = t("copied"); setTimeout(() => b.textContent = t("copy"), 1500); } catch { /* no clipboard */ }
  });
  $("#app").querySelectorAll("[data-scene]").forEach(shopScene);
}
// little meadow scenes (120x80 pixels, drawn 3x): the same toys and footprints as in meadow.src.html
const TOY_COL = { o: "#2a1f3a", w: "#ffffff", r: "#ff6b6b", b: "#5aa9ff", y: "#ffd35c", g: "#6fd06a" };
const TOY_BALL = ["..ooooo..", ".owwrrwo.", "owwrrrbbo", "owwrrbbbo", "oyywwbbbo", "oyyywwggo", "oyyywgggo", ".oywgggo.", "..ooooo.."];
const TOY_KITE = ["....o....", "...oro...", "..orryo..", ".orrryyo.", "orrrryyyo", "obbbbgggo", ".obbbggo.", "..obbgo..", "...obo...", "....o...."];
const STEP_COL = { flowers: [["#ff9ad0", "#ffe27a"], ["#ffffff", "#ffd35c"], ["#b9a2ff", "#fff3b0"]], stars: [["#ffd35c", "#fffbe0"], ["#fff3b0", "#ffffff"]], frost: [["#bfeaff", "#ffffff"], ["#8fd0f5", "#e6f8ff"]] };
function shopScene(cv) {
  const kind = cv.dataset.scene, X = cv.getContext("2d"), S = 3, W = 120, G = 68, im = new Image(), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const R = (c, x, y, w, h) => { X.fillStyle = c; X.fillRect(Math.round(x) * S, Math.round(y) * S, w * S, h * S); };
  const grid = (rows, x, y, turn) => rows.forEach((row, j) => [...row].forEach((h, i) => { if (!TOY_COL[h]) return; let a = i, b = j; for (let k = 0; k < turn; k++) [a, b] = [8 - b, a]; R(TOY_COL[h], x + a, y + b, 1, 1); }));
  const prints = [], walks = !!STEP_COL[kind];
  let x = walks ? 24 : kind === "kite" ? 78 : 50, dir = 1, last = x, side = false, then = 0;
  const step = dt => {
    x += dir * 15 * dt; if (x > 100) dir = -1; else if (x < 20) dir = 1;
    if (Math.abs(x - last) > 8) { side = !side; last = x; const p = STEP_COL[kind]; prints.push({ q: p[Math.random() * p.length | 0], x, y: G + (side ? 3 : -1), t: 0 }); }
    prints.forEach(p => p.t += dt); while (prints.length && prints[0].t > 9) prints.shift();
  };
  const draw = now => {
    X.imageSmoothingEnabled = false;
    R("#2b2550", 0, 0, W, 80); R("#332c5e", 0, 24, W, 30); R("#3b5a4c", 0, 46, W, 34); R("#46694f", 0, 50, W, 30);
    for (let i = 0; i < 12; i++) R("#8f86c9", (i * 37 + 9) % W, (i * 13 + 4) % 38, 1, 1);
    for (let i = 0; i < 16; i++) R("#5b8260", (i * 29 + 5) % W, 53 + (i * 11) % 25, 1, 2);
    for (const p of prints) {
      const [a, b] = p.q; X.globalAlpha = Math.max(0, Math.min(1, p.t * 4, (9 - p.t) / 3));
      if (kind === "flowers") { R("#8fe07a", p.x, p.y + 1, 1, 2); R(a, p.x - 1, p.y - 1, 3, 1); R(a, p.x, p.y - 2, 1, 3); R(b, p.x, p.y - 1, 1, 1); }
      else if (kind === "stars") { const big = Math.sin(now / 260 + p.x * 3) > .2 ? 2 : 1; R(a, p.x - big, p.y, big * 2 + 1, 1); R(a, p.x, p.y - big, 1, big * 2 + 1); R(b, p.x, p.y, 1, 1); }
      else { R(a, p.x - 2, p.y, 5, 1); R(a, p.x, p.y - 2, 1, 5); for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) R(b, p.x + i, p.y + j, 1, 1); }
    }
    X.globalAlpha = 1;
    if (kind === "kite") {
      const s = now / 900, kx = x - 40 + Math.sin(s) * 4, ky = 16 + Math.sin(s * 1.7) * 3, hx = x - 8, hy = G - 14;
      X.globalAlpha = .75; for (let i = 0; i <= 40; i++) { const p = i / 40; R("#f4efff", hx + (kx - hx) * p, hy + (ky + 5 - hy) * p + Math.sin(p * Math.PI) * 6, 1, 1); } X.globalAlpha = 1;
      for (let i = 1; i < 5; i++) { const tx = kx - i * 2.2 + Math.sin(s * 2.4 - i) * 2, ty = ky + 4 + i * 4; R(["#ff6b6b", "#ffd35c", "#6fd06a", "#5aa9ff"][i - 1], tx - 1, ty, 3, 1); R("#2a1f3a", tx, ty + 1, 1, 2); }
      grid(TOY_KITE, Math.round(kx) - 4, Math.round(ky) - 5, 0);
    }
    X.fillStyle = "rgba(0,0,0,.25)"; X.beginPath(); X.ellipse(x * S, G * S, 33, 7, 0, 0, 7); X.fill();
    const f = (now / (walks ? 220 : 340) | 0) % 8, fw = im.width / 8;
    X.save(); X.translate(Math.round(x * S), G * S + 3); X.scale(dir, 1); X.drawImage(im, f * fw, 0, fw, fw, -48, -96, 96, 96); X.restore();
    if (kind === "ball") {
      const up = Math.abs(Math.sin(now / 420)) * 17, bx = x + 24;
      X.fillStyle = "rgba(0,0,0,.25)"; X.beginPath(); X.ellipse(bx * S, G * S + 3, 15 - up * .4, 4, 0, 0, 7); X.fill();
      grid(TOY_BALL, Math.round(bx) - 4, Math.round(G - 8 - up), (now / 420 | 0) % 4);
    }
  };
  const tick = now => { if (!cv.isConnected) return; const dt = Math.min(.1, (now - then) / 1000); then = now; if (walks) step(dt); draw(now); requestAnimationFrame(tick); };
  im.onload = () => { if (walks) for (let i = 0; i < 90; i++) step(.06); if (still) draw(700); else { then = performance.now(); requestAnimationFrame(tick); } };
  im.src = `sprites/${SPECIES[SHOP_BUDDY[kind]] ? SHOP_BUDDY[kind] : "fox"}.png?r=${META.sprite_rows.length}`;
}

// ---------- 🏠 start page ----------
// sky and ground colours of the little habitat scene
const HAB_BG = new Set(["sunny_farm", "misty_forest", "blossom_meadow", "neon_alley", "cozy_cottage", "coral_coast", "foggy_swamp", "glacier_peak", "volcano", "crystal_caves", "starfall_peak"]);          // habitats with a hand-pixeled backdrop in bg/ (critters_habbg.py)
const HAB_SKY = { misty_forest: ["#2c4a4a", "#5f8577", "#2f5a3c"], blossom_meadow: ["#7a6bb8", "#f0a9c8", "#5f9a55"], sunny_farm: ["#4f9ad1", "#f6d98a", "#a98a3f"], neon_alley: ["#1a1238", "#6b2f86", "#33304a"],
  cozy_cottage: ["#4a2f2a", "#a8673f", "#6e452f"], coral_coast: ["#2f7fc0", "#8fd8e8", "#dcc487"], foggy_swamp: ["#2f3f3c", "#7a8f74", "#3f5236"], glacier_peak: ["#5f8fc8", "#cfe8f8", "#eaf5fc"],
  volcano: ["#3a1418", "#c4502f", "#4a2a2a"], crystal_caves: ["#1f2350", "#5a6bd0", "#3a3f78"], starfall_peak: ["#0f0f2e", "#4a3590", "#3a3568"] };
const nowSig = () => [DATA.habitat, (weatherNow() || {}).kind, (swarmNow() || {}).species, (visitorNow() || {}).species, (DATA.bounty || {}).species, (DATA.bounty || {}).first].join("|");
const foundSp = () => new Set(DATA.players.flatMap(p => [...p.speciesSet]));
function renderNow() {
  const el = $("#hm-now"), hab = DATA.habitat, h = META.habitats[hab]; if (!el) return;
  el.dataset.sig = nowSig(); if (!h) { el.hidden = true; return; }
  const known = foundSp(), mem = ORDER.filter(s => (SPECIES[s].habitats || []).includes(hab)), got = mem.filter(s => known.has(s)), col = HAB_SKY[hab] || HAB_SKY.misty_forest;
  const day = Math.floor(Date.now() / 3600000), show = got.slice().sort((a, b) => isLegSp(a) - isLegSp(b) || (got.indexOf(a) * 7 + day) % 11 - (got.indexOf(b) * 7 + day) % 11).slice(0, 6);   // a few residents, different ones every hour
  const wx = weatherNow(), sw = swarmNow(), vi = visitorNow(), bo = DATA.bounty && SPECIES[DATA.bounty.species] ? DATA.bounty : null, name = x => `<b>${esc(nm(SPECIES[x].name))}</b>`;
  const facts = [sw && `🌀 ${name(sw.species)} ${L("swarm! 50% chance of a bonus one", "schwärmt! 50 % Chance auf einen Bonus")}`,
    wx && `${WEATHER[wx.kind][0]} <b>${esc(L(WEATHER[wx.kind][2], WEATHER[wx.kind][3]))}</b>: ${L("more", "mehr")} ${META.elements[WEATHER[wx.kind][1]].icon}`,
    vi && `👣 ${name(vi.species)} ${L("is visiting", "ist zu Besuch")}`,
    bo && `📜 ${L("Wanted:", "Gesucht:")} ${name(bo.species)}${bo.first && vis(bo.first) ? ` ✅ <small>${L("first found by", "zuerst gefunden von")} ${esc(bo.first)}</small>` : ""}`,
    h.boost && `${META.elements[h.boost].icon} ${L("Most common element:", "Häufigstes Element:")} <b>${esc(nm(META.elements[h.boost]))}</b>`].filter(Boolean);
  el.innerHTML = `<div class="hm-scene${HAB_BG.has(hab) ? " hm-art" : ""}" style="--a:${col[0]};--b:${col[1]};--c:${col[2]}${HAB_BG.has(hab) ? `;background-image:url('bg/${hab}.png')` : ""}"><div class="hm-title"><small>${L("Right now we're in", "Gerade sind wir hier")}</small><h1>${h.icon} ${esc(nm(h))}</h1><span id="hm-cd"></span></div>
      <div class="hm-walk">${show.map((x, i) => `<a href="#habitats" style="--i:${i}" title="${esc(nm(SPECIES[x].name))}">${sprite(x, "normal", { scale: 3 })}</a>`).join("")}</div></div>
    <div class="hm-facts">${facts.map(x => `<span>${x}</span>`).join("")}<a href="#habitats">${L(`${mem.length} critters live here →`, `${mem.length} Critter leben hier →`)}</a></div>`;
}
let ME = ""; try { ME = localStorage.getItem("critters.me") || ""; } catch { /* private mode */ }
function setMe(n) { ME = n; try { n ? localStorage.setItem("critters.me", n) : localStorage.removeItem("critters.me"); } catch { /* ignore */ } }
function renderMe(bad) {
  const el = $("#hm-me"), p = ME && DATA.players.find(x => x.name.toLowerCase() === ME.toLowerCase());
  if (!p) {
    el.innerHTML = `<h3>👋 ${L("Who are you?", "Wer bist du?")}</h3><p class="hint">${L("Enter your Twitch name once, and your critters greet you here every time.", "Gib einmal deinen Twitch-Namen ein, dann begrüßen dich deine Critter hier jedes Mal.")}</p>
      <form class="hm-form"><input id="hm-name" autocomplete="off" aria-label="${L("Twitch name", "Twitch-Name")}" placeholder="${L("Your Twitch name…", "Dein Twitch-Name…")}" value="${esc(bad || "")}"><button class="hm-btn">${L("That's me!", "Das bin ich!")}</button></form>
      ${bad ? `<p class="hm-bad">${esc(t("notfound", bad))}</p>` : ""}<p class="hint"><a href="#howto">🐾 ${L("New here? How to play →", "Neu hier? So geht's →")}</a></p>`;
    el.querySelector("form").onsubmit = e => { e.preventDefault(); const v = $("#hm-name").value.trim().replace(/^@/, ""); if (!v) return;
      const q = DATA.players.find(x => x.name.toLowerCase() === v.toLowerCase()); if (q) { setMe(q.name); renderMe(); } else renderMe(v); };
    return;
  }
  const b = p.list.find(c => c.num === p.buddy), last = p.list[p.list.length - 1], pct = Math.round(100 * p.speciesSet.size / ORDER.length);
  el.innerHTML = `<button class="hm-x" title="${L("Not you? Forget this name", "Nicht du? Namen vergessen")}" aria-label="${L("Forget this name", "Namen vergessen")}">✕</button><h3>👋 ${L("Welcome back", "Willkommen zurück")}</h3>
    <div class="hm-mine">${b ? sprite(b.species, variantOf(b), { scale: 3, shiny: b.shiny, xmas: b.xmas, mod: b.mods }) : ""}<div><div class="hm-n"><span${ntag(p.name)}>${esc(p.name)}</span></div>
      <div class="hint">${b ? `🐾 ${b.nick ? `“${esc(b.nick)}”` : esc(critterName(b))}` : esc(t("nobuddy"))}</div></div></div>
    <div class="bar"><i style="width:${pct}%"></i></div><div class="hm-row"><span>📖 <b>${p.speciesSet.size}/${ORDER.length}</b></span><span>✨ <b>${p.shinyCount}</b></span><span>👑 <b>${p.list.filter(c => isLegSp(c.species)).length}</b></span><span>💫 <b>${fmt(p.stardust)}</b></span></div>
    ${last ? `<p class="hint">${L("Newest:", "Neuester:")} ${esc(critterName(last))}</p>` : ""}<a class="hm-btn" href="#player=${encodeURIComponent(p.name)}">${L("My Critterdex →", "Mein Critterdex →")}</a>`;
  el.querySelector(".hm-x").onclick = () => { setMe(""); renderMe(); };
}
function showHome() {
  if (!IDX) buildIdx();
  const P = DATA.players.filter(p => !p.hidden), N = 5;
  const top = (key, show) => { const l = P.filter(p => key(p) > 0).sort((a, b) => key(b) - key(a));
    return `<ol>${l.slice(0, 10).map((p, i) => `<li${i >= N ? ' class="hm-more"' : ""}><a href="#player=${encodeURIComponent(p.name)}"><span${ntag(p.name)}>${esc(p.name)}</span></a><b>${show(p)}</b></li>`).join("") || `<li class="empty">${t("none")}</li>`}</ol>`; };
  // the newest special finds: shiny, legendary, rare hat colour or special look
  const special = IDX.all.filter(c => c.finder !== "-" && vis(c.finder) && (c.shiny || isLegSp(c.species) || (c.xmas && c.xmas !== "red" && c.xmas !== true) || looksOf(c).length)).sort((a, b) => a.time < b.time ? 1 : -1).slice(0, 6);
  const known = foundSp(), miss = ORDER.length - known.size;
  const S = streamList(), s = S[S.length - 1]; let stream = "";
  if (s) {
    const pub = s.finds.filter(f => vis(f.c.finder)), [best] = Object.entries(countBy(pub, f => f.c.finder)).sort((a, b) => b[1] - a[1]);
    const rare = pub.map(f => ({ c: f.c, o: critterOdds(f.c).odds })).filter(x => isFinite(x.o)).sort((a, b) => b.o - a.o)[0];
    stream = `<section class="board hm-stream"><h3>📅 ${L("Last stream", "Letzter Stream")} <small>${new Date(s.a).toLocaleDateString(LANG, { weekday: "long", day: "numeric", month: "long" })}</small></h3>
      <div class="hm-big"><b>${fmt(s.finds.length)}</b> ${L("critters found", "Critter gefunden")}</div>
      ${best ? `<p>🥇 ${L("Most finds:", "Meiste Funde:")} <b>${esc(best[0])}</b> (${best[1]})</p>` : ""}
      ${rare ? `<a class="hm-rare" href="#critter=${rare.c.gid}">${sprite(rare.c.species, variantOf(rare.c), { scale: 2, shiny: rare.c.shiny, xmas: rare.c.xmas, mod: rare.c.mods })}<span>💎 ${L("Rarest find", "Seltenster Fund")}<b>${esc(critterName(rare.c))}</b><small>${t("oneIn", oneIn(rare.o))} · ${esc(rare.c.finder)}</small></span></a>` : ""}
      <a class="hm-link" href="#recap">${L("All streams →", "Alle Streams →")}</a></section>`;
  }
  $("#app").innerHTML = `
    ${SEEN_HOWTO ? "" : `<div class="newbar"><a href="#howto">🐾 <b>${L("New here?", "Neu hier?")}</b> ${L("What Critters is and how to play →", "Was Critters ist und wie man spielt →")}</a><button class="newbar-x" aria-label="close">✕</button></div>`}
    <div class="hm-top"><section class="hm-now" id="hm-now"></section><section class="board hm-me" id="hm-me"></section></div>
    ${special.length ? `<h2>✨ ${L("Latest special finds", "Neueste besondere Funde")}</h2><div class="hm-special">${special.map(c => `<a href="#critter=${c.gid}" class="${c.shiny ? "isshiny" : isLegSp(c.species) ? "isleg" : ""}">
      <div class="hm-pic">${sprite(c.species, variantOf(c), { scale: 3, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}</div><b>${esc(critterName(c))}</b><small>${esc(c.finder)}<br>${ago(Date.now() - new Date(c.time))}</small></a>`).join("")}</div>` : ""}
    <div class="hm-two"><section class="board"><h3>📖 ${L("Found by all of us", "Von uns allen gefunden")} <small>${miss ? L(`${miss} still missing`, `${miss} ${miss === 1 ? "fehlt" : "fehlen"} noch`) : "✅"}</small></h3>
      <div class="hm-big"><b>${known.size}</b>/${ORDER.length}</div><div class="bar"><i style="width:${100 * known.size / ORDER.length}%"></i></div>
      <div class="hm-dex">${ORDER.map(x => `<span title="${known.has(x) ? esc(nm(SPECIES[x].name)) : "???"}">${sprite(x, "normal", { scale: 1, unknown: !known.has(x) })}</span>`).join("")}</div></section>${stream}</div>
    <h2>🏆 ${t("home")} <small>${DATA.players.length} ${t("players")}</small></h2>
    <div class="boards hm-boards">
      <div class="board"><h3>📖 ${t("species")}</h3>${top(p => p.speciesSet.size * 1e6 + p.list.length, p => p.speciesSet.size + "/" + ORDER.length)}</div>
      <div class="board"><h3>✨ ${t("shinies")}</h3>${top(p => p.shinyCount, p => p.shinyCount)}</div>
      <div class="board"><h3>💫 ${t("dust")}</h3>${top(p => p.stardust, p => p.stardust.toLocaleString(LANG))}</div>
      ${P.some(p => berries(p) > 0) ? `<div class="board"><h3>🍓 ${t("mostBerries")}</h3>${top(berries, p => "🍓 " + fmt(berries(p)))}</div>` : ""}
    </div><button class="chip hm-all" id="hm-all">${L("Show top 10", "Top 10 zeigen")}</button>`;
  renderNow(); renderMe(); habCountdown();
  $("#hm-all").onclick = e => { const on = $("#app").querySelector(".hm-boards").classList.toggle("all"); e.target.textContent = on ? L("Show top 5", "Top 5 zeigen") : L("Show top 10", "Top 10 zeigen"); };
  const nx = $("#app").querySelector(".newbar-x");
  if (nx) nx.onclick = () => { markHowto(); nx.parentElement.remove(); };
}

// 🏆 achievements. DATA.achievements: [id, icon, en, de, infoEn, infoDe, goal, secret]; secrets are only a number (DATA.achSecrets),
// except on the page of a player who found one (p.achs). p.ach: id -> date ("" = earned before achievements existed), p.achp: progress towards the open ones
function achBox(p) {
  if (!(DATA.achievements || []).length) return "";
  const own = p.achs || [], A = [...DATA.achievements, ...own], hidden = Math.max(0, (DATA.achSecrets || 0) - own.length);
  const mine = p.ach || {}, prog = p.achp || {}, P = DATA.players, has = id => id in mine;
  const badge = ([id, icon, en, de, ien, ide, goal, secret]) => {
    const got = has(id), n = P.filter(q => q.ach && id in q.ach).length;
    const v = prog[id] || 0, date = got && mine[id] ? new Date(mine[id] + "T12:00:00").toLocaleDateString(LANG, { day: "numeric", month: "short", year: "numeric" }) : "";
    return `<div class="ach${got ? " got" : ""}" title="${esc(L(`${n} of ${P.length} players have this`, `${n} von ${P.length} Spielern haben das`))}"><i>${icon}</i><div>
      <b>${esc(L(en, de))}${secret ? ` <em>${L("secret", "geheim")}</em>` : ""}</b><small>${esc(L(ien, ide))}</small>
      ${got ? `<small class="ach-d">✅ ${date || L("earned", "geschafft")} · ${Math.round(100 * n / P.length)}%</small>`
        : goal > 1 ? `<div class="bar"><i style="width:${Math.round(100 * v / goal)}%"></i></div><small class="ach-d">${fmt(v)}/${fmt(goal)}</small>` : ""}</div></div>`;
  };
  const secretBadge = () => `<div class="ach sec"><i>❔</i><div><b>???</b><small>${L("secret achievement", "geheimer Erfolg")}</small></div></div>`;
  const sorted = [...A.filter(a => has(a[0])), ...A.filter(a => !has(a[0]))];
  return `<h2>🏆 ${L("Achievements", "Erfolge")} <small>${A.filter(a => has(a[0])).length}/${A.length + hidden}</small></h2>
    <div class="achs">${sorted.map(badge).join("")}${Array.from({ length: hidden }, secretBadge).join("")}</div>`;
}

// 🧺 found food that hasn't been fed yet: { index in META.foods: count }; the buddy's favourite is highlighted
function foodLine(p, buddy) {
  const F = Object.entries(p.food || {}).filter(([i, n]) => n > 0 && (META.foods || [])[i]);
  if (!F.length) return "";
  return `<div class="foodbag" title="${esc(L("food found while exploring, not fed yet", "beim Erkunden gefundenes Futter, noch nicht verfüttert"))}">🧺 ${F.map(([i, n]) => {
    const mine = buddy && buddy.food === +i;
    return `<button data-food="${i}"${mine ? ` class="fav"` : ""} title="${esc(mine ? L("your buddy's favourite: !feed", "Lieblingsessen des Buddys: !füttern") : L("who loves this?", "wer liebt das?"))}">${META.foods[i].icon} ${esc(nm(META.foods[i]))} <b>×${fmt(n)}</b></button>`; }).join("")}</div><div class="foodfans" hidden></div>`;
}
// click a food: every critter of this player that loves it
document.addEventListener("click", e => {
  const fan = e.target.closest(".foodfans [data-num]");
  if (fan) { PENDING_CARD = +fan.dataset.num; openPendingCard(); return; }
  const b = e.target.closest(".foodbag [data-food]");
  if (!b || !SHOW_P) return;
  const box = b.parentElement.nextElementSibling, was = b.classList.contains("on");
  b.parentElement.querySelectorAll(".on").forEach(x => x.classList.remove("on"));
  box.hidden = was;
  if (was) return;
  b.classList.add("on");
  const fo = META.foods[b.dataset.food], fans = SHOW_P.list.filter(c => c.food === +b.dataset.food).reverse();
  box.innerHTML = fans.length ? `<small>${fo.icon} ${esc(L("Loved by", "Das lieben"))} <b>${fmt(fans.length)}</b> · ${esc(L("make one your buddy, then !feed", "mach einen zum Buddy, dann !füttern"))}</small><div>${fans.map(c =>
      `<button data-num="${c.num}" title="!buddy #${c.num}">${sprite(c.species, variantOf(c), { scale: 1, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}<span>#${c.num} ${esc(critterName(c))}${c.num === SHOW_P.buddy ? " 🐾" : ""}${c.fed ? ` <i>🍽️ ${fmt(c.fed)}×</i>` : ""}</span></button>`).join("")}</div>`
    : `<small>${esc(L("None of these critters loves that yet. Maybe the next one!", "Das liebt hier noch niemand. Vielleicht der Nächste!"))}</small>`;
});

let SHOWN = 120;
// the collection on a profile: filters + sorting (sort stays when you visit another profile)
const INV = { q: "", sp: "", el: "*", hab: "", kinds: [], sort: "new" };
const invReset = o => Object.assign(INV, { q: "", sp: "", el: "*", hab: "", kinds: [] }, o);
const invFiltered = () => !!(INV.q || INV.sp || INV.el !== "*" || INV.hab || INV.kinds.length);
function showPlayer(name) {
  const p = DATA.players.find(x => x.name.toLowerCase() === name.toLowerCase());
  if (!p) { $("#app").innerHTML = `<p class="empty">${esc(t("notfound", name))}</p>`; return; }
  const buddy = p.list.find(c => c.num === p.buddy);
  const pct = Math.round(100 * p.speciesSet.size / ORDER.length);
  const groups = Object.entries(META.groups).map(([gid, g]) => {
    const have = g.members.filter(s => p.speciesSet.has(s)).length;
    const tiles = g.members.map(s => {
      const mine = p.list.filter(c => c.species === s);
      if (!mine.length) return `<button class="tile unk" data-species="${s}">${sprite(s, "normal", { unknown: true })}<div class="nm">${t("unknown")}</div><div class="sub">&nbsp;</div><div class="stars"></div></button>`;
      const els = new Set(mine.map(c => c.element).filter(Boolean));
      const hasShiny = mine.some(c => c.shiny);
      const stars = STAR_AT.filter(n => mine.length >= n).length;
      const dots = Object.keys(META.elements).map(e =>
        `<i title="${esc(nm(META.elements[e]))}" style="${els.has(e) ? `background:${META.element_glow[e]}` : ""}"></i>`).join("");
      // show the best one owned: shiny first, then rare element, then any element, else normal
      const RARE = ["cosmic", "light", "shadow"];
      const look = (p.looks || {})[s];
      const picked = look && (mine.find(c => lookMatch(c, look) && c.shiny) || mine.find(c => lookMatch(c, look)));
      const best = picked || mine.find(c => c.shiny) || mine.find(c => RARE.includes(c.element)) || mine.slice().reverse().find(c => c.element) || mine[0];
      return `<button class="tile${picked ? " picked" : ""}" data-species="${s}"${picked ? ` title="🎨 ${esc(t("lookPicked"))}"` : ""}>${sprite(s, variantOf(best), { shiny: best.shiny, mod: best.mods })}
        <div class="nm">${esc(nm(SPECIES[s].name))}</div><div class="sub">×${mine.length}</div>
        <div class="stars">${"★".repeat(stars)}</div><div class="dots">${dots}</div></button>`;
    }).join("");
    return `<div class="group"><h3>${g.icon} ${esc(nm(g))} <small>${have}/${g.members.length}</small>
      ${have === g.members.length ? `<span class="done">✅ ${t("complete")}</span>` : ""}</h3><div class="tiles">${tiles}</div></div>`;
  }).join("");

  $("#app").innerHTML = `
    <section class="profile">
      <div>${buddy ? sprite(buddy.species, variantOf(buddy), { scale: 5, shiny: buddy.shiny, xmas: buddy.xmas, mod: buddy.mods }) : sprite("fox", "normal", { scale: 5, unknown: true })}</div>
      <div><h1><span${ntag(p.name)}>${esc(crowned(p.name))}</span></h1>${titleLine(p)}
        <div class="buddy-note">${buddy ? `🐾 ${t("buddy")}: ${buddy.nick ? `<b>“${esc(buddy.nick)}”</b> · ` : ""}${buddy.friend ? "💖 " : ""}${esc(critterName(buddy))} (#${buddy.num})` : t("nobuddy")}</div>
        ${buddy ? `<div class="buddy-perk">${buddyPerk(buddy)}</div>` : ""}
        <div class="cdbar" id="cdbar" hidden></div>
        ${p.hidden ? `<div class="hidden-note">🙈 ${esc(L("not on the leaderboards", "nicht in den Bestenlisten"))}</div>` : ""}
        <div class="stats">
          <div class="stat"><b>${p.speciesSet.size}/${ORDER.length}</b><span>${t("dex")}</span><div class="bar"><i style="width:${pct}%"></i></div></div>
          <div class="stat"><b>${p.list.length.toLocaleString(LANG)}</b><span>${t("caught")}</span></div>
          <div class="stat stat-f" data-f="shiny" tabindex="0"><b>✨ ${p.shinyCount}</b><span>${t("shiny")}</span></div>
          <div class="stat stat-f" data-f="legendary" tabindex="0"><b>👑 ${p.list.filter(c => SPECIES[c.species] && SPECIES[c.species].rarity === "legendary").length}</b><span>${esc(L("legendaries", "Legendäre"))}</span></div>
          ${p.list.some(c => looksOf(c).length) ? `<div class="stat stat-f" data-f="looks" tabindex="0" title="${esc(p.list.filter(c => looksOf(c).length).map(c => "#" + c.num + " " + critterName(c)).join(", "))}"><b>${[...new Set(p.list.flatMap(looksOf))].map(m => LOOKS[m][0]).join("")} ${p.list.filter(c => looksOf(c).length).length}</b><span>${esc(L("special looks", "besondere Looks"))}</span></div>` : ""}
          <div class="stat"><b>${p.stardust.toLocaleString(LANG)}</b><span>${t("stardust")}</span></div>
          <div class="stat"><b>${p.sinceShiny}</b><span>${t("since")}</span></div>
          ${berries(p) ? `<div class="stat berry" title="${esc(shopLine(p))}"><b>🍓 ${fmt(berries(p))}</b><span>${t("berries")}</span></div>` : ""}
        </div>
        ${berries(p) ? `<div class="shopline">🍓 ${t("shop")}: ${esc(shopLine(p))}</div>` : ""}
        ${foodLine(p, buddy)}</div>
    </section>
    ${showcase(p)}
    <h2>📖 ${t("dex")} <small>${p.speciesSet.size}/${ORDER.length}</small></h2>${groups}
    ${achBox(p)}
    ${playerStats(p)}
    ${skillTree(p)}
    ${duelHistory(p)}
    <h2 id="coll">🎒 ${t("coll")}</h2>
    <div id="filters"></div><div class="list" id="list"></div>
    <button class="more" id="more">${t("more")}</button>`;

  invReset(); SHOWN = 120; SHOW_P = p;
  renderFilters(p); renderList(p); cooldownBar();
  if (PENDING_CARD != null) openPendingCard();
  $("#app").querySelectorAll(".tile[data-species]").forEach(b => b.onclick = e => { e.stopPropagation(); openPop(b, p); });
  $("#more").onclick = () => { SHOWN += 240; renderList(p); };
  const hb = $("#histbtn");
  if (hb) hb.onclick = () => { const d = $("#duels"); d.hidden = !d.hidden; hb.textContent = t(d.hidden ? "showHist" : "hideHist"); };
  $("#app").querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = t("copied"); setTimeout(() => b.textContent = t("copy"), 1500); } catch { /* no clipboard */ }
  });
}

// 🎖️ the achievement a player wears as title (!mytitle) and 🖼️ their three favourites (!showcase)
function titleLine(p) {
  const a = p.title && (DATA.achievements || []).find(x => x[0] === p.title);
  return a ? `<div class="ptitle" title="${esc(L(a[4], a[5]))}">${a[1]} ${esc(L(a[2], a[3]))}</div>` : "";
}
function showcase(p) {
  const mine = (p.show || []).map(n => p.list.find(c => c.num === n)).filter(Boolean);
  return mine.length ? `<h2>🖼️ ${L("Showcase", "Vitrine")}</h2><div class="vitrine">${mine.map(c => `<div class="vit${c.shiny ? " vit-s" : SPECIES[c.species].rarity === "legendary" ? " vit-l" : ""}">
    ${sprite(c.species, variantOf(c), { scale: 5, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}<b>${esc(critterName(c))}</b>${c.nick ? `<i>“${esc(c.nick)}”</i>` : ""}<small>#${c.num} · ${esc(L("found by", "gefunden von"))} ${esc(c.finder)}</small></div>`).join("")}</div>` : "";
}
function shopLine(p) {
  const it = TXT[LANG].items;
  return Object.entries(p.buys || {}).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n}× ${it[k] || k}`).join(" · ");
}

// ------------------------------------------------------------------ detail row under a Critterdex tile
// Opens inside the grid (the tiles after it move down): a big animated picture, every kind you own and how many.
let POP = null;
function closePop() { if (POP) { POP.btn.classList.remove("open"); POP.el.remove(); POP = null; } }
function placePop() {                                     // right after the last tile in the clicked tile's row
  if (!POP) return;
  const tiles = [...POP.btn.parentElement.children].filter(x => x.classList.contains("tile"));
  const top = POP.btn.offsetTop;
  const last = tiles.filter(x => x.offsetTop === top).pop() || POP.btn;
  last.after(POP.el);
  const r = POP.btn.getBoundingClientRect(), pr = POP.el.getBoundingClientRect();
  POP.el.style.setProperty("--arrow", (r.left + r.width / 2 - pr.left) + "px");
}
const rarityLabel = r => ({ common: t("common"), uncommon: t("uncommon"), rare: t("rare"), legendary: "👑 " + t("legendary") }[r] || r);
function openPop(btn, p) {
  const again = POP && POP.btn === btn;
  closePop();
  if (again) return;                                       // second click on the same tile closes it
  const s = btn.dataset.species, sp = SPECIES[s], mine = p.list.filter(c => c.species === s);
  if (!mine.length) return openUnknownPop(btn, s);
  const kinds = {};
  mine.forEach(c => { const k = (c.shiny ? "1" : "0") + "|" + c.element; (kinds[k] = kinds[k] || []).push(c); });
  const elOrder = ["", ...Object.keys(META.elements)];
  const list = Object.entries(kinds).sort(([a], [b]) => (b[0] - a[0]) || (elOrder.indexOf(a.slice(2)) - elOrder.indexOf(b.slice(2))));
  const labelOf = c => (c.shiny ? "✨ Shiny " : "") + (c.element ? META.elements[c.element].icon + " " + nm(META.elements[c.element]) : c.shiny ? "" : t("normal"));
  const look = (p.looks || {})[s];
  const lookIdx = look ? Math.max(0, list.findIndex(([, l]) => l.some(c => lookMatch(c, look)))) : 0;
  const rows = list.map(([k, l], i) => {
    const c = l[0], nick = l.filter(x => x.nick).map(x => "“" + x.nick + "”");
    const isLook = look && l.some(x => lookMatch(x, look));
    return `<button class="pk${c.shiny ? " isshiny" : ""}${i === lookIdx ? " sel" : ""}" data-i="${i}" title="${esc(l.map(x => "#" + x.num).join(", "))}">${sprite(s, variantOf(c), { scale: 2, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}
      <b>${l.length}×</b><span>${isLook ? `<em class="lk">🎨 ${esc(t("lookShown"))}</em>` : ""}${esc(labelOf(c))}${nick.length ? `<small>${esc(nick.slice(0, 3).join(", "))}</small>` : ""}</span></button>`;
  }).join("");
  const habs = (sp.habitats || []).map(h => META.habitats[h] ? META.habitats[h].icon + " " + esc(nm(META.habitats[h])) : "").join(" · ");
  const el = document.createElement("div");
  el.className = "pop";
  el.innerHTML = `<div class="pop-big"><div class="pop-stage"></div>
      <div class="pop-name"><b>${esc(nm(sp.name))}</b><small class="pop-kind"></small></div>
      <div class="pop-meta">${rarityLabel(sp.rarity)}${habs ? " · " + habs : ""}</div>
      ${dexLine(sp)}
      <p class="pop-perk"></p>
      ${oddsBlock(s)}
      <button class="pop-zoom">⤢ ${t("enlarge")}</button></div>
    <div class="pop-side"><div class="pop-h"><small>×${mine.length} · ${t("kinds", list.length)}</small>
      <button class="pop-x" aria-label="close">✕</button></div>
      <div class="pop-l">${rows}</div>
      ${list.length > 1 ? `<p class="pop-hint"></p>` : ""}
      <button class="pop-all">${t("allOf")}</button></div>`;
  POP = { el, btn };
  btn.classList.add("open");
  const show = i => {
    const c = list[i][1][0];
    POP.cur = c;
    el.querySelector(".pop-stage").innerHTML = sprite(s, variantOf(c), { scale: 6, shiny: c.shiny, xmas: c.xmas, mod: c.mods });
    el.querySelector(".pop-kind").textContent = labelOf(c);
    const bp = buddyPerk({ species: s, element: c.element });
    el.querySelector(".pop-perk").innerHTML = bp === t("noperk") ? bp : "🐾 " + bp;
    const hint = el.querySelector(".pop-hint");
    if (hint) hint.innerHTML = "🎨 " + t("lookHint", (LANG === "de" ? "!aussehen " : "!look ") + nm(sp.name).toLowerCase(),
      c.shiny ? "shiny" : c.element ? nm(META.elements[c.element]).toLowerCase() : "normal");
    el.querySelectorAll(".pk").forEach(b => b.classList.toggle("sel", +b.dataset.i === i));
  };
  show(lookIdx);
  placePop();
  el.onclick = e => e.stopPropagation();
  el.querySelectorAll(".pk").forEach(b => b.onclick = () => show(+b.dataset.i));
  el.querySelector(".pop-x").onclick = closePop;
  el.querySelector(".pop-zoom").onclick = () => zoom(s, POP.cur, el.querySelector(".pop-kind").textContent);
  el.querySelector(".pop-all").onclick = () => {
    closePop();
    invReset({ sp: s }); SHOWN = 120; renderFilters(p); renderList(p);
    $("#coll").scrollIntoView({ behavior: "smooth" });
  };
  const r = el.getBoundingClientRect();
  if (r.bottom > window.innerHeight) window.scrollBy({ top: r.bottom - window.innerHeight + 16, behavior: "smooth" });
}
// ---------- find chances (same rules as RollSpecies in the game) ----------
const RW = { common: 60, uncommon: 30, rare: 18 };
let HABODDS = null;
// which line-up was live at a find's time: META.habitat_history keeps the old ones (until = when it ended); null = today's
function lineupAt(time) {
  const H = META.habitat_history || [], t = time ? String(time) : "";
  if (!t) return -1;
  for (let i = 0; i < H.length; i++) if (t < H[i].until) return i;
  return -1;
}
function habOdds(h, time) {                              // species -> chance per critter found in habitat h (at that time; default: today)
  if (!HABODDS) HABODDS = {};
  const i = lineupAt(time), key = h + "|" + i;
  if (HABODDS[key]) return HABODDS[key];
  const old = i >= 0 ? META.habitat_history[i] : null, rar = s => old ? old.rarity[s] : SPECIES[s].rarity;
  const mem = old ? (old.habitats[h] || []).filter(s => SPECIES[s]) : ORDER.filter(s => (SPECIES[s].habitats || []).includes(h));
  const leg = mem.filter(s => rar(s) === "legendary"), norm = mem.filter(s => rar(s) !== "legendary");
  const pl = leg.length ? (h === "starfall_peak" ? 3 : 2) / 256 : 0;          // legendary roll first
  const tot = norm.reduce((a, s) => a + RW[rar(s)], 0), out = {};
  norm.forEach(s => out[s] = (1 - pl) * RW[rar(s)] / tot);
  const whale = h === "starfall_peak" && leg.includes("star_whale");
  leg.forEach(s => out[s] = (whale ? pl / 2 : pl) / leg.length + (whale && s === "star_whale" ? pl / 2 : 0));
  return HABODDS[key] = out;
}
function oddsList(s) {
  return (SPECIES[s].habitats || []).filter(h => META.habitats[h]).map(h => [h, habOdds(h)[s] || 0]).filter(([, q]) => q).sort((a, b) => b[1] - a[1]);
}
function oddsBlock(s) {
  const now = DATA.habitat, l = oddsList(s);
  if (!l.length) return "";
  return `<div class="pop-odds"><small>🎲 ${esc(L("chance per critter found", "Chance pro gefundenem Critter"))}</small><ul>${l.map(([h, q]) =>
    `<li class="${h === now ? "now" : ""}"><span>${META.habitats[h].icon} ${esc(nm(META.habitats[h]))}${h === now ? ` <em>${esc(L("now", "jetzt"))}</em>` : ""}</span><b>${t("oneIn", oneIn(1 / q))}</b></li>`).join("")}</ul></div>`;
}
function foundBy(s) { return new Set(DATA.players.flatMap(p => p.list.filter(c => c.species === s).map(c => c.finder))).size; }
function openUnknownPop(btn, s) {
  const sp = SPECIES[s], n = foundBy(s), known = n > 0;
  const el = document.createElement("div");
  el.className = "pop unknown";
  el.innerHTML = `<div class="pop-big"><div class="pop-stage">${sprite(s, "normal", { scale: 6, unknown: true })}</div>
      <div class="pop-name"><b>${known ? esc(nm(sp.name)) : t("unknown")}</b><small class="pop-kind">${esc(L("not found yet", "noch nicht gefunden"))}</small></div>
      <div class="pop-meta">${rarityLabel(sp.rarity)}</div></div>
    <div class="pop-side"><div class="pop-h"><small>${known ? esc(L(`found by ${n} player${n > 1 ? "s" : ""} in the channel`, `von ${n} Spieler${n > 1 ? "n" : ""} im Kanal gefunden`)) : esc(L("nobody in the channel has found it yet", "noch niemand im Kanal hat ihn gefunden"))}</small>
      <button class="pop-x" aria-label="close">✕</button></div>
      ${oddsBlock(s)}
      <p class="pop-hint">${esc(L("Habitats change every 45 minutes. Bait and the Keen Nose skill make rare critters more likely.", "Lebensräume wechseln alle 45 Minuten. Lockfutter und der Skill Spürnase machen seltene Critter wahrscheinlicher."))}</p></div>`;
  POP = { el, btn };
  btn.classList.add("open");
  placePop();
  el.onclick = e => e.stopPropagation();
  el.querySelector(".pop-x").onclick = closePop;
}

// 🌦️ weather: 20 minutes in which one element gets extra weight (the bot's WEATHER_WEIGHT and Weathers: change both together)
let WEATHER = { rain: ["🌧️", "water", "Rain", "Regen"], snow: ["🌨️", "ice", "Snow", "Schnee"], thunder: ["⛈️", "storm", "Thunderstorm", "Gewitter"] }, WEATHER_WEIGHT = 4;   // replaced by META.weathers (read from the game code)
function weatherNow() {
  const w = DATA && DATA.weather;
  return w && WEATHER[w.kind] && new Date(w.until) > new Date() ? w : null;
}
function elOdds(h, fresh, wx) {                             // element chances per critter (RollElement, no bonuses)
  const v = META.habitats[h] || {}, boost = v.boost, sf = h === "starfall_peak";
  const none = fresh ? 55 : 70, rare = sf ? 15 : 5, out = { "": none / 100 };
  const add = (pool, P) => { const w = pool.map(e => (e === boost ? (sf ? 6 : 4) : 1) + (WEATHER[wx] && WEATHER[wx][1] === e ? WEATHER_WEIGHT : 0)), W = w.reduce((a, b) => a + b, 0); pool.forEach((e, i) => out[e] = P * w[i] / W); };
  add(["fire", "water", "nature", "flower", "ice", "storm", "crystal"], (100 - none - rare) / 100);
  add(sf ? ["cosmic", "light", "shadow"] : ["light", "shadow"], rare / 100);
  return out;
}

function showHabitats() {
  const all = DATA.players.flatMap(p => p.list), found = new Set(all.map(c => c.species)), now = DATA.habitat;
  const byHab = countBy(all, c => c.habitat);
  const hids = Object.keys(META.habitats), normal = hids.filter(h => !META.habitats[h].rare).length;
  const pct1 = x => (x * 100).toLocaleString(LANG, { maximumFractionDigits: x < 0.1 ? 1 : 0 }) + "%";
  const cards = hids.map(h => {
    const o = habOdds(h), list = Object.keys(o).sort((a, b) => o[b] - o[a] || nm(SPECIES[a].name).localeCompare(nm(SPECIES[b].name)));
    if (!list.length) return "";
    const v = META.habitats[h], e = elOdds(h), sf = h === "starfall_peak";
    const here = all.filter(c => c.habitat === h), seen = new Set(here.map(c => c.species));
    const els = Object.entries(e).sort((a, b) => b[1] - a[1]).map(([k, q]) => `<span class="elc${k && k === v.boost ? " boost" : ""}" title="${k ? esc(nm(META.elements[k])) : t("normal")}">${k ? META.elements[k].icon : "⚪"} ${pct1(q)}</span>`).join("");
    const facts = [
      v.boost ? `${META.elements[v.boost].icon} ${esc(L(nm(META.elements[v.boost]) + " critters more often", nm(META.elements[v.boost]) + "-Critter häufiger"))}` : "",
      (v.weather || []).length ? `🌦️ ${esc(L("Weather here:", "Wetter hier:"))} ${v.weather.filter(w => WEATHER[w]).map(w => `<span title="${esc(L(WEATHER[w][2], WEATHER[w][3]) + " → " + nm(META.elements[WEATHER[w][1]]))}">${WEATHER[w][0]}${META.elements[WEATHER[w][1]].icon}</span>`).join(" ")}` : "",
      v.stardust_mult > 1 ? `✨ ${esc(L("Stardust ×" + v.stardust_mult, "Sternenstaub ×" + v.stardust_mult))}` : "",
      sf ? `🌠 ${esc(L("rare: about 1 in 13 changes (~ every 10 h), every critter lives here, cosmic only here, the Star Whale most often", "selten: etwa jeder 13. Wechsel (~ alle 10 Std.), hier lebt jeder Critter, Kosmisch nur hier, der Sternenwal am häufigsten"))}`
         : `🔁 ${esc(L(`comes up about 1 in ${Math.round(normal * 13 / 12)} changes`, `kommt etwa bei jedem ${Math.round(normal * 13 / 12)}. Wechsel`))}`,
    ].filter(Boolean).map(f => `<li>${f}</li>`).join("");
    return `<div class="board hab${sf ? " wide" : ""}${h === now ? " now" : ""}" id="hab-${h}"><h3>${v.icon} ${esc(nm(v))}${h === now ? ` <em class="nowtag">${esc(L("now", "jetzt"))}</em>` : ""}</h3>
      <ul class="habfacts">${facts}${h === now && visitorNow() ? `<li>👣 <b>${esc(L("Visiting: ", "Zu Besuch: ") + nm(SPECIES[visitorNow().species].name))}</b> ${esc(L(`from ${META.habitats[visitorNow().from] ? nm(META.habitats[visitorNow().from]) : "?"}: a legendary find is it or the local one, 50/50`, `aus ${META.habitats[visitorNow().from] ? nm(META.habitats[visitorNow().from]) : "?"}: ein legendärer Fund ist er oder der heimische, 50/50`))}</li>` : ""}${h === now && swarmNow() ? `<li>🌀 <b>${esc(L("Critter Swarm: ", "Critter-Schwarm: ") + nm(SPECIES[swarmNow().species].name))}</b> ${esc(L("until", "bis"))} ${new Date(swarmNow().until).toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" })}</li>` : ""}</ul>
      <div class="habnums"><div><b>${fmt(here.length)}</b><small>${L("finds here", "Funde hier")}</small></div><div><b>${seen.size}/${list.length}</b><small>${L("species seen here", "Arten hier gesehen")}</small></div><div><b>${pct(here.length, all.length || 1)}</b><small>${L("of all finds", "aller Funde")}</small></div></div>
      <h4>🌈 ${L("Element per critter", "Element pro Critter")}</h4><div class="els">${els}</div>
      <h4>🎲 ${L("Chance per critter found", "Chance pro gefundenem Critter")}</h4>
      <table class="tbl odds"><tbody>${list.map(s => `<tr${seen.has(s) ? "" : ' class="unseen"'}><td>${sprite(s, "normal", { scale: 1, unknown: !found.has(s) })}</td><td>${found.has(s) ? esc(nm(SPECIES[s].name)) : t("unknown")}</td><td><small>${rarityLabel(SPECIES[s].rarity)}</small></td><td class="r"><b>${t("oneIn", oneIn(1 / o[s]))}</b></td></tr>`).join("")}</tbody></table></div>`;
  });
  const order = hids.map((h, i) => [h, cards[i]]).sort((a, b) => (b[0] === now) - (a[0] === now) || (a[0] === "starfall_peak") - (b[0] === "starfall_peak"));
  $("#app").innerHTML = `
    <section class="board howto"><h3>🗺️ ${L("Habitats", "Lebensräume")}</h3><p class="hint">${L(
      `The habitat changes every 45 minutes and decides who can turn up. For every critter found, the game first rolls for a legendary (1 in 128, on Starfall Peak 3 in 256), then picks by rarity: common 60 : uncommon 30 : rare 18, shared by everyone living there. Then the element, then shiny (1 in 256 for every critter alike). Critters nobody in the channel has found yet stay ???; greyed-out rows haven't turned up in that habitat yet.`,
      `Der Lebensraum wechselt alle 45 Minuten und entscheidet, wer auftauchen kann. Für jeden gefundenen Critter würfelt das Spiel zuerst auf einen Legendären (1 zu 128, auf dem Sternenfall-Gipfel 3 zu 256), dann nach Seltenheit: gewöhnlich 60 : ungewöhnlich 30 : selten 18, geteilt unter allen, die dort leben. Dann das Element, dann Shiny (1 zu 256, für jeden Critter gleich). Critter, die im Kanal noch niemand gefunden hat, bleiben ???; ausgegraute Zeilen sind in diesem Lebensraum noch nicht aufgetaucht.`)}</p>
      <ul class="mods">
        <li>🪤 ${L("Bait (shop): rare critters twice as likely for a few explores", "Lockfutter (Shop): seltene Critter für ein paar Erkundungen doppelt so wahrscheinlich")}</li>
        <li>👃 ${L("Keen Nose (skill): rare critters +5% per level", "Spürnase (Skill): seltene Critter +5% pro Stufe")}</li>
        <li>🔮 ${L("Will-o'-Wisp as buddy: legendaries 1 in 100 instead of 1 in 128", "Irrlicht als Buddy: Legendäre 1 zu 100 statt 1 zu 128")}</li>
        <li>🌱 ${L("First explore after a habitat change: more critters with an element (45% instead of 30%)", "Erste Erkundung nach einem Wechsel: mehr Critter mit Element (45% statt 30%)")}</li>
        <li>😴 ${L("First explore of a stream finds 2 critters", "Erste Erkundung eines Streams findet 2 Critter")}</li>
        <li>👣 ${L("Wandering legendary (about 1 in 6 habitat changes): a legendary from another habitat visits for that habitat. A legendary find is then the visitor or the local one (50/50), with the local element chances. The chance of a legendary stays the same.", "Wandernder Legendärer (etwa bei 1 von 6 Wechseln): ein Legendärer aus einem anderen Lebensraum ist für dieses Habitat zu Besuch. Ein legendärer Fund ist dann der Besucher oder der heimische (50/50), mit den Element-Chancen von hier. Die Chance auf einen Legendären bleibt gleich.")}</li>
        <li>🌀 ${L("Critter Swarm (now and then, and on raids): a bonus critter of one species, 50% per explore for 15 minutes. Nobody's odds go down.", "Critter-Schwarm (ab und zu und bei Raids): ein Bonus-Critter einer Art, 50 % pro Erkundung für 15 Minuten. Niemandes Chancen sinken.")}</li>
      </ul></section>
    <div class="habgrid">${order.map(x => x[1]).join("")}</div>`;
}

// full-screen view: as big as the window allows, still pixel-sharp
// ---------- ⬇ animated GIF of one critter (its colour, shiny, hat), made in the browser ----------
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
async function downloadGif(s, c) {
  const img = await loadImg(`sprites/${s}.png?r=${META.sprite_rows.length}`);
  const fs = img.width / 8, row = rowOf(c);
  let hat = null;
  if (c.xmas) try { hat = await loadImg(`sprites/hats/${s}.png`); } catch (e) { hat = null; }
  const k = Math.max(2, Math.round(256 / fs));                              // about 256 px wide
  const hw = hat ? hat.width / 8 : 0, hh = hat ? hat.height / 4 : 0, hr = hat ? Math.max(0, HAT_COLORS.indexOf(c.xmas === true ? "red" : c.xmas)) : 0;
  const top = hat ? Math.round((hh * fs / hw - fs) * k) : 0, W = fs * k, H = fs * k + top;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d", { willReadFrequently: true }); ctx.imageSmoothingEnabled = false;
  const frames = [];
  for (let f = 0; f < 8; f++) {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img, f * fs, row * fs, fs, fs, 0, top, W, fs * k);
    if (hat) ctx.drawImage(hat, f * hw, hr * hh, hw, hh, 0, 0, W, Math.round(hh * fs / hw * k));
    frames.push(ctx.getImageData(0, 0, W, H).data);
  }
  saveGif(gifEncode(frames, W, H, 22), c);
}
function saveGif(bytes, c, ext = "gif") {
  const blob = bytes instanceof Blob ? bytes : new Blob([bytes], { type: "image/" + ext });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = [c.nick, critterName(c).replace(/[^\p{L}\p{N} ]+/gu, " ")].filter(Boolean).join(" ").trim().replace(/\s+/g, "_") + "." + ext;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
// GIF with the website's effects drawn in: element glow + particles, shiny twinkles, hat, and the special looks.
// Glow and ghost need soft edges, so this one has the site's dark background.
async function downloadGifFx(s, c, apng = false, still = false) {        // still: only the first frame, returned as a canvas (critter cards)
  const img = await loadImg(`sprites/${s}.png?r=${META.sprite_rows.length}`);
  const variant = variantOf(c), fs = img.width / 8, row = rowOf(c);
  let hat = null;
  if (c.xmas) try { hat = await loadImg(`sprites/hats/${s}.png`); } catch (e) { hat = null; }
  const mods = looksOf(c), glowCol = META.element_glow[variant] || "";      // like the site: only element critters glow
  const k = Math.max(2, Math.round(192 / fs)), S = fs * k, px = k * fs / 32;  // px = one "site pixel" at this size
  const size = mods.includes("tiny") ? .55 : mods.includes("giant") ? 1.45 : 1, BG = "#1b1730";
  // the particles are the website's own: a hidden copy of the critter is put on the page, its CSS animations are paused
  // and stepped frame by frame, and every particle is drawn from what the browser computes (position, turn, colour, shape)
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;left:-10000px;top:0;pointer-events:none";
  probe.innerHTML = sprite(s, variant, { scale: px, shiny: c.shiny, mod: mods.filter(m => m === "holo" || m === "glitch").join(",") });
  document.body.appendChild(probe);
  const pspr = probe.querySelector(".spr"), parts = [...pspr.querySelectorAll(".pt, .tw, .hs, .gp")];
  const anims = pspr.getAnimations({ subtree: true });
  anims.forEach(a => a.pause());
  // loop length: long enough that every particle animation ends where it started
  const durs = [...new Set(anims.filter(a => a.effect && a.effect.target !== pspr && !(a.effect.target.classList || { contains: () => 0 }).contains("gs"))
    .map(a => Math.round(+a.effect.getTiming().duration || 0)).filter(d => d > 0))];
  let L = 3520;
  if (durs.length) {
    const mx = Math.max(...durs);
    L = mx * 2;
    for (let m = 1; m <= 6; m++) { const c2 = mx * m; if (c2 >= 2800 && durs.every(d => { const q = c2 / d; return Math.abs(q - Math.round(q)) < .03; })) { L = c2; break; } }
    if (L > 9000) L = mx * Math.max(1, Math.round(3500 / mx));
  }
  const N = Math.max(16, Math.round(L / 90)), delay = L / N / 10;              // ~11 frames a second
  const hw = hat ? hat.width / 8 : 0, hh = hat ? hat.height / 4 : 0, hr = hat ? Math.max(0, HAT_COLORS.indexOf(c.xmas === true ? "red" : c.xmas)) : 0;
  const hatH = hat ? Math.round(hh * fs / hw * k) : 0, top = hat ? hatH - S : 0;
  const W = Math.round(S * Math.max(1.55, size * 1.3)), H = Math.round(Math.max(S * 1.6, (S + top) * size + S * .5));   // room for giant + hat + glow
  const mk = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d", { willReadFrequently: true }); x.imageSmoothingEnabled = false; return [cv, x]; };
  const [cv, ctx] = mk(W, H), [sc, sx] = mk(S, S + top), [tc, tx] = mk(S, S + top);
  const [lc, lx] = mk(W, H), [lc2, lx2] = mk(W, H);
  const rnd = n => (Math.sin(n * 12.9898) * 43758.5453) % 1;
  const star = (x, y, r, col, a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, rr = i % 2 ? r * .28 : r; ctx.lineTo(x + Math.sin(ang) * rr, y - Math.cos(ang) * rr); } ctx.fill(); ctx.restore(); };
  const frames = [];
  for (let f = 0; f < N; f++) {
    const t = f / N, T = t * L, wf = Math.floor(T / 220) % 8, g32 = Math.floor(t * 32);
    // 1) the critter (+ hat) on its own canvas, with the colour looks applied
    sx.clearRect(0, 0, S, S + top);
    sx.drawImage(img, wf * fs, row * fs, fs, fs, 0, top, S, S);
    if (hat) sx.drawImage(hat, wf * hw, hr * hh, hw, hh, 0, 0, S, hatH);
    if (mods.includes("holo")) {                                               // rainbow foil sweeping one way
      tx.clearRect(0, 0, S, S + top);
      const vx = S * 1.2 * .906, vy = S * 1.2 * .423, sx0 = -vx * (1 - t), sy0 = -vy * (1 - t);   // one rainbow period moves by exactly one period per loop
      const g = tx.createLinearGradient(sx0, sy0, sx0 + 3 * vx, sy0 + 3 * vy), RB = ["#ff5e7e", "#ffd05e", "#6eff9a", "#5ec8ff", "#c27eff"];
      for (let rep = 0; rep < 3; rep++) RB.forEach((col, i) => g.addColorStop((rep + i / 5) / 3, col));
      g.addColorStop(1, RB[0]);
      tx.globalCompositeOperation = "source-over"; tx.fillStyle = g; tx.fillRect(0, 0, S, S + top);
      tx.globalCompositeOperation = "destination-in"; tx.drawImage(sc, 0, 0);
      sx.save(); sx.globalCompositeOperation = "color"; sx.globalAlpha = .85; sx.drawImage(tc, 0, 0); sx.restore();
    }
    if (mods.includes("retro") || mods.includes("ghost")) {                    // per-pixel colour change
      const d = sx.getImageData(0, 0, S, S + top), a = d.data;
      const R = [8, 31, 52, 95, 136, 224], G = [24, 63, 104, 154, 192, 248], B = [32, 48, 86, 98, 112, 208];
      for (let i = 0; i < a.length; i += 4) {
        if (!a[i + 3]) continue;
        if (mods.includes("retro")) {
          const l = Math.min(1, Math.max(0, (.3 * a[i] + .59 * a[i + 1] + .11 * a[i + 2]) / 255 * 1.35 - .08)), q = Math.min(5, Math.floor(l * 6));
          a[i] = R[q]; a[i + 1] = G[q]; a[i + 2] = B[q];
        }
        if (mods.includes("ghost")) {
          const gr = .3 * a[i] + .59 * a[i + 1] + .11 * a[i + 2];
          for (let j = 0; j < 3; j++) a[i + j] = Math.min(255, (gr + (a[i + j] - gr) * .4) * 1.25 + (j === 2 ? 18 : 0));
        }
      }
      sx.putImageData(d, 0, 0);
    }
    // 2) the scene
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    if (apng) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); }
    const dw = S * size, dh = (S + top) * size, ground = H - S * .14;
    let x0 = (W - dw) / 2, y0 = ground - dh;
    if (mods.includes("ghost")) y0 -= Math.sin(t * Math.PI * 2) * 3 * px * size;
    if (mods.includes("glitch") && [9, 10, 22].includes(g32)) x0 += (g32 === 22 ? -1 : 1) * px * size;
    const alpha = mods.includes("ghost") ? .55 - .2 * (Math.sin(t * Math.PI * 2) + 1) / 2 : 1;
    // glitched: red / cyan split behind the critter
    if (mods.includes("glitch")) {
      const flick = [5, 6, 17, 27].includes(g32) ? 0 : [12, 13].includes(g32) ? 2 : [20].includes(g32) ? -1 : 1;
      if (flick) for (const [dx, col] of [[flick, "rgba(5,217,232,.95)"], [-flick, "rgba(255,42,109,.95)"], [-flick + Math.sign(flick), "rgba(255,42,109,.6)"]]) {
        tx.clearRect(0, 0, S, S + top); tx.globalCompositeOperation = "source-over"; tx.drawImage(sc, 0, 0);
        tx.globalCompositeOperation = "source-in"; tx.fillStyle = col; tx.fillRect(0, 0, S, S + top);
        ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(tc, x0 + dx * px * size, y0, dw, dh); ctx.restore();
      }
    }
    // critter + particles on their own layer, then the glow is applied to that whole layer, like CSS does:
    // elements: drop-shadow(1px) then drop-shadow(2.5px) (the second also glows around the first) · ghost: drop-shadow(2px)
    lx.globalAlpha = 1; lx.globalCompositeOperation = "source-over"; lx.filter = "none"; lx.shadowColor = "transparent";
    lx.clearRect(0, 0, W, H);
    lx.drawImage(sc, x0, y0, dw, dh);
    if (mods.includes("glitch") && [9, 10, 22, 23].includes(g32)) {                   // a slice jumps sideways
      const sy = (g32 < 20 ? .25 : .6) * (S + top), sh = .16 * (S + top), dx = (g32 < 20 ? -3 : 4) * px * size;
      lx.drawImage(sc, 0, sy, S, sh, x0 + dx, y0 + sy * size, dw, sh * size);
    }
    anims.forEach(a => { a.currentTime = T; });                                       // particles: the site's own animation now
    const bx = x0, by = y0 + top * size;
    for (const el of parts) drawCssBox(lx, el, bx, by, size);
    if (c.shiny) drawCssEmoji(lx, pspr, bx, by, size, px);
    let layer = lc;
    const stages = [...(glowCol ? [[glowCol, 1], [glowCol, 2.5]] : []), ...(mods.includes("ghost") ? [["rgba(190,220,255,.8)", 2]] : [])];
    for (const [col, b] of stages) {
      const [dc, dx2] = layer === lc ? [lc2, lx2] : [lc, lx];
      dx2.globalAlpha = 1; dx2.filter = "none"; dx2.globalCompositeOperation = "source-over";
      dx2.clearRect(0, 0, W, H); dx2.shadowColor = col; dx2.shadowBlur = 2 * b * px * size; dx2.drawImage(layer, 0, 0); dx2.shadowColor = "transparent";   // CSS drop-shadow blur = standard deviation; canvas shadowBlur = 2 × that
      layer = dc;
    }
    ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(layer, 0, 0); ctx.restore();
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.filter = "none";
    if (still) { probe.remove(); return cv; }
    frames.push(ctx.getImageData(0, 0, W, H).data);
  }
  probe.remove();
  if (apng) saveGif(await apngEncode(frames, W, H, delay), c, "png");
  else saveGif(gifEncode(frames, W, H, Math.round(delay), BG), c);
}
// animated PNG: full colours and soft see-through edges (glow!), plays in browsers and Discord
// draw one absolutely placed CSS particle the way the browser shows it right now
function cssLen(v, ref) { v = String(v || "0").trim().split(/\s+/)[0]; return v.endsWith("%") ? parseFloat(v) / 100 * ref : parseFloat(v) || 0; }
function drawCssBox(ctx, el, bx, by, size) {
  const cs = getComputedStyle(el);
  if (cs.display === "none" || +cs.opacity <= 0.003) return;
  const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
  const m = (cs.transform.match(/matrix\(([^)]+)\)/) || [, "1,0,0,1,0,0"])[1].split(",").map(Number);
  const [ox, oy] = cs.transformOrigin.split(" ").map(parseFloat);
  ctx.save();
  ctx.translate(bx, by); ctx.scale(size, size);
  ctx.translate(el.offsetLeft + ox, el.offsetTop + oy); ctx.transform(m[0], m[1], m[2], m[3], m[4], m[5]); ctx.translate(-ox, -oy);
  ctx.globalAlpha = +cs.opacity;
  ctx.globalCompositeOperation = cs.mixBlendMode === "screen" ? "screen" : "source-over";
  ctx.filter = cs.filter && cs.filter !== "none" ? cs.filter : "none";
  ctx.beginPath();
  const poly = cs.clipPath.match(/polygon\(([^)]+)\)/);
  if (poly) poly[1].split(",").forEach((pt, i) => { const [a, b] = pt.trim().split(/\s+/); const X = cssLen(a, w), Y = cssLen(b, h); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
  else {
    const rad = k => { const v = cs[k].split(" "); return { x: cssLen(v[0], w), y: cssLen(v[1] || v[0], h) }; };
    ctx.roundRect(0, 0, w, h, [rad("borderTopLeftRadius"), rad("borderTopRightRadius"), rad("borderBottomRightRadius"), rad("borderBottomLeftRadius")]);
  }
  ctx.closePath();
  const sh = cs.boxShadow !== "none" ? cs.boxShadow.match(/(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/) : null;
  if (sh) { ctx.shadowColor = sh[1]; ctx.shadowOffsetX = +sh[2]; ctx.shadowOffsetY = +sh[3]; ctx.shadowBlur = +sh[4] * size; }
  let fill = null;
  if (cs.backgroundImage.includes("radial-gradient")) {
    const pc = cs.getPropertyValue("--pc").trim() || "#fff", R = Math.hypot(w / 2, h / 2), g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, R);
    g.addColorStop(0, pc); g.addColorStop(.25, pc); g.addColorStop(.72, "rgba(0,0,0,0)"); fill = g;
  } else if (!/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)) fill = cs.backgroundColor;
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  const bw = parseFloat(cs.borderTopWidth) || 0;
  if (bw > 0 && cs.borderTopStyle !== "none") {
    ctx.beginPath(); ctx.roundRect(bw / 2, bw / 2, w - bw, h - bw, Math.min(w, h) / 2 * (cs.borderTopLeftRadius.includes("50%") ? 1 : 0));
    ctx.lineWidth = bw; ctx.strokeStyle = cs.borderTopColor; ctx.stroke();
  }
  ctx.restore();
}
// the ✨ next to a shiny (a CSS ::after with its own twinkle animation)
function drawCssEmoji(ctx, spr, bx, by, size, px) {
  const cs = getComputedStyle(spr, "::after");
  if (!cs.content || cs.content === "none") return;
  const fsz = parseFloat(cs.fontSize), m = (cs.transform.match(/matrix\(([^)]+)\)/) || [, "1,0,0,1,0,0"])[1].split(",").map(Number);
  ctx.save();
  ctx.translate(bx, by); ctx.scale(size, size);
  ctx.translate(spr.offsetWidth + 6 - fsz * .6, -6 + fsz * .55); ctx.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
  ctx.globalAlpha = +cs.opacity; ctx.font = `${fsz}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✨", 0, 0);
  ctx.restore();
}
async function apngEncode(frames, w, h, delayCs) {
  const CRC = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; }
  const crc = (bytes) => { let c = 0xFFFFFFFF; for (let i = 0; i < bytes.length; i++) c = CRC[(c ^ bytes[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const u32 = v => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255], u16 = v => [(v >> 8) & 255, v & 255];
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])];
  const chunk = (type, data) => {
    const td = new Uint8Array(4 + data.length); for (let i = 0; i < 4; i++) td[i] = type.charCodeAt(i); td.set(data, 4);
    parts.push(new Uint8Array(u32(data.length)), td, new Uint8Array(u32(crc(td))));
  };
  const zlib = async raw => new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
  chunk("IHDR", new Uint8Array([...u32(w), ...u32(h), 8, 6, 0, 0, 0]));          // 8-bit RGBA
  chunk("acTL", new Uint8Array([...u32(frames.length), ...u32(0)]));            // loop forever
  let seq = 0;
  for (let f = 0; f < frames.length; f++) {
    const d = frames[f], raw = new Uint8Array(h * (w * 4 + 1));
    for (let y = 0; y < h; y++) {                                              // "Sub" filter per row: smaller files
      const o = y * (w * 4 + 1), src = y * w * 4; raw[o] = 1;
      for (let x = 0; x < w * 4; x++) raw[o + 1 + x] = (d[src + x] - (x >= 4 ? d[src + x - 4] : 0)) & 255;
    }
    chunk("fcTL", new Uint8Array([...u32(seq++), ...u32(w), ...u32(h), ...u32(0), ...u32(0), ...u16(Math.round(delayCs * 10)), ...u16(1000), 1, 0]));
    const z = await zlib(raw);
    if (f === 0) chunk("IDAT", z);
    else { const fd = new Uint8Array(4 + z.length); fd.set(u32(seq++)); fd.set(z, 4); chunk("fdAT", fd); }
  }
  chunk("IEND", new Uint8Array(0));
  return new Blob(parts, { type: "image/png" });
}

// tiny GIF89a encoder: one palette for all frames, index 0 = transparent, loops forever
function gifEncode(frames, w, h, delayCs, solid) {
  if (solid) return gifEncodeQ(frames, w, h, delayCs);
  const pal = [[0, 0, 0]], map = new Map(), idxs = [];
  for (const d of frames) {
    const ix = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      if (d[i * 4 + 3] < 128) continue;
      let key = (d[i * 4] << 16) | (d[i * 4 + 1] << 8) | d[i * 4 + 2];
      let v = map.get(key);
      if (v === undefined) {
        if (pal.length < 256) { v = pal.length; pal.push([d[i * 4], d[i * 4 + 1], d[i * 4 + 2]]); map.set(key, v); }
        else {                                   // more than 255 colours: use the closest one
          let best = 1, bd = 1e9;
          for (let j = 1; j < pal.length; j++) { const q = pal[j], dd = (q[0] - d[i * 4]) ** 2 + (q[1] - d[i * 4 + 1]) ** 2 + (q[2] - d[i * 4 + 2]) ** 2; if (dd < bd) { bd = dd; best = j; } }
          v = best; map.set(key, v);
        }
      }
      ix[i] = v;
    }
    idxs.push(ix);
  }
  let bits = 2; while ((1 << bits) < pal.length) bits++;
  const out = [], b = x => out.push(x & 255), w16 = x => { b(x); b(x >> 8); };
  "GIF89a".split("").forEach(ch => b(ch.charCodeAt(0)));
  w16(w); w16(h); b(0x80 | ((bits - 1) << 4) | (bits - 1)); b(0); b(0);
  for (let i = 0; i < (1 << bits); i++) { const q = pal[i] || [0, 0, 0]; b(q[0]); b(q[1]); b(q[2]); }
  [0x21, 0xFF, 0x0B, ..."NETSCAPE2.0".split("").map(ch => ch.charCodeAt(0)), 3, 1, 0, 0, 0].forEach(b);
  for (const ix of idxs) {
    b(0x21); b(0xF9); b(4); b(0x09); w16(delayCs); b(0); b(0);          // restore to background, transparent index 0
    b(0x2C); w16(0); w16(0); w16(w); w16(h); b(0);
    b(bits);
    const data = gifLzw(bits, ix);
    for (let i = 0; i < data.length; i += 255) { const n = Math.min(255, data.length - i); b(n); for (let j = 0; j < n; j++) b(data[i + j]); }
    b(0);
  }
  b(0x3B);
  return new Uint8Array(out);
}
// many colours (glow, gradients): 256 most used colours (5 bits per channel), the rest mapped to the nearest one; no transparency
function gifEncodeQ(frames, w, h, delayCs) {
  const hist = new Map();
  for (const d of frames) for (let i = 0; i < d.length; i += 4) { const key = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3); hist.set(key, (hist.get(key) || 0) + 1); }
  const top = [...hist.entries()].sort((a, b) => b[1] - a[1]).slice(0, 256).map(([key]) => key);
  const pal = top.map(key => [((key >> 10) & 31) * 8 + 4, ((key >> 5) & 31) * 8 + 4, (key & 31) * 8 + 4]);
  const near = new Map(); top.forEach((key, i) => near.set(key, i));
  const idxs = frames.map(d => {
    const ix = new Uint8Array(w * h);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      const key = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3);
      let v = near.get(key);
      if (v === undefined) {
        const r = ((key >> 10) & 31) * 8 + 4, g = ((key >> 5) & 31) * 8 + 4, b = (key & 31) * 8 + 4; let bd = 1e9;
        for (let j = 0; j < pal.length; j++) { const q = pal[j], dd = (q[0] - r) ** 2 + (q[1] - g) ** 2 + (q[2] - b) ** 2; if (dd < bd) { bd = dd; v = j; } }
        near.set(key, v);
      }
      ix[p] = v;
    }
    return ix;
  });
  let bits = 2; while ((1 << bits) < pal.length) bits++;
  const out = [], b = x => out.push(x & 255), w16 = x => { b(x); b(x >> 8); };
  "GIF89a".split("").forEach(ch => b(ch.charCodeAt(0)));
  w16(w); w16(h); b(0x80 | ((bits - 1) << 4) | (bits - 1)); b(0); b(0);
  for (let i = 0; i < (1 << bits); i++) { const q = pal[i] || [0, 0, 0]; b(q[0]); b(q[1]); b(q[2]); }
  [0x21, 0xFF, 0x0B, ..."NETSCAPE2.0".split("").map(ch => ch.charCodeAt(0)), 3, 1, 0, 0, 0].forEach(b);
  for (const ix of idxs) {
    b(0x21); b(0xF9); b(4); b(0x04); w16(delayCs); b(0); b(0);          // no transparency, keep frame
    b(0x2C); w16(0); w16(0); w16(w); w16(h); b(0);
    b(bits);
    const data = gifLzw(bits, ix);
    for (let i = 0; i < data.length; i += 255) { const n = Math.min(255, data.length - i); b(n); for (let j = 0; j < n; j++) b(data[i + j]); }
    b(0);
  }
  b(0x3B);
  return new Uint8Array(out);
}
function gifLzw(minCode, ix) {
  const clear = 1 << minCode, eoi = clear + 1, out = [];
  let size = minCode + 1, next = eoi + 1, acc = 0, nb = 0, clearFlag = false, dict = new Map();
  const emit = code => {
    acc |= code << nb; nb += size;
    while (nb >= 8) { out.push(acc & 255); acc >>>= 8; nb -= 8; }
    if (clearFlag) { size = minCode + 1; clearFlag = false; }
    else if (size < 12 && next > (1 << size) - 1) size++;
  };
  emit(clear);
  let prefix = ix[0];
  for (let i = 1; i < ix.length; i++) {
    const k = ix[i], key = prefix * 256 + k, hit = dict.get(key);
    if (hit !== undefined) { prefix = hit; continue; }
    emit(prefix);
    if (next < 4096) dict.set(key, next++);
    else { dict.clear(); next = eoi + 1; clearFlag = true; emit(clear); }
    prefix = k;
  }
  emit(prefix); emit(eoi);
  if (nb > 0) out.push(acc & 255);
  return out;
}

function zoom(s, c, label) {
  const z = document.createElement("div");
  z.className = "zoom";
  const scale = Math.max(4, Math.floor(Math.min(window.innerWidth * 0.8, window.innerHeight * 0.7) / 32));
  z.innerHTML = `<div class="zoom-in">${sprite(s, variantOf(c), { scale, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}
    <div class="zoom-t"><b>${esc(nm(SPECIES[s].name))}</b> ${esc(label)}</div>
    <div><button class="zoom-dl" data-fx="png">⬇ ${esc(L("Animated PNG with effects", "Animiertes PNG mit Effekten"))}</button> <button class="zoom-dl" data-fx="0">⬇ ${esc(L("GIF", "GIF"))}</button></div><small>${t("clickClose")}</small></div>`;
  const close = () => { z.remove(); document.removeEventListener("keydown", esc2); };
  const esc2 = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
  z.onclick = e => { e.stopPropagation(); if (e.target.closest(".zoom-dl")) return; close(); };
  z.querySelectorAll(".zoom-dl").forEach(btn => btn.onclick = async e => {
    const b = e.currentTarget, txt = b.textContent; b.disabled = true; b.textContent = "⏳ …";
    await new Promise(r => setTimeout(r, 30));
    try { await (b.dataset.fx === "png" ? downloadGifFx(s, c, true) : b.dataset.fx === "1" ? downloadGifFx(s, c) : downloadGif(s, c)); } catch (err) { console.error(err); }
    b.disabled = false; b.textContent = txt;
  });
  document.addEventListener("keydown", esc2, true);
  document.body.appendChild(z);
}
document.addEventListener("keydown", e => { if (e.key === "Escape" && !document.querySelector(".zoom")) closePop(); });
window.addEventListener("resize", placePop);

// ------------------------------------------------------------------ perks page
function showPerks() {
  const P = DATA.perksInfo || DATA.buddyPerks || {}, i = LANG === "de" ? 1 : 0;
  const all = DATA.players.flatMap(p => p.list);
  const SAMPLE = { fire: "fox", light: "chick", ice: "penguin", storm: "cat", water: "otter", nature: "rabbit", flower: "axolotl", cosmic: "owl", crystal: "hedgehog", shadow: "bat" };
  const els = Object.keys(META.elements).filter(e => P[e]).map(e => {
    const sp = SPECIES[SAMPLE[e]] ? SAMPLE[e] : ORDER[0], n = all.filter(c => c.element === e).length;
    return `<div class="perk">${sprite(sp, e, { scale: 2 })}<div><b>${META.elements[e].icon} ${esc(nm(META.elements[e]))}</b>
      <div class="pt-t">${esc(P[e][i])}</div><small>${t("perkOwners", fmt(n))}</small></div></div>`;
  }).join("");
  const legs = ORDER.filter(s => SPECIES[s].rarity === "legendary" && P[s]).map(s => {
    const n = all.filter(c => c.species === s).length;
    return `<div class="perk leg">${sprite(s, "normal", { scale: 2, unknown: n === 0 })}<div><b>👑 ${esc(nm(SPECIES[s].name))}</b>
      <div class="pt-t">${esc(P[s][i])}</div><small>${n ? t("perkOwners", fmt(n)) : t("nobody")}</small></div></div>`;
  }).join("");
  $("#app").innerHTML = `
    <section class="board howto"><h3>🎁 ${t("perks")}</h3><p class="hint">${t("perksNote")}</p><p class="hint"><code>${t("perkCmd")}</code></p></section>
    <h2>🌈 ${t("elPerks")}</h2><div class="perks">${els}</div>
    <h2>👑 ${t("legPerks")}</h2><div class="perks">${legs}</div>`;
}

// ------------------------------------------------------------------ duels page: rules + element wheel
function elementWheel() {
  const ORDER_EL = ["fire", "nature", "water", "storm", "crystal", "ice", "flower", "shadow", "cosmic", "light"].filter(e => META.elements[e]);
  const W = 560, C = W / 2, R = 205, NR = 34;
  const pos = {};
  ORDER_EL.forEach((e, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / ORDER_EL.length; pos[e] = [C + R * Math.cos(a), C + R * Math.sin(a)]; });
  let arrows = "", defs = "";
  ORDER_EL.forEach(e => {
    const col = META.element_glow[e];
    defs += `<marker id="ah-${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker>`;
    (BEATS[e] || []).forEach(v => {
      if (!pos[v]) return;
      const [x1, y1] = pos[e], [x2, y2] = pos[v];
      const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      const sx = x1 + ux * (NR + 4), sy = y1 + uy * (NR + 4), ex = x2 - ux * (NR + 7), ey = y2 - uy * (NR + 7);
      // bend every arrow a little to its right, so A→B and B→A never sit on top of each other
      const mx = (sx + ex) / 2 - uy * d * 0.13, my = (sy + ey) / 2 + ux * d * 0.13;
      arrows += `<path class="arr" data-a="${e}" data-v="${v}" d="M${sx.toFixed(1)},${sy.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}"
        stroke="${col}" marker-end="url(#ah-${e})"/>`;
    });
  });
  const nodes = ORDER_EL.map(e => {
    const [x, y] = pos[e], v = META.elements[e];
    return `<g class="node" data-e="${e}" tabindex="0"><circle cx="${x}" cy="${y}" r="${NR}" fill="#2f2850" stroke="${META.element_glow[e]}" stroke-width="3"/>
      <text x="${x}" y="${y - 2}" text-anchor="middle" font-size="24">${v.icon}</text>
      <text x="${x}" y="${y + 20}" text-anchor="middle" font-size="12" fill="#ece8fb">${esc(nm(v))}</text></g>`;
  }).join("");
  return `<svg class="wheel" viewBox="0 0 ${W} ${W}" role="img" aria-label="${esc(t("wheel"))}"><defs>${defs}</defs>
    <g class="arrows">${arrows}</g>${nodes}</svg>`;
}

function showDuels() {
  const el = e => META.elements[e] ? `${META.elements[e].icon} ${esc(nm(META.elements[e]))}` : "";
  const rows = Object.keys(META.elements).map(e => {
    const weak = Object.keys(BEATS).filter(a => BEATS[a].includes(e));
    return `<tr><td><b>${el(e)}</b></td><td class="good">${(BEATS[e] || []).map(el).join(" · ")}</td><td class="bad">${weak.map(el).join(" · ")}</td></tr>`;
  }).join("");
  const rar = ["common", "uncommon", "rare", "legendary"].map(r => `<li><span>${r === "legendary" ? "👑 " + t("legendary") : t(r)}</span><b>${RARITY_POWER[r]}</b></li>`).join("");
  $("#app").innerHTML = `
    <section class="board howto"><h3>⚔️ ${t("duelsTab")}</h3><p class="hint">${t("duelIntro")}</p></section>
    <h2>🎲 ${t("duelKinds")}</h2>
    <div class="boards">
      <div class="board rec"><h3>🤝 ${t("dFriendly")}</h3><div><code>!duel @name</code><br>${t("dFriendlyT")}</div></div>
      <div class="board rec"><h3>✨ ${t("dDust")}</h3><div><code>!duel @name 50</code><br>${t("dDustT")}</div></div>
      <div class="board rec"><h3>🐾 ${t("dCritter")}</h3><div><code>!duel @name #12 #5</code><br>${t("dCritterT")}</div></div>
    </div>
    <h2>💪 ${t("power")}</h2>
    <div class="board"><p class="hint" style="margin-top:0">${t("powerT")}</p>
      <div class="two"><div><h3>${t("rarity")}</h3><ul class="powlist">${rar}</ul></div>
      <div><h3>${t("starsT")}</h3><ul class="powlist"><li><span>★ (${STAR_AT[0]}×)</span><b>+1</b></li><li><span>★★ (${STAR_AT[1]}×)</span><b>+2</b></li><li><span>★★★ (${STAR_AT[2]}×)</span><b>+3</b></li></ul>
        <p class="hint">${t("starsNote")}</p></div></div>
      <p class="hint">${t("notCount")}</p></div>
    <h2>🌈 ${t("wheel")}</h2>
    <div class="wheelbox"><div>${elementWheel()}<p class="hint" style="text-align:center">${t("wheelNote")}</p></div>
      <div class="board"><table class="tbl eltbl"><thead><tr><th></th><th>💪 ${t("strongVs")}</th><th>💔 ${t("weakVs")}</th></tr></thead><tbody>${rows}</tbody></table>
      <p class="hint">${t("noEl")}</p></div></div>`;
  const svg = $(".wheel");
  svg.querySelectorAll(".node").forEach(n => {
    const on = () => { svg.classList.add("hl"); svg.querySelectorAll(".arr").forEach(a => a.classList.toggle("on", a.dataset.a === n.dataset.e || a.dataset.v === n.dataset.e)); };
    const off = () => svg.classList.remove("hl");
    n.addEventListener("mouseenter", on); n.addEventListener("focus", on); n.addEventListener("click", on);
    n.addEventListener("mouseleave", off); n.addEventListener("blur", off);
  });
}

// ------------------------------------------------------------------ rare moments: lucky streaks with their odds
const P_SHINY = 1 / 256, P_LEG = 1 / 128, P_PLAIN = 0.7;     // same chances as the game
function rareMoments() {
  const out = [];
  const isLeg = c => SPECIES[c.species].rarity === "legendary";
  // how often each critter turns up in each habitat (from everything caught so far)
  const freq = {}, habTotal = {};
  DATA.players.forEach(p => p.list.forEach(c => { freq[c.habitat + "|" + c.species] = (freq[c.habitat + "|" + c.species] || 0) + 1; habTotal[c.habitat] = (habTotal[c.habitat] || 0) + 1; }));
  const pSpecies = c => Math.max(0.01, (freq[c.habitat + "|" + c.species] || 1) / (habTotal[c.habitat] || 1));
  DATA.players.forEach(p => {
    if (p.hidden) return;
    const mine = p.list.filter(c => c.finder === p.name).sort((a, b) => a.num - b.num);
    const add = (odds, text, c, extra) => out.push({ odds, text, c, who: p.name, date: c.date, extra });
    const sh = [], lg = [];
    mine.forEach((c, i) => { if (c.shiny) sh.push(i); if (isLeg(c)) lg.push(i); });
    // shiny + legendary close together (or the same critter)
    let best = null;
    sh.forEach(i => lg.forEach(j => { const d = Math.abs(i - j); if (d <= 30 && (!best || d < best.d)) best = { d, i, j }; }));
    if (best) {
      const w = best.d + 1;
      add(best.d === 0 ? 1 / (P_SHINY * P_LEG) : 1 / (w * w * P_SHINY * P_LEG), best.d === 0 ? t("rmShinyLegSame") : t("rmShinyLeg", best.d), mine[best.j]);
    }
    // two shinies / two legendaries close together
    for (const [list, key, pr] of [[sh, "rmTwoShiny", P_SHINY], [lg, "rmTwoLeg", P_LEG]]) {
      let d = null, at = 0;
      for (let k = 1; k < list.length; k++) if (d === null || list[k] - list[k - 1] < d) { d = list[k] - list[k - 1]; at = list[k]; }
      if (d !== null && d <= 40) add(1 / ((d + 1) * d / 2 * pr * pr), t(key, d), mine[at]);
    }
    // legendary in a double find. Recorded finds say "double" (and since 14 Dec 2026 "dbl:<per mille>", the chance at that moment);
    // older finds are guessed: two finds in the same second that are not the first explore of the day, chance then unknown
    const dblNow = (p.skills.double || 0) * 1.5;
    const firstOfDay = new Set();
    mine.forEach(c => { if (!firstOfDay.has(c.date)) firstOfDay.add(c.date + "|" + c.time); firstOfDay.add(c.date); });
    const byTime = {};
    mine.forEach(c => (byTime[c.time] = byTime[c.time] || []).push(c));
    Object.values(byTime).forEach(g => {
      if (g.length < 2 || !g.some(isLeg)) return;
      const fx = parseFx(g[0].fx);
      const wasDouble = g[0].fx ? fx.list.includes("double") : !firstOfDay.has(g[0].date + "|" + g[0].time);
      if (!wasDouble) return;
      const then = fx.dbl ? +fx.dbl / 10 : 0;
      if (then > 0) add(1 / (then / 100 * P_LEG), t("rmDoubleLeg", then.toLocaleString(LANG)), g.find(isLeg));
      else if (dblNow > 0) add(1 / (dblNow / 100 * P_LEG), t("rmDoubleLegOld", dblNow.toLocaleString(LANG)), g.find(isLeg));
    });
    // fastest shiny
    mine.filter(c => c.shiny && c.tries > 0 && c.tries <= 40).forEach(c => add(1 / (1 - Math.pow(1 - P_SHINY, c.tries)), t("rmFastShiny", c.tries), c));
    // the same critter several times in a row (same habitat)
    let run = 1;
    for (let i = 1; i <= mine.length; i++) {
      const c = mine[i], prev = mine[i - 1];
      if (c && c.species === prev.species && c.habitat === prev.habitat) { run++; continue; }
      if (run >= 3) add(1 / Math.pow(pSpecies(prev), run - 1), t("rmSame", run, nm(SPECIES[prev.species].name)), prev);
      run = 1;
    }
    // one critter found many times in a row without any element (e.g. 8 plain rats)
    const bySp = {};
    mine.forEach(c => (bySp[c.species] = bySp[c.species] || []).push(c));
    Object.values(bySp).forEach(list => {
      let r = 0, bestR = 0, at = null;
      list.forEach(c => { r = c.element ? 0 : r + 1; if (r > bestR) { bestR = r; at = c; } });
      if (bestR >= 6) add(1 / Math.pow(P_PLAIN, bestR), t("rmPlain", bestR, nm(SPECIES[at.species].name)), at);
    });
  });
  return out.filter(x => x.odds >= 20).sort((a, b) => b.odds - a.odds);
}

// how rare this exact critter is: species in its habitat × element × shiny × Christmas hat
// the bot's rarity achievements use the same formula: change both together
function critterOdds(c) {
  if (!IDX) buildIdx();
  const sp = SPECIES[c.species];
  const pSp = habOdds(c.habitat, c.time)[c.species] || (sp.rarity === "legendary" ? 1 / 128 : (IDX.freq[c.habitat + "|" + c.species] || 1) / (IDX.habTot[c.habitat] || 1));
  const pEl = elOdds(c.habitat, false, parseFx(c.fx).weather)[c.element || ""] || (IDX.elTot[c.element] || 1) / IDX.total, pSh = c.shiny ? 1 / 256 : 255 / 256;
  const pHat = !c.xmas ? 1 : (c.xmas === true || c.xmas === "red") ? 63 / 64 / 16 : 1 / 64 / 3;
  // what helped this find (lure, bait, charm, swarm, paint) makes it less of a surprise
  const fx = parseFx(c.fx), has = k => fx.list.includes(k), help = [];
  let sP = pSp, eP = pEl, shP = pSh;
  if (has("swarm")) { sP = 1; help.push("🌀 " + L("swarm bonus: species guaranteed", "Schwarm-Bonus: Art sicher")); }
  else if (has("bait") && sp.rarity === "rare") { sP = Math.min(1, pSp * 2); help.push("🍖 " + L("bait: rare ×2", "Lockfutter: selten ×2")); }
  if (WEATHER[fx.weather] && c.element === WEATHER[fx.weather][1]) help.push(WEATHER[fx.weather][0] + " " + L("weather: element more often", "Wetter: Element öfter"));
  if (fx.lureon && fx.lureon === c.element) { eP = 0.5 + 0.5 * pEl; help.push("🧲 " + L("lure: element ≥50%", "Köder: Element ≥50 %")); }
  if (has("paint")) { eP = (elOdds(c.habitat)[""] || 0.7) * 0.1 / 9; help.push("🎨 " + L("paint splash", "Farbklecks")); }
  if (has("charm") && c.shiny) { shP = 3 / 512; help.push("🍀 " + L("charm: shiny ×1.5", "Glücksbringer: Shiny ×1,5")); }
  // special looks: known odds multiply in; a glitched critter's odds stay a secret
  const lk = looksOf(c), secret = lk.includes("glitch"), pLook = lk.filter(m => m !== "glitch").reduce((a, m) => a * LOOKS[m][1], 1);
  return { pSp: sP, pEl: eP, pSh: shP, pHat, pLook, lk, secret, help, odds: secret ? Infinity : 1 / (sP * eP * shP * pHat * pLook) };
}
function rarestFinds(shiny, n = 10) {
  return DATA.players.filter(p => !p.hidden).flatMap(p => p.list.filter(c => c.finder === p.name && c.shiny === shiny).map(c => ({ c, who: p.name })))
    .map(x => ({ ...x, odds: critterOdds(x.c).odds })).sort((a, b) => b.odds - a.odds).slice(0, n);
}

let RARE_ROWS = [];
// ---------- 🔎 Database: every critter of every player, filterable ----------
const DB = { q: "", sp: "", el: "*", hab: "", kinds: [], sort: "new", shown: 120 };
function dbAll() {
  return DATA.players.filter(p => !p.hidden).flatMap(p => p.list.map(c => ({ c, who: p.name, p })));
}
// everything a critter can be, as [key, label]; callers only show what exists, so nothing secret gets revealed before someone finds it
function critterKinds() {
  return [["shiny", "✨ Shiny"], ["legendary", "👑 " + L("Legendary", "Legendär")], ["xmas", "🎅 " + L("Christmas hat", "Weihnachtsmütze")],
    ...HAT_COLORS.slice(1).map(h => ["hat:" + h, "🎅 " + L({ blue: "blue hat", pink: "pink hat", cyan: "cyan hat" }[h], { blue: "blaue Mütze", pink: "rosa Mütze", cyan: "türkise Mütze" }[h])]),
    ...Object.keys(LOOKS).map(m => ["look:" + m, LOOKS[m][0] + " " + L({ tiny: "Tiny", giant: "Giant", retro: "Retro", holo: "Holo", ghost: "Ghost", glitch: "Glitched" }[m], { tiny: "Winzig", giant: "Riesig", retro: "Retro", holo: "Holo", ghost: "Geist", glitch: "Glitched" }[m])]),
    ["nick", "🏷️ " + L("has a nickname", "hat einen Spitznamen")]];
}
// two things one critter can never be at once: it wears one hat and has one size
function kindsClash(a, b) {
  const size = k => k === "look:tiny" || k === "look:giant";
  return a !== b && ((a.startsWith("hat:") && b.startsWith("hat:")) || (size(a) && size(b)));
}
const isLegSp = s => !!SPECIES[s] && SPECIES[s].rarity === "legendary";
const kindImpossible = (k, on, sp) => on.some(x => kindsClash(k, x)) || (k === "legendary" && !!sp && !isLegSp(sp));
function setChip(b, on, off, why) {
  b.classList.toggle("on", on); b.classList.toggle("off", !on && off); b.disabled = !on && off;
  b.title = !on && off ? why : "";
}
function legSpeciesOnly(sel, kinds) {                        // "Legendary" is on: only legendary species can be picked
  [...sel.options].forEach(o => { o.disabled = !!o.value && kinds.includes("legendary") && !isLegSp(o.value); });
}
function dbChips() {
  $("#app").querySelectorAll(".db-k .chip").forEach(x => { const k = x.dataset.k;
    setChip(x, k ? DB.kinds.includes(k) : !DB.kinds.length, !!k && kindImpossible(k, DB.kinds, DB.sp), L("Can't be combined with your selection", "Geht nicht zusammen mit deiner Auswahl")); });
  legSpeciesOnly($("#db-sp"), DB.kinds);
}
function showDb() {
  const all = dbAll(), has = f => all.some(x => f(x.c));
  const spSeen = ORDER.filter(sp => all.some(x => x.c.species === sp)).sort((a, b) => nm(SPECIES[a].name).localeCompare(nm(SPECIES[b].name), LANG));
  const habSeen = Object.keys(META.habitats).filter(h => all.some(x => x.c.habitat === h));
  // kinds: only what exists somewhere, so nothing secret gets revealed before someone finds it
  const kinds = [["", L("Everything", "Alles")], ...critterKinds()].filter(([k]) => !k || has(c => dbMatchKind(c, k)));
  const opt = (v, l, cur) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(l)}</option>`;
  $("#app").innerHTML = `<section class="board db">
    <h2>🔎 ${L("Database", "Datenbank")}</h2>
    <p class="hint">${esc(L(`Every critter anyone has ever found (${all.length.toLocaleString(LANG)}). Check if something specific exists already!`, `Jeder Critter, den je jemand gefunden hat (${all.length.toLocaleString(LANG)}). Schau nach, ob es etwas Bestimmtes schon gibt!`))}</p>
    <div class="db-f">
      <input id="db-q" type="search" placeholder="${esc(L("Name, nickname or player…", "Name, Spitzname oder Spieler…"))}" value="${esc(DB.q)}">
      <select id="db-sp">${opt("", L("All species", "Alle Arten"), DB.sp)}${spSeen.map(sp => opt(sp, nm(SPECIES[sp].name), DB.sp)).join("")}</select>
      <select id="db-el">${opt("*", L("All elements", "Alle Elemente"), DB.el)}${opt("", L("No element", "Kein Element"), DB.el)}${Object.entries(META.elements).filter(([e]) => has(c => c.element === e)).map(([e, v]) => opt(e, v.icon + " " + nm(v), DB.el)).join("")}</select>
      <select id="db-hab">${opt("", L("All habitats", "Alle Lebensräume"), DB.hab)}${habSeen.map(h => opt(h, META.habitats[h].icon + " " + nm(META.habitats[h]), DB.hab)).join("")}</select>
      <select id="db-sort">${opt("new", L("Newest first", "Neueste zuerst"), DB.sort)}${opt("old", L("Oldest first", "Älteste zuerst"), DB.sort)}${opt("rare", L("Rarest first", "Seltenste zuerst"), DB.sort)}</select>
    </div>
    <div class="filters db-k">${kinds.map(([k, l]) => `<button class="chip ${(k ? DB.kinds.includes(k) : !DB.kinds.length) ? "on" : ""}" data-k="${esc(k)}">${esc(l)}</button>`).join("")}</div>
    <div class="db-n" id="db-n"></div><div class="list" id="db-list"></div></section>`;
  const upd = () => { DB.shown = 120; dbChips(); dbRender(); };
  $("#db-q").oninput = e => { DB.q = e.target.value; upd(); };
  for (const [id, k] of [["db-sp", "sp"], ["db-el", "el"], ["db-hab", "hab"], ["db-sort", "sort"]]) $("#" + id).onchange = e => { DB[k] = e.target.value; upd(); };
  $("#app").querySelectorAll(".db-k .chip").forEach(b => b.onclick = () => {
    // several chips can be on at once: a critter must match all of them ("Everything" clears them)
    const k = b.dataset.k;
    DB.kinds = !k ? [] : DB.kinds.includes(k) ? DB.kinds.filter(x => x !== k) : [...DB.kinds, k];
    upd(); });
  dbChips(); dbRender();
}
function dbMatchKind(c, k) {
  if (k === "shiny") return c.shiny;
  if (k === "legendary") return SPECIES[c.species] && SPECIES[c.species].rarity === "legendary";
  if (k === "xmas") return !!c.xmas;
  if (k.startsWith("hat:")) return c.xmas === k.slice(4);
  if (k.startsWith("look:")) return looksOf(c).includes(k.slice(5));
  if (k === "looks") return looksOf(c).length > 0;
  if (k === "nick") return !!c.nick;
  return true;
}
function dbRender() {
  const q = DB.q.trim().toLowerCase();
  let rows = dbAll().filter(({ c, who }) => (!DB.sp || c.species === DB.sp) && (DB.el === "*" || (c.element || "") === DB.el)
    && (!DB.hab || c.habitat === DB.hab) && DB.kinds.every(k => dbMatchKind(c, k))
    && (!q || critterName(c).toLowerCase().includes(q) || (c.nick || "").toLowerCase().includes(q) || who.toLowerCase().includes(q)
      || (SPECIES[c.species] && (SPECIES[c.species].name.en + " " + SPECIES[c.species].name.de).toLowerCase().includes(q))));
  if (DB.sort === "rare") rows = rows.map(x => ({ ...x, o: critterOdds(x.c).odds })).sort((a, b) => b.o - a.o);
  else rows.sort((a, b) => DB.sort === "old" ? String(a.c.time).localeCompare(String(b.c.time)) : String(b.c.time).localeCompare(String(a.c.time)));
  const owners = new Set(rows.map(x => x.who)).size;
  $("#db-n").innerHTML = rows.length ? `<b>${rows.length.toLocaleString(LANG)}</b> ${esc(L(rows.length === 1 ? "critter" : "critters", "Critter"))} · ${owners} ${esc(L(owners === 1 ? "player" : "players", "Spieler"))}`
    : `<span class="empty">${esc(L("Nobody has found that yet. Maybe you'll be the first!", "Das hat noch niemand gefunden. Vielleicht bist du die erste Person!"))}</span>`;
  const show = rows.slice(0, DB.shown);
  $("#db-list").innerHTML = show.map(({ c, who }, i) => {
    const h = META.habitats[c.habitat];
    return `<div class="item ${c.shiny ? "isshiny" : ""}" data-i="${i}" tabindex="0">${sprite(c.species, variantOf(c), { scale: 2, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}
      <div><div class="t"><em>#${c.num}</em>${c.friend ? "💖 " : ""}${esc(critterName(c))}${c.nick ? ` <b class="nick">“${esc(c.nick)}”</b>` : ""}</div>
      <div class="m">${plink(who)} · ${esc(c.date)}${h ? " · " + h.icon + " " + esc(nm(h)) : ""}</div></div></div>`;
  }).join("") + (rows.length > DB.shown ? `<button class="chip more" id="db-more">${esc(L(`Show more (${(rows.length - DB.shown).toLocaleString(LANG)} left)`, `Mehr zeigen (noch ${(rows.length - DB.shown).toLocaleString(LANG)})`))}</button>` : "");
  $("#db-list").querySelectorAll(".item").forEach(it => it.onclick = e => { if (e.target.closest("a")) return; const x = show[+it.dataset.i]; openCard(it, x.c, x.p); });
  const more = $("#db-more"); if (more) more.onclick = () => { DB.shown += 240; dbRender(); };
}

function showRare() {
  RARE_ROWS = [];
  const list = rareMoments().slice(0, 40);
  const odds = o => !isFinite(o) ? "👾 " + t("oneIn", "???") : t("oneIn", o >= 1e6 ? (o / 1e6).toLocaleString(LANG, { maximumFractionDigits: 1 }) + (LANG === "de" ? " Mio." : " million")
    : Math.round(o).toLocaleString(LANG));
  const rarest = (title, rows) => `<section class="board rarest"><h3>${title}</h3>${rows.length ? `<div class="rare">${rows.map((x, i) =>
    `<div class="rm rm-click${i < 3 ? " rm-top" : ""}" data-k="${RARE_ROWS.push(x) - 1}" tabindex="0">${sprite(x.c.species, variantOf(x.c), { scale: 2, shiny: x.c.shiny, xmas: x.c.xmas, mod: x.c.mods })}
      <div class="rm-t"><b>${esc(critterName(x.c))}</b>${x.c.nick ? ` “${esc(x.c.nick)}”` : ""}<small>${plink(x.who)} · ${esc(x.c.date)}</small></div>
      <div class="rm-o">${odds(x.odds)}</div></div>`).join("")}</div>` : `<p class="empty">${t("rmNone")}</p>`}</section>`;
  $("#app").innerHTML = `
    <div class="rarest-wrap">${rarest("💎 " + L("Rarest finds", "Seltenste Funde"), rarestFinds(false))}${rarest("✨ " + L("Rarest shinies", "Seltenste Shinys"), rarestFinds(true))}</div>
    <p class="hint rarest-note">${esc(L("Odds of that exact critter: species in its habitat × element × shiny × Christmas hat.", "Chance genau dieses Critters: Art im Lebensraum × Element × Shiny × Weihnachtsmütze."))}</p>
    <section class="board howto"><h3>🍀 ${t("rareTab")}</h3><p class="hint">${t("rareIntro")}</p></section>
    <div class="rare">${list.map((x, i) => `<div class="rm rm-click${i < 3 ? " rm-top" : ""}" data-k="${RARE_ROWS.push(x) - 1}" tabindex="0">${sprite(x.c.species, variantOf(x.c), { scale: 2, shiny: x.c.shiny, xmas: x.c.xmas, mod: x.c.mods })}
      <div class="rm-t"><b>${plink(x.who)}</b> · ${esc(x.text)}<small>${esc(critterName(x.c))} · ${esc(x.date)}</small></div>
      <div class="rm-o">${odds(x.odds)}</div></div>`).join("") || `<p class="empty">${t("rmNone")}</p>`}</div>`;
  $("#app").querySelectorAll(".rm-click").forEach(row => row.onclick = e => {
    if (e.target.closest("a")) return;
    const x = RARE_ROWS[+row.dataset.k], owner = DATA.players.find(p => p.list.includes(x.c));
    openCard(row, x.c, owner);
    const wrap = row.closest(".rarest-wrap");                  // the two side-by-side tables: card goes full width below them
    if (CARD && wrap) { wrap.after(CARD.el); CARD.el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  });
}

// ------------------------------------------------------------------ 📅 stream recaps
// Start and end of each stream come from the bot (DATA.streams). Streams from before it kept track are worked out from the finds:
// a run of at least 20 finds without a break of more than an hour.
function streamList() {
  const real = (DATA.streams || []).map(([a, b]) => ({ a: +new Date(a), b: +new Date(b) })).sort((x, y) => x.a - y.a);
  const times = DATA.players.flatMap(p => p.list.map(c => +new Date(c.time))).filter(Boolean).sort((x, y) => x - y), H = 3600000, out = [];
  let run = [];
  const flush = () => { if (run.length >= 20) out.push({ a: run[0], b: run[run.length - 1] }); run = []; };
  for (const x of times) {
    if (real.length && x >= real[0].a) break;
    if (run.length && x - run[run.length - 1] > H) flush();
    run.push(x);
  }
  if (real.length && run.length && real[0].a - run[run.length - 1] < H) real[0].a = run[0]; else flush();   // the bot started counting in the middle of a stream
  return [...out, ...real].map(s => {
    const finds = [];
    DATA.players.forEach(p => p.list.forEach(c => { const x = +new Date(c.time); if (x >= s.a && x <= s.b + 120000) finds.push({ c, x, owner: p }); }));
    return { ...s, finds: finds.sort((p, q) => p.x - q.x), id: new Date(s.a).toISOString().slice(0, 16) };
  }).filter(s => s.finds.length);
}
function showRecap() {
  const S = streamList(), want = (location.hash.match(/^#recap=(.+)$/) || [])[1], app = $("#app");
  if (!S.length) { app.innerHTML = `<section class="board"><h2>📅 ${L("Streams", "Streams")}</h2><p class="empty">${t("rmNone")}</p></section>`; return; }
  if (!IDX) buildIdx();
  const k = Math.max(0, want ? S.findIndex(s => s.id === want) : S.length - 1), s = S[k], F = s.finds, C = F.map(f => f.c), P = DATA.players;
  const day = (x, o) => new Date(x).toLocaleDateString(LANG, o), clock = x => new Date(x).toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const isLeg = c => SPECIES[c.species].rarity === "legendary", mins = Math.max(1, Math.round((s.b - s.a) / 60000));
  const finders = Object.entries(countBy(C, c => c.finder)).sort((a, b) => b[1] - a[1]), shown = finders.filter(([n]) => vis(n));
  const n = { sh: C.filter(c => c.shiny).length, leg: C.filter(isLeg).length, look: C.filter(c => looksOf(c).length).length, hat: C.filter(c => c.xmas).length };
  const duels = P.reduce((m, p) => m + (p.duels || []).filter(d => d[2] && +new Date(d[0]) >= s.a && +new Date(d[0]) <= s.b + 120000).length, 0);   // counted once, at the winner
  const firstOf = {}; P.forEach(p => p.list.forEach(c => { if (!firstOf[c.species] || c.time < firstOf[c.species].time) firstOf[c.species] = c; }));
  const fresh = F.filter(f => firstOf[f.c.species] === f.c), pub = F.filter(f => vis(f.c.finder));
  const rec = v => S.length > 1 && v(s) > 0 && S.every(o => o === s || v(o) < v(s)) ? ` <em class="rec" title="${esc(L("most of any stream", "die meisten aller Streams"))}">🏅</em>` : "";

  // finds over time, 15-minute steps
  const Q = 15 * 60000, a0 = Math.floor(s.a / Q) * Q, cols = Array.from({ length: Math.floor((F[F.length - 1].x - a0) / Q) + 1 }, (_, i) => ({ x: a0 + i * Q, f: [] }));
  F.forEach(f => cols[Math.max(0, Math.floor((f.x - a0) / Q))].f.push(f.c));
  const max = Math.max(...cols.map(c => c.f.length)), every = Math.ceil(cols.length / 9);
  // one icon per kind of special find, the rarest kinds on top, stacked above the bar
  const MARKS = [["✨", "Shiny", "Shiny", c => c.shiny], ["👑", "legendary", "Legendär", isLeg], ["👾", "glitched", "Verbuggt", "glitch"], ["🌈", "holo", "Holo", "holo"], ["👻", "ghost", "Geist", "ghost"],
    ["📼", "retro", "Retro", "retro"], ["🐘", "giant", "Riesig", "giant"], ["🔍", "tiny", "Winzig", "tiny"]].map(([icon, en, de, is]) => ({ icon, name: L(en, de), is: typeof is === "string" ? c => looksOf(c).includes(is) : is }));
  const marksOf = list => MARKS.filter(m => list.some(m.is)), room = 18 + 17 * Math.max(0, ...cols.map(c => marksOf(c.f).length)), used = marksOf(C);
  const chart = `<div class="rc-chart" style="height:${154 + room}px;--room:${room}px;--n:${cols.length}">${cols.map((c, i) => {
    const hl = c.f.filter(x => MARKS.some(m => m.is(x))), hab = Object.entries(countBy(c.f, x => x.habitat)).sort((a, b) => b[1] - a[1]).map(([h]) => META.habitats[h]).filter(Boolean);
    const tip = `${clock(c.x)}–${clock(c.x + Q)}: ${L(`${c.f.length} finds`, `${c.f.length} Funde`)}` + (hab.length ? " · " + hab.map(h => h.icon + " " + nm(h)).join(", ") : "") + (hl.length ? " · " + hl.map(critterName).join(", ") : "");
    return `<div class="rc-col" tabindex="0" data-tip="${esc(tip)}"><span class="rc-hl">${marksOf(c.f).map(m => `<b>${m.icon}</b>`).join("")}</span><i style="--h:${(c.f.length / max).toFixed(3)}"></i><small>${i % every ? "" : clock(c.x)}</small></div>`;
  }).join("")}</div><p class="rc-tip hint">${esc(L("Hover or tap a bar for details.", "Für Details über einen Balken fahren oder tippen.") + " " + used.map(m => m.icon + " " + m.name).join(", "))}</p>`;

  RARE_ROWS = [];
  const oddsTxt = o => isFinite(o) ? t("oneIn", oneIn(o)) : "👾 " + t("oneIn", "???");
  const row = (f, right, top) => `<div class="rm rm-click${top ? " rm-top" : ""}" data-k="${RARE_ROWS.push({ c: f.c }) - 1}" tabindex="0">${sprite(f.c.species, variantOf(f.c), { scale: 2, shiny: f.c.shiny, xmas: f.c.xmas, mod: f.c.mods })}
    <div class="rm-t"><b>${esc(critterName(f.c))}</b>${f.c.nick ? ` “${esc(f.c.nick)}”` : ""}<small>${plink(f.c.finder)} · ${clock(f.x)}</small></div><div class="rm-o">${right}</div></div>`;
  const rarest = pub.map(f => ({ f, o: critterOdds(f.c).odds })).filter(x => isFinite(x.o)).sort((a, b) => b.o - a.o).slice(0, 5);
  const special = pub.filter(f => f.c.shiny || isLeg(f.c) || looksOf(f.c).length);
  const habs = Object.entries(countBy(C, c => c.habitat)).sort((a, b) => b[1] - a[1]), els = Object.entries(countBy(C.filter(c => c.element), c => c.element)).sort((a, b) => b[1] - a[1]);
  const d0 = new Date(s.a).toISOString().slice(0, 10), d1 = new Date(s.b).toISOString().slice(0, 10), later = S.slice(k + 1).some(o => new Date(o.a).toISOString().slice(0, 10) === d1);
  const ach = later ? [] : P.filter(p => !p.hidden).map(p => [p.name, (DATA.achievements || []).filter(a => p.ach && (p.ach[a[0]] === d0 || p.ach[a[0]] === d1))]).filter(x => x[1].length);   // only the day is known

  app.innerHTML = `<h2>📅 ${esc(day(s.a, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))} <small>${clock(s.a)}–${clock(s.b)} · ${Math.floor(mins / 60)} h ${mins % 60} min</small></h2>
    <div class="rc-pick">${S.map((o, i) => `<a href="#recap=${o.id}"${i === k ? ` class="on"` : ""}>${esc(day(o.a, { day: "numeric", month: "short" }))}${S.some(q => q !== o && day(q.a) === day(o.a)) ? ", " + clock(o.a) : ""} <small>${o.finds.length}</small></a>`).reverse().join("")}</div>
    <div class="stats big">${tile(fmt(C.length) + rec(o => o.finds.length), L("critters found", "Critter gefunden"))}${tile(finders.length + rec(o => new Set(o.finds.map(f => f.c.finder)).size), L("players", "Spieler"))}
      ${tile("✨ " + n.sh, "Shiny")}${tile("👑 " + n.leg, L("legendary", "legendär"))}${tile("🌈 " + n.look, L("special looks", "besondere Looks"))}${n.hat ? tile("🎅 " + n.hat, L("Christmas hats", "Weihnachtsmützen")) : ""}${duels ? tile("⚔️ " + duels, L("duels", "Duelle")) : ""}</div>
    <section class="board rc-b"><h3>📈 ${L("Finds over time", "Funde im Verlauf")}</h3>${chart}</section>
    <div class="rarest-wrap"><section class="board rarest"><h3>💎 ${L("Rarest finds", "Seltenste Funde")}</h3><div class="rare">${rarest.map((x, i) => row(x.f, oddsTxt(x.o), !i)).join("")}</div></section>
      <section class="board rarest"><h3>🌟 ${L("Special finds", "Besondere Funde")}</h3><div class="rare rc-sp">${special.map(f => row(f, [f.c.shiny ? "✨" : "", isLeg(f.c) ? "👑" : "", ...looksOf(f.c).map(m => LOOKS[m][0])].join(""))).join("") || `<p class="empty">${L("None this time", "Diesmal keine")}</p>`}</div></section></div>
    <div class="boards rc-b"><section class="board"><h3>🏅 ${L("Most finds", "Meiste Funde")}</h3><ol>${shown.slice(0, 10).map(([who, x]) => `<li>${plink(who)}<b>${fmt(x)}</b></li>`).join("")}</ol></section>
      <section class="board"><h3>🗺️ ${L("Habitats", "Lebensräume")}</h3>${bars(habs.map(([h, x]) => [META.habitats[h] ? META.habitats[h].icon + " " + esc(nm(META.habitats[h])) : "?", x]), C.length)}</section>
      <section class="board"><h3>${L("Elements", "Elemente")}</h3>${bars(els.map(([e, x]) => [META.elements[e].icon + " " + esc(nm(META.elements[e])), x, META.element_glow[e]]), C.length)}</section></div>
    ${fresh.length ? `<section class="board rc-b"><h3>🆕 ${L("Seen for the first time ever", "Zum allerersten Mal gesehen")} (${fresh.length})</h3><div class="rc-new">${fresh.map(f => `<span title="${esc(vis(f.c.finder) ? f.c.finder : "")}">${sprite(f.c.species, variantOf(f.c), { scale: 1.5, shiny: f.c.shiny })}${esc(nm(SPECIES[f.c.species].name))}</span>`).join("")}</div></section>` : ""}
    ${ach.length ? `<section class="board rc-b"><h3>🏆 ${L("Achievements of the day", "Erfolge des Tages")}</h3><ul class="facts">${ach.map(([who, as]) => `<li><b>${plink(who)}</b> ${as.map(a => a[1] + " " + esc(L(a[2], a[3]))).join(" · ")}</li>`).join("")}</ul></section>` : ""}`;
  app.querySelectorAll(".rm-click").forEach(el => el.onclick = e => {
    if (e.target.closest("a")) return;
    const c = RARE_ROWS[+el.dataset.k].c; openCard(el, c, P.find(p => p.list.includes(c)));
    if (CARD) { el.closest(".rarest-wrap").after(CARD.el); CARD.el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  });
  const tipEl = app.querySelector(".rc-tip"), tip0 = tipEl.textContent;
  app.querySelectorAll(".rc-col").forEach(el => { el.onmouseenter = el.onfocus = el.onclick = () => { tipEl.textContent = el.dataset.tip; }; el.onmouseleave = el.onblur = () => { tipEl.textContent = tip0; }; });
}

// ------------------------------------------------------------------ 🃏 critter card: one critter as a picture to share
async function critterCard(c) {
  if (!IDX) buildIdx();
  const W = 750, H = 1050, cv = document.createElement("canvas"), x = cv.getContext("2d"); cv.width = W; cv.height = H;
  const sp = SPECIES[c.species], hab = META.habitats[c.habitat], rar = sp.rarity, o = critterOdds(c), pe = (META.personalities || [])[c.pers], fo = (META.foods || [])[c.food], lk = looksOf(c);
  const tint = META.element_glow[c.element] || { common: "#b9b4d6", uncommon: "#8fe0a0", rare: "#7fb8ff", legendary: "#ffd166" }[rar] || "#b9b4d6";
  const box = (X, Y, w, h, r, fill, line, lw) => { x.beginPath(); x.roundRect(X, Y, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (line) { x.strokeStyle = line; x.lineWidth = lw || 3; x.stroke(); } };
  const text = (s, X, Y, size, col, { w = 600, al = "left", max = 0 } = {}) => { let z = size; do { x.font = `${w} ${z}px "Segoe UI", "Segoe UI Emoji", system-ui, sans-serif`; } while (max && x.measureText(s).width > max && --z > 14); x.textAlign = al; x.fillStyle = col; x.fillText(s, X, Y); };
  // frame: gold for legendary, foil rainbow for shiny, element colour otherwise
  const fr = x.createLinearGradient(0, 0, W, H), stops = c.shiny ? ["#ffe27a", "#ff9ad0", "#8fe3ff", "#b7ff9a", "#ffe27a"] : rar === "legendary" ? ["#fff0b0", "#d99a2b", "#ffe08a", "#b87718", "#ffe9a8"] : [tint, "#4a3f7d", tint];
  stops.forEach((q, i) => fr.addColorStop(i / (stops.length - 1), q));
  box(0, 0, W, H, 44, fr); box(20, 20, W - 40, H - 40, 30, "#1f1a36");
  // head
  text(c.nick ? `“${c.nick}”` : nm(sp.name), 52, 92, 46, "#fff", { w: 800, max: 480 });
  text((c.nick ? critterName(c) : [c.shiny ? "✨ Shiny" : "", c.element ? META.elements[c.element].icon + " " + nm(META.elements[c.element]) : "", ...lk.map(m => LOOKS[m][0] + " " + L({ tiny: "Tiny", giant: "Giant", retro: "Retro", holo: "Holo", ghost: "Ghost", glitch: "Glitched" }[m], { tiny: "Winzig", giant: "Riesig", retro: "Retro", holo: "Holo", ghost: "Geist", glitch: "Glitch" }[m])), c.xmas ? "🎅" : ""].filter(Boolean).join("  ") || L("Normal", "Normal")), 52, 130, 25, "#cfc8ee", { max: 480 });
  text((rar === "legendary" ? "👑 " : "") + L({ common: "Common", uncommon: "Uncommon", rare: "Rare", legendary: "Legendary" }[rar], { common: "Häufig", uncommon: "Ungewöhnlich", rare: "Selten", legendary: "Legendär" }[rar]), W - 52, 88, 28, tint, { w: 700, al: "right" });
  text("#" + fmt(c.gid || 0), W - 52, 128, 25, "#a59fc4", { al: "right" });
  // picture window
  const ax = 46, ay = 154, aw = W - 92, ah = 500;
  x.save(); x.beginPath(); x.roundRect(ax, ay, aw, ah, 22); x.clip();
  const bg = x.createLinearGradient(0, ay, 0, ay + ah); bg.addColorStop(0, "#2b2450"); bg.addColorStop(1, "#171229"); x.fillStyle = bg; x.fillRect(ax, ay, aw, ah);
  const g = x.createRadialGradient(W / 2, ay + ah * .55, 20, W / 2, ay + ah * .55, 330); g.addColorStop(0, tint + "88"); g.addColorStop(1, tint + "00"); x.fillStyle = g; x.fillRect(ax, ay, aw, ah);
  let seed = (c.gid || 7) * 16807 % 2147483647; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) { const q = 4 + (rnd() * 3 | 0) * 2; x.globalAlpha = .12 + rnd() * .35; x.fillStyle = i % 3 ? "#fff" : tint; x.fillRect(Math.round((ax + rnd() * aw) / 4) * 4, Math.round((ay + rnd() * ah * .8) / 4) * 4, q, q); }
  x.globalAlpha = 1; x.fillStyle = "rgba(0,0,0,.35)"; x.beginPath(); x.ellipse(W / 2, ay + ah - 52, 170, 22, 0, 0, 7); x.fill();
  const art = await downloadGifFx(c.species, c, true, true), k = Math.min((aw - 20) / art.width, (ah - 10) / art.height, 1.9);
  x.imageSmoothingEnabled = k !== 1; x.imageSmoothingQuality = "high";
  x.drawImage(art, W / 2 - art.width * k / 2, ay + ah - 44 - art.height * k * .93, art.width * k, art.height * k);
  x.restore(); box(ax, ay, aw, ah, 22, null, tint, 4);
  // facts
  const fact = (X, Y, w, label, val, col = "#fff") => { box(X, Y, w, 82, 16, "#2c254b"); text(label, X + 18, Y + 30, 19, "#a59fc4"); text(val, X + 18, Y + 64, 27, col, { w: 700, max: w - 36 }); };
  const half = (aw - 14) / 2, when = new Date(c.time).toLocaleDateString(LANG, { day: "numeric", month: "long", year: "numeric" });
  fact(ax, 674, half, L("Found by", "Gefunden von"), c.finder === "-" ? t("deletedPlayer") : c.finder); fact(ax + half + 14, 674, half, L("Found on", "Gefunden am"), when);
  fact(ax, 770, half, L("Habitat", "Lebensraum"), hab ? hab.icon + " " + nm(hab) : "?"); fact(ax + half + 14, 770, half, L("Odds of this exact kind", "Chance für genau diese Sorte"), isFinite(o.odds) ? t("oneIn", oneIn(o.odds)) : "👾 " + t("oneIn", "???"), "#ffb84a");
  fact(ax, 866, half, L("Personality", "Persönlichkeit"), pe ? "😊 " + nm(pe) : "?"); fact(ax + half + 14, 866, half, L("Loves", "Liebt"), fo ? fo.icon + " " + nm(fo) : "?");
  text("🐾 Critterdex", 52, 998, 24, "#cfc8ee", { w: 700 }); text("elundef.github.io/Critterdex", W - 52, 998, 22, "#a59fc4", { al: "right" });
  return cv;
}
async function showCard(c) {
  const z = document.createElement("div"); z.className = "zoom";
  z.innerHTML = `<div class="zoom-in"><div class="cc-img">⏳</div><div><button class="zoom-dl cc-save">⬇ ${esc(L("Save picture", "Bild speichern"))}</button> <button class="zoom-dl cc-copy">📋 ${esc(L("Copy picture", "Bild kopieren"))}</button></div><small>${t("clickClose")}</small></div>`;
  const close = () => { z.remove(); document.removeEventListener("keydown", key, true); }, key = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
  z.onclick = e => { e.stopPropagation(); if (!e.target.closest(".zoom-dl")) close(); };
  document.addEventListener("keydown", key, true); document.body.appendChild(z);
  const cv = await critterCard(c), blob = await new Promise(r => cv.toBlob(r, "image/png"));
  cv.className = "cc"; z.querySelector(".cc-img").replaceChildren(cv);
  z.querySelector(".cc-save").onclick = () => saveGif(blob, { ...c, nick: "Card " + (c.nick || "") }, "png");
  z.querySelector(".cc-copy").onclick = async e => {
    const b = e.currentTarget, old = b.textContent;
    try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); b.textContent = "✅ " + L("copied!", "kopiert!"); } catch { b.textContent = "❌ " + L("not possible here, use Save", "geht hier nicht, nimm Speichern"); }
    setTimeout(() => { b.textContent = old; }, 2200);
  };
}

// ------------------------------------------------------------------ skill tree + duels
function buddyPerk(b) {
  const P = DATA.buddyPerks || {}, i = LANG === "de" ? 1 : 0, parts = [];
  if (SPECIES[b.species].rarity === "legendary" && P[b.species]) parts.push("👑 " + esc(P[b.species][i]));
  if (b.element && P[b.element]) parts.push(META.elements[b.element].icon + " " + esc(P[b.element][i]));
  return parts.length ? `${t("perk")}: ${parts.join(" · ")}` : t("noperk");
}

function skillTree(p) {
  const defs = DATA.skillTree || [];
  if (!defs.length) return "";
  const byId = Object.fromEntries(defs.map(d => [d.id, d]));
  const BASE = ["quick", "double", "element", "dust"];
  const locked = d => d.req === "*" ? BASE.some(b => (p.skills[b] || 0) < byId[b].max) : d.req && (p.skills[d.req] || 0) < d.reqLevel;
  const node = d => {
    const lv = p.skills[d.id] || 0, max = lv >= d.max, lock = !lv && locked(d);
    const info = LANG === "de" ? d.infoDe : d.infoEn;
    const state = max ? (d.max === 1 ? `✅ ${t("learned")}` : "MAX")
      : lock ? "🔒 " + (d.req === "*" ? t("needsAll") : t("needs", byId[d.req].icon + " " + nm(byId[d.req]), d.reqLevel))
      : `${d.max > 1 ? t("next") + ": " : ""}<b>${fmt(d.cost * (lv + 1))} ✨</b>`;
    const bar = d.max > 1 ? `<div class="bar"><i style="width:${100 * lv / d.max}%"></i></div><small>${lv}/${d.max}</small>` : "";
    return `<div class="skill ${max ? "max" : lock ? "lock" : lv ? "some" : ""}">
      <div class="sk-h"><span class="sk-i">${d.icon}</span><b>${esc(nm(d))}</b></div>${bar}
      <div class="sk-info">${esc(info)}</div><div class="sk-state">${state}</div>
      ${max || lock ? "" : `<button class="copy" data-copy="!learn ${d.id}" title="!learn ${d.id}">${t("copy")}</button> <code>!learn ${d.id}</code>`}</div>`;
  };
  const cols = BASE.map(b => `<div class="branch">${defs.filter(d => d.branch === b).map(node).join('<div class="link"></div>')}</div>`).join("");
  const crown = defs.filter(d => d.branch === "crown").map(node).join("");
  return `<h2>🌳 ${t("tree")}</h2><p class="howto-note">${t("treeNote")}</p>
    <div class="tree">${cols}</div><div class="tree crown">${crown}</div>`;
}

function duelHistory(p) {
  const L = p.duelList;
  if (!L.length) return "";
  const won = L.filter(d => d.won).length;
  const mini = c => sprite(c.species, variantOf(c), { scale: 1.5, shiny: c.shiny, xmas: c.xmas, mod: c.mods });
  const cname = c => (c.nick ? `“${esc(c.nick)}” ` : "") + esc(critterName(c));
  const stake = s => s === "friendly" ? t("friendly") : s.startsWith("dust:") ? t("stakeDust", fmt(s.slice(5))) : t("stakeCritter", esc(s.slice(8)));
  const rows = L.map(d => `<div class="duel ${d.won ? "w" : "l"}">
      <span class="res">${d.won ? "🟦 " + t("won") : "🟥 " + t("lost")} <b>${esc(d.score)}</b></span>
      <span class="who">${mini(d.mine)} ${cname(d.mine)}</span>
      <span class="vs">${t("vs")}</span>
      <span class="who">${mini(d.theirs)} ${cname(d.theirs)} <small>(${plink(d.opp)})</small></span>
      <span class="meta">${stake(d.stake)}${d.adv ? " · " + t("adv") : ""} · ${esc(d.date)}</span></div>`).join("");
  return `<h2>⚔️ ${t("duels")} <small>${t("duelNote", won, L.length - won)}</small></h2>
    <div class="streak" title="${t("duelNote", won, L.length - won)}">${L.map(d => d.won ? "🟦" : "🟥").join("")}</div>
    <button class="more histbtn" id="histbtn">${t("showHist")}</button>
    <div class="duels" id="duels" hidden>${rows}</div>`;
}


// ------------------------------------------------------------------ statistics
const fmt = n => Number(n).toLocaleString(LANG);
const pct = (a, b) => b ? (100 * a / b).toLocaleString(LANG, { maximumFractionDigits: 1 }) + "%" : "0%";
const countBy = (arr, key) => arr.reduce((m, x) => (m[key(x)] = (m[key(x)] || 0) + 1, m), {});
function bars(rows, total) {   // rows: [label html, count, colour]
  const max = Math.max(1, ...rows.map(r => r[1]));
  return `<div class="bars">${rows.map(([l, n, c]) => `<div class="brow"><span class="bl">${l}</span>
    <span class="bt"><i style="width:${100 * n / max}%;${c ? `background:${c}` : ""}"></i></span>
    <b>${fmt(n)}</b><small>${pct(n, total)}</small></div>`).join("")}</div>`;
}
const tile = (v, l) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`;
const plink = n => n === "-" ? `<i class="gone">${t("deletedPlayer")}</i>` : `<a href="#player=${encodeURIComponent(n)}">${TAGGED[n] ? `<span${ntag(n)}>${esc(crowned(n))}</span>` : esc(crowned(n))}</a>`;

function showStats() {
  const P = DATA.players, all = P.flatMap(p => p.list.map(c => Object.assign({ owner: p.name }, c)));
  const shinies = all.filter(c => c.shiny).sort((a, b) => b.time < a.time ? -1 : 1);
  const legend = all.filter(c => SPECIES[c.species].rarity === "legendary").length;
  const bySp = countBy(all, c => c.species), byEl = countBy(all.filter(c => c.element), c => c.element);
  const byHab = countBy(all, c => c.habitat);
  const first = {};
  all.forEach(c => { if (!first[c.species] || c.time < first[c.species].time) first[c.species] = c; });
  const shinySp = countBy(shinies, c => c.species);
  const species = ORDER.map(s => `<tr><td>${sprite(s, "normal", { scale: 1, unknown: !bySp[s] })}</td>
    <td>${bySp[s] ? esc(nm(SPECIES[s].name)) : t("unknown")}</td><td>${esc(nm(META.groups[SPECIES[s].group] || { en: "" }))}</td>
    <td class="r">${fmt(bySp[s] || 0)}</td><td class="r">${pct(bySp[s] || 0, all.length)}</td><td class="r">${shinySp[s] ? "✨ " + shinySp[s] : ""}</td>
    <td>${first[s] ? plink(first[s].finder) + ` <small>${esc(first[s].date)}</small>` : `<small>${t("nobody")}</small>`}</td></tr>`).join("");
  const elRows = Object.entries(META.elements).map(([e, v]) => [v.icon + " " + esc(nm(v)), byEl[e] || 0, META.element_glow[e]]);
  const habRows = Object.entries(META.habitats).map(([h, v]) => [v.icon + " " + esc(nm(v)), byHab[h] || 0]);
  const groupRows = Object.entries(META.groups).map(([gid, g]) =>
    [g.icon + " " + esc(nm(g)), P.filter(p => g.members.every(s => p.speciesSet.has(s))).length]);
  const byDay = countBy(all, c => c.date), days = Object.keys(byDay).sort().slice(-30);
  const dmax = Math.max(1, ...days.map(d => byDay[d]));
  const tried = shinies.filter(c => c.tries > 0 && vis(c.finder));
  const lucky = tried.slice().sort((a, b) => a.tries - b.tries)[0], unlucky = tried.slice().sort((a, b) => b.tries - a.tries)[0];
  const dry = P.filter(p => !p.hidden).sort((a, b) => b.sinceShiny - a.sinceShiny)[0];
  let hoard = null;
  P.filter(p => !p.hidden).forEach(p => Object.entries(countBy(p.list, c => c.species)).forEach(([s, n]) => { if (!hoard || n > hoard.n) hoard = { p: p.name, s, n }; }));
  const rec = (label, body) => `<div class="board rec"><h3>${label}</h3><div>${body || t("none0")}</div></div>`;

  $("#app").innerHTML = `
    <h2>📊 ${t("totals")}</h2>
    <div class="stats big">
      ${tile(fmt(all.length), t("caught"))}${tile(fmt(P.reduce((a, p) => a + p.explores, 0)), t("explores"))}
      ${tile(fmt(P.length), t("players"))}${tile(Object.keys(bySp).length + "/" + ORDER.length, t("discovered"))}
      ${tile("✨ " + fmt(shinies.length), t("shiny"))}${tile("🐉 " + fmt(legend), t("legendary"))}
      ${tile(fmt(all.filter(c => c.element).length), t("elemental"))}${tile(fmt(P.reduce((a, p) => a + p.stardust, 0)), t("stardust"))}
      ${P.some(p => berries(p)) ? tile("🍓 " + fmt(P.reduce((a, p) => a + berries(p), 0)), t("berries")) : ""}
    </div>
    <h2>🏅 ${t("records")}</h2>
    <div class="boards">
      ${rec("🍀 " + t("luckiest"), lucky && `${plink(lucky.finder)}: ${esc(critterName(lucky))} — <b>${fmt(lucky.tries)}</b> ${t("tries")}`)}
      ${rec("⛏️ " + t("unluckiest"), unlucky && `${plink(unlucky.finder)}: ${esc(critterName(unlucky))} — <b>${fmt(unlucky.tries)}</b> ${t("tries")}`)}
      ${rec("🌧️ " + t("dry"), dry && `${plink(dry.name)} — <b>${fmt(dry.sinceShiny)}</b> ${t("explores")}`)}
      ${rec("📦 " + t("hoarder"), hoard && `${plink(hoard.p)}: <b>${fmt(hoard.n)}×</b> ${esc(nm(SPECIES[hoard.s].name))}`)}
    </div>
    <h2>✨ ${t("hall")} <small>${fmt(shinies.length)}</small></h2>
    <div class="list">${shinies.map(c => `<div class="item isshiny">${sprite(c.species, variantOf(c), { scale: 2, shiny: true, xmas: c.xmas, mod: c.mods })}
      <div><div class="t">${esc(critterName(c))}</div><div class="m">${plink(c.finder)} · ${esc(c.date)}${c.tries ? ` · <b>${fmt(c.tries)}</b> ${t("tries")}` : ""}</div></div></div>`).join("") || `<p class="empty">${t("nodata")}</p>`}</div>
    <h2>📈 ${t("activity")}</h2>
    <div class="board"><div class="days">${days.map(d => `<div class="day" title="${esc(d)}: ${fmt(byDay[d])}"><i style="height:${100 * byDay[d] / dmax}%"></i><small>${d.slice(8)}</small></div>`).join("")}</div></div>
    <div class="two">
      <div><h2>🌈 ${t("elements")}</h2><div class="board">${bars(elRows, all.length)}</div></div>
      <div><h2>🗺️ ${t("habitats")}</h2><div class="board">${bars(habRows, all.length)}</div>
           <h2>✅ ${t("groupsDone")} <small>${t("players_done")}</small></h2><div class="board">${bars(groupRows, P.length)}</div></div>
    </div>
    ${fedTable(P)}
    <h2>📖 ${t("perspecies")}</h2>
    <div class="board"><table class="tbl"><tbody>${species}</tbody></table></div>
    ${nerdStats(P)}`;
}

// 🍽️ who feeds their buddy the most (!feed)
function fedTable(P) {
  const rows = P.filter(p => !p.hidden).flatMap(p => p.list.filter(c => c.fed).map(c => ({ c, p: p.name }))).sort((a, b) => b.c.fed - a.c.fed).slice(0, 20);
  if (!rows.length) return "";
  return `<h2>🍽️ ${L("Best-fed critters", "Bestgefütterte Critter")}</h2>
    <div class="board"><table class="tbl"><tbody><tr><th></th><th>Critter</th><th>${L("Owner", "Besitzer")}</th><th>${L("Favourite food", "Lieblingsessen")}</th><th class="r">${L("Fed", "Gefüttert")}</th></tr>
    ${rows.map(({ c, p }) => { const fo = (META.foods || [])[c.food];
      return `<tr><td>${sprite(c.species, variantOf(c), { scale: 1, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}</td><td>${c.friend ? "💖 " : ""}${esc(critterName(c))}${c.nick ? ` <b class="nick">“${esc(c.nick)}”</b>` : ""}</td><td>${plink(p)}</td><td>${fo ? fo.icon + " " + esc(nm(fo)) : ""}</td><td class="r"><b>${fmt(c.fed)}×</b></td></tr>`; }).join("")}
    </tbody></table></div>`;
}

// ------------------------------------------------------------------ the nerd corner: everything we can squeeze out of the data
function nerdStats(P) {
  if (!IDX) buildIdx();
  const all = IDX.all;
  if (!all.length) return "";
  const loc = LANG === "de" ? "de-DE" : "en-GB";
  const ms = c => Date.parse(c.time);
  const rare = s => SPECIES[s].rarity;
  const elName = e => e ? META.elements[e].icon + " " + esc(nm(META.elements[e])) : "⚪ " + t("normal");
  const crit = c => `${sprite(c.species, variantOf(c), { scale: 1, shiny: c.shiny, xmas: c.xmas, mod: c.mods })} ${esc(critterName(c))}`;
  const when = c => new Date(ms(c)).toLocaleString(loc, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const box = (title, body, wide) => `<div class="board nerd${wide ? " wide" : ""}"><h3>${title}</h3>${body}</div>`;
  const kv = rows => `<table class="tbl kv"><tbody>${rows.filter(Boolean).map(([k, v]) => `<tr><td>${k}</td><td class="r">${v}</td></tr>`).join("")}</tbody></table>`;
  const boxes = [];

  // explores = finds by the same player at the same moment
  const groups = [...new Set(all.map(c => c.group))];
  const sizes = countBy(groups, g => Math.min(g.length, 5));
  const biggest = groups.filter(g => vis(g[0].finder)).sort((a, b) => b.length - a.length || ms(a[0]) - ms(b[0]))[0];
  const first = all[0], last = all[all.length - 1], spanMin = Math.max(1, (ms(last) - ms(first)) / 60000);

  // 1. the critter clock
  const byHour = Array(24).fill(0), byWd = Array(7).fill(0);
  all.forEach(c => { const d = new Date(ms(c)); byHour[d.getHours()]++; byWd[(d.getDay() + 6) % 7]++; });
  const hmax = Math.max(1, ...byHour), peak = byHour.indexOf(Math.max(...byHour));
  const wdNames = LANG === "de" ? ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const wmax = Math.max(1, ...byWd);
  const owl = Object.entries(countBy(all.filter(c => vis(c.finder) && new Date(ms(c)).getHours() < 5), c => c.finder)).sort((a, b) => b[1] - a[1])[0];
  boxes.push(box("🕰️ " + L("The critter clock", "Die Critter-Uhr") + ` <small>${L("finds per hour of the day (your time)", "Funde pro Tageszeit (deine Uhrzeit)")}</small>`,
    `<div class="days hours">${byHour.map((n, h) => `<div class="day${h === peak ? " pk" : ""}" title="${h}:00–${h}:59 · ${fmt(n)}"><i style="height:${100 * n / hmax}%"></i><small>${h % 3 ? "" : h}</small></div>`).join("")}</div>
     <div class="days wd">${byWd.map((n, i) => `<div class="day" title="${wdNames[i]}: ${fmt(n)}"><i style="height:${100 * n / wmax}%"></i><small>${wdNames[i]}</small></div>`).join("")}</div>
     ${kv([[L("Peak hour", "Stoßzeit"), `${peak}:00–${peak}:59 (${fmt(byHour[peak])})`],
          owl ? [L("🦉 Night owl (0–5 am)", "🦉 Nachteule (0–5 Uhr)"), `${plink(owl[0])} · ${fmt(owl[1])}`] : null,
          [L("One critter every …", "Ein Critter alle …"), `${(spanMin / all.length).toLocaleString(LANG, { maximumFractionDigits: 1 })} min ${L("since the very first find", "seit dem allerersten Fund")}`]])}`, true));

  // 2. explores
  const fastest = [];
  const byFinder = {};
  groups.forEach(g => (byFinder[g[0].finder] = byFinder[g[0].finder] || []).push(g));
  Object.entries(byFinder).forEach(([f, gs]) => { if (!vis(f)) return; gs.sort((a, b) => ms(a[0]) - ms(b[0])); for (let i = 1; i < gs.length; i++) fastest.push([ms(gs[i][0]) - ms(gs[i - 1][0]), gs[i][0]]); });
  fastest.sort((a, b) => a[0] - b[0]);
  const dayBest = Object.entries(countBy(all.filter(c => vis(c.finder)), c => c.finder + "|" + new Date(ms(c)).toLocaleDateString(loc))).sort((a, b) => b[1] - a[1])[0];
  boxes.push(box("🧭 " + L("Explores", "Erkundungen"),
    bars([1, 2, 3, 4, 5].map(n => [n === 5 ? "5+ 🐾" : n + " 🐾", sizes[n] || 0]), groups.length) +
    kv([biggest ? [L("Biggest single explore", "Größte einzelne Erkundung"), `${plink(biggest[0].finder)} · <b>${biggest.length}</b> ${L("critters", "Critter")} <small>${when(biggest[0])}</small>`] : null,
        fastest[0] ? [L("Quickest back-to-back", "Schnellste Doppel-Erkundung"), `${plink(fastest[0][1].finder)} · ${Math.round(fastest[0][0] / 1000)} s`] : null,
        dayBest ? [L("Most finds in one day", "Meiste Funde an einem Tag"), `${plink(dayBest[0].split("|")[0])} · <b>${fmt(dayBest[1])}</b> <small>${esc(dayBest[0].split("|")[1])}</small>`] : null,
        [L("Average critters per explore", "Ø Critter pro Erkundung"), (all.length / groups.length).toLocaleString(LANG, { maximumFractionDigits: 2 })]])));

  // 3. luck: real vs expected
  const luck = P.filter(p => !p.hidden).map(p => {
    const mine = all.filter(c => c.finder === p.name);
    const expSh = mine.length / 256, sh = mine.filter(c => c.shiny).length;
    const expLg = mine.reduce((a, c) => a + (c.habitat === "starfall_peak" ? 3 / 256 : 1 / 128), 0), lg = mine.filter(c => rare(c.species) === "legendary").length;
    return { p, n: mine.length, sh, expSh, lg, expLg, score: (sh + lg + 0.5) / (expSh + expLg + 0.5) };
  }).filter(x => x.n >= 10).sort((a, b) => b.score - a.score);
  const face = x => x >= 2 ? "🤩" : x >= 1.2 ? "😄" : x >= 0.8 ? "🙂" : x >= 0.4 ? "😐" : "🥲";
  boxes.push(box("🎲 " + L("Luck-o-meter", "Glücks-o-meter") + ` <small>${L("found vs. expected (players with 10+ finds)", "gefunden vs. erwartet (Spieler mit 10+ Funden)")}</small>`,
    `<table class="tbl"><thead><tr><th></th><th class="r">${L("finds", "Funde")}</th><th class="r">✨ ${L("real / exp.", "echt / erw.")}</th><th class="r">👑 ${L("real / exp.", "echt / erw.")}</th><th class="r">${L("luck", "Glück")}</th></tr></thead><tbody>${
      luck.slice(0, 12).map(x => `<tr><td>${plink(x.p.name)}</td><td class="r">${fmt(x.n)}</td><td class="r">${x.sh} / ${x.expSh.toFixed(2)}</td><td class="r">${x.lg} / ${x.expLg.toFixed(2)}</td><td class="r">${face(x.score)} ${x.score.toFixed(2)}×</td></tr>`).join("")}</tbody></table>`, true));

  // 4. streaks
  let plain = null, same = null, elStreak = null;
  Object.entries(byFinder).forEach(([f, gs]) => {
    if (!vis(f)) return;
    const seq = gs.flat();
    let a = 0, b = 1, e = 0;
    seq.forEach((c, i) => {
      a = c.element ? 0 : a + 1;
      if (!plain || a > plain.n) plain = { n: a, c };
      b = i && seq[i - 1].species === c.species ? b + 1 : 1;
      if (!same || b > same.n) same = { n: b, c };
      e = c.element && i && seq[i - 1].element === c.element ? e + 1 : c.element ? 1 : 0;
      if (c.element && (!elStreak || e > elStreak.n)) elStreak = { n: e, c };
    });
  });
  const firstBy = {};
  const seenSp = new Set();
  all.forEach(c => { if (!seenSp.has(c.species)) { seenSp.add(c.species); firstBy[c.finder] = (firstBy[c.finder] || 0) + 1; } });
  const pioneer = Object.entries(firstBy).filter(([n]) => vis(n)).sort((a, b) => b[1] - a[1]);
  boxes.push(box("🔁 " + L("Streaks & firsts", "Serien & Erstfunde"), kv([
    plain && [L("Longest run without an element", "Längste Serie ohne Element"), `${plink(plain.c.finder)} · <b>${plain.n}</b>`],
    same && [L("Same species in a row", "Gleiche Art hintereinander"), `${plink(same.c.finder)} · <b>${same.n}×</b> ${esc(nm(SPECIES[same.c.species].name))}`],
    elStreak && [L("Same element in a row", "Gleiches Element hintereinander"), `${plink(elStreak.c.finder)} · <b>${elStreak.n}×</b> ${elName(elStreak.c.element)}`],
    [L("Very first critter ever", "Allererster Critter"), `${crit(first)} <small>${plink(first.finder)} · ${when(first)}</small>`],
    [L("Newest critter", "Neuester Critter"), `${crit(last)} <small>${plink(last.finder)} · ${when(last)}</small>`],
    ...pioneer.slice(0, 3).map(([n, k], i) => [(i ? "" : "🚩 ") + L("Species discovered first", "Arten als Erste/r entdeckt") + ` #${i + 1}`, `${plink(n)} · <b>${k}</b>`])])));

  // 5. element x habitat heat map
  const habs = Object.keys(META.habitats), els = ["", ...Object.keys(META.elements)];
  const cell = {}, habN = countBy(all, c => c.habitat);
  all.forEach(c => { const k = c.habitat + "|" + c.element; cell[k] = (cell[k] || 0) + 1; });
  boxes.push(box("🗺️ " + L("Element × habitat", "Element × Lebensraum") + ` <small>${L("share of the finds in each habitat", "Anteil der Funde je Lebensraum")}</small>`,
    `<div class="heatwrap"><table class="tbl heat"><thead><tr><th></th>${els.map(e => `<th title="${e ? esc(nm(META.elements[e])) : t("normal")}">${e ? META.elements[e].icon : "⚪"}</th>`).join("")}<th class="r">Σ</th></tr></thead><tbody>${
      habs.filter(h => habN[h]).map(h => `<tr><td>${META.habitats[h].icon} ${esc(nm(META.habitats[h]))}</td>${els.map(e => {
        const n = cell[h + "|" + e] || 0, f = n / habN[h];
        return `<td style="--h:${Math.min(1, f * (e ? 4 : 1.2)).toFixed(2)}" title="${fmt(n)}">${n ? Math.round(100 * f) : ""}</td>`;
      }).join("")}<td class="r">${fmt(habN[h])}</td></tr>`).join("")}</tbody></table></div>`, true));

  // 6. where critters end up
  const moved = all.filter(c => c.finder !== c.owner);
  const collector = Object.entries(countBy(moved.filter(c => vis(c.owner)), c => c.owner)).sort((a, b) => b[1] - a[1])[0];
  const giver = Object.entries(countBy(moved.filter(c => c.finder !== "-" && vis(c.finder)), c => c.finder)).sort((a, b) => b[1] - a[1])[0];
  const nicks = all.filter(c => c.nick);
  const longNick = nicks.filter(c => vis(c.owner)).sort((a, b) => b.nick.length - a.nick.length)[0];
  const rarityMix = countBy(all, c => rare(c.species));
  boxes.push(box("🧳 " + L("Travels & names", "Reisen & Namen"), kv([
    [L("Critters now owned by someone else than the finder", "Critter, die jetzt jemand anderem gehören als dem Finder"), `<b>${fmt(moved.length)}</b> (${pct(moved.length, all.length)})`],
    collector && [L("Most critters from others", "Meiste Critter von anderen"), `${plink(collector[0])} · ${fmt(collector[1])}`],
    giver && [L("Most critters given away", "Meiste Critter weitergegeben"), `${plink(giver[0])} · ${fmt(giver[1])}`],
    [L("Nicknamed critters", "Critter mit Spitznamen"), `${fmt(nicks.length)} (${pct(nicks.length, all.length)})`],
    longNick && [L("Longest nickname", "Längster Spitzname"), `“${esc(longNick.nick)}” <small>${plink(longNick.owner)}</small>`],
    ...["common", "uncommon", "rare", "legendary"].filter(r => rarityMix[r]).map(r => [rarityLabel(r), `${fmt(rarityMix[r])} (${pct(rarityMix[r], all.length)})`])])));

  // 7. duels by element
  const dEl = {};
  let duels = 0, upsets = 0;
  P.forEach(p => p.duelList.forEach(d => {
    duels++;
    const e = d.mine.element;
    dEl[e] = dEl[e] || [0, 0]; dEl[e][1]++; if (d.won) dEl[e][0]++;
    if (d.won && rare(d.mine.species) === "common" && rare(d.theirs.species) !== "common") upsets++;
  }));
  if (duels) boxes.push(box("⚔️ " + L("Duels by element", "Duelle nach Element") + ` <small>${fmt(duels / 2)} ${duels / 2 === 1 ? L("duel", "Duell") : L("duels", "Duelle")}</small>`,
    `<table class="tbl"><tbody>${Object.entries(dEl).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1]).map(([e, [w, n]]) =>
      `<tr><td>${elName(e)}</td><td class="r">${w}/${n}</td><td class="r"><b>${pct(w, n)}</b></td></tr>`).join("")}</tbody></table>
     ${kv([[L("Upsets (a common beat a rarer critter)", "Überraschungen (ein gewöhnlicher schlug einen selteneren)"), fmt(upsets)]])}`));

  // 8. strawberries
  const buys = {};
  P.forEach(p => Object.entries(p.buys || {}).forEach(([k, n]) => buys[k] = (buys[k] || 0) + n));
  const tb = P.reduce((a, p) => a + berries(p), 0);
  if (tb) {
    const top = P.filter(p => !p.hidden && berries(p)).sort((a, b) => berries(b) - berries(a));
    boxes.push(box("🍓 " + L("Strawberry economy", "Erdbeer-Wirtschaft"), kv([
      [L("Spent in total", "Insgesamt ausgegeben"), `<b>${fmt(tb)}</b> 🍓`],
      ...Object.entries(buys).sort((a, b) => b[1] - a[1]).map(([k, n]) => [TXT[LANG].items[k] || esc(k), `${fmt(n)}×`]),
      ...top.slice(0, 3).map((p, i) => [["🥇", "🥈", "🥉"][i] + " " + plink(p.name), `${fmt(berries(p))} 🍓 <small>· ${(berries(p) / Math.max(1, p.explores)).toFixed(0)} ${L("per explore", "pro Erkundung")}</small>`])])));
  }

  // 9. odd facts
  const bySp = countBy(all, c => c.species);
  const common = Object.entries(bySp).sort((a, b) => b[1] - a[1]);
  const rarestFound = common.filter(([s]) => rare(s) !== "legendary").slice(-1)[0];
  const shinyGaps = all.filter(c => c.shiny && c.tries > 0).map(c => c.tries);
  const median = a => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : 0; };
  const pctComplete = P.filter(p => !p.hidden).map(p => [p.name, p.speciesSet.size / ORDER.length]).sort((a, b) => b[1] - a[1])[0];
  const allShinyOdds = Math.pow(255 / 256, all.length);
  boxes.push(box("🤯 " + L("Odd facts", "Kuriose Fakten"), kv([
    [L("Most common critter", "Häufigster Critter"), `${esc(nm(SPECIES[common[0][0]].name))} · ${fmt(common[0][1])}×`],
    rarestFound && [L("Rarest non-legendary seen so far", "Seltenster Nicht-Legendärer bisher"), `${esc(nm(SPECIES[rarestFound[0]].name))} · ${fmt(rarestFound[1])}×`],
    shinyGaps.length ? [L("Median wait for a shiny", "Median-Wartezeit auf ein Shiny"), `${fmt(median(shinyGaps))} ${t("tries")} <small title="${L("half of all shinies come within 177 tries (256 × ln 2); the average is 256", "die Hälfte aller Shinys kommt innerhalb von 177 Versuchen (256 × ln 2); der Durchschnitt ist 256")}">(${L("theory", "Theorie")}: 177 · ${shinyGaps.length} ${L("shinies", "Shinys")})</small>`] : null,
    pctComplete && [L("Closest to a full Critterdex", "Am nächsten am vollen Critterdex"), `${plink(pctComplete[0])} · ${pct(pctComplete[1], 1)}`],
    [L("Chance of zero shinies in this many finds", "Chance auf null Shinys bei so vielen Funden"), allShinyOdds < 1e-3 ? "< " + (0.1).toLocaleString(LANG) + "%" : pct(allShinyOdds, 1)],
    [L("OG finds (before effects were tracked)", "OG-Funde (vor der Effekt-Speicherung)"), `${fmt(all.filter(c => !c.fx).length)} <small>· ${pct(all.filter(c => !c.fx).length / (all.length || 1), 1)}</small>`],
    [L("If all critters stood in a line (32 px each)", "Alle Critter in einer Reihe (je 32 px)"), `${(all.length * 32 / 3780).toLocaleString(LANG, { maximumFractionDigits: 1 })} m ${L("of screen", "Bildschirm")}`],
    [L("Stardust in the game right now", "Sternenstaub gerade im Spiel"), `✨ ${fmt(P.reduce((a, p) => a + p.stardust, 0))} <small>· ${L("explores", "Erkundungen")} ${fmt(P.reduce((a, p) => a + p.explores, 0))}</small>`]])));

  return `<h2>🤓 ${L("Nerd corner", "Nerd-Ecke")} <small>${L("every number we can squeeze out of the data", "jede Zahl, die sich aus den Daten pressen lässt")}</small></h2><div class="nerds">${boxes.filter(b => b.includes("nerd wide")).concat(boxes.filter(b => !b.includes("nerd wide"))).join("")}</div>`;
}

function ogChip(c) {
  return c.fx ? "" : ` <span class="og" title="${esc(L("OG find: made before the game recorded effects (shop explore, charm, lure, buddy …)", "OG-Fund: entstanden, bevor das Spiel Effekte gespeichert hat (Shop-Erkundung, Glücksbringer, Köder, Buddy …)"))}">OG</span>`;
}

function playerStats(p) {
  const bySp = countBy(p.list, c => c.species), byHab = countBy(p.list, c => c.habitat), byEl = countBy(p.list.filter(c => c.element), c => c.element);
  const fav = Object.entries(bySp).sort((a, b) => b[1] - a[1])[0], favHab = Object.entries(byHab).sort((a, b) => b[1] - a[1])[0];
  const firstFind = p.list.reduce((a, c) => !a || c.time < a.time ? c : a, null);
  const sh = p.list.filter(c => c.shiny && c.tries).sort((a, b) => a.tries - b.tries)[0];
  const found = DATA.players.flatMap(q => q.list).filter(c => c.finder === p.name), foundSh = found.filter(c => c.shiny).length;
  const exp = found.length / 256;                           // 1 in 256 per critter the player found
  const expected = exp.toLocaleString(LANG, { maximumSignificantDigits: 2 });
  const factor = exp > 0 ? foundSh / exp : 0;
  const luckLine = foundSh === 0 ? "" : factor >= 1.5 ? t("luckier", Math.round(factor).toLocaleString(LANG))
    : factor >= .67 ? t("luckAvg") : t("luckLess");
  const elRows = [["⚪ " + t("noneEl"), p.list.filter(c => !c.element).length, "#a59fc4"],
    ...Object.entries(META.elements).map(([e, v]) => [v.icon + " " + esc(nm(v)), byEl[e] || 0, META.element_glow[e]])];
  return `<h2>📊 ${t("playerStats")}</h2>
    <div class="boards">
      ${`<div class="board rec"><h3>❤️ ${t("fav")}</h3><div>${fav ? `${esc(nm(SPECIES[fav[0]].name))} — <b>${fav[1]}×</b>` : t("none0")}</div></div>`}
      ${`<div class="board rec"><h3>🗺️ ${t("favhab")}</h3><div>${favHab && META.habitats[favHab[0]] ? `${META.habitats[favHab[0]].icon} ${esc(nm(META.habitats[favHab[0]]))} — <b>${favHab[1]}×</b>` : t("none0")}</div></div>`}
      ${`<div class="board rec"><h3>📅 ${t("first")}</h3><div>${firstFind ? `${esc(critterName(firstFind))} — ${esc(firstFind.date)}` : t("none0")}</div></div>`}
      ${`<div class="board rec"><h3>🍀 ${t("luck")}</h3><div>${t("luckNote", foundSh, expected)}${luckLine ? `<br><b>${luckLine}</b>` : ""}${sh ? `<br>${t("luckiest")}: <b>${fmt(sh.tries)}</b> ${t("tries")}` : ""}</div></div>`}
    </div>
    <div class="board" style="margin-top:14px"><h3>🌈 ${t("elements")}</h3>${bars(elRows, p.list.length)}</div>`;
}

function renderFilters(p) {
  const has = f => p.list.some(f), opt = (v, l, cur) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(l)}</option>`;
  const spSeen = ORDER.filter(x => p.speciesSet.has(x)).sort((a, b) => nm(SPECIES[a].name).localeCompare(nm(SPECIES[b].name), LANG));
  const kinds = [...critterKinds(), ["looks", "🌟 " + L("Special looks", "Besondere Looks")], ["fed", "🍽️ " + L("Fed", "Gefüttert")], ["dupe", "🔁 " + L("Duplicates", "Doppelte")]]
    .filter(([k]) => has(c => invMatchKind(p, c, k)));
  const sorts = [["new", L("Newest first", "Neueste zuerst")], ["old", L("Oldest first", "Älteste zuerst")], ["rare", L("Rarest first", "Seltenste zuerst")], ["common", L("Most common first", "Häufigste zuerst")],
    ["name", L("Name A–Z", "Name A–Z")], ["dex", L("Critterdex order", "Critterdex-Reihenfolge")], ["most", L("Most owned species first", "Meiste einer Art zuerst")],
    ["el", L("By element", "Nach Element")], ["hab", L("By habitat", "Nach Lebensraum")], ["fed", L("Most fed first", "Meistgefüttert zuerst")]];
  $("#filters").innerHTML = `<div class="db-f">
      <input id="inv-q" type="search" placeholder="${esc(L("Name, nickname or #number…", "Name, Spitzname oder #Nummer…"))}" value="${esc(INV.q)}">
      <select id="inv-sp">${opt("", L("All species", "Alle Arten"), INV.sp)}${spSeen.map(x => opt(x, nm(SPECIES[x].name), INV.sp)).join("")}</select>
      <select id="inv-el">${opt("*", L("All elements", "Alle Elemente"), INV.el)}${opt("", L("No element", "Kein Element"), INV.el)}${Object.entries(META.elements).filter(([e]) => has(c => c.element === e)).map(([e, v]) => opt(e, v.icon + " " + nm(v), INV.el)).join("")}</select>
      <select id="inv-hab">${opt("", L("All habitats", "Alle Lebensräume"), INV.hab)}${Object.keys(META.habitats).filter(h => has(c => c.habitat === h)).map(h => opt(h, META.habitats[h].icon + " " + nm(META.habitats[h]), INV.hab)).join("")}</select>
      <select id="inv-sort" aria-label="${esc(L("Sort", "Sortieren"))}">${sorts.map(([v, l]) => opt(v, "↕ " + l, INV.sort)).join("")}</select>
    </div>
    <div class="filters">${[["", t("all")], ...kinds].map(([k, l]) => `<button class="chip" data-k="${esc(k)}">${esc(l)}</button>`).join("")}</div><div class="db-n" id="inv-n"></div>`;
  const upd = () => { SHOWN = 120; invChips(p); renderList(p); };
  $("#inv-q").oninput = e => { INV.q = e.target.value; upd(); };
  for (const k of ["sp", "el", "hab", "sort"]) $("#inv-" + k).onchange = e => { INV[k] = e.target.value; upd(); };
  $("#filters").querySelectorAll(".chip").forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (!k) { invReset(); renderFilters(p); SHOWN = 120; renderList(p); return; }           // "All" clears everything
    INV.kinds = INV.kinds.includes(k) ? INV.kinds.filter(x => x !== k) : [...INV.kinds, k]; upd();
  });
  invChips(p);
  // the profile's ✨ / 👑 / 🌟 boxes open a luck pop-up
  document.querySelectorAll(".stat-f").forEach(b => b.onclick = b.onkeydown = ev => {
    if (ev.type === "keydown" && ev.key !== "Enter") return;
    luckPop(p, b.dataset.f);
  });
}

// ---------- luck pop-up: how lucky is this player with shinies / legendaries / special looks? ----------
// chance to get at least k when lam are expected (Poisson)
function atLeast(k, lam) { let term = Math.exp(-lam), cdf = 0; for (let i = 0; i < k; i++) { cdf += term; term *= lam / (i + 1); } return Math.max(0, 1 - cdf); }
function luckVerdict(k, lam) {
  if (lam <= 0) return "";
  if (k >= lam) {
    const pr = atLeast(k, lam);
    if (k === 0 || pr > .5) return L("right on average", "genau im Durchschnitt");
    const top = pr < .001 ? "0.1" : pr < .01 ? (pr * 100).toFixed(1) : Math.max(1, Math.round(pr * 100));
    return L(`🍀 Luckier than ${100 - top < 99.9 ? 100 - top : 99.9}% of players would be (only ${top}% get this many or more).`,
      `🍀 Mehr Glück als ${100 - top < 99.9 ? 100 - top : 99.9} % der Spieler (nur ${top} % schaffen so viele oder mehr).`);
  }
  const pr = 1 - atLeast(k + 1, lam);
  return pr > .5 ? L("right on average", "genau im Durchschnitt")
    : L(`🌧️ A bit unlucky so far: ${Math.round((1 - pr) * 100)}% of players would have more by now.`, `🌧️ Bisher etwas Pech: ${Math.round((1 - pr) * 100)} % der Spieler hätten jetzt schon mehr.`);
}
// luck over time: (found so far) - (expected so far) after every own find; above 0 = luckier than average
function luckChart(own, hitOf, probOf, icon) {
  const fs = own.slice().sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.num - b.num);
  if (fs.length < 5) return "";
  let got = 0, exp = 0;
  const pts = [{ i: 0, v: 0, got: 0, exp: 0, c: null }];
  fs.forEach((c, i) => { exp += probOf(c); const hit = !!hitOf(c); if (hit) got++; pts.push({ i: i + 1, v: got - exp, got, exp, c, hit }); });
  const W = 520, H = 170, padL = 34, padR = 10, padT = 12, padB = 22;
  const lo = Math.min(-1, ...pts.map(q => q.v)), hi = Math.max(1, ...pts.map(q => q.v));
  const X = i => padL + (W - padL - padR) * i / fs.length, Y = v => padT + (H - padT - padB) * (hi - v) / (hi - lo);
  const path = pts.map((q, n) => `${n ? "L" : "M"}${X(q.i).toFixed(1)},${Y(q.v).toFixed(1)}`).join("");
  const area = `${path}L${X(fs.length).toFixed(1)},${Y(0).toFixed(1)}L${X(0).toFixed(1)},${Y(0).toFixed(1)}Z`;
  const step = Math.max(1, Math.ceil((hi - lo) / 4)), ticks = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v);
  const d = c => c && c.date ? new Date(c.date).toLocaleDateString(LANG, { day: "numeric", month: "short" }) : "";
  const fmt = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toLocaleString(LANG, { maximumFractionDigits: 1 });
  return `<div class="luck-chart" data-pts='${JSON.stringify(pts.map(q => [q.i, +q.v.toFixed(3), q.got, +q.exp.toFixed(2), q.c ? d(q.c) : "", q.hit ? 1 : 0]))}'
      data-geo='${JSON.stringify({ W, padL, padR, n: fs.length })}'>
    <div class="lc-head">${L("Luck over time", "Glück im Verlauf")} <span>${L("above 0 = more than expected", "über 0 = mehr als erwartet")}</span></div>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L("Found minus expected after every find", "Gefunden minus erwartet nach jedem Fund")}">
      <defs><clipPath id="lc-up"><rect x="0" y="0" width="${W}" height="${Y(0)}"/></clipPath><clipPath id="lc-dn"><rect x="0" y="${Y(0)}" width="${W}" height="${H}"/></clipPath></defs>
      ${ticks.map(v => `<line class="lc-grid" x1="${padL}" x2="${W - padR}" y1="${Y(v)}" y2="${Y(v)}"/><text class="lc-ax" x="${padL - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v)}</text>`).join("")}
      <path class="lc-area up" d="${area}" clip-path="url(#lc-up)"/><path class="lc-area dn" d="${area}" clip-path="url(#lc-dn)"/>
      <line class="lc-zero" x1="${padL}" x2="${W - padR}" y1="${Y(0)}" y2="${Y(0)}"/>
      <path class="lc-line" d="${path}"/>
      ${pts.filter(q => q.hit).map(q => `<circle class="lc-hit" cx="${X(q.i)}" cy="${Y(q.v)}" r="4.5"/>`).join("")}
      <text class="lc-ax" x="${padL}" y="${H - 6}">${d(fs[0])}</text>
      <text class="lc-ax" x="${W - padR}" y="${H - 6}" text-anchor="end">${d(fs[fs.length - 1])}</text>
      <line class="lc-cross" x1="0" x2="0" y1="${padT}" y2="${H - padB}" style="display:none"/>
      <circle class="lc-dot" r="4" style="display:none"/>
    </svg>
    <div class="lc-tip" style="display:none"></div>
  </div>`;
}
function luckChartHover(root) {
  const box = root.querySelector(".luck-chart"); if (!box) return;
  const pts = JSON.parse(box.dataset.pts), g = JSON.parse(box.dataset.geo), svg = box.querySelector("svg");
  const cross = svg.querySelector(".lc-cross"), dot = svg.querySelector(".lc-dot"), tip = box.querySelector(".lc-tip");
  const ys = [...svg.querySelectorAll(".lc-line")][0].getAttribute("d").match(/-?[\d.]+,-?[\d.]+/g).map(s => +s.split(",")[1]);
  const show = ev => {
    const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * g.W;
    const i = Math.max(0, Math.min(g.n, Math.round((x - g.padL) / (g.W - g.padL - g.padR) * g.n)));
    const [n, v, got, exp, date, hit] = pts[i], px = g.padL + (g.W - g.padL - g.padR) * n / g.n;
    cross.setAttribute("x1", px); cross.setAttribute("x2", px); cross.style.display = "";
    dot.setAttribute("cx", px); dot.setAttribute("cy", ys[i]); dot.style.display = "";
    const ahead = v >= 0 ? L(`${v.toFixed(1)} ahead`, `${v.toFixed(1)} vorne`) : L(`${(-v).toFixed(1)} behind`, `${(-v).toFixed(1)} hinten`);
    tip.innerHTML = `<b>${n ? L(`Find ${n}`, `Fund ${n}`) : L("Start", "Start")}${date ? " · " + esc(date) : ""}</b>${hit ? " ⭐" : ""}<br>${got} ${L("found", "gefunden")} · ${exp.toLocaleString(LANG, { maximumFractionDigits: 2 })} ${L("expected", "erwartet")}<br>${ahead}`;
    tip.style.display = ""; const left = px / g.W * r.width;
    tip.style.left = Math.min(r.width - 170, Math.max(0, left - 85)) + "px";
  };
  svg.addEventListener("pointermove", show);
  svg.addEventListener("pointerdown", show);
  svg.addEventListener("pointerleave", () => { cross.style.display = dot.style.display = tip.style.display = "none"; });
}

const LOOKS_START = "2026-12-14T04:36:00Z";          // special looks exist since then: older finds had no chance
function luckPop(p, kind) {
  if (!IDX) buildIdx();
  const own = DATA.players.flatMap(q => q.list).filter(c => c.finder === p.name && (kind !== "looks" || c.time >= LOOKS_START)), fmtN = x => x.toLocaleString(LANG, { maximumFractionDigits: x < 10 ? 2 : 0 });
  const isLeg = c => SPECIES[c.species] && SPECIES[c.species].rarity === "legendary";
  let icon, title, k, lam, lines = [], list, hitOf, probOf;
  if (kind === "shiny") {
    list = p.list.filter(c => c.shiny); k = own.filter(c => c.shiny).length; lam = own.length / 256;
    hitOf = c => c.shiny; probOf = () => 1 / 256;
    icon = "✨"; title = L("Shinies", "Shinies");
    lines.push(L("Every critter found has a 1 in 256 chance to be shiny.", "Jeder gefundene Critter ist mit 1 zu 256 ein Shiny."));
    const tries = list.filter(c => c.tries > 0).map(c => c.tries);
    if (tries.length) lines.push(L(`Fastest shiny: after ${Math.min(...tries)} tries · longest wait: ${Math.max(...tries)} tries.`, `Schnellstes Shiny: nach ${Math.min(...tries)} Versuchen · längste Wartezeit: ${Math.max(...tries)} Versuche.`));
    lines.push(L(`${p.sinceShiny} explores since the last shiny (on average one comes every 256).`, `${p.sinceShiny} Erkundungen seit dem letzten Shiny (im Schnitt kommt alle 256 eins).`));
  } else if (kind === "legendary") {
    list = p.list.filter(isLeg); k = own.filter(isLeg).length;
    probOf = c => Object.entries(habOdds(c.habitat, c.time)).filter(([s]) => isLegSp(s)).reduce((b, [, v]) => b + v, 0);
    hitOf = isLeg;
    lam = own.reduce((a, c) => a + probOf(c), 0);
    icon = "👑"; title = L("Legendaries", "Legendäre");
    lines.push(L("A legendary appears 1 in 128 finds in its own habitat, 3 in 256 on Starfall Peak.", "Ein Legendärer erscheint bei 1 von 128 Funden in seinem Lebensraum, auf dem Sternenfall bei 3 von 256."));
    const kinds = new Set(list.map(c => c.species)).size;
    lines.push(L(`${kinds} of ${ORDER.filter(s => SPECIES[s].rarity === "legendary").length} different legendaries collected.`, `${kinds} von ${ORDER.filter(s => SPECIES[s].rarity === "legendary").length} verschiedenen Legendären gesammelt.`));
  } else {
    list = p.list.filter(c => looksOf(c).length); k = own.filter(c => looksOf(c).length).length;
    const known = Object.entries(LOOKS).filter(([m, v]) => v[1] > 0 && (m !== "glitch"));
    const pl = 1 - known.reduce((a, [, v]) => a * (1 - v[1]), 1);
    lam = own.length * pl; hitOf = c => looksOf(c).length > 0; probOf = () => pl;
    icon = "🌟"; title = L("Special looks", "Besondere Looks");
    const seen = [...new Set(list.flatMap(looksOf))];
    lines.push(seen.map(m => `${LOOKS[m][0]} ${m === "glitch" ? "1/???" : "1/" + Math.round(1 / LOOKS[m][1]).toLocaleString(LANG)}`).join(" · "));
    lines.push(L("Special looks exist since 14 December 2026. Only finds since then count here.", "Besondere Looks gibt es seit dem 14. Dezember 2026. Hier zählen nur Funde seitdem."));
  }
  const z = document.createElement("div");
  z.className = "luck-pop";
  z.innerHTML = `<div class="luck-in" role="dialog"><button class="luck-x" aria-label="close">✕</button>
    <div class="luck-big">${icon} ${k}</div><h3>${esc(title)} · ${esc(p.name)}</h3>
    <div class="luck-exp">${L(`${k} found · ${fmtN(lam)} expected from ${own.length.toLocaleString(LANG)} own finds`, `${k} gefunden · ${fmtN(lam)} erwartet bei ${own.length.toLocaleString(LANG)} eigenen Funden`)}</div>
    <div class="luck-v">${esc(luckVerdict(k, lam))}</div>
    ${luckChart(own, hitOf, probOf, icon)}
    ${lines.map(x => `<p>${esc(x)}</p>`).join("")}
    ${(() => { const gone = own.filter(hitOf).filter(c => c.owner !== p.name).length;
      return gone ? `<p>${esc(L(`${gone} of them now belong${gone === 1 ? "s" : ""} to someone else (gift, trade or duel).`, `${gone} davon ${gone === 1 ? "gehört" : "gehören"} jetzt jemand anderem (Geschenk, Tausch oder Duell).`))}</p>` : ""; })()}
    ${list.length ? `<div class="luck-list">${list.slice(-24).reverse().map(c => `<button class="luck-c" data-num="${c.num}" title="#${c.num} ${esc(critterName(c))}">${sprite(c.species, variantOf(c), { scale: 1.6, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}</button>`).join("")}</div>
      <button class="chip on luck-all">${L("Show them in the collection ↓", "In der Sammlung zeigen ↓")}</button>` : ""}</div>`;
  const close = () => z.remove();
  z.onclick = e => { if (e.target === z || e.target.closest(".luck-x")) close(); };
  document.addEventListener("keydown", function esc1(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc1); } });
  const toList = () => { close(); invReset({ kinds: [kind] }); SHOWN = 120; renderFilters(p); renderList(p); };
  z.querySelectorAll(".luck-c").forEach(b => b.onclick = () => {
    toList();
    const it = document.querySelector(`#list .item[data-num="${b.dataset.num}"]`);
    if (it) { it.scrollIntoView({ behavior: "smooth", block: "center" }); it.click(); }
  });
  const all = z.querySelector(".luck-all"); if (all) all.onclick = () => { toList(); $("#filters").scrollIntoView({ behavior: "smooth", block: "start" }); };
  document.body.appendChild(z);
  luckChartHover(z);
}

const kindKey = c => [c.species, c.element || "", c.shiny ? 1 : 0].join("|");
function invMatchKind(p, c, k) {
  if (k === "fed") return c.fed > 0;
  if (k === "dupe") {                                       // same species, element and shiny more than once
    if (!p.kindN || p.kindNOf !== p.list) { p.kindN = countBy(p.list, kindKey); p.kindNOf = p.list; }
    return p.kindN[kindKey(c)] > 1;
  }
  return dbMatchKind(c, k);
}
function invRows(p, o) {
  const q = o.q.trim().toLowerCase(), num = /^#?\d+$/.test(q) ? +q.replace("#", "") : 0;
  return p.list.filter(c => (!o.sp || c.species === o.sp) && (o.el === "*" || (c.element || "") === o.el) && (!o.hab || c.habitat === o.hab)
    && o.kinds.every(k => invMatchKind(p, c, k))
    && (!q || c.num === num || critterName(c).toLowerCase().includes(q) || (c.nick || "").toLowerCase().includes(q)
      || (SPECIES[c.species].name.en + " " + SPECIES[c.species].name.de).toLowerCase().includes(q)));
}
// grey out what can't be added: impossible together, or nothing in this collection would be left
function invChips(p) {
  $("#filters").querySelectorAll(".chip").forEach(b => { const k = b.dataset.k;
    if (!k) return setChip(b, !invFiltered(), false, "");
    const no = kindImpossible(k, INV.kinds, INV.sp);
    setChip(b, INV.kinds.includes(k), no || !invRows(p, { ...INV, kinds: [...INV.kinds, k] }).length,
      no ? L("Can't be combined with your selection", "Geht nicht zusammen mit deiner Auswahl") : L("No critter here has this combination", "Kein Critter hier hat diese Kombination"));
  });
  for (const [k, all] of [["sp", ""], ["el", "*"], ["hab", ""]]) {
    const left = new Set(invRows(p, { ...INV, [k]: all }).map(c => k === "sp" ? c.species : k === "el" ? c.element || "" : c.habitat));
    [...$("#inv-" + k).options].forEach(o => { o.disabled = o.value !== all && o.value !== INV[k] && !left.has(o.value); });
  }
}
function invSort(p, rows) {
  const desc = f => { const v = new Map(rows.map(c => [c, f(c)])); return (a, b) => (v.get(a) === v.get(b) ? 0 : v.get(b) > v.get(a) ? 1 : -1) || b.num - a.num; };
  const dex = c => ORDER.indexOf(c.species), elO = ["", ...Object.keys(META.elements)], habO = Object.keys(META.habitats), name = c => nm(SPECIES[c.species].name);
  const n = INV.sort === "most" ? countBy(p.list, c => c.species) : null;
  const by = { new: (a, b) => b.num - a.num, old: (a, b) => a.num - b.num, rare: desc(c => critterOdds(c).odds), common: desc(c => -critterOdds(c).odds),
    name: (a, b) => name(a).localeCompare(name(b), LANG) || (a.element || "").localeCompare(b.element || "") || b.num - a.num,
    dex: (a, b) => dex(a) - dex(b) || elO.indexOf(a.element || "") - elO.indexOf(b.element || "") || b.num - a.num,
    most: (a, b) => n[b.species] - n[a.species] || dex(a) - dex(b) || b.num - a.num,
    el: (a, b) => (!a.element - !b.element) || elO.indexOf(a.element || "") - elO.indexOf(b.element || "") || dex(a) - dex(b) || b.num - a.num,
    hab: (a, b) => habO.indexOf(a.habitat) - habO.indexOf(b.habitat) || b.num - a.num, fed: (a, b) => (b.fed || 0) - (a.fed || 0) || b.num - a.num };
  return rows.sort(by[INV.sort] || by.new);
}
function renderList(p) {
  const rows = invSort(p, invRows(p, INV));
  $("#inv-n").innerHTML = invFiltered() ? `<b>${rows.length.toLocaleString(LANG)}</b> ${L("of", "von")} ${p.list.length.toLocaleString(LANG)} ${esc(L("critters", "Crittern"))}` : "";
  $("#list").innerHTML = rows.slice(0, SHOWN).map(c => {
    const h = META.habitats[c.habitat];
    return `<div class="item ${c.shiny ? "isshiny" : ""}" data-num="${c.num}" tabindex="0">${sprite(c.species, variantOf(c), { scale: 2, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}
      <div><div class="t"><em>#${c.num}</em>${c.friend ? "💖 " : ""}${esc(critterName(c))}${c.nick ? ` <b class="nick">“${esc(c.nick)}”</b>` : ""}${ogChip(c)}</div>
      <div class="m">${t("foundby")} ${c.finder === "-" ? t("deletedPlayer") : esc(c.finder)} · ${esc(c.date)}${h ? " · " + h.icon + " " + esc(nm(h)) : ""}</div></div></div>`;
  }).join("") || `<p class="empty">${t("none")}</p>`;
  $("#more").style.display = rows.length > SHOWN ? "" : "none";
  $("#list").querySelectorAll(".item[data-num]").forEach(it => it.onclick = e => {
    if (e.target.closest("a")) return;
    openCard(it, p.list.find(c => c.num === +it.dataset.num), p);
  });
}

// ------------------------------------------------------------------ one critter, every detail we know
const L = (en, de) => LANG === "de" ? de : en;
let IDX = null;
function buildIdx() {                                   // facts that need all players at once
  const all = [];
  DATA.players.forEach(p => p.list.forEach(c => { c.owner = p.name; all.push(c); }));
  all.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : a.num - b.num));
  const spN = {}, kind = {}, groups = {}, freq = {}, habTot = {}, elTot = {}, last = {}, seenSp = new Set(), finderN = {};
  all.forEach((c, i) => {
    c.gid = c.fixedId || i + 1;                         // 🌍 permanent number from the bot: n-th critter ever found
    c.nthSpecies = spN[c.species] = (spN[c.species] || 0) + 1;
    const k = c.species + "|" + c.element + "|" + (c.shiny ? 1 : 0);
    kind[k] = (kind[k] || 0) + 1;
    (groups[c.finder + "|" + c.time] = groups[c.finder + "|" + c.time] || []).push(c);
    freq[c.habitat + "|" + c.species] = (freq[c.habitat + "|" + c.species] || 0) + 1;
    habTot[c.habitat] = (habTot[c.habitat] || 0) + 1;
    elTot[c.element] = (elTot[c.element] || 0) + 1;
    const fk = c.finder + "|" + c.species;
    c.firstForFinder = !seenSp.has(fk); seenSp.add(fk);
    c.nthFind = finderN[c.finder] = (finderN[c.finder] || 0) + 1;
  });
  Object.values(groups).forEach(g => {
    g.sort((a, b) => a.num - b.num);
    const c = g[0], prev = last[c.finder];
    const gap = prev ? (Date.parse(c.time) - Date.parse(prev)) / 36e5 : 99;
    last[c.finder] = c.time;
    g.forEach(x => { x.group = g; x.restedGuess = gap >= 3; });     // first find after 3+ hours = first explore of a stream
  });
  all.forEach(c => { c.kindTotal = kind[c.species + "|" + c.element + "|" + (c.shiny ? 1 : 0)]; });
  IDX = { all, freq, habTot, elTot, total: all.length, spN };
}
function parseFx(s) {
  const o = { list: [] };
  String(s || "").split(",").filter(Boolean).forEach(x => { const i = x.indexOf(":"); if (i < 0) o.list.push(x); else o[x.slice(0, i)] = x.slice(i + 1); });
  return o;
}
const FX = {
  shop: ["🍓", "Strawberry Explore (channel points)", "Erdbeer-Erkundung (Kanalpunkte)"],
  rested: ["😴", "Well Rested: first explore of the stream, 2 critters", "Ausgeruht: erste Erkundung im Stream, 2 Critter"],
  wind: ["💨", "Second Wind: cooldown skipped", "Zweiter Atem: Abklingzeit übersprungen"],
  trio: ["🍀", "Lucky Trio: 2 extra critters", "Glückstrio: 2 Extra-Critter"],
  double: ["🐾", "Double Find: 1 extra critter", "Doppelfund: 1 Extra-Critter"],
  nest: ["🥚", "Dragon's Nest: 1 extra critter", "Drachennest: 1 Extra-Critter"],
  fresh: ["👣", "Fresh Tracks: more elements, double Stardust", "Frische Spuren: mehr Elemente, doppelter Sternenstaub"],
  lure: ["🧲", "its element came from the Lure", "sein Element kam vom Köder"],
  bait: ["🍖", "Bait active: rare critters twice as often", "Lockfutter aktiv: seltene Critter doppelt so oft"],
  charm: ["🍀", "Shiny Charm active", "Shiny-Glücksbringer aktiv"],
  burst: ["🎆", "Stardust Burst ×3", "Sternenregen ×3"],
  pack: ["🤝", "Pack Explorer +2 Stardust (someone else explored too)", "Rudelforscher +2 Sternenstaub (jemand anderes hat auch erkundet)"],
  phoenix: ["🔥", "Phoenix Chick: ×3 Stardust", "Phönixküken: ×3 Sternenstaub"],
  whale: ["🐋", "Star Whale: ×2 Stardust", "Sternenwal: ×2 Sternenstaub"],
  paint: ["🎨", "painted! It was plain, the Graffiti Chameleon gave it its element", "bemalt! Er war schlicht, das Graffiti-Chamäleon gab ihm sein Element"],
  new: ["🆕", "first of its kind for the finder", "der erste seiner Art für den Finder"],
  swarm: ["🌀", "Swarm bonus: an extra critter from the Critter Swarm", "Schwarm-Bonus: ein Extra-Critter aus dem Critter-Schwarm"],
  swarmon: ["🌀", "a Critter Swarm was going on", "ein Critter-Schwarm war gerade los"],
  xmas: ["🎅", "Christmas look: 1 in 16, only 1–31 December", "Weihnachts-Look: 1 zu 16, nur 1.–31. Dezember"],
  xmasrare: ["🎅", "Rare Christmas hat: 1 in 64, only 1–31 December", "Seltene Weihnachtsmütze: 1 zu 64, nur 1.–31. Dezember"] };
const fxLine = (k, extra) => `<li><span>${FX[k][0]}</span>${esc(L(FX[k][1], FX[k][2]))}${extra || ""}</li>`;
function ago(ms) {
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  return d >= 1 ? L(`${d} day${d > 1 ? "s" : ""} ago`, `vor ${d} Tag${d > 1 ? "en" : ""}`) : h >= 1 ? L(`${h} h ago`, `vor ${h} Std.`) : L(`${m} min ago`, `vor ${m} Min.`);
}
const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
function oneIn(x) { return x >= 1e6 ? (x / 1e6).toLocaleString(LANG, { maximumFractionDigits: 1 }) + L(" million", " Mio.") : Math.round(x).toLocaleString(LANG); }
let CARD = null;
function closeCard() { if (CARD) { CARD.it.classList.remove("open"); CARD.el.remove(); CARD = null; } }
// 📖 dex entry per species, 😊 personality + favourite food per critter (rolled by the bot when it was found)
function dexLine(sp) { return sp.dex ? `<p class="dex">📖 ${esc(nm(sp.dex))}</p>` : ""; }
function traitsOf(c) {
  const pe = (META.personalities || [])[c.pers], fo = (META.foods || [])[c.food];
  if (!pe || !fo) return "";
  return `😊 <b>${esc(nm(pe))}</b> · ${esc(L("loves", "liebt"))} ${fo.icon} <b>${esc(nm(fo))}</b>`;
}
// 🧪 "How it was made": the rolls behind one real find, replayed like on "How to play"; the marker stops on what really happened
const HATS_START = "2026-12-13T16:50:00Z";           // Christmas hats exist since then (December only)
// every roll: { hd, sub, parts: [{ k, w, label, col }], k: what happened, text, set: what the critter gets }
function madeRolls(c) {
  const fx = parseFx(c.fx), has = k => fx.list.includes(k), sp = SPECIES[c.species], leg = isLegSp(c.species), o = habOdds(c.habitat, c.time), { pSp, pEl } = critterOdds(c);
  const pct = x => (x * 100).toLocaleString(LANG, { maximumFractionDigits: x < 0.1 ? 1 : 0 }) + "%", one = n => t("oneIn", oneIn(n)), no = L("no", "nein"), rolls = [];
  const add = (hd, sub, parts, k, text, set) => { const l = parts.filter(p => p.w > 0); if (!l.some(p => p.k === k)) l.push({ ...(parts.find(p => p.k === k) || { k, label: String(k), col: MK_NO }), w: l.reduce((a, p) => a + p.w, 0) / 100 || 1 }); rolls.push({ hd, sub, parts: l, k, text, set }); };
  const spPart = s => ({ k: s, w: (o[s] || pSp) * (has("bait") && SPECIES[s].rarity === "rare" ? 2 : 1), label: IDX.spN[s] ? nm(SPECIES[s].name) : "???", col: MK_RAR[SPECIES[s].rarity] });
  const ids = Object.keys(o), legs = ids.filter(isLegSp), norm = ids.filter(s => !isLegSp(s)).sort((a, b) => o[b] - o[a]);
  const spHd = "🐾 " + L("Which critter?", "Welcher Critter?");
  if (has("swarm")) add(spHd, L("extra critter from the swarm", "Extra-Critter aus dem Schwarm"), [{ k: c.species, w: 1, label: "🌀 " + nm(sp.name), col: MK_RAR[sp.rarity] }], c.species, L("always the swarm's species", "immer die Art des Schwarms"), { species: c.species });
  else {
    const legN = c.habitat === "starfall_peak" ? 3 : legs.length || leg ? 2 : 0;
    add("👑 " + L("Legendary?", "Legendär?"), L("a tiny chance", "eine winzige Chance"), [{ k: 1, w: legN, label: "👑", col: "#ffd75e" }, { k: 0, w: 256 - legN, label: no, col: MK_NO }], leg ? 1 : 0, leg ? L("YES!", "JA!") + " · " + one(256 / legN) : no, {});
    const pool = leg ? [...new Set([...legs, c.species])] : [...new Set([...norm, c.species])];       // a visiting legendary isn't on the habitat's own list
    add(spHd, has("bait") ? "🍖 " + L("bait: rare ones twice as often", "Lockfutter: seltene doppelt so oft") : L("wider = more common", "breiter = häufiger"), pool.map(spPart), c.species,
      nm(sp.name) + (leg ? (pool.length === 1 ? " · " + L("only one lives here", "hier lebt nur einer") : "") : " · " + pct(pSp)), { species: c.species });
  }
  // element: the Lure takes half of the bar; the chameleon paints after a plain roll
  const paint = has("paint"), eo = elOdds(c.habitat, false, fx.weather), lure = fx.lureon && fx.lureon !== "cosmic" ? fx.lureon : "", got = paint ? "" : c.element || "", wx = WEATHER[fx.weather];
  const elName = e => META.elements[e].icon + " " + nm(META.elements[e]), elParts = Object.keys(META.elements).filter(e => !(e in eo)).map(e => ({ k: e, w: 0, label: elName(e), col: MK_EL[e] || MK_NO }));
  const sub = [lure ? "🧲 " + L("Lure active", "Köder aktiv") : "", wx ? wx[0] + " " + L("weather helps one element", "Wetter hilft einem Element") : "", has("fresh") ? "👣 " + L("Fresh Tracks: elements more often", "Frische Spuren: öfter Elemente") : ""].filter(Boolean).join(" · ");
  add("🌈 " + L("Element?", "Element?"), sub || L("depends on the habitat", "hängt vom Lebensraum ab"), Object.entries(eo).map(([e, w]) => ({ k: e, w: lure ? w / 2 + (e === lure ? .5 : 0) : w, label: e ? elName(e) : L("no element", "kein Element"), col: e ? MK_EL[e] : MK_NO })).concat(elParts),
    got, got ? elName(got) + " · " + pct(pEl) : no, { element: got });
  if (paint) add("🎨 " + L("Painted?", "Bemalt?"), L("Graffiti Chameleon buddy", "Graffiti-Chamäleon als Buddy"), ["fire", "water", "nature", "flower", "ice", "storm", "crystal", "light", "shadow"].map(e => ({ k: e, w: 10 / 9, label: elName(e), col: MK_EL[e] })).concat({ k: "", w: 90, label: no, col: MK_NO }), c.element, elName(c.element), { element: c.element });
  const sh = has("charm") ? 3 : 2;
  add("✨ Shiny?", has("charm") ? "🍀 " + L("Shiny Charm: ×1.5", "Shiny-Glücksbringer: ×1,5") : L("a tiny chance", "eine winzige Chance"), [{ k: 1, w: sh, label: "✨", col: "#ffd75e" }, { k: 0, w: 512 - sh, label: no, col: MK_NO }], c.shiny ? 1 : 0, c.shiny ? "SHINY! · " + one(512 / sh) : no, { shiny: c.shiny });
  if (c.xmas || (c.time >= HATS_START && new Date(c.time).getMonth() === 11)) {
    const col = c.xmas === true ? "red" : c.xmas || 0, hat = { blue: L("blue", "blau"), pink: "pink", cyan: L("cyan", "türkis"), red: L("red", "rot") };
    add("🎅 " + L("Christmas hat?", "Weihnachtsmütze?"), L("only in December", "nur im Dezember"), [["blue", 16 / 3, "#4a7dff"], ["pink", 16 / 3, "#ff7ac0"], ["cyan", 16 / 3, "#3fd6e0"], ["red", 63, "#d8343f"]].map(([k, w, cl]) => ({ k, w, col: cl, label: hat[k] })).concat({ k: 0, w: 945, label: no, col: MK_NO }),
      col, col ? "🎅 " + hat[col] + " · " + one(col === "red" ? 16 : 192) : no, { xmas: c.xmas });
  }
  // looks: only tiny / giant are always shown; any other look only gets a row on a critter that has it
  const lk = looksOf(c), size = lk.find(m => m === "tiny" || m === "giant") || 0, names = { tiny: L("tiny", "winzig"), giant: L("giant", "riesig"), retro: "Retro", holo: "Holo", ghost: L("Ghost", "Geist"), glitch: "Glitched" }, mods = size ? [size] : [];
  if (size || c.time >= LOOKS_START) add("🔍 " + L("Tiny or giant?", "Winzig oder riesig?"), L("1 in 64", "1 zu 64"), [{ k: "tiny", w: 1, label: names.tiny, col: "#ffd75e" }, { k: "giant", w: 1, label: names.giant, col: "#ff9d4a" }, { k: 0, w: 126, label: no, col: MK_NO }], size, size ? names[size] + "! · " + one(128) : no, { mods: mods.join(",") });
  lk.filter(m => m !== size).forEach(m => { mods.push(m);
    const q = m === "glitch" ? [{ k: 1, w: 1, label: "👾 ???", col: "#2fae6a" }] : [{ k: 1, w: LOOKS[m][1], label: LOOKS[m][0], col: "#ffd75e" }, { k: 0, w: 1 - LOOKS[m][1], label: no, col: MK_NO }];
    add(LOOKS[m][0] + " " + L("Special look?", "Besonderer Look?"), L("very, very rare", "sehr, sehr selten"), q, 1, names[m] + "! · " + (m === "glitch" ? t("oneIn", "???") : one(1 / LOOKS[m][1])), { mods: mods.join(",") }); });
  return rolls;
}
function madeBlock(c) {
  const h = META.habitats[c.habitat], g = c.group || [c], pos = (parseFx(c.fx).pos || (g.indexOf(c) + 1) + "/" + g.length).split("/");
  return `<div class="made-box"><h4>🥚 ${L("How it was made", "So ist er entstanden")} <small>${L("the rolls of this find in slow motion", "die Würfe dieses Funds in Zeitlupe")}</small></h4>
    <div class="mk"><div class="mk-stage"><div class="mk-box"><div class="mk-egg">🥚</div></div><div class="mk-nm">${h ? h.icon + " " + esc(nm(h)) : esc(c.habitat)}</div>
      <div class="mk-od">${pos[1] > 1 ? L(`critter ${pos[0]} of ${pos[1]} in this explore`, `Critter ${pos[0]} von ${pos[1]} dieser Erkundung`) : ""}</div><button class="mk-go">⏭ ${L("Skip", "Überspringen")}</button></div>
      <div class="made-rolls"></div></div>
    <p class="hint">${L("The results are real, the exact dice numbers aren't saved. Shown are the normal chances; skills and buddies can shift them a little.", "Die Ergebnisse sind echt, die genauen Würfelzahlen werden nicht gespeichert. Gezeigt sind die normalen Chancen; Skills und Buddys können sie etwas verschieben.")}</p></div>`;
}
async function madePlay(box, c) {
  const me = box.run = (box.run || 0) + 1, live = () => box.run === me && box.isConnected, $b = q => box.querySelector(q), stage = $b(".mk-stage"), go = $b(".mk-go"), rolls = madeRolls(c);
  let quick = matchMedia("(prefers-reduced-motion: reduce)").matches, skip; const skipped = new Promise(done => skip = done), wait = ms => quick ? Promise.resolve() : Promise.race([skipped, new Promise(done => setTimeout(done, ms))]);
  const now = { species: "", element: "", shiny: false, xmas: false, mods: "" };
  const draw = un => { $b(".mk-box").innerHTML = `<div class="mk-pop">${sprite(now.species, un ? "normal" : variantOf(now), { scale: 5, shiny: now.shiny && !un, unknown: un, xmas: now.xmas, mod: now.mods })}</div>`; $b(".mk-nm").textContent = un ? "???" : critterName(now); };
  if (!box.first) box.first = [$b(".mk-nm").textContent, $b(".mk-od").textContent];
  [$b(".mk-nm").textContent, $b(".mk-od").textContent] = box.first;
  $b(".mk-box").innerHTML = `<div class="mk-egg">🥚</div>`; stage.classList.add("mk-roll");
  $b(".made-rolls").innerHTML = rolls.map(r => `<div class="mk-st"><div class="mk-hd"><b>${r.hd}</b><small>${esc(r.sub)}</small><span class="mk-res"></span></div><div class="mk-bw"><div class="mk-bar"></div><i class="mk-mark"></i></div></div>`).join("");
  go.textContent = "⏭ " + L("Skip", "Überspringen"); go.onclick = () => { quick = true; skip(); };
  const rows = [...box.querySelectorAll(".mk-st")];
  for (let i = 0; i < rolls.length; i++) {
    const r = rolls[i], el = rows[i], bar = el.querySelector(".mk-bar"), tot = r.parts.reduce((a, p) => a + p.w, 0), hit = r.parts.findIndex(p => p.k === r.k), part = r.parts[hit];
    el.classList.add("now");
    bar.innerHTML = r.parts.map(p => `<span style="flex:${p.w / tot} 1 0;background:${p.col}" title="${esc(p.label)}">${p.w / tot > .055 ? esc(p.label) : ""}</span>`).join("");
    if (r.parts.length > 1) await mkSpin(bar, el.querySelector(".mk-mark"), bar.children[hit], .15 + Math.random() * .7, live, () => quick);
    if (!live()) return;
    el.classList.remove("now"); el.classList.add("done"); if (part.k && (part.w / tot < .02 || part.label.startsWith("👾"))) el.classList.add("win");
    el.querySelector(".mk-res").textContent = r.text;
    const first = !now.species && r.set.species; Object.assign(now, r.set);
    if (first) { stage.classList.remove("mk-roll"); if (!quick) { draw(true); await wait(900); if (!live()) return; } }
    if (now.species && (first || part.k)) draw();
    await wait(part.k ? 800 : 320); if (!live()) return;
  }
  const { odds } = critterOdds(c), tr = traitsOf(c);
  $b(".mk-nm").textContent = critterName(c);
  $b(".mk-od").innerHTML = (tr ? tr + "<br>" : "") + L("exactly this kind", "genau diese Sorte") + ": " + (isFinite(odds) ? "≈ " + t("oneIn", oneIn(odds)) : "👾 " + t("oneIn", "???"));
  go.textContent = "🔁 " + L("Watch again", "Nochmal ansehen"); go.onclick = () => madePlay(box, c);
}
// starts by itself as soon as it can be seen
function madeWatch(box, c) {
  box.querySelector(".mk-go").onclick = () => madePlay(box, c);
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); if (!box.run) madePlay(box, c); } }, { threshold: .6 });
  io.observe(box.querySelector(".mk-stage"));
}
function openCard(it, c, p) {
  const again = CARD && CARD.it === it;
  closeCard();
  if (again || !c) return;
  if (!IDX) buildIdx();
  const fx = parseFx(c.fx), has = k => fx.list.includes(k);
  const sp = SPECIES[c.species], h = META.habitats[c.habitat], when = new Date(c.time);
  const loc = LANG === "de" ? "de-DE" : "en-GB";
  const g = c.group || [c], pos = fx.pos || (g.length > 1 ? (g.indexOf(c) + 1) + "/" + g.length : "");
  // effects: recorded ones, or what the old data still shows
  let eff = [];
  const recorded = !!c.fx;
  if (recorded) {
    ["shop", "rested", "wind", "trio", "double", "nest", "fresh"].forEach(k => has(k) && eff.push(fxLine(k)));
    if (has("lure")) eff.push(fxLine("lure"));
    else if (fx.lureon) eff.push(`<li><span>🧲</span>${esc(L("Lure active", "Köder aktiv"))} (${META.elements[fx.lureon] ? META.elements[fx.lureon].icon + " " + esc(nm(META.elements[fx.lureon])) : ""})</li>`);
    if (WEATHER[fx.weather]) eff.push(`<li><span>${WEATHER[fx.weather][0]}</span>${esc(L(WEATHER[fx.weather][2], WEATHER[fx.weather][3]))}: ${META.elements[WEATHER[fx.weather][1]].icon} ${esc(L("critters showed up more often", "tauchte öfter auf"))}</li>`);
    ["bait", "charm", "paint", "burst", "pack", "phoenix", "whale", "new"].forEach(k => has(k) && eff.push(fxLine(k)));
    if (c.xmas) eff.push(c.xmas === "red" ? fxLine("xmas") : fxLine("xmasrare", ` (${esc(L(HAT_NAMES[c.xmas][0], HAT_NAMES[c.xmas][1]))})`));
    if (fx.star) eff.push(`<li><span>⭐</span>${esc(L("reached", "erreichte"))} ${"★".repeat(+fx.star)}</li>`);
  } else {
    const n = g.length, rested = c.restedGuess, extra = n - (rested ? 2 : 1);
    if (rested) eff.push(fxLine("rested", " <i>≈</i>"));
    if (extra === 1) eff.push(fxLine("double", " <i>≈</i>"));
    if (extra >= 2) eff.push(fxLine("trio", " <i>≈</i>"));
    if (c.firstForFinder) eff.push(fxLine("new"));
  }
  // buddy at the time
  let buddy = "";
  if (fx.buddy) {
    const [bs, be, bsh] = fx.buddy.split("/");
    if (SPECIES[bs]) buddy = `${sprite(bs, be || (bsh ? "shiny" : "normal"), { scale: 1, shiny: !!bsh })} ${esc((be && META.elements[be] ? META.elements[be].icon + " " + nm(META.elements[be]) + " " : "") + nm(SPECIES[bs].name))}`;
  }
  // odds
  const { pSp, pEl, pHat, lk, help, odds: kindOdds } = critterOdds(c);
  const together = g.filter(x => x !== c);
  const rows = [
    fx.clip && /^[\w-]+$/.test(fx.clip) ? [L("Clip", "Clip"), `<a class="clip" href="https://clips.twitch.tv/${fx.clip}" target="_blank" rel="noopener">🎬 ${L("Watch the moment", "Den Moment ansehen")}</a>`] : null,
    [L("Found by", "Gefunden von"), plink(c.finder) + (c.finder !== c.owner && c.finder !== "-" ? ` <small>· ${L("now owned by", "gehört jetzt")} ${plink(c.owner)} (${L("gift, trade or duel", "Geschenk, Tausch oder Duell")})</small>` : "")],
    [L("Critter ID", "Critter-ID"), `<b>🌍 #${fmt(c.gid)}</b> <small>· ${L(`the ${ordinal(c.gid)} critter ever found`, `der ${fmt(c.gid)}. Critter überhaupt`)}</small>`],
    [L("When", "Wann"), esc(when.toLocaleString(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" })) + ` <small>· ${ago(Date.now() - when)}</small>`],
    [L("Where", "Wo"), h ? h.icon + " " + esc(nm(h)) : esc(c.habitat)],
    [L("Rarity", "Seltenheit"), rarityLabel(sp.rarity) + (c.shiny ? ` · ✨ Shiny${c.tries ? ` ${L("after", "nach")} <b>${fmt(c.tries)}</b> ${t("tries")}` : ""}` : "")],
    [L("Element", "Element"), c.element ? META.elements[c.element].icon + " " + esc(nm(META.elements[c.element])) : t("normal")],
    traitsOf(c) ? [L("Personality", "Persönlichkeit"), traitsOf(c)] : null,
    c.fed ? [L("Fed", "Gefüttert"), `🍽️ <b>${fmt(c.fed)}×</b>`] : null,
    c.friend ? [L("Best friends", "Beste Freunde"), `💖 ${L("since", "seit")} <b>${esc(new Date(c.friend + "T12:00:00").toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" }))}</b>`] : null,
    pos ? [L("Find", "Fund"), `${pos.split("/")[0]} ${L("of", "von")} ${pos.split("/")[1]} ${L("in one explore", "in einer Erkundung")}`] : null,
    together.length ? [L("Found together with", "Zusammen gefunden mit"), together.map(x => `${sprite(x.species, variantOf(x), { scale: 1, shiny: x.shiny, xmas: x.xmas, mod: x.mods })} ${esc(critterName(x))}`).join(", ")] : null,
    buddy ? [L("Buddy at the time", "Buddy damals"), buddy] : null,
    fx.dust ? [L("Stardust from this explore", "Sternenstaub dieser Erkundung"), "✨ " + fx.dust] : null,
    [L("Finder's find no.", "Fund Nr. des Finders"), "#" + (fx.exp ? fmt(+fx.exp) + " " + L("(explore)", "(Erkundung)") : fmt(c.nthFind))],
    [L("History", "Geschichte"), L(`the ${ordinal(c.nthSpecies)} ${nm(sp.name)} ever found`, `der ${fmt(c.nthSpecies)}. ${nm(sp.name)} überhaupt`) + ` · ${L("this exact kind exists", "genau diese Sorte gibt es")} ${fmt(c.kindTotal)}×`],
    [L("Odds of this exact kind", "Chance genau dieser Sorte"), `${isFinite(kindOdds) ? "≈ " + t("oneIn", oneIn(kindOdds)) : "👾 " + t("oneIn", "???")} <small>(${L("species in this habitat", "Art in diesem Lebensraum")} ${(pSp * 100).toFixed(1)}% · ${L("element", "Element")} ${(pEl * 100).toFixed(1)}% · Shiny ${c.shiny ? "1/256" : "255/256"}${c.xmas ? ` · 🎅 ${L("hat", "Mütze")} ${pHat > 1 / 100 ? "1/16" : "1/192"}` : ""}${lk.map(m => ` · ${LOOKS[m][0]} ${m === "glitch" ? "???" : "1/" + Math.round(1 / LOOKS[m][1])}`).join("")}${help.length ? " · " + L("helped by", "geholfen durch") + ": " + help.map(esc).join(", ") : ""})</small>`],
  ].filter(Boolean);
  const el = document.createElement("div");
  el.className = "card";
  el.innerHTML = `<div class="card-big"><div class="pop-stage">${sprite(c.species, variantOf(c), { scale: 5, shiny: c.shiny, xmas: c.xmas, mod: c.mods })}</div>
      <b>${c.friend ? "💖 " : ""}${esc(critterName(c))}${ogChip(c)}</b>${c.nick ? `<span class="nick">“${esc(c.nick)}”</span>` : ""}<small>#${c.num} · ${plink(c.owner)}</small>
      ${dexLine(sp)}
      <button class="pop-zoom">⤢ ${t("enlarge")}</button>
      <button class="pop-copy pop-card" title="${esc(L("this critter as a picture to save or share", "dieser Critter als Bild zum Speichern oder Teilen"))}">🃏 ${L("Critter card", "Critter-Karte")}</button>
      <button class="pop-copy pop-link" title="${esc(L("copy a link that opens exactly this critter", "Link kopieren, der genau diesen Critter öffnet"))}">🔗 ${L("Copy link", "Link kopieren")}</button>
      <button class="pop-copy pop-cmd" title="${esc(L("copy the command, then paste it in chat", "Befehl kopieren und im Chat einfügen"))}">📋 <code>!buddy #${c.num}</code></button>
      <small class="pop-copyperk">${buddyPerk(c)}</small></div>
    <div class="card-info"><button class="pop-x" aria-label="close">✕</button>
      <dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join("")}</dl>
      <h4>✨ ${L("Effects on this find", "Effekte bei diesem Fund")}</h4>
      ${eff.length ? `<ul class="fx">${eff.join("")}</ul>` : `<p class="hint">${recorded ? L("nothing special: a plain explore", "nichts Besonderes: eine normale Erkundung") : L("no effects known (OG find)", "keine Effekte bekannt (OG-Fund)")}</p>`}
      ${recorded ? "" : `<p class="hint og-note"><span class="og">OG</span> ${esc(L("Found before effects were tracked. Lines marked ≈ are worked out from the find times; a shop explore, charm, lure, bait, paint, buddy or Stardust can't be seen from those.", "Gefunden, bevor Effekte gespeichert wurden. Zeilen mit ≈ sind aus den Fundzeiten erschlossen; Shop-Erkundung, Glücksbringer, Köder, Lockfutter, Farbe, Buddy oder Sternenstaub sieht man daran nicht."))}</p>`}</div>
    ${madeBlock(c)}`;
  CARD = { el, it };
  it.classList.add("open");
  const items = [...it.parentElement.children].filter(x => x.classList.contains("item"));
  (items.filter(x => x.offsetTop === it.offsetTop).pop() || it).after(el);
  el.onclick = e => e.stopPropagation();
  madeWatch(el.querySelector(".made-box"), c);
  el.querySelector(".pop-x").onclick = closeCard;
  el.querySelector(".pop-zoom").onclick = () => zoom(c.species, c, critterName(c).replace(nm(sp.name), "").trim());
  el.querySelector(".pop-card").onclick = () => showCard(c);
  const copy = async s => { try { await navigator.clipboard.writeText(s); } catch { const ta = document.createElement("textarea"); ta.value = s; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); } };
  el.querySelector(".pop-link").onclick = async e => {
    const b = e.currentTarget, old = b.innerHTML;
    if (b.dataset.busy) return;
    b.dataset.busy = 1;
    await copy(location.origin + location.pathname + "#critter=" + c.gid);
    b.innerHTML = "✅ " + esc(L("link copied!", "Link kopiert!"));
    setTimeout(() => { b.innerHTML = old; delete b.dataset.busy; }, 2000);
  };
  el.querySelector(".pop-cmd").onclick = async e => {
    const b = e.currentTarget, cmd = "!buddy #" + c.num;
    await copy(cmd);
    b.innerHTML = "✅ " + esc(L("copied! paste it in chat", "kopiert! im Chat einfügen"));
    setTimeout(() => { b.innerHTML = `📋 <code>${cmd}</code>`; }, 2000);
  };
  const r = el.getBoundingClientRect();
  if (r.bottom > window.innerHeight) window.scrollBy({ top: Math.min(r.top - 80, r.bottom - window.innerHeight + 16), behavior: "smooth" });
}

window.addEventListener("hashchange", route);
$("#q").addEventListener("change", e => { const v = e.target.value.trim(); if (v) location.hash = "player=" + encodeURIComponent(v); e.target.value = ""; });
$("#lang").onclick = () => { LANG = LANG === "en" ? "de" : "en"; localStorage.setItem("critters-lang", LANG); route(); };
document.querySelector("[data-home]").onclick = e => { e.preventDefault(); history.pushState("", "", location.pathname); route(); };
load().then(pollLive);
