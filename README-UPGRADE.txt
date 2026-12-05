RUWWAD WEBSITE UPGRADE
======================
Upload ALL these files into your existing GitHub repo folder (same place as your
current index.html), replacing the old ones. Do NOT delete or replace your images/ folder.

NEW / CHANGED
- index.html        new scroll-story home page
- scene.js          NEW file: the home page scroll animation (home page only)
- style.css         new look for every page
- script.js         menu, slider, scroll effects
- about / team / activities / activity-*.html   new fonts, fixes
- sports-dashboard.css   matches the new look
UNCHANGED (your data and dashboards keep working)
- sports-data.js, sports-dashboard.js, arts-data.js, arts-dashboard.js, arts-dashboard.css

THINGS TO KNOW
1. about.html loaded script.js twice, so the mobile menu opened and closed instantly.
   Fixed. The footer also sat outside <body>; fixed.
2. The Principal's photo was a .heic file, which Chrome/Firefox cannot show.
   Convert it to JPG and save it as images/advisors/principal.jpg.
   Until then the card shows a plain coloured box instead of a broken image.
3. Five Words of Wisdom messages are still Lorem ipsum. Replace them in index.html.
4. Fonts load from Google Fonts (Instrument Serif, DM Sans, DM Mono, Amiri), so the
   site needs internet, same as before.
5. To change timings of the home animation, edit update() in scene.js.
