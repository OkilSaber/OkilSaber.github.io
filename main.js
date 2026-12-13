import { i18n } from "./data/i18n.js";
import { profile } from "./data/profile.js";
import { projects, extraRepos, stack } from "./data/projects.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const repoUrl = (p) => `${profile.github}/${p.repo}`;

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ─── Langue : ?lang=, puis choix mémorisé, puis langue du navigateur ────────

function initialLang() {
  const forced = new URLSearchParams(location.search).get("lang");
  if (forced in i18n) return forced;
  try {
    const saved = localStorage.getItem("lang");
    if (saved in i18n) return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

let lang = initialLang();
let filter = "all";

// Un texte est soit une chaîne, soit { fr, en }.
const tr = (v) => (v && typeof v === "object" ? v[lang] : v);

// ─── Données GitHub en direct ────────────────────────────────────────────
// 1 appel pour la liste des repos + 1 par projet phare pour ses langages. L'API non authentifiée
// accepte 60 appels par heure et par IP : la réponse est gardée 10 minutes dans sessionStorage.

const live = { status: "syncing", repos: {}, langs: {}, list: [] };
const CACHE_KEY = "gh-cache-v1";
const CACHE_MS = 10 * 60 * 1000;

const LANG_COLORS = {
  Kotlin: "#a97bff", Rust: "#dea584", Dart: "#00b4ab", Swift: "#f05138", TypeScript: "#3178c6",
  JavaScript: "#f1e05a", Svelte: "#ff3e00", Python: "#3572a5", C: "#8a8f98", "C++": "#f34b7d",
  CSS: "#a77bd6", Lua: "#5d6bdb", HTML: "#e34c26", Java: "#b07219", Shell: "#89e051", GDScript: "#478cbf",
};
const langColor = (l) => LANG_COLORS[l] || "#71717a";

function readCache() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.data;
  } catch {}
  return null;
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {}
}

async function fetchRepos() {
  const res = await fetch(`https://api.github.com/users/${profile.handle}/repos?per_page=100&sort=pushed`);
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return (await res.json())
    .filter((r) => !r.fork && !r.archived)
    .map((r) => ({ name: r.name, url: r.html_url, stars: r.stargazers_count, pushed: r.pushed_at, language: r.language }));
}

async function fetchLangs() {
  const langs = {};
  await Promise.all(
    projects
      .filter((p) => p.featured)
      .map(async (p) => {
        const r = await fetch(`https://api.github.com/repos/${profile.handle}/${p.repo}/languages`).catch(() => null);
        if (r?.ok) langs[p.repo] = await r.json();
      }),
  );
  return langs;
}

function setList(list) {
  live.list = list;
  live.repos = Object.fromEntries(list.map((r) => [r.name, r]));
  live.status = "live";
}

// La liste s'affiche dès qu'elle arrive ; les langages par projet suivent.
async function loadGitHub() {
  const cached = readCache();
  if (cached) {
    setList(cached.list);
    live.langs = cached.langs;
    render();
    return;
  }
  try {
    setList(await fetchRepos());
  } catch {
    live.status = "offline";
    render();
    return;
  }
  render();
  live.langs = await fetchLangs();
  writeCache({ list: live.list, langs: live.langs });
  render();
}

// ─── Rendu ──────────────────────────────────────────────────────────────

function ago(iso, t) {
  const d = (Date.now() - new Date(iso)) / 864e5;
  if (d < 1) return t.today;
  if (d < 2) return t.yesterday;
  if (d < 30) return t.daysAgo.replace("{n}", Math.floor(d));
  if (d < 365) return t.monthsAgo.replace("{n}", Math.floor(d / 30));
  return t.yearsAgo.replace("{n}", Math.floor(d / 365));
}

// Barre façon htop : █ pour la part, ░ pour le reste.
function bar(pct, color, width = 16) {
  const n = Math.max(1, Math.round((pct / 100) * width));
  return `<span class="b"><span style="color:${color}">${"█".repeat(n)}</span><s>${"░".repeat(width - n)}</s></span>`;
}

