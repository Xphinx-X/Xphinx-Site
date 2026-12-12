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
        tags    — words in [ square brackets ], shown as written and turned
                  into filter chips, e.g. ["Gaming", "Solution", "Issue"]
        excerpt — one or two sentences shown in the lists
        body    — the article itself, written as HTML between the backticks.
                  Allowed: <p> <h2> <h3> <ul> <ol> <li> <blockquote> <em>
                  <strong> <a href="..."> <code> <pre> <hr>
   4. Save, refresh. That's it — no build step.

   The archive is empty for now — paste your first { ... } block into
   the ARTICLES list below and it appears on the writing page instantly.
   ========================================================================== */

const ARTICLES = [
  {
    slug: "everything-about-nte",
    title: "Everything about NTE",
    date: "2026-12-12",
    tags: ["Gaming", "Review", "Mobile"],
    excerpt: "This Thread is everything about NTE my thoughts, findings anything and everything",
    body: `
      <p><strong>This Thread is everything about NTE my thoughts, findings anything and everything</strong></p>
      <p>Date: 12/12/2026</p>
      <p>The first cool thing I noticed is that the download screen also changes according to the time of day. At night, it looks like nighttime, and during the day, it changes to daytime. It's as if the game is changing its visuals according to the real-world time. Btw, I noticed that when it comes to downloading game resources, NetEase Games does a good job. They let you play the game while downloading resources in the background, and you can even choose which resources to download and which ones to skip. For example, in Where Winds Meet, it lets me play the first mission and then asks me to download the next resource pack to continue playing. It's not like NTE, where I can't even play or try the game without downloading 34 GB of resources first. I also played Racing Master, which is from NetEase, and its downloading system is the same as WWM's. Okay, I played NTE for about 30 minutes, and it was lagging. The graphics were even worse than PUBG's, and the animations were glitching during action scenes (action scenes were pretty good). I couldn't enjoy the fights as much because of the low FPS. The game even showed a "Low FPS detected" notice, which makes sense, I guess my mobile's processor is probably not powerful enough to handle it. Well, I'm going to delete it and try Zenless Zone Zero, which I had planned to try after this. I know I only played it for a few minutes before deciding to delete it, but I don't want to ruin my experience of a good game by playing it with my cheap mobile's limited graphics capabilities. Even though WWM's graphics looked pretty good compared to NTE's. Btw, the total storage this game took up was 38 GB.</p>
      <p>Time to try Zenless Zone Zero!</p>
    `
  },
  {
    slug: "nte-fix-insufficient-storage-android",
    title: "Neverness to Everness (NTE); Fix the Insufficient Storage Issue on Android",
    date: "2026-12-12",
    tags: ["Gaming", "Solution", "Issue", "Android"],
    excerpt: "I was facing this issue even though I had 30 GB of free space, but it took 40 GB of storage to download the files, which were about 34 GB in size.",
    body: `
      <p>I was facing this issue even though I had 30 GB of free space, but it took 40 GB of storage to download the files, which were about 34 GB in size. So, free up at least 40 GB of space for it to start downloading the files.</p>
      <p>If you ask ChatGPT about this, it tells you that it requires 20 GB of free storage, which is wrong. This is because it provides information from the NTE FAQ, which lists 20 GB of free storage as a requirement for Android. However, I think that FAQ is outdated by now, so don't believe that. As of today's date, it requires at least 40 GB of free space.</p>
      <p>Currently, it is downloading about 34 GB of data, but I'm not sure if it will even work after downloading everything because ChatGPT told me that my mobile's processor doesn't meet the requirements listed in the official FAQ. However, I know that the FAQ is outdated, so let's see if this works or not. I will write a follow-up message to share update about this.</p>
    `
  }
];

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
   COMPLETED — things I've finished watching.
   Feeds the "Things I Have Done" page (#/done), linked from the /now page.
   Add a { ... } block for each one:
        type  — a one-word label: live action / anime / movie / documentary
        title — the show or movie
        season— optional: which season, or leave it out for films
        date  — optional: "YYYY-MM-DD", the day you finished it
        note  — optional one-line thought
   Songs from MUSIC and apps from CREATIONS are listed on the same page
   automatically — no need to repeat them here.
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
  { cat: "Listening", item: "Luna", by: "Gafur",
    note: "vibey russian song" },
  { cat: "Creating",  item: "Chagram",
    note: "Creating my personal Cross platform chatting app" }
];

/* ==========================================================================
   MUSIC — songs I've had on repeat. Listed on the "Things I Have Done"
   page (#/done) under Listening, alongside anything in NOW with
   cat: "Listening".
   Add a { ... } block for each song:
        title — the song
        by    — the artist(s)
        date  — optional: "YYYY-MM-DD", when it was on repeat
        note  — optional one-line flavour text
   ========================================================================== */

const MUSIC = [
  { title: "你的眼神 - Type Beat版", by: "音乐山" }
];

/* ==========================================================================
   CREATIONS — apps and projects I've built. Also shown on the
   "Things I Have Done" page (#/done), under the label "app".
   Add a { ... } block for each one:
        title — the app or project
        type  — optional: leave it out and it shows as "app"
        date  — optional: "YYYY-MM-DD"
        note  — optional one-line description
   ========================================================================== */

const CREATIONS = [
  { title: "Chagram", note: "My personal Cross platform chatting app" }
];
