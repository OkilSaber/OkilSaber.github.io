// Tes projets. Pour en ajouter un, copie un bloc et adapte-le.
// Un texte s'écrit soit en chaîne (identique dans les deux langues), soit en { fr, en }.
//
//   repo       nom du dépôt sur github.com/OkilSaber (sert aussi aux données GitHub en direct)
//   name       nom affiché
//   featured   true = grande tuile dans « Projets phares » (l'ordre du fichier est l'ordre affiché)
//   category   "desktop" | "mobile" | "tools" | "mods"
//   accent     couleur de la bordure au survol, du halo et du badge « new »
//   icon       chemin de l'icône (assets/projects/<repo>/icon.png ou .svg)
//   isNew      facultatif : badge « new »
//   version    facultatif : affiché en badge
//   download   facultatif : lien de la release à télécharger
//   links      facultatif : remplace les liens Code / Télécharger, [{ label, href }]
//   stack      technologies affichées en badges
//   tagline    une ligne
// Projets phares uniquement :
//   platform, description, media ({ type: "image", src }), metrics [[valeur, libellé]]
// La première tuile phare est la plus grande : c'est la seule qui affiche metrics.
const gh = (repo) => `https://github.com/OkilSaber/${repo}`;
const latest = (repo) => `${gh(repo)}/releases/latest`;