function langRows(entries, max, showPct) {
  return entries
    .map(([l, n]) => {
      const pct = (n / max) * 100;
      return `<div><span class="n">${esc(l)}</span>${bar(pct, langColor(l), showPct ? 16 : 18)}<span class="p">${showPct ? Math.round(pct) + "%" : n}</span></div>`;
    })
    .join("");
}

function links(p, t) {
  const list = p.links || [
    { label: t.code, href: repoUrl(p) },
    ...(p.download ? [{ label: t.download, href: p.download }] : []),
  ];
  return `<span class="links">${list
    .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(tr(l.label)).toLowerCase()}</a>`)
    .join("")}</span>`;
}

function badges(p, t) {
  const r = live.repos[p.repo];
  const stars = r ? r.stars : null;
  return [
    p.isNew ? '<span class="badge new">new</span>' : "",
    stars !== null ? `<span class="badge star">★ ${stars}</span>` : "",
    p.version ? `<span class="badge">${esc(p.version)}</span>` : "",
    ...p.stack.slice(0, 3).map((s) => `<span class="badge">${esc(s.toLowerCase())}</span>`),
  ].join("");
}

// Taille des tuiles phares, dans l'ordre : une grande, puis deux moyennes, puis trois petites.
const SIZES = ["s7 r2", "s5", "s5", "s4", "s4", "s4"];

function featuredTile(p, i, t) {
  const r = live.repos[p.repo];
  const big = i === 0;
  const langs = live.langs[p.repo];
  let langHtml = "";
  if (langs) {
    const total = Object.values(langs).reduce((a, b) => a + b, 0);
    langHtml = `<div class="langs">${langRows(Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 3), total, true)}</div>`;
  }
  return `
    <article class="t feat glow ${SIZES[i] || "s4"}" style="--acc:${p.accent}">
      <a class="cover" href="${repoUrl(p)}" target="_blank" rel="noopener" aria-label="${esc(p.name)}"></a>
      <span class="lb">┤ <b>${String(i + 1).padStart(2, "0")}</b> ${esc(p.repo)} ├</span>
      <span class="rb">${r ? `push ${esc(ago(r.pushed, t))}` : esc(tr(p.platform))}</span>
      <div class="head">
        <img src="${esc(p.icon)}" alt="" width="48" height="48" loading="lazy" />
        <div><h3>${esc(p.name)}</h3><p class="tag">${esc(tr(p.tagline))}</p></div>
      </div>
      ${p.description ? `<p class="desc">${esc(tr(p.description))}</p>` : ""}
      ${big && p.metrics ? `<div class="kv">${p.metrics.map(([v, k]) => `<div><span class="k">${esc(tr(k))}</span><span class="dots"></span><span>${esc(tr(v))}</span></div>`).join("")}</div>` : ""}
      ${p.media ? `<div class="shot"><img src="${esc(p.media.src)}" alt="" loading="lazy" /></div>` : ""}
      ${langHtml}
      <div class="row">${badges(p, t)}${links(p, t)}</div>
    </article>`;
}

function otherTile(p, t) {
  const r = live.repos[p.repo];
  return `
    <article class="t mini glow" style="--acc:${p.accent}" data-category="${p.category}">
      <a class="cover" href="${repoUrl(p)}" target="_blank" rel="noopener" aria-label="${esc(p.name)}"></a>
      <span class="lb">┤ <b>${esc(p.repo.toLowerCase())}</b> ├</span>
      <div class="head"><img src="${esc(p.icon)}" alt="" width="32" height="32" loading="lazy" /><h3>${esc(p.name)}</h3></div>
      <p>${esc(tr(p.tagline))}</p>
      <div class="row">
        ${p.isNew ? '<span class="badge new">new</span>' : ""}
        ${r ? `<span class="badge">${esc(ago(r.pushed, t))}</span>` : ""}
        <span class="badge">${esc(p.stack[0].toLowerCase())}</span>
        ${links(p, t)}
      </div>
    </article>`;
}

function renderLive(t) {
  const shown = new Set([...projects.map((p) => p.repo), ...extraRepos]);
  const ok = live.status === "live";
  $("[data-n-repos]").textContent = ok ? live.list.length : shown.size;
  $("[data-n-stars]").textContent = ok ? live.list.reduce((a, r) => a + r.stars, 0) : "–";

  const recent = ok
    ? live.list.slice(0, 5)
    : live.status === "offline"
      ? projects.slice(0, 5).map((p) => ({ name: p.repo, url: repoUrl(p) }))
      : [];
  $("[data-activity]").innerHTML = recent
    .map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener"><span class="repo">${esc(r.name)}</span><span class="when">${r.pushed ? esc(ago(r.pushed, t)) : esc(t.recently)}</span></a></li>`)
    .join("");

  // Stack : langages réels des repos publics, sinon la liste de data/projects.js.
  let entries;
  if (ok) {
    const by = {};
    for (const r of live.list) if (r.language) by[r.language] = (by[r.language] || 0) + 1;
    entries = Object.entries(by).sort((a, b) => b[1] - a[1]);
  } else {
    entries = stack.map((s) => [s, projects.filter((p) => p.stack.includes(s)).length || 1]);
  }
  $("[data-stack-total]").textContent = ok ? `${live.list.length} repos` : "";
  $("[data-stack]").innerHTML = langRows(entries, Math.max(...entries.map((e) => e[1])), false);

  const label = { syncing: t.syncing, live: t.live, offline: t.offline }[live.status];
  $("[data-live]").innerHTML = `<span class="dot ${ok ? "on" : ""}"></span><span>${esc(label)}</span>`;
}

