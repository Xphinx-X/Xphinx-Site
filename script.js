(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const THEMES = ["paper", "ink", "amoled", "tokyo", "cappuccino", "gruvbox", "dracula", "nord", "solar", "liquid-glass", "mint-glass"];
  const THEME_PAPER = {
    paper: "#f5f1e6",
    ink: "#171512",
    amoled: "#000000",
    tokyo: "#1a1b26",
    cappuccino: "#1e1e2e",
    gruvbox: "#282828",
    dracula: "#282a36",
    nord: "#2e3440",
    solar: "#fdf6e3",
    "liquid-glass": "#0a1020",
    "mint-glass": "#0b1f16"
  };

  // Splash screen — only plays when animations are enabled;
  // with the motion toggle off it never appears at all.
  const splash = $("#splash");
  let splashDone = false;

  const killSplash = () => {
    if (splashDone || !splash) return;
    splashDone = true;
    document.body.classList.remove("splash-active");
    document.body.style.overflow = "";
    splash.remove();
  };

  const hideSplash = () => {
    if (splashDone || !splash) return;
    splashDone = true;
    document.body.classList.remove("splash-active");
    splash.classList.add("hide");
    document.body.style.overflow = "";
    setTimeout(() => splash.remove(), 800);
  };

  if (document.documentElement.dataset.motion === "off") {
    killSplash();
  } else {
    document.body.style.overflow = "hidden";
    const minDelay = new Promise((r) => setTimeout(r, 1600));
    const pageLoaded = new Promise((r) => {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", r, { once: true });
    });

    Promise.all([minDelay, pageLoaded]).then(hideSplash);
    setTimeout(hideSplash, 3500);
  }

  // Corner controls: settings page + themes menu
  const settingsBtn = $("#settingsBtn");
  const settingsPage = $("#settingsPage");
  const settingsClose = $("#settingsClose");
  const motionToggle = $("#motionToggle");
  const invertToggle = $("#invertToggle");
  const themeMenuBtn = $("#themeMenuBtn");
  const themeMenu = $("#themeMenu");
  const metaTheme = $("#metaTheme");

  const currentTheme = () => {
    const t = document.documentElement.dataset.theme;
    return THEMES.includes(t) ? t : "paper";
  };

  const syncTheme = () => {
    const t = currentTheme();
    $$("#themeMenu .theme-opt").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.theme === t)
    );
    if (metaTheme) {
      const inv = document.documentElement.dataset.invert === "on";
      metaTheme.content =
        inv && t === "mint-glass"
          ? "#e9f4ed"
          : inv && t === "liquid-glass"
            ? "#eef4fc"
            : THEME_PAPER[t] || "#f5f1e6";
    }
  };

  const setTheme = (theme) => {
    if (!THEMES.includes(theme)) return;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("xphinx-theme", theme);
    } catch (e) {}
    syncTheme();
  };

  syncTheme();

  // Settings page
  const openSettings = (open) => {
    settingsPage.hidden = !open;
    settingsBtn.setAttribute("aria-expanded", String(open));
  };

  settingsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openSettings(settingsPage.hidden);
  });

  settingsClose.addEventListener("click", () => openSettings(false));

  settingsPage.addEventListener("click", (e) => {
    if (e.target === settingsPage) openSettings(false);
  });

  // Motion toggle
  const readSettings = () => {
    try {
      return JSON.parse(localStorage.getItem("xphinx-settings") || "{}");
    } catch (e) {
      return {};
    }
  };

  const writeSettings = (patch) => {
    const s = Object.assign(readSettings(), patch);
    try {
      localStorage.setItem("xphinx-settings", JSON.stringify(s));
    } catch (e) {}
  };

  const syncMotion = () => {
    const off = document.documentElement.dataset.motion === "off";
    motionToggle.setAttribute("aria-checked", String(!off));
  };

  syncMotion();

  motionToggle.addEventListener("click", () => {
    const off = document.documentElement.dataset.motion === "off";
    if (off) delete document.documentElement.dataset.motion;
    else document.documentElement.dataset.motion = "off";
    writeSettings({ motion: off ? "on" : "off" });
    syncMotion();
    if (!off) killSplash(); /* motion just switched off — drop any lingering splash */
  });

  // Invert toggle — light day mode for the glass themes (mint + liquid)
  const syncInvert = () => {
    const on = document.documentElement.dataset.invert === "on";
    invertToggle.setAttribute("aria-checked", String(on));
  };

  syncInvert();

  invertToggle.addEventListener("click", () => {
    const on = document.documentElement.dataset.invert === "on";
    if (on) delete document.documentElement.dataset.invert;
    else document.documentElement.dataset.invert = "on";
    writeSettings({ invert: on ? "off" : "on" });
    syncInvert();
    syncTheme();
  });

  // Size slider — zoom the whole site (70%–140%, like browser zoom)
  const sizeSlider = $("#sizeSlider");
  const sizeVal = $("#sizeVal");
  const clampSize = (pct) => Math.min(140, Math.max(70, Math.round(pct / 5) * 5));

  const applySize = (pct) => {
    const root = document.documentElement;
    if (pct === 100) root.style.removeProperty("zoom");
    else root.style.zoom = String(pct / 100);
  };

  const syncSize = () => {
    let pct = Number(readSettings().size);
    if (!Number.isFinite(pct) || pct <= 0) pct = 100;
    pct = clampSize(pct);
    if (sizeSlider) sizeSlider.value = String(pct);
    if (sizeVal) sizeVal.textContent = pct + "%";
    applySize(pct);
  };

  if (sizeSlider) {
    sizeSlider.addEventListener("input", () => {
      const pct = Number(sizeSlider.value);
      if (sizeVal) sizeVal.textContent = pct + "%";
      applySize(pct);
    });
    sizeSlider.addEventListener("change", () => {
      writeSettings({ size: Number(sizeSlider.value) });
    });
    syncSize();
  }

  // Themes menu
  const openThemeMenu = (open) => {
    themeMenu.hidden = !open;
    themeMenuBtn.setAttribute("aria-expanded", String(open));
  };

  themeMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openThemeMenu(themeMenu.hidden);
  });

  $$("#themeMenu .theme-opt").forEach((b) =>
    b.addEventListener("click", () => {
      setTheme(b.dataset.theme);
      openThemeMenu(false);
    })
  );

  document.addEventListener("click", (e) => {
    if (!themeMenu.contains(e.target) && e.target !== themeMenuBtn) {
      openThemeMenu(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    openThemeMenu(false);
    openSettings(false);
  });

  /* ---------- views + router ---------------------------------------------- */
  const views = $$("[data-view]");
  const main = $("#main");
  const progressBar = $("#progressBar");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  const fmtDate = (iso) => {
    const m = Number(iso.slice(5, 7));
    const d = Number(iso.slice(8, 10));
    const y = Number(iso.slice(0, 4));
    return MONTHS[m - 1] + " " + d + ", " + y;
  };

  const readMinutes = (article) => {
    const words = article.body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  };

  const byNewest = (items) => items.slice().sort((a, b) => b.date.localeCompare(a.date));

  const POSTS = byNewest(typeof ARTICLES === "undefined" ? [] : ARTICLES);
  const SHARES = byNewest(typeof SHARED === "undefined" ? [] : SHARED);

  const show = (name) => {
    views.forEach((v) => { v.hidden = v.dataset.view !== name; });
  };

  const setTitle = (sub) => {
    document.title = sub ? sub + " — Xphinx" : "Xphinx — Home";
  };

  /* --- writing archive: search + tag filter, grouped by year -------------- */
  let activeTags = [];
  let query = "";

  const allTags = () => {
    const set = new Set();
    POSTS.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return [...set].sort();
  };

  const isTagOn = (t) => (t === "all" ? activeTags.length === 0 : activeTags.includes(t));

  const renderTagChips = () => {
    const box = $("#tagChips");
    if (!box) return;
    box.innerHTML = ["all"].concat(allTags())
      .map((t) => {
        const on = isTagOn(t);
        return '<button type="button" class="chip chip-btn' + (on ? " is-active" : "") +
          '" data-tag="' + esc(t) + '" aria-pressed="' + on + '">' + esc(t) + "</button>";
      })
      .join("");
  };

  const postItemHTML = (p) => {
    const tags = p.tags.map((t) => '<span class="chip">' + esc(t) + "</span>").join("");
    return (
      '<article class="post-item">' +
        '<div class="post-meta"><time datetime="' + esc(p.date) + '">' + fmtDate(p.date) + "</time><br>" +
          readMinutes(p) + " min read</div>" +
        "<div>" +
          '<h2 class="post-title"><a href="#/writing/' + esc(p.slug) + '">' + esc(p.title) + "</a></h2>" +
          '<p class="post-excerpt">' + esc(p.excerpt) + "</p>" +
          '<div class="post-tags">' + tags + "</div>" +
        "</div>" +
      "</article>"
    );
  };

  const renderWriting = () => {
    const list = $("#postList");
    if (!list) return;

    const q = query.trim().toLowerCase();
    const posts = POSTS.filter((p) => {
      const inTag = !activeTags.length || p.tags.some((t) => activeTags.includes(t));
      const inText =
        !q ||
        (p.title + " " + p.excerpt + " " + p.tags.join(" ")).toLowerCase().includes(q);
      return inTag && inText;
    });

    $("#postCount").textContent =
      POSTS.length + " post" + (POSTS.length === 1 ? "" : "s") + " in the archive";
    renderTagChips();

    if (!posts.length) {
      list.innerHTML = !POSTS.length
        ? '<p class="empty">Nothing written yet — the archive is waiting.</p>'
        : '<p class="empty">Nothing matches that. Try another word, or a different tag.</p>';
      return;
    }

    const groups = [];
    let cur = null;
    posts.forEach((p) => {
      const y = p.date.slice(0, 4);
      if (!cur || cur.y !== y) { cur = { y: y, items: [] }; groups.push(cur); }
      cur.items.push(p);
    });

    list.innerHTML = groups
      .map(
        (g) =>
          '<div class="year-group"><p class="year-label">' + g.y + "</p>" +
          '<div class="year-items">' + g.items.map(postItemHTML).join("") + "</div></div>"
      )
      .join("");
  };

  /* --- single article ----------------------------------------------------- */
  const renderArticle = (slug) => {
    const box = $("#articleBox");
    const i = POSTS.findIndex((p) => p.slug === slug);
    if (!box || i === -1) return false;

    const p = POSTS[i];
    const newer = POSTS[i - 1]; /* list is newest-first */
    const older = POSTS[i + 1];

    box.innerHTML =
      '<div class="page-head">' +
        '<a class="back-link" href="#/writing">← All writing</a>' +
        '<header class="article-head">' +
          '<p class="count"><time datetime="' + esc(p.date) + '">' + fmtDate(p.date) + "</time> · " +
            readMinutes(p) + " min read</p>" +
          "<h1>" + esc(p.title) + "</h1>" +
          '<div class="post-tags">' + p.tags.map((t) => '<span class="chip">' + esc(t) + "</span>").join("") + "</div>" +
        "</header>" +
      "</div>" +
      '<div class="prose">' + p.body + "</div>" +
      '<nav class="post-nav" aria-label="More posts">' +
        (older
          ? '<a class="post-nav-link" href="#/writing/' + esc(older.slug) + '">' +
              '<span class="post-nav-label">← Older</span>' +
              '<span class="post-nav-title">' + esc(older.title) + "</span></a>"
          : "<span></span>") +
        (newer
          ? '<a class="post-nav-link is-next" href="#/writing/' + esc(newer.slug) + '">' +
              '<span class="post-nav-label">Newer →</span>' +
              '<span class="post-nav-title">' + esc(newer.title) + "</span></a>"
          : "") +
      "</nav>";

    progressBar.hidden = false;
    progressBar.style.width = "0%";
    return true;
  };

  /* --- shared things ------------------------------------------------------- */
  const sharedItemHTML = (s) => {
    const title = s.url
      ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + " ↗</a>"
      : esc(s.title);
    return (
      '<article class="shared-item">' +
        '<div class="shared-meta"><time datetime="' + esc(s.date) + '">' + fmtDate(s.date) + "</time>" +
          '<span class="chip">' + esc(s.type) + "</span></div>" +
        '<h2 class="shared-title">' + title + "</h2>" +
        (s.note ? '<p class="shared-note">' + esc(s.note) + "</p>" : "") +
      "</article>"
    );
  };

  const renderShared = () => {
    const box = $("#sharedList");
    if (!box) return;
    box.innerHTML = SHARES.length
      ? SHARES.map(sharedItemHTML).join("")
      : '<p class="empty">Nothing shared yet — soon.</p>';
  };

  /* --- things i have done: watched + music + creations ---------------------- */
  let doneView = "ledger";
  try {
    if (localStorage.getItem("xphinx-done-view") === "wiki") doneView = "wiki";
  } catch (e) { /* storage off — keep the default */ }

  const applyDoneView = () => {
    const section = document.querySelector('section[data-view="completed"]');
    const board = $("#completedList");
    const wiki = $("#completedWiki");
    if (!section || !board || !wiki) return;
    const isWiki = doneView === "wiki";
    section.classList.toggle("is-wiki", isWiki);
    board.hidden = isWiki;
    wiki.hidden = !isWiki;
    document.querySelectorAll(".done-view-btn").forEach((b) => {
      const on = b.dataset.doneView === doneView;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  };

  const setDoneView = (v) => {
    doneView = v === "wiki" ? "wiki" : "ledger";
    try { localStorage.setItem("xphinx-done-view", doneView); } catch (e) { /* ignore */ }
    applyDoneView();
  };

  const doneEntries = () => {
    const watched = typeof COMPLETED === "undefined" ? [] : COMPLETED;
    const archive = typeof MUSIC === "undefined" ? [] : MUSIC;
    const listening = (typeof NOW === "undefined" ? [] : NOW)
      .filter((n) => n.cat === "Listening")
      .map((n) => ({ type: "music", title: n.item, by: n.by, note: n.note }));
    const seen = new Set();
    const music = listening.concat(archive)
      .filter((m) => {
        const key = m.title.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .map((m) => ({ type: "music", title: m.title, by: m.by, date: m.date, note: m.note }));
    const made = typeof CREATIONS === "undefined" ? [] : CREATIONS.map((c) => ({ type: c.type || "app", title: c.title, date: c.date, note: c.note }));
    return { watched, music, made, items: watched.concat(music, made) };
  };

  const renderCompleted = () => {
    const board = $("#completedList");
    const wiki = $("#completedWiki");
    if (!board || !wiki) return;
    const pad = (n) => String(n).padStart(2, "0");

    const { watched, music, made, items } = doneEntries();

    const count = $("#completedCount");
    if (count) {
      count.textContent =
        items.length + " entr" + (items.length === 1 ? "y" : "ies") + " so far";
    }

    /* --- ledger view: one row per entry ---------------------------------- */
    board.innerHTML =
      '<header class="done-head">' +
        '<p class="done-head-title">watched &amp; made</p>' +
        '<p class="done-head-meta">' + pad(items.length) + " logged</p>" +
      "</header>" +
      (items.length
        ? items.map((c, i) => {
            const chips = [c.season, c.type].filter(Boolean)
              .map((t) => '<span class="chip">' + esc(t) + "</span>").join("");
            return (
              '<article class="done-row">' +
                '<span class="done-idx">' + pad(i + 1) + "</span>" +
                "<div>" +
                  '<h2 class="done-title">' + esc(c.title) + "</h2>" +
                  '<div class="done-meta"><span class="done-check" aria-label="completed">✓</span>' +
                  (c.by ? '<span class="done-by">by ' + esc(c.by) + "</span>" : "") +
                  (c.date ? '<time class="done-date" datetime="' + esc(c.date) + '">' + esc(fmtDate(c.date)) + "</time>" : "") +
                  chips + "</div>" +
                  (c.note ? '<p class="done-note">' + esc(c.note) + "</p>" : "") +
                "</div>" +
              "</article>"
            );
          }).join("")
        : '<p class="empty">Nothing finished yet — or nothing written down.</p>');

    /* --- wiki view: docs-style sidebar + card sections -------------------- */
    const sections = [
      { id: "watching", label: "Watching", kicker: "movies, shows & anime", list: watched },
      { id: "listening", label: "Listening", kicker: "songs on repeat", list: music },
      { id: "made", label: "Made", kicker: "apps & projects", list: made }
    ].filter((s) => s.list.length);

    const wikiCard = (c) => {
      const kicker = [c.season, c.type].filter(Boolean).join(" · ");
      return (
        '<article class="wiki-card">' +
          '<p class="wiki-card-kicker">' + esc(kicker) + "</p>" +
          '<h3 class="wiki-card-title">' + esc(c.title) + "</h3>" +
          (c.by ? '<p class="wiki-card-by">by ' + esc(c.by) + "</p>" : "") +
          (c.note ? '<p class="wiki-card-note">' + esc(c.note) + "</p>" : "") +
          (c.date
            ? '<p class="wiki-card-date"><time datetime="' + esc(c.date) + '">' + esc(fmtDate(c.date)) + "</time></p>"
            : "") +
        "</article>"
      );
    };

    wiki.innerHTML = items.length
      ? '<div class="wiki">' +
          '<aside class="wiki-side">' +
            '<p class="wiki-side-title">On this page</p>' +
            '<nav class="wiki-side-nav">' +
              sections.map((s) =>
                '<a href="#done-' + s.id + '" data-wiki-target="done-' + s.id + '">' +
                  esc(s.label) + "<span>" + pad(s.list.length) + "</span></a>"
              ).join("") +
            "</nav>" +
            '<p class="wiki-side-foot">' + items.length + " entries · kept by hand</p>" +
          "</aside>" +
          '<div class="wiki-body">' +
            sections.map((s) =>
              '<section class="wiki-section" id="done-' + s.id + '">' +
                '<header class="wiki-sec-head">' +
                  "<div>" +
                    '<p class="wiki-sec-kicker">' + esc(s.kicker) + "</p>" +
                    "<h2>" + esc(s.label) + "</h2>" +
                  "</div>" +
                  '<span class="wiki-sec-count">' + pad(s.list.length) + "</span>" +
                "</header>" +
                '<div class="wiki-grid">' + s.list.map(wikiCard).join("") + "</div>" +
              "</section>"
            ).join("") +
          "</div>" +
        "</div>"
      : '<p class="empty">Nothing finished yet — or nothing written down.</p>';

    applyDoneView();
  };

  /* --- about: the page directory ------------------------------------------- */
  const renderAboutCounts = () => {
    const units = {
      writing: ["post", "posts"],
      shared: ["item", "items"],
      now: ["entry", "entries"],
      done: ["entry", "entries"]
    };
    const totals = {
      writing: POSTS.length,
      shared: SHARES.length,
      now: typeof NOW === "undefined" ? 0 : NOW.length,
      done: doneEntries().items.length
    };
    document.querySelectorAll("[data-count]").forEach((el) => {
      const key = el.dataset.count;
      if (!(key in totals)) return;
      const n = totals[key];
      el.textContent = n + " " + (units[key] || ["entry", "entries"])[n === 1 ? 0 : 1];
    });
  };

  /* --- now status board ---------------------------------------------------- */
  const renderNow = () => {
    const board = $("#nowGrid");
    if (!board || typeof NOW === "undefined") return;
    const pad = (n) => String(n).padStart(2, "0");
    board.innerHTML =
      '<header class="now-head">' +
        '<p class="now-head-title">status board</p>' +
        '<p class="now-head-meta">' + pad(NOW.length) + " entries</p>" +
      "</header>" +
      NOW.map((n, i) => {
        const lone = NOW.length % 2 === 1 && i === NOW.length - 1 ? " is-lone" : "";
        return (
          '<section class="now-cell' + lone + '">' +
            '<div class="now-cell-top">' +
              '<span class="now-idx">' + pad(i + 1) + "</span>" +
              '<h2 class="now-cat">' + esc(n.cat) + "</h2>" +
              '<span class="now-mark" aria-hidden="true"></span>' +
            "</div>" +
            '<p class="now-item">' + esc(n.item) +
              (n.by ? '<span class="now-by"> — by ' + esc(n.by) + "</span>" : "") + "</p>" +
            (n.note ? '<p class="now-note">' + esc(n.note) + "</p>" : "") +
          "</section>"
        );
      }).join("") +
      '<footer class="now-foot">' +
        '<a href="#/done">Everything I\'ve done&nbsp;→</a>' +
      "</footer>";
  };

  const show404 = () => {
    show("404");
    setTitle("Not found");
  };

  /* --- reading progress bar ------------------------------------------------ */
  const onScroll = () => {
    if (progressBar.hidden) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  };

  window.addEventListener("scroll", onScroll, { passive: true });

  /* --- router (#/writing, #/writing/slug, #/shared, #/now, #/about) --------- */
  const router = () => {
    const hash = location.hash;

    /* ignore plain in-page anchors */
    if (hash !== "" && hash !== "#/" && hash.indexOf("#/") !== 0) return;

    const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);

    window.scrollTo(0, 0);
    progressBar.hidden = true;

    if (parts.length === 0) {
      show("home");
      setTitle("");
    } else if (parts[0] === "writing" && parts.length === 1) {
      show("writing");
      setTitle("Writing");
      renderWriting();
    } else if (parts[0] === "writing" && parts.length === 2) {
      const slug = decodeURIComponent(parts[1]);
      if (renderArticle(slug)) {
        show("article");
        setTitle(POSTS.find((p) => p.slug === slug).title);
      } else {
        show404();
      }
    } else if (parts[0] === "shared") {
      show("shared");
      setTitle("Shared things");
      renderShared();
    } else if (parts[0] === "now") {
      show("now");
      setTitle("Now");
      renderNow();
    } else if (parts[0] === "done" || parts[0] === "completed") {
      show("completed");
      setTitle("Things I Have Done");
      renderCompleted();
    } else if (parts[0] === "about") {
      show("about");
      setTitle("About");
      renderAboutCounts();
    } else {
      show404();
    }

    if (main) main.focus({ preventScroll: true });
  };

  window.addEventListener("hashchange", () => {
    document.body.classList.add("intro-done");
    router();
  });

  /* --- search + tag filter ------------------------------------------------- */
  const searchInput = $("#searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value;
      renderWriting();
    });
  }

  const tagChips = $("#tagChips");
  if (tagChips) {
    tagChips.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tag]");
      if (!btn) return;
      const tag = btn.dataset.tag;
      if (tag === "all") {
        activeTags = [];
      } else {
        const i = activeTags.indexOf(tag);
        if (i === -1) activeTags.push(tag);
        else activeTags.splice(i, 1);
      }
      renderWriting();
    });
  }

  /* --- things i have done: layout switcher + wiki jump links ---------------- */
  const doneViewBar = $(".done-view-bar");
  if (doneViewBar) {
    doneViewBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-done-view]");
      if (btn) setDoneView(btn.dataset.doneView);
    });
  }

  const doneWikiBox = $("#completedWiki");
  if (doneWikiBox) {
    doneWikiBox.addEventListener("click", (e) => {
      const link = e.target.closest("[data-wiki-target]");
      if (!link) return;
      e.preventDefault();
      const target = document.getElementById(link.dataset.wikiTarget);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  router();
})();