export const projects = [
  // ─── Projets phares ──────────────────────────────────────────────────────
  {
    repo: "litefin",
    name: "LiteFin",
    featured: true,
    category: "mobile",
    platform: "Android TV",
    version: "v1.2.0",
    accent: "#00a4dc",
    icon: "assets/projects/litefin/icon.png",
    media: { type: "image", src: "assets/projects/litefin/shot.jpg" },
    download: latest("litefin"),
    stack: ["Kotlin", "Android TV", "Media3", "OkHttp"],
    tagline: {
      fr: "Un client Jellyfin léger pour Android TV",
      en: "A lightweight Jellyfin client for Android TV",
    },
    description: {
      fr: "Pensé pour les petites box qui rament : vues Android natives, environ 40 Mo de RAM sur l'accueil, et l'option qui manquait au client officiel : toujours graver les sous-titres.",
      en: "Built for low-end TV boxes: native Android views, about 40 MB of RAM on the home screen, and the option the official client lacks: always burn in subtitles.",
    },
    metrics: [
      [{ fr: "1,5 Mo", en: "1.5 MB" }, "APK"],
      [{ fr: "~40 Mo", en: "~40 MB" }, { fr: "RAM à l'accueil", en: "RAM on the home screen" }],
      [{ fr: "D-pad de bout en bout", en: "D-pad end to end" }, "navigation"],
    ],
  },
  {
    repo: "glass-stats",
    name: "Glass Stats",
    featured: true,
    category: "desktop",
    platform: "macOS",
    accent: "#7a93f5",
    icon: "assets/projects/glass-stats/icon.png",
    stack: ["Rust", "Tauri 2", "macOS"],
    tagline: {
      fr: "Moniteur système macOS en verre dépoli",
      en: "A macOS system monitor made of frosted glass",
    },
    description: {
      fr: "CPU, GPU, mémoire, réseau et températures en temps réel, dans une interface translucide posée sur le matériau natif de macOS, sans Node.js.",
      en: "Real-time CPU, GPU, memory, network and temperatures in a translucent UI over macOS's native vibrancy, with zero Node.js.",
    },
  },
  {
    repo: "tiroir",
    name: "Tiroir",
    featured: true,
    isNew: true,
    category: "mobile",
    platform: "Android",
    version: "v0.2.0",
    accent: "#ff1e2d",
    icon: "assets/projects/tiroir/icon.svg",
    media: { type: "image", src: "assets/projects/tiroir/banner.svg" },
    download: latest("tiroir"),
    stack: ["Kotlin", "Jetpack Compose", "Media3"],
    tagline: {
      fr: "Partage un post X ou Instagram, ses médias atterrissent dans l'app",
      en: "Share an X or Instagram post, its media lands in the app",
    },
    description: {
      fr: "« Partager → Tiroir » et tu restes dans l'app : vidéos, photos, GIF, reels, carrousels, Spaces et lives se téléchargent en arrière-plan, avec reprise à l'octet près.",
      en: "“Share → Tiroir” and you stay in the app: videos, photos, GIFs, reels, carousels, Spaces and live replays download in the background, resuming to the exact byte.",
    },
  },
  {
    repo: "gt7-companion",
    name: "GT7 Companion",
    featured: true,
    category: "mobile",
    platform: { fr: "Android · iOS · desktop", en: "Android · iOS · desktop" },
    version: "v1.0.0",
    accent: "#e5383b",
    icon: "assets/projects/gt7-companion/icon.png",
    download: latest("gt7-companion"),
    stack: ["Flutter", "Dart"],
    tagline: {
      fr: "L'appli compagnon de Gran Turismo 7",
      en: "The companion app for Gran Turismo 7",
    },
  },
  {
    repo: "dark-souls-wiki",
    name: "Souls Wikis",
    featured: true,
    category: "mobile",
    platform: "Android",
    version: "v1.1.0",
    accent: "#f0a437",
    icon: "assets/projects/dark-souls-wiki/icon.png",
    links: [
      { label: "Dark Souls", href: gh("dark-souls-wiki") },
      { label: "Dark Souls III", href: gh("dark-souls-3-wiki") },
    ],
    stack: ["Flutter", "Dart", "Python"],
    tagline: {
      fr: "Les wikis Dark Souls et Dark Souls III, hors ligne",
      en: "The Dark Souls and Dark Souls III wikis, offline",
    },
  },
  {
    repo: "vivid",
    name: "Vivid",
    featured: true,
    isNew: true,
    category: "desktop",
    platform: "macOS",
    accent: "#ff8a5c",
    icon: "assets/projects/vivid/icon.svg",
    stack: ["Swift", "Core Animation", "SkyLight"],
    tagline: {
      fr: "Des couleurs d'écran plus vives, depuis la barre des menus",
      en: "More vivid screen colours, from the menu bar",
    },
  },

  // ─── Autres projets ──────────────────────────────────────────────────────
  {
    repo: "AudioEQ",
    name: "AudioEQ",
    isNew: true,
    category: "desktop",
    accent: "#ff6fb5",
    icon: "assets/projects/AudioEQ/icon.svg",
    stack: ["Swift", "SwiftUI", "Core Audio", "C"],
    tagline: {
      fr: "EQ système, profils par appareil et boost micro, depuis la barre des menus macOS",
      en: "System-wide EQ, per-device profiles and mic boost, from the macOS menu bar",
    },
  },
  {
    repo: "qbremote",
    name: "QB Remote",
    isNew: true,
    category: "mobile",
    version: "v1.0.0",
    accent: "#5dcaa5",
    icon: "assets/projects/qbremote/icon.svg",
    download: latest("qbremote"),
    stack: ["Kotlin", "Jetpack Compose", "OkHttp"],
    tagline: {
      fr: "Pilote qBittorrent depuis ton téléphone, dans une interface de terminal",
      en: "Control qBittorrent from your phone, in a terminal-style UI",
    },
  },
  {
    repo: "magisterium",
    name: "Magisterium",
    category: "desktop",
    accent: "#a48bff",
    icon: "assets/projects/magisterium/icon.png",
    download: latest("magisterium"),
    stack: ["Rust", "Tauri 2", "React"],
    tagline: {
      fr: "Un conseil d'IA qui débattent et rendent un verdict",
      en: "A council of AIs that debate and hand you one verdict",
    },
  },
  {
    repo: "pool_manager_client",
    name: "Pool Manager",
    isNew: true,
    category: "desktop",
    accent: "#4f8cff",
    icon: "assets/projects/pool_manager_client/icon.png",
    download: latest("pool_manager_client"),
    stack: ["Tauri 2", "SvelteKit", "Rust"],
    tagline: {
      fr: "Kanban et chronologie pour planifier le travail d'une petite équipe",
      en: "Kanban and timeline to plan a small team's work",
    },
  },
  {
    repo: "riak_explorer",
    name: "Riak Explorer",
    category: "tools",
    accent: "#f0643c",
    icon: "assets/projects/riak_explorer/icon.png",
    stack: ["Rust", "Tauri 2"],
    tagline: {
      fr: "Explorateur de clusters Riak KV, avec décodage des termes Erlang",
      en: "A Riak KV cluster browser that decodes Erlang terms",
    },
  },
  {
    repo: "patreonDL",
    name: "PatreonDL",
    isNew: true,
    category: "mobile",
    accent: "#ff424d",
    icon: "assets/projects/patreonDL/icon.svg",
    download: latest("patreonDL"),
    stack: ["Kotlin", "Android"],
    tagline: {
      fr: "Archive le contenu Patreon auquel ton compte a accès",
      en: "Archives the Patreon content your account can access",
    },
  },
  {
    repo: "pokedex",
    name: "Pokédex",
    category: "mobile",
    accent: "#ef5350",
    icon: "assets/projects/pokedex/icon.png",
    download: latest("pokedex"),
    stack: ["Flutter", "PokeAPI"],
    tagline: {
      fr: "Pokédex complet en 5 langues, avec ItemDex et MachineDex",
      en: "A full Pokédex in 5 languages, with ItemDex and MachineDex",
    },
  },
  {
    repo: "task_reporter",
    name: "Task Reporter",
    category: "tools",
    accent: "#8b6cf5",
    icon: "assets/projects/task_reporter/icon.png",
    download: latest("task_reporter"),
    stack: ["Flutter", "Dart"],
    tagline: {
      fr: "Feuilles de temps Napta en quelques curseurs, avec export CSV",
      en: "Napta timesheets filled in with a few sliders, with CSV export",
    },
  },
  {
    repo: "xiaomi-router-network-usage",
    name: "Xiaomi Wi-Fi Dashboard",
    category: "tools",
    accent: "#ff7a1a",
    icon: "assets/projects/xiaomi-router-network-usage/icon.png",
    download: latest("xiaomi-router-network-usage"),
    stack: ["Python", "Chart.js"],
    tagline: {
      fr: "Débit en direct et appareils connectés à ton routeur Xiaomi",
      en: "Live bandwidth and connected devices on your Xiaomi router",
    },
  },
  {
    repo: "system24-spicetify",
    name: "system24",
    category: "mods",
    accent: "#a48bff",
    icon: "assets/projects/system24-spicetify/icon.svg",
    links: [
      { label: "Spicetify", href: gh("system24-spicetify") },
      { label: "Antigravity", href: gh("system24-antigravity") },
      { label: "Vencord", href: gh("system24-vencord") },
    ],
    stack: ["CSS", "Spicetify", "Open VSX", "Vencord"],
    tagline: {
      fr: "Le thème TUI system24 porté sur Spotify, Antigravity IDE et Discord",
      en: "The system24 TUI theme ported to Spotify, Antigravity IDE and Discord",
    },
  },
  {
    repo: "sao-lost-song-dualsense-support",
    name: "SAO Lost Song · DualSense",
    category: "mods",
    accent: "#3b82f6",
    icon: "assets/projects/sao-lost-song-dualsense-support/icon.svg",
    download: latest("sao-lost-song-dualsense-support"),
    stack: ["C", "DLL hook", "Proton"],
    tagline: {
      fr: "La manette PS5 et ses icônes dans la version Steam, sans toucher au jeu",
      en: "The PS5 controller and its icons in the Steam version, without touching the game",
    },
  },
  {
    repo: "HudExpBars",
    name: "HudExpBars",
    category: "mods",
    accent: "#e8b84a",
    icon: "assets/projects/HudExpBars/icon.svg",
    stack: ["Lua", "UE4SS"],
    tagline: {
      fr: "Jauges d'XP et de maîtrise d'arme dans le HUD d'Echoes of Aincrad",
      en: "EXP and weapon mastery gauges on the Echoes of Aincrad HUD",
    },
  },
];

// Repos publiés en plus de ceux ci-dessus (2e wiki, ports system24) : comptés dans les stats.
export const extraRepos = ["dark-souls-3-wiki", "system24-antigravity", "system24-vencord"];

// Ordre d'affichage de la stack, du plus au moins utilisé. Sans réseau, c'est elle qui s'affiche.
export const stack = ["Kotlin", "Dart", "Rust", "Swift", "TypeScript", "Svelte", "Python", "C", "Lua", "CSS"];