function render() {
  const t = i18n[lang];
  document.documentElement.lang = lang;
  document.title = t.metaTitle;
  $('meta[name="description"]').setAttribute("content", t.metaDescription);

  for (const el of $$("[data-i18n]")) el.innerHTML = esc(t[el.dataset.i18n]).replace(/\n/g, "<br />");
  for (const el of $$("[data-name]")) el.textContent = profile.name;
  for (const el of $$("[data-avatar]")) el.src = profile.avatar;
  for (const el of $$("[data-github]")) el.href = profile.github;
  for (const el of $$("[data-linkedin]")) {
    el.hidden = !profile.linkedin;
    if (profile.linkedin) el.href = profile.linkedin;
  }
  $("[data-year]").textContent = new Date().getFullYear();
  $("[data-lang-switch]").textContent = t.switchTo;

  $("[data-featured]").innerHTML = projects
    .filter((p) => p.featured)
    .map((p, i) => featuredTile(p, i, t))
    .join("");

  const others = projects.filter((p) => !p.featured);
  $("[data-filters]").innerHTML = [
    ["all", t.filterAll],
    ["desktop", t.filterDesktop],
    ["mobile", t.filterMobile],
    ["tools", t.filterTools],
    ["mods", t.filterMods],
  ]
    .filter(([id]) => id === "all" || others.some((p) => p.category === id))
    .map(([id, label]) => `<button type="button" data-filter="${id}" aria-selected="${id === filter}">${esc(label)}</button>`)
    .join("");
  $("[data-others]").innerHTML = others.map((p) => otherTile(p, t)).join("");
  applyFilter();

  renderLive(t);
}

// Filtre instantané : action fréquente, donc aucune animation.
function applyFilter() {
  for (const tile of $$("[data-others] .mini")) {
    tile.hidden = filter !== "all" && tile.dataset.category !== filter;
  }
  for (const b of $$("[data-filter]")) b.setAttribute("aria-selected", String(b.dataset.filter === filter));
}

// ─── Interactions ───────────────────────────────────────────────────────

document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-filter]");
  if (f) {
    filter = f.dataset.filter;
    applyFilter();
    return;
  }
  if (e.target.closest("[data-lang-switch]")) {
    lang = lang === "fr" ? "en" : "fr";
    try {
      localStorage.setItem("lang", lang);
    } catch {}
    render();
  }
});

// Raccourcis 1, 2, 3 vers les sections, comme dans un TUI.
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input, textarea, select")) return;
  const target = { 1: "#featured", 2: "#projects", 3: "#stack" }[e.key];
  if (target) $(target).scrollIntoView();
});

render();

loadGitHub();
