// Critters overview website. Reads critters.json (game data) + critters-data.json (export from Streamer.bot).
"use strict";
let META, DATA, LANG = localStorage.getItem("critters-lang") || "en";
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const TXT = {
  en: { find: "Find a player…", tagline: "Explore in chat, collect all {0} critters, hunt for shinies.",
        species: "Most critters", shinies: "Most shinies", dust: "Most Stardust", caught: "caught", shiny: "shiny",
        stardust: "Stardust", since: "explores since last shiny", buddy: "Buddy", nobuddy: "No buddy yet",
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
        luckNote: "{0} found · {1} expected", playerStats: "Statistics", perStream: "explores", expected: "expected",
        none0: "–", found: "found", nobody: "nobody yet" },
  de: { find: "Spieler suchen…", tagline: "Erkunde im Chat, sammle alle {0} Critter, jage Shinies.",
        species: "Meiste Critter", shinies: "Meiste Shinies", dust: "Meister Sternenstaub", caught: "gefangen", shiny: "Shiny",
        stardust: "Sternenstaub", since: "Erkundungen seit dem letzten Shiny", buddy: "Buddy", nobuddy: "Noch kein Buddy",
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
        luckNote: "{0} gefunden · {1} erwartet", playerStats: "Statistik", perStream: "Erkundungen", expected: "erwartet",
        none0: "–", found: "gefunden", nobody: "noch niemand" },
};
const t = (k, ...a) => TXT[LANG][k].replace(/\{(\d)\}/g, (_, i) => a[i]);
const nm = o => o[LANG] || o.en;

const SPECIES = {}, ORDER = [];
function sprite(species, variant = "normal", { scale = 3, shiny = false, unknown = false } = {}) {
  const glow = META.element_glow[variant];
  const cls = ["spr", shiny ? "shiny" : "", unknown ? "unknown" : "", glow && !unknown ? "glow" : ""].join(" ");
  const row = Math.max(0, META.sprite_rows.indexOf(variant));
  // particles: element critters get their element's effect, shinies gold twinkles
  let fx = "", fxCls = "";
  if (!unknown && (glow || shiny)) {
    fxCls = glow ? " fx-" + variant : " fx-shiny";
    const n = glow ? 9 : 0;
    for (let i = 0; i < n; i++) fx += `<i class="pt" style="--i:${i};--x:${(i * 29 + species.length * 11) % 84 + 4}%"></i>`;
    if (shiny) for (let i = 0; i < 4; i++) fx += `<i class="tw" style="--i:${i};--x:${[12, 78, 20, 70][i]}%;--y:${[18, 26, 72, 64][i]}%"></i>`;
  }
  return `<div class="${cls}${fxCls}" style="--s:${scale};--row:${row};--rows:${META.sprite_rows.length};${glow ? `--g:${glow};` : ""}background-image:url('sprites/${species}.png')">${fx}</div>`;
}
const variantOf = c => c.element || (c.shiny ? "shiny" : "normal");
function critterName(c) {
  const sp = nm(SPECIES[c.species].name);
  const el = c.element ? META.elements[c.element].icon + " " + nm(META.elements[c.element]) + (LANG === "de" ? "-" : " ") : "";
  return (c.shiny ? "✨ Shiny " : "") + el + sp;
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
  META.critters.forEach(c => { SPECIES[c.id] = c; ORDER.push(c.id); });
  DATA = null;
  for (const url of dataUrls()) {
    const [u, opts] = Array.isArray(url) ? url : [url, {}];
    try { const r = await fetch(u, { cache: "no-store", ...opts }); if (r.ok) { DATA = await r.json(); break; } } catch { /* next */ }
  }
  if (!DATA) DATA = { players: [], updated: null };
  DATA.players.forEach(p => {
    p.list = p.critters.map(([num, species, element, shiny, finder, date, habitat]) =>
      ({ num, species, element, shiny: !!shiny, tries: shiny || 0, finder, time: date, date: String(date).slice(0, 10), habitat })).filter(c => SPECIES[c.species]);
    p.speciesSet = new Set(p.list.map(c => c.species));
    p.shinyCount = p.list.filter(c => c.shiny).length;
  });
  $("#players").innerHTML = DATA.players.map(p => `<option value="${esc(p.name)}">`).join("");
  route();
}

