/* ==========================================================================
   archive_47151120 — CONTENT
   This is the only file you need to edit. Texts, projects, media, style.

   Media:   put files into  media/<folder>/  and reference them here.
            image: "media/studie_01/_DSC1513.jpg"   (jpg/png/webp, ~2000-2400 px long side)
            video: "media/studie_01/C0020.mp4"      (mp4/H.264, max 25 MB for GitHub upload)
            poster: "media/studie_01/C0020.jpg"     (optional still shown while a video loads)
            audio: true                      (optional: shows a "sound" switch; leave out for silent videos)
   Text:    blank line = new paragraph,  *italic*,  **bold**,  [link](https://...)
   Order:   projects appear in the register in the order written here.
   slug:    the web address of a project (…/#slug). Lowercase letters, digits, hyphens.
   ========================================================================== */

window.ARCHIV = {
  site: {
    title: "RÜCKWANDPROJEKTION",
    note: "",        // small line under the register; "" hides it
    panel: false,    // type & layout panel. true while designing, false for the live site.
                     // Live site: open  yourdomain.com/?panel  to show it anyway.
    typekit: "",     // Adobe Fonts web project ID for Neue Haas Unica, e.g. "abc1234"
                     // (fonts.adobe.com > Web Projects). "" = Helvetica Neue.
  },

  /* Defaults for type and layout. The panel ("Aa", bottom right) changes these
     live; "Copy settings" gives you a new block to paste over this one. */
  style: {
    register: "detailed",          // "detailed" (title + meta line) | "compact" (titles only)
    indent: 17,                    // empty space on the left before the band, % of window width (vw)
    margin: 51,                    // px page margin
    gap: 117,                      // px between video, photo pair and text
    below: 100,                    // how far the page scrolls down below the band, % of window height (vh); 0 = no scrolling
    stageHeight: 58,               // video height, % of window height (vh)
    photoScale: 51,                // photo height, % of the video height
    textWidth: 20,                 // width of the text block, em
    thumbs: "original",            // "original" | "square" | "portrait"
    thumbSize: 73,                 // px minimum width of a thumbnail; the row always spans the photo pair
    grey: 54,                      // secondary text, % lightness (0 black … 100 white)
    lines: false,                  // (no longer used: the line under the register is removed)
    scale: { base: 10, steps: 1 }, // type sizes in the golden section: size = base × 1.618^step
                                   // steps: 1 = only 1.618 between sizes, 2 = also 1.272 (√1.618) in between
    type: {                        // step 0 = 10 px, 1 = 16.18 px, 2 = 26.18 px, -1 = 6.18 px, -2 = 3.82 px
      register: { step: 0,  weight: 400 },   // index: number + name
      meta:     { step: -1, weight: 200 },
      title:    { step: 0,  weight: 500 },
      text:     { step: 1,  weight: 400, leading: 1 },
      caption:  { step: 0,  weight: 400 },
      heading:  { step: 0,  weight: 500 },   // material line under the thumbnails
      info:     { step: 0,  weight: 400 }    // ABOUT / CONTACT (always uppercase)
    }
  },

  projects: [
    {
      slug: "studie-01",
      title: "MODELLSTUDIE",
      nr: "001",
      meta: "2026, material assemblage, se-raumgestaltung",
      group: "works",
      info: [],
      media: [
        { video: "media/studie_01/C0020.mp4", poster: "media/studie_01/C0020.jpg", caption: "C0020" },
        { image: "media/studie_01/_DSC1513.jpg", caption: "_DSC1513" },
        { image: "media/studie_01/_DSC1514.jpg", caption: "_DSC1514" },
        { image: "media/studie_01/_DSC1515.jpg", caption: "_DSC1515" },
        { image: "media/studie_01/_DSC1516.jpg", caption: "_DSC1516" },
        { image: "media/studie_01/_DSC1517.jpg", caption: "_DSC1517" },
        { image: "media/studie_01/_DSC1518.jpg", caption: "_DSC1518" },
        { image: "media/studie_01/_DSC1519.jpg", caption: "_DSC1519" },
        { image: "media/studie_01/_DSC1520.jpg", caption: "_DSC1520" },
        { image: "media/studie_01/_DSC1521.jpg", caption: "_DSC1521" },
        { image: "media/studie_01/_DSC1522.jpg", caption: "_DSC1522" },
        { image: "media/studie_01/_DSC1524.jpg", caption: "_DSC1524" },
        { image: "media/studie_01/_DSC1525.jpg", caption: "_DSC1525" }
      ],
      textTitle: "concrete, limestone, steel, wax",
      text: ``,
      facts: []
    },
    {
      slug: "studie-02",
      title: "MODELLSTUDIE",
      nr: "002",
      meta: "2026, material assemblage, se-raumgestaltung",
      group: "works",
      info: [],
      media: [
        { video: "media/studie_02/C0022.mp4", poster: "media/studie_02/C0022.jpg", caption: "C0022" },
        { image: "media/studie_02/_DSC1526.jpg", caption: "_DSC1526" },
        { image: "media/studie_02/_DSC1528.jpg", caption: "_DSC1528" },
        { image: "media/studie_02/_DSC1529.jpg", caption: "_DSC1529" },
        { image: "media/studie_02/_DSC1530.jpg", caption: "_DSC1530" },
        { image: "media/studie_02/_DSC1532.jpg", caption: "_DSC1532" },
        { image: "media/studie_02/_DSC1534.jpg", caption: "_DSC1534" },
        { image: "media/studie_02/_DSC1536.jpg", caption: "_DSC1536" },
        { image: "media/studie_02/_DSC1537.jpg", caption: "_DSC1537" },
        { image: "media/studie_02/_DSC1538.jpg", caption: "_DSC1538" },
        { image: "media/studie_02/_DSC1539.jpg", caption: "_DSC1539" },
        { image: "media/studie_02/_DSC1540.jpg", caption: "_DSC1540" },
        { image: "media/studie_02/_DSC1541.jpg", caption: "_DSC1541" },
        { image: "media/studie_02/_DSC1542.jpg", caption: "_DSC1542" },
        { image: "media/studie_02/_DSC1543.jpg", caption: "_DSC1543" },
        { image: "media/studie_02/_DSC1544.jpg", caption: "_DSC1544" },
        { image: "media/studie_02/_DSC1545.jpg", caption: "_DSC1545" },
        { image: "media/studie_02/_DSC1546.jpg", caption: "_DSC1546" }
      ],
      textTitle: "concrete, limestone, steel, textile, wax",
      text: ``,
      facts: []
    },
    {
      slug: "studie-03",
      title: "MODELLSTUDIE",
      nr: "003",
      meta: "2026, material assemblage, se-raumgestaltung",
      group: "works",
      info: [],
      media: [
        { video: "media/studie_03/C0024.mp4", poster: "media/studie_03/C0024.jpg", caption: "C0024" },
        { image: "media/studie_03/_DSC1570.jpg", caption: "_DSC1570" },
        { image: "media/studie_03/_DSC1571.jpg", caption: "_DSC1571" },
        { image: "media/studie_03/_DSC1572.jpg", caption: "_DSC1572" },
        { image: "media/studie_03/_DSC1573.jpg", caption: "_DSC1573" },
        { image: "media/studie_03/_DSC1574.jpg", caption: "_DSC1574" },
        { image: "media/studie_03/_DSC1578.jpg", caption: "_DSC1578" },
        { image: "media/studie_03/_DSC1579.jpg", caption: "_DSC1579" },
        { image: "media/studie_03/_DSC1580.jpg", caption: "_DSC1580" },
        { image: "media/studie_03/_DSC1581.jpg", caption: "_DSC1581" },
        { image: "media/studie_03/_DSC1582.jpg", caption: "_DSC1582" }
      ],
      textTitle: "concrete, limestone, steel, copper, wax",
      text: ``,
      facts: []
    },

    /* Info pages: no media -> the text takes the middle column. */
    {
      slug: "about",
      title: "ABOUT",
      group: "information",
      text: `An archive of projects, studies and process documentation in architecture and spatial design.

Each entry collects the video, the images and the text of one project.`
    },
    {
      slug: "contact",
      title: "CONTACT",
      group: "information",
      text: `mail@example.com

[Instagram](https://instagram.com)`
    }
  ]
};
