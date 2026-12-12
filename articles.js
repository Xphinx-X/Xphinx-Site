/* ==========================================================================
   Xphinx — content file
   ==========================================================================

   HOW TO ADD AN ARTICLE
   1. Copy one { ... } block below (everything from "{" to "},").
   2. Paste it anywhere inside the ARTICLES list.
   3. Fill in the fields:
        slug    — short url name, lowercase, hyphens, must be unique
                  (it becomes  #/writing/your-slug  )
        title   — the headline
        date    — "YYYY-MM-DD"  (newest posts are listed first automatically)
        tags    — lowercase words in [ square brackets ], e.g. ["notes", "web"]
        excerpt — one or two sentences shown in the lists
        body    — the article itself, written as HTML between the backticks.
                  Allowed: <p> <h2> <h3> <ul> <ol> <li> <blockquote> <em>
                  <strong> <a href="..."> <code> <pre> <hr>
   4. Save, refresh. That's it — no build step.

   The archive is empty for now — paste your first { ... } block into
   the ARTICLES list below and it appears on the writing page instantly.
   ========================================================================== */

const ARTICLES = [];

/* ==========================================================================
   SHARED THINGS — the linklog
   Add a { ... } block for each item:
        date — "YYYY-MM-DD"
        type — a one-word label: link / quote / tool / find / note
        title— what it is
        url  — optional; if you leave it out, the item has no link
        note — optional; a sentence of your own about it
   ========================================================================== */

const SHARED = [];

/* ==========================================================================
    COMPLETED — media I've finished watching.
    Feeds the /completed page, linked from the /now page.
    Add a { ... } block for each one:
         type  — a one-word label: live action / anime / movie / documentary
         title — the show or movie
         season— optional: which season, or leave it out for films
         date  — optional: "YYYY-MM-DD", the day you finished it
         note  — optional one-line thought
    ========================================================================== */

const COMPLETED = [
  { type: "movie", title: "The End of Oak Street (2026)", date: "2026-10-29" },
  { type: "anime", title: "BLEACH: Thousand-Year Blood War — The Calamity", season: "10 episodes", date: "2026-10-28" },
  { type: "live action", title: "Alice in Borderland (Live Action)", season: "Season 1" }
];

/* ==========================================================================
   NOW — the live list. This ONE array feeds two places:
     1. the home broadcast ticker (what scrolls under the welcome box)
     2. the sections on the /now page
   Edit here, save, refresh — both update, nothing is hardcoded in HTML.
   Fields: cat  — the label (Reading / Listening / Watching / ...)
           item — the thing itself
           by   — optional author/artist, shown after an em dash
           note — optional one-line flavour text, shown on the /now page only
   ========================================================================== */

const NOW = [
  { cat: "Listening", item: "Bullseye", by: "Icey AK, Rarin",
    note: "Listening this currently" },
  { cat: "Creating",  item: "Android Native Custom Music Player",
    note: "Added Themes Settings" },
  { cat: "Creating",  item: "Android Native Discord Client",
    note: "Created the base and added login methods" }
];

/* ==========================================================================
   MUSIC ARCHIVE — songs I've had on repeat. Feeds the /music page,
   linked from the About page (All pages list).
   Add a { ... } block for each song:
        title — the song
        by    — the artist(s)
        date  — optional: "YYYY-MM-DD", when it was on repeat
        note  — optional one-line flavour text
   ========================================================================== */

const MUSIC = [
  { title: "你的眼神 - Type Beat版", by: "音乐山" }
];
