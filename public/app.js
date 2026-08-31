(() => {
  "use strict";

  const ORIGIN = location.origin;
  const CARD_RENDER_WIDTH = 340; // px, the visual width every preview scales to fit

  const CORE_FILES = [
    { path: "tokens/tokens.css", label: "tokens.css — canonical design tokens" },
    { path: "colors_and_type.css", label: "colors_and_type.css — @font-face + semantic styles" },
    { path: "styles.css", label: "styles.css — single global entry point" },
    { path: "DESIGN_SYSTEM.md", label: "DESIGN_SYSTEM.md — brand voice + non-negotiables" },
    { path: "assets/logos/svg/wrld-mark-black.svg", label: "wrld-mark-black.svg — starburst mark" },
    { path: "assets/logos/svg/wrld-mark-white.svg", label: "wrld-mark-white.svg — starburst mark (dark bg)" },
  ];

  const FONT_FILES = [
    "fonts/Montserrat-VariableFont_wght.ttf",
    "fonts/Ubuntu-Light.ttf",
    "fonts/Ubuntu-Regular.ttf",
    "fonts/Ubuntu-Medium.ttf",
    "fonts/Ubuntu-Bold.ttf",
    "fonts/UbuntuMono-Regular.ttf",
    "fonts/UbuntuMono-Bold.ttf",
  ];

  const state = { manifest: null, cardsById: new Map() };

  init();

  async function init() {
    initTheme();
    const res = await fetch("/api/manifest");
    const manifest = await res.json();
    state.manifest = manifest;
    render(manifest);
    initSearch();
    initModal();
  }

  // ---------------------------------------------------------------- theme
  function initTheme() {
    const root = document.documentElement;
    const stored = safeGet("wrld-ds-theme");
    if (stored) root.setAttribute("data-theme", stored);
    updateThemeLabel();
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "auto";
      const next = current === "auto" ? "light" : current === "light" ? "dark" : "auto";
      root.setAttribute("data-theme", next);
      safeSet("wrld-ds-theme", next);
      updateThemeLabel();
    });
  }
  function updateThemeLabel() {
    const current = document.documentElement.getAttribute("data-theme") || "auto";
    document.getElementById("theme-toggle-label").textContent =
      current[0].toUpperCase() + current.slice(1);
  }
  function safeGet(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); } catch {} }

  // ------------------------------------------------------------- render
  function render(manifest) {
    const groups = new Map();
    for (const card of manifest.cards) {
      if (!groups.has(card.group)) groups.set(card.group, []);
      groups.get(card.group).push(card);
    }

    const sectionsEl = document.getElementById("sections");
    const navEl = document.getElementById("sidenav-list");

    for (const [group, cards] of groups) {
      const id = slug(group);
      navEl.appendChild(navLink(id, group));
      sectionsEl.appendChild(buildSection(id, group, cards.map(cardEl)));
    }

    if (manifest.templates?.length) {
      const id = "templates";
      navEl.appendChild(navLink(id, "Templates"));
      sectionsEl.appendChild(
        buildSection(id, "Templates", manifest.templates.map(templateCardEl))
      );
    }

    observeActiveSection();
    observeLazyPreviews();
  }

  function buildSection(id, title, cardNodes) {
    const section = document.createElement("section");
    section.className = "ds-section";
    section.id = id;
    const h2 = document.createElement("h2");
    h2.textContent = title;
    const grid = document.createElement("div");
    grid.className = "card-grid";
    cardNodes.forEach((n) => grid.appendChild(n));
    section.append(h2, grid);
    return section;
  }

  function navLink(id, label) {
    const a = document.createElement("a");
    a.href = `#${id}`;
    a.dataset.target = id;
    a.textContent = label;
    return a;
  }

  function cardEl(card) {
    const [w, h] = (card.viewport || "700x300").split("x").map(Number);
    const scale = CARD_RENDER_WIDTH / w;
    const renderHeight = Math.round(h * scale);

    const el = document.createElement("article");
    el.className = "ds-card";
    el.dataset.name = card.name.toLowerCase();
    el.dataset.subtitle = (card.subtitle || "").toLowerCase();

    const preview = document.createElement("div");
    preview.className = "ds-card-preview";
    preview.style.height = `${renderHeight}px`;

    const iframe = document.createElement("iframe");
    iframe.loading = "lazy";
    iframe.title = card.name;
    iframe.dataset.src = `/${card.path}`;
    iframe.width = w;
    iframe.height = h;
    iframe.style.width = `${w}px`;
    iframe.style.height = `${h}px`;
    iframe.style.transform = `scale(${scale})`;
    iframe.style.transformOrigin = "top left";
    iframe.sandbox = "allow-scripts allow-same-origin";
    preview.appendChild(iframe);

    const useBtn = document.createElement("button");
    useBtn.type = "button";
    useBtn.className = "btn btn-primary ds-card-use";
    useBtn.textContent = "Use";
    useBtn.addEventListener("click", () => openModal(card));

    const body = document.createElement("div");
    body.className = "ds-card-body";
    body.innerHTML = `
      <span class="ds-card-name">${escapeHtml(card.name)}</span>
      <span class="ds-card-subtitle">${escapeHtml(card.subtitle || "")}</span>
    `;

    preview.appendChild(useBtn);
    el.append(preview, body);
    return el;
  }

  function templateCardEl(tpl) {
    const el = document.createElement("article");
    el.className = "ds-card template-card";
    el.dataset.name = tpl.name.toLowerCase();
    el.dataset.subtitle = (tpl.description || "").toLowerCase();

    const preview = document.createElement("div");
    preview.className = "ds-card-preview";
    preview.style.height = "160px";
    preview.innerHTML = `<div class="placeholder">Paged document · open to view</div>`;

    const useBtn = document.createElement("button");
    useBtn.type = "button";
    useBtn.className = "btn btn-primary ds-card-use";
    useBtn.textContent = "Use";
    useBtn.addEventListener("click", () => openModal(templateAsCard(tpl)));
    preview.appendChild(useBtn);

    const body = document.createElement("div");
    body.className = "ds-card-body";
    body.innerHTML = `
      <span class="ds-card-name">${escapeHtml(tpl.name)}</span>
      <span class="ds-card-subtitle">${escapeHtml(tpl.description || "")}</span>
    `;

    const actions = document.createElement("div");
    actions.className = "template-actions";
    const open = document.createElement("a");
    open.className = "btn btn-ghost";
    open.href = `/${tpl.entryPath}`;
    open.target = "_blank";
    open.rel = "noopener";
    open.textContent = "Open template";
    actions.appendChild(open);

    el.append(preview, body, actions);
    return el;
  }

  function templateAsCard(tpl) {
    return {
      name: tpl.name,
      group: "Templates",
      subtitle: tpl.description,
      path: tpl.entryPath,
      isTemplate: true,
      folder: tpl.folder,
    };
  }

  // ------------------------------------------------------ lazy previews
  function observeLazyPreviews() {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const iframe = entry.target;
          if (iframe.dataset.src && !iframe.src) iframe.src = iframe.dataset.src;
          io.unobserve(iframe);
        }
      },
      { rootMargin: "200px" }
    );
    document.querySelectorAll(".ds-card-preview iframe[data-src]").forEach((f) => io.observe(f));
  }

  function observeActiveSection() {
    const links = [...document.querySelectorAll("#sidenav-list a")];
    const sections = [...document.querySelectorAll(".ds-section")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          links.forEach((l) => l.classList.toggle("active", l.dataset.target === entry.target.id));
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  // ------------------------------------------------------------- search
  function initSearch() {
    const input = document.getElementById("search");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      document.querySelectorAll(".ds-card").forEach((card) => {
        const match = !q || card.dataset.name.includes(q) || card.dataset.subtitle.includes(q);
        card.style.display = match ? "" : "none";
      });
      document.querySelectorAll(".ds-section").forEach((section) => {
        const anyVisible = [...section.querySelectorAll(".ds-card")].some((c) => c.style.display !== "none");
        section.style.display = anyVisible ? "" : "none";
      });
    });
  }

  // -------------------------------------------------------------- modal
  function initModal() {
    const backdrop = document.getElementById("modal-backdrop");
    document.getElementById("modal-close").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
    document.getElementById("modal-copy").addEventListener("click", async (e) => {
      const textarea = document.getElementById("modal-prompt");
      textarea.select();
      try {
        await navigator.clipboard.writeText(textarea.value);
        const btn = e.currentTarget;
        const original = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = original; }, 1500);
      } catch {
        document.execCommand("copy");
      }
    });
  }

  function openModal(card) {
    const { prompt, files } = buildPrompt(card);
    document.getElementById("modal-group").textContent = card.group || "";
    document.getElementById("modal-title").textContent = card.name;
    document.getElementById("modal-subtitle").textContent = card.subtitle || "";
    document.getElementById("modal-prompt").value = prompt;

    const filesEl = document.getElementById("modal-files");
    filesEl.innerHTML = "";
    files.forEach(({ url, label, core }) => {
      const li = document.createElement("li");
      if (core) li.className = "core";
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = label;
      li.appendChild(a);
      filesEl.appendChild(li);
    });

    document.getElementById("modal-backdrop").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    document.getElementById("modal-backdrop").hidden = true;
    document.body.style.overflow = "";
  }

  // ------------------------------------------------- prompt generation
  function relatedComponentSources(card) {
    if (!card.path?.startsWith("ui_kits/")) return [];
    const folder = card.path.split("/").slice(0, -1).join("/"); // e.g. ui_kits/wrld-tech
    const components = state.manifest.components.filter((c) => c.sourcePath.startsWith(folder + "/"));
    // wrld-tech / wrld-ai kits both build on the shared Lockup
    const needsLockup = folder !== "ui_kits/_shared";
    const lockup = state.manifest.components.find((c) => c.sourcePath === "ui_kits/_shared/Lockup.jsx");
    if (needsLockup && lockup && !components.includes(lockup)) components.push(lockup);
    return components.map((c) => c.sourcePath);
  }

  function buildPrompt(card) {
    const isComponent = card.path?.startsWith("ui_kits/");
    const isTemplate = !!card.isTemplate;
    const kind = isTemplate ? "template" : isComponent ? "UI kit" : "pattern";

    const specificPaths = [card.path];
    if (isComponent) specificPaths.push(...relatedComponentSources(card));
    if (isComponent) specificPaths.push("_ds_bundle.js", "_ds_manifest.json");
    if (isTemplate) {
      specificPaths.length = 0;
      specificPaths.push(card.path, `${card.folder}/support.js`, `${card.folder}/ds-base.js`);
    }

    const uniqueSpecific = [...new Set(specificPaths)];
    const specificUrls = uniqueSpecific.map((p) => `${ORIGIN}/${p}`);
    const coreUrls = CORE_FILES.map((f) => `${ORIGIN}/${f.path}`);

    const lines = [];
    lines.push(`Implement the "${card.name}" ${kind} from the WRLD.Tech Design System — pixel-for-pixel, using the real files below, not an approximation.`);
    lines.push("");
    lines.push("Primary reference (live, publicly reachable):");
    uniqueSpecific.forEach((p) => lines.push(`- ${ORIGIN}/${p}`));
    lines.push("");
    lines.push("Core system files (always apply, on every WRLD surface):");
    CORE_FILES.forEach((f) => lines.push(`- ${ORIGIN}/${f.path}`));
    lines.push(`- ${ORIGIN}/fonts/ — self-hosted Montserrat (variable) + Ubuntu family + Ubuntu Mono; never substitute Google Fonts`);
    lines.push("");
    lines.push("Non-negotiables:");
    lines.push("- Static surfaces stay 100% monochrome. The accent colors (#007fee primary, #00adee secondary, #EE9300 warm) are interactive-only — hover, focus, and press states — never a decorative fill or gradient background.");
    lines.push("- Light/dark is driven by [data-theme] on :root (values: light, dark, auto), not @media alone.");
    lines.push("- Sentence case everywhere in copy and labels. No Title Case, no ALL CAPS except eyebrow microtype (letter-spacing: 0.12em) and the wordmark-as-type treatment (0.28em).");
    lines.push("- Radii: prefer sharp (0) or 4px. Avoid 16px+ — too soft for the brand.");
    lines.push("- No emoji as iconography. Lucide (stroke 1.5px, currentColor) or inline unicode arrows only.");
    if (isComponent) {
      lines.push(`- Components are namespaced on window.${state.manifest.namespace ?? "WRLDTechDesignSystemRemix"} in _ds_bundle.js — read the referenced .jsx source for exact props before reimplementing.`);
    }

    const files = [
      ...uniqueSpecific.map((p) => ({ url: `${ORIGIN}/${p}`, label: p })),
      ...CORE_FILES.map((f) => ({ url: `${ORIGIN}/${f.path}`, label: f.path, core: true })),
      ...FONT_FILES.map((p) => ({ url: `${ORIGIN}/${p}`, label: p, core: true })),
    ];

    return { prompt: lines.join("\n"), files };
  }

  // --------------------------------------------------------- utilities
  function slug(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
})();