function header() {
  document.documentElement.lang = LANG;
  $("#lang").textContent = LANG === "en" ? "DE" : "EN";
  $("#q").placeholder = t("find");
  document.querySelector('[data-nav][href="#"]').textContent = "🏆 " + t("home");
  document.querySelector('[data-nav][href="#stats"]').textContent = "📊 " + t("stats");
  const h = META.habitats[DATA.habitat];
  $("#habitat").innerHTML = h ? `${t("now")} <b>${h.icon} ${esc(nm(h))}</b>` : "";
  $("#updated").textContent = DATA.updated ? t("updated", new Date(DATA.updated).toLocaleString(LANG)) : "";
}

function route() {
  header();
  const m = location.hash.match(/^#player=(.+)$/);
  if (m) showPlayer(decodeURIComponent(m[1])); else if (location.hash === "#stats") showStats(); else showHome();
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.getAttribute("href") === (location.hash === "#stats" ? "#stats" : m ? "-" : "#")));
  window.scrollTo(0, 0);
}

function showHome() {
  const P = DATA.players;
  const top = (key, fmt) => P.filter(p => key(p) > 0).sort((a, b) => key(b) - key(a)).slice(0, 10)
    .map(p => `<li><a href="#player=${encodeURIComponent(p.name)}">${esc(p.name)}</a><b>${fmt(p)}</b></li>`).join("")
    || `<li class="empty">${t("none")}</li>`;
  const parade = ["fox", "cat", "axolotl", "chick", "penguin", "spider"].filter(s => SPECIES[s])
    .map((s, i) => sprite(s, ["normal", "flower", "normal", "light", "ice", "cosmic"][i], { scale: 2 })).join("");
  $("#app").innerHTML = `
    <section class="hero"><div><h1>🐾 Critterdex</h1><p>${t("tagline", ORDER.length)}</p>
      <p style="margin-top:8px">${P.length} ${t("players")}</p></div><div class="parade">${parade}</div></section>
    <h2>🏆</h2>
    <div class="boards">
      <div class="board"><h3>📖 ${t("species")}</h3><ol>${top(p => p.speciesSet.size * 1e6 + p.list.length, p => p.speciesSet.size + "/" + ORDER.length)}</ol></div>
      <div class="board"><h3>✨ ${t("shinies")}</h3><ol>${top(p => p.shinyCount, p => p.shinyCount)}</ol></div>
      <div class="board"><h3>✨ ${t("dust")}</h3><ol>${top(p => p.stardust, p => p.stardust.toLocaleString(LANG))}</ol></div>
    </div>`;
}

let FILTER = "all", SHOWN = 120;
function showPlayer(name) {
  const p = DATA.players.find(x => x.name.toLowerCase() === name.toLowerCase());
  if (!p) { $("#app").innerHTML = `<p class="empty">${esc(t("notfound", name))}</p>`; return; }
  const buddy = p.list.find(c => c.num === p.buddy);
  const pct = Math.round(100 * p.speciesSet.size / ORDER.length);
  const groups = Object.entries(META.groups).map(([gid, g]) => {
    const have = g.members.filter(s => p.speciesSet.has(s)).length;
    const tiles = g.members.map(s => {
      const mine = p.list.filter(c => c.species === s);
      if (!mine.length) return `<div class="tile">${sprite(s, "normal", { unknown: true })}<div class="nm">${t("unknown")}</div><div class="sub">&nbsp;</div><div class="stars"></div></div>`;
      const els = new Set(mine.map(c => c.element).filter(Boolean));
      const hasShiny = mine.some(c => c.shiny);
      const stars = [3, 6, 10].filter(n => mine.length >= n).length;
      const dots = Object.keys(META.elements).map(e =>
        `<i title="${esc(nm(META.elements[e]))}" style="${els.has(e) ? `background:${META.element_glow[e]}` : ""}"></i>`).join("");
      // show the best one owned: shiny first, then rare element, then any element, else normal
      const RARE = ["cosmic", "light", "shadow"];
      const best = mine.find(c => c.shiny) || mine.find(c => RARE.includes(c.element)) || mine.slice().reverse().find(c => c.element) || mine[0];
      return `<button class="tile" data-species="${s}">${sprite(s, variantOf(best), { shiny: best.shiny })}
        <div class="nm">${esc(nm(SPECIES[s].name))}</div><div class="sub">×${mine.length}</div>
        <div class="stars">${"★".repeat(stars)}</div><div class="dots">${dots}</div></button>`;
    }).join("");
    return `<div class="group"><h3>${g.icon} ${esc(nm(g))} <small>${have}/${g.members.length}</small>
      ${have === g.members.length ? `<span class="done">✅ ${t("complete")}</span>` : ""}</h3><div class="tiles">${tiles}</div></div>`;
  }).join("");

  $("#app").innerHTML = `
    <section class="profile">
      <div>${buddy ? sprite(buddy.species, variantOf(buddy), { scale: 5, shiny: buddy.shiny }) : sprite("fox", "normal", { scale: 5, unknown: true })}</div>
      <div><h1>${esc(p.name)}</h1>
        <div class="buddy-note">${buddy ? `🐾 ${t("buddy")}: ${esc(critterName(buddy))} (#${buddy.num})` : t("nobuddy")}</div>
        <div class="stats">
          <div class="stat"><b>${p.speciesSet.size}/${ORDER.length}</b><span>${t("dex")}</span><div class="bar"><i style="width:${pct}%"></i></div></div>
          <div class="stat"><b>${p.list.length.toLocaleString(LANG)}</b><span>${t("caught")}</span></div>
          <div class="stat"><b>✨ ${p.shinyCount}</b><span>${t("shiny")}</span></div>
          <div class="stat"><b>${p.stardust.toLocaleString(LANG)}</b><span>${t("stardust")}</span></div>
          <div class="stat"><b>${p.sinceShiny}</b><span>${t("since")}</span></div>
        </div></div>
    </section>
    <h2>📖 ${t("dex")} <small>${p.speciesSet.size}/${ORDER.length}</small></h2>${groups}
    ${playerStats(p)}
    <h2 id="coll">🎒 ${t("coll")} <small>${t("newest")}</small></h2>
    <div class="filters" id="filters"></div><div class="list" id="list"></div>
    <button class="more" id="more">${t("more")}</button>`;

  FILTER = "all"; SHOWN = 120;
  renderFilters(p); renderList(p);
  $("#app").querySelectorAll(".tile[data-species]").forEach(b => b.onclick = () => {
    FILTER = "sp:" + b.dataset.species; SHOWN = 120; renderFilters(p); renderList(p);
    $("#coll").scrollIntoView({ behavior: "smooth" });
  });
  $("#more").onclick = () => { SHOWN += 240; renderList(p); };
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
const plink = n => `<a href="#player=${encodeURIComponent(n)}">${esc(n)}</a>`;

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
  const tried = shinies.filter(c => c.tries > 0);
  const lucky = tried.slice().sort((a, b) => a.tries - b.tries)[0], unlucky = tried.slice().sort((a, b) => b.tries - a.tries)[0];
  const dry = P.slice().sort((a, b) => b.sinceShiny - a.sinceShiny)[0];
  let hoard = null;
  P.forEach(p => Object.entries(countBy(p.list, c => c.species)).forEach(([s, n]) => { if (!hoard || n > hoard.n) hoard = { p: p.name, s, n }; }));
  const rec = (label, body) => `<div class="board rec"><h3>${label}</h3><div>${body || t("none0")}</div></div>`;

  $("#app").innerHTML = `
    <h2>📊 ${t("totals")}</h2>
    <div class="stats big">
      ${tile(fmt(all.length), t("caught"))}${tile(fmt(P.reduce((a, p) => a + p.explores, 0)), t("explores"))}
      ${tile(fmt(P.length), t("players"))}${tile(Object.keys(bySp).length + "/" + ORDER.length, t("discovered"))}
      ${tile("✨ " + fmt(shinies.length), t("shiny"))}${tile("🐉 " + fmt(legend), t("legendary"))}
      ${tile(fmt(all.filter(c => c.element).length), t("elemental"))}${tile(fmt(P.reduce((a, p) => a + p.stardust, 0)), t("stardust"))}
    </div>
    <h2>🏅 ${t("records")}</h2>
    <div class="boards">
      ${rec("🍀 " + t("luckiest"), lucky && `${plink(lucky.finder)}: ${esc(critterName(lucky))} — <b>${fmt(lucky.tries)}</b> ${t("tries")}`)}
      ${rec("⛏️ " + t("unluckiest"), unlucky && `${plink(unlucky.finder)}: ${esc(critterName(unlucky))} — <b>${fmt(unlucky.tries)}</b> ${t("tries")}`)}
      ${rec("🌧️ " + t("dry"), dry && `${plink(dry.name)} — <b>${fmt(dry.sinceShiny)}</b> ${t("explores")}`)}
      ${rec("📦 " + t("hoarder"), hoard && `${plink(hoard.p)}: <b>${fmt(hoard.n)}×</b> ${esc(nm(SPECIES[hoard.s].name))}`)}
    </div>
    <h2>✨ ${t("hall")} <small>${fmt(shinies.length)}</small></h2>
    <div class="list">${shinies.map(c => `<div class="item isshiny">${sprite(c.species, variantOf(c), { scale: 2, shiny: true })}
      <div><div class="t">${esc(critterName(c))}</div><div class="m">${plink(c.finder)} · ${esc(c.date)}${c.tries ? ` · <b>${fmt(c.tries)}</b> ${t("tries")}` : ""}</div></div></div>`).join("") || `<p class="empty">${t("nodata")}</p>`}</div>
    <h2>📈 ${t("activity")}</h2>
    <div class="board"><div class="days">${days.map(d => `<div class="day" title="${esc(d)}: ${fmt(byDay[d])}"><i style="height:${100 * byDay[d] / dmax}%"></i><small>${d.slice(8)}</small></div>`).join("")}</div></div>
    <div class="two">
      <div><h2>🌈 ${t("elements")}</h2><div class="board">${bars(elRows, all.length)}</div></div>
      <div><h2>🗺️ ${t("habitats")}</h2><div class="board">${bars(habRows, all.length)}</div>
           <h2>✅ ${t("groupsDone")} <small>${t("players_done")}</small></h2><div class="board">${bars(groupRows, P.length)}</div></div>
    </div>
    <h2>📖 ${t("perspecies")}</h2>
    <div class="board"><table class="tbl"><tbody>${species}</tbody></table></div>`;
}

function playerStats(p) {
  const bySp = countBy(p.list, c => c.species), byHab = countBy(p.list, c => c.habitat), byEl = countBy(p.list.filter(c => c.element), c => c.element);
  const fav = Object.entries(bySp).sort((a, b) => b[1] - a[1])[0], favHab = Object.entries(byHab).sort((a, b) => b[1] - a[1])[0];
  const firstFind = p.list.reduce((a, c) => !a || c.time < a.time ? c : a, null);
  const sh = p.list.filter(c => c.shiny && c.tries).sort((a, b) => a.tries - b.tries)[0];
  const expected = (p.list.length / 256).toLocaleString(LANG, { maximumFractionDigits: 1 });
  const elRows = Object.entries(META.elements).map(([e, v]) => [v.icon + " " + esc(nm(v)), byEl[e] || 0, META.element_glow[e]]);
  return `<h2>📊 ${t("playerStats")}</h2>
    <div class="boards">
      ${`<div class="board rec"><h3>❤️ ${t("fav")}</h3><div>${fav ? `${esc(nm(SPECIES[fav[0]].name))} — <b>${fav[1]}×</b>` : t("none0")}</div></div>`}
      ${`<div class="board rec"><h3>🗺️ ${t("favhab")}</h3><div>${favHab && META.habitats[favHab[0]] ? `${META.habitats[favHab[0]].icon} ${esc(nm(META.habitats[favHab[0]]))} — <b>${favHab[1]}×</b>` : t("none0")}</div></div>`}
      ${`<div class="board rec"><h3>📅 ${t("first")}</h3><div>${firstFind ? `${esc(critterName(firstFind))} — ${esc(firstFind.date)}` : t("none0")}</div></div>`}
      ${`<div class="board rec"><h3>🍀 ${t("luck")}</h3><div>${t("luckNote", p.shinyCount, expected)}${sh ? `<br>${t("luckiest")}: <b>${fmt(sh.tries)}</b> ${t("tries")}` : ""}</div></div>`}
    </div>
    <div class="board" style="margin-top:14px"><h3>🌈 ${t("elements")}</h3>${bars(elRows, p.list.length)}</div>`;
}

function renderFilters(p) {
  const chips = [["all", t("all")], ["shiny", "✨ " + t("shiny")],
    ...Object.entries(META.elements).filter(([e]) => p.list.some(c => c.element === e)).map(([e, v]) => ["el:" + e, v.icon + " " + nm(v)])];
  if (FILTER.startsWith("sp:")) chips.push([FILTER, nm(SPECIES[FILTER.slice(3)].name)]);
  $("#filters").innerHTML = chips.map(([k, l]) => `<button class="chip ${k === FILTER ? "on" : ""}" data-k="${k}">${esc(l)}</button>`).join("");
  $("#filters").querySelectorAll(".chip").forEach(b => b.onclick = () => { FILTER = b.dataset.k; SHOWN = 120; renderFilters(p); renderList(p); });
}

function renderList(p) {
  const f = FILTER;
  const rows = p.list.filter(c => f === "all" || (f === "shiny" && c.shiny) || (f.startsWith("el:") && c.element === f.slice(3))
    || (f.startsWith("sp:") && c.species === f.slice(3))).slice().reverse();
  $("#list").innerHTML = rows.slice(0, SHOWN).map(c => {
    const h = META.habitats[c.habitat];
    return `<div class="item ${c.shiny ? "isshiny" : ""}">${sprite(c.species, variantOf(c), { scale: 2, shiny: c.shiny })}
      <div><div class="t"><em>#${c.num}</em>${esc(critterName(c))}</div>
      <div class="m">${t("foundby")} ${esc(c.finder)} · ${esc(c.date)}${h ? " · " + h.icon + " " + esc(nm(h)) : ""}</div></div></div>`;
  }).join("") || `<p class="empty">${t("none")}</p>`;
  $("#more").style.display = rows.length > SHOWN ? "" : "none";
}

window.addEventListener("hashchange", route);
$("#q").addEventListener("change", e => { const v = e.target.value.trim(); if (v) location.hash = "player=" + encodeURIComponent(v); e.target.value = ""; });
$("#lang").onclick = () => { LANG = LANG === "en" ? "de" : "en"; localStorage.setItem("critters-lang", LANG); route(); };
document.querySelector("[data-home]").onclick = e => { e.preventDefault(); history.pushState("", "", location.pathname); route(); };
load();
