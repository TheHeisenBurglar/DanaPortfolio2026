/**
 * Gallery Data
 * ------------
 * 1. Import your images at the top (Vite will handle bundling).
 * 2. Add entries to the `galleryItems` array.
 *
 * `featured: true` makes the item slightly taller in the brick layout.
 *
 * Categories must exactly match the URL slugs used in +page.svelte:
 *   '3denv' | 'graphicdesign' | 'gamedev' | '3dassets'
 *   | 'illustrations&digitalart' | 'paintings&sculptures'
 */

// 3d ASSETS
import spellbook1 from "$lib/imgs/spellbook.jpg"
// 3D Environments
import arcade1 from "$lib/imgs/arcade1.jpg"
import arcade2 from "$lib/imgs/arcade2.jpg"
import arcade3 from "$lib/imgs/arcade3.jpg"
import arcade4 from "$lib/imgs/arcade4.jpg"
import bathroom1 from "$lib/imgs/bathroom1.jpg"
import bathroom2 from "$lib/imgs/bathroom2.jpg"
import lighthouse1 from "$lib/imgs/lighthouse1.png"
// GAMEDEV
import obsidian1 from "$lib/imgs/obsidianmain.png"
import obsidian2 from "$lib/imgs/obsidian01.png"
import obsidian3 from "$lib/imgs/obsidian02.png"
import obsidian4 from "$lib/imgs/obsidian03.png"
import obsidian5 from "$lib/imgs/obsidian04.png"
import witch1 from "$lib/imgs/witchmain.png"
import coginit1 from "$lib/imgs/coginit1.png"
import coginit2 from "$lib/imgs/coginit2.png"
import coginit3 from "$lib/imgs/coginit3.png"
import coginit4 from "$lib/imgs/coginit4.png"
import coginit5 from "$lib/imgs/coginit5.png"
// GRAPHIC DESIGN
import boardgame1 from "$lib/imgs/boardg1.jpg"
import boardgame2 from "$lib/imgs/boardg2.jpg"
import boardgame3 from "$lib/imgs/boardg3.jpg"
import boardgame4 from "$lib/imgs/boardg4.jpg"
import coupon1 from "$lib/imgs/couples.jpg"
import bar from "$lib/imgs/bar.png"
import logo1 from "$lib/imgs/logo1.jpg"
import logo2 from "$lib/imgs/logo6.png"
import logo3 from "$lib/imgs/logo3.jpg"
import logo4 from "$lib/imgs/logo2.jpg"
import logo5 from "$lib/imgs/logo9.jpg"
import logo6 from "$lib/imgs/logo4.jpg"
import logo7 from "$lib/imgs/logo7.jpg"
import logo8 from "$lib/imgs/logo8.jpg"
import logo9 from "$lib/imgs/logo5.jpg"
// ILLUSTRATIONS & DIGITAL ART
import bookmark1 from "$lib/imgs/bookmark1.jpg"
import bookmark2 from "$lib/imgs/bookmark2.jpg"
import bookmark3 from "$lib/imgs/bookmark3.jpg"
import bookmark4 from "$lib/imgs/bookmark9.jpeg"
import bookmark5 from "$lib/imgs/bookmark5.jpeg"
import bookmark6 from "$lib/imgs/bookmark6.jpeg"
import bookmark7 from "$lib/imgs/bookmark7.jpeg"
import bookmark8 from "$lib/imgs/bookmark8.jpeg"
import bookmark9 from "$lib/imgs/bookmark10.jpeg"
import sticker1 from "$lib/imgs/sticker1.png"
import sticker2 from "$lib/imgs/sticker2.png"
import sticker3 from "$lib/imgs/sticker3.png"
import cards1 from "$lib/imgs/cards1.jpg"
import cards2 from "$lib/imgs/cards2.jpg"
import cards3 from "$lib/imgs/cards3.jpg"
import cards4 from "$lib/imgs/cards4.jpg"
import cards5 from "$lib/imgs/cards5.jpg"
import illust1 from "$lib/imgs/illust1.jpeg"
import illust2 from "$lib/imgs/illust2.jpeg"
import illust3 from "$lib/imgs/illust3.jpeg"
// PAINTINGS & SCULPTURES
import painting1 from "$lib/imgs/painting1.jpg"
import painting2 from "$lib/imgs/painting2.jpg"
import painting3 from "$lib/imgs/painting3.jpg"
import painting4 from "$lib/imgs/painting4.jpg"
import painting5 from "$lib/imgs/painting5.jpg"
import painting6 from "$lib/imgs/painting6.jpg"
import painting7 from "$lib/imgs/painting7.jpg"
import painting8 from "$lib/imgs/painting8.jpg"
import painting9 from "$lib/imgs/painting9.jpg"
import painting10 from "$lib/imgs/painting10.jpg"
import painting11 from "$lib/imgs/painting11.jpg"
import sculpt1 from "$lib/imgs/sculpt1.jpg"
import sculpt2 from "$lib/imgs/sculpt2.jpg"
import sculpt3 from "$lib/imgs/sculpt3.jpg"
import draw1 from "$lib/imgs/draw1.jpeg"
import draw2 from "$lib/imgs/draw2.jpg"

export const categories = [
  { slug: '3denv',                    label: '3D Environments',             ballClass: 'ball1' },
  { slug: 'graphicdesign',            label: 'Graphic Design',              ballClass: 'ball2' },
  { slug: 'gamedev',                  label: 'Game Dev',                    ballClass: 'ball3' },
  { slug: '3dassets',                 label: '3D Assets',                   ballClass: 'ball4' },
  { slug: 'illustrations&digitalart', label: 'Illustrations & Digital Art', ballClass: 'ball5' },
  { slug: 'paintings&sculptures',     label: 'Paintings & Sculptures',      ballClass: 'ball6' },
];

export const galleryItems = [

  // ── 3D Environments ──────────────────────────────────────────────────────
  { id: 1,  src: arcade1,    title: 'Arcade — Wide Shot',          category: '3denv',                    featured: true  },
  { id: 2,  src: arcade2,    title: 'Arcade — Detail',             category: '3denv',                    featured: false },
  { id: 3,  src: arcade3,    title: 'Arcade — Lighting',           category: '3denv',                    featured: false },
  { id: 4,  src: arcade4,    title: 'Arcade — Corner',             category: '3denv',                    featured: true  },
  { id: 5,  src: bathroom1,  title: 'Bathroom — Overview',         category: '3denv',                    featured: false },
  { id: 6,  src: bathroom2,  title: 'Bathroom — Close-up',         category: '3denv',                    featured: false },
  { id: 7,  src: lighthouse1,title: 'Lighthouse',                  category: '3denv',                    featured: true  },

  // ── 3D Assets ────────────────────────────────────────────────────────────
  { id: 10, src: spellbook1, title: 'Spellbook',                   category: '3dassets',                 featured: true  },

  // ── Game Dev ─────────────────────────────────────────────────────────────
  { id: 20, src: obsidian1,  title: 'Obsidian — Key Art',          category: 'gamedev',                  featured: true  },
  { id: 21, src: obsidian2,  title: 'Obsidian — Screenshot 01',    category: 'gamedev',                  featured: false },
  { id: 22, src: obsidian3,  title: 'Obsidian — Screenshot 02',    category: 'gamedev',                  featured: false },
  { id: 23, src: obsidian4,  title: 'Obsidian — Screenshot 03',    category: 'gamedev',                  featured: true  },
  { id: 24, src: obsidian5,  title: 'Obsidian — Screenshot 04',    category: 'gamedev',                  featured: false },
  { id: 25, src: witch1,     title: 'Witch Game — Key Art',        category: 'gamedev',                  featured: true  },
  { id: 26, src: coginit1,   title: 'Cog Init — Key Art',          category: 'gamedev',                  featured: false },
  { id: 27, src: coginit2,   title: 'Cog Init — Screenshot 01',   category: 'gamedev',                  featured: false },
  { id: 28, src: coginit3,   title: 'Cog Init — Screenshot 02',   category: 'gamedev',                  featured: false },
  { id: 29, src: coginit4,   title: 'Cog Init — Screenshot 03',   category: 'gamedev',                  featured: true  },
  { id: 30, src: coginit5,   title: 'Cog Init — Screenshot 04',   category: 'gamedev',                  featured: false },

  // ── Graphic Design ───────────────────────────────────────────────────────
  { id: 40, src: boardgame1, title: 'Board Game — Box',            category: 'graphicdesign',            featured: true  },
  { id: 41, src: boardgame2, title: 'Board Game — Cards',          category: 'graphicdesign',            featured: false },
  { id: 42, src: boardgame3, title: 'Board Game — Board',          category: 'graphicdesign',            featured: false },
  { id: 43, src: boardgame4, title: 'Board Game — Spread',         category: 'graphicdesign',            featured: true  },
  { id: 44, src: coupon1,    title: 'Couples Coupon Book',          category: 'graphicdesign',            featured: false },
  { id: 45, src: bar,        title: 'Bar Graphic',                  category: 'graphicdesign',            featured: false },
  { id: 46, src: logo1,      title: 'Logo 01',                      category: 'graphicdesign',            featured: false },
  { id: 47, src: logo2,      title: 'Logo 02',                      category: 'graphicdesign',            featured: false },
  { id: 48, src: logo3,      title: 'Logo 03',                      category: 'graphicdesign',            featured: true  },
  { id: 49, src: logo4,      title: 'Logo 04',                      category: 'graphicdesign',            featured: false },
  { id: 50, src: logo5,      title: 'Logo 05',                      category: 'graphicdesign',            featured: false },
  { id: 51, src: logo6,      title: 'Logo 06',                      category: 'graphicdesign',            featured: false },
  { id: 52, src: logo7,      title: 'Logo 07',                      category: 'graphicdesign',            featured: false },
  { id: 53, src: logo8,      title: 'Logo 08',                      category: 'graphicdesign',            featured: true  },
  { id: 54, src: logo9,      title: 'Logo 09',                      category: 'graphicdesign',            featured: false },

  // ── Illustrations & Digital Art ──────────────────────────────────────────
  { id: 60, src: bookmark1,  title: 'Bookmark 01',                 category: 'illustrations&digitalart', featured: false },
  { id: 61, src: bookmark2,  title: 'Bookmark 02',                 category: 'illustrations&digitalart', featured: false },
  { id: 62, src: bookmark3,  title: 'Bookmark 03',                 category: 'illustrations&digitalart', featured: true  },
  { id: 63, src: bookmark4,  title: 'Bookmark 04',                 category: 'illustrations&digitalart', featured: false },
  { id: 64, src: bookmark5,  title: 'Bookmark 05',                 category: 'illustrations&digitalart', featured: false },
  { id: 65, src: bookmark6,  title: 'Bookmark 06',                 category: 'illustrations&digitalart', featured: false },
  { id: 66, src: bookmark7,  title: 'Bookmark 07',                 category: 'illustrations&digitalart', featured: true  },
  { id: 67, src: bookmark8,  title: 'Bookmark 08',                 category: 'illustrations&digitalart', featured: false },
  { id: 68, src: bookmark9,  title: 'Bookmark 09',                 category: 'illustrations&digitalart', featured: false },
  { id: 69, src: sticker1,   title: 'Sticker 01',                  category: 'illustrations&digitalart', featured: false },
  { id: 70, src: sticker2,   title: 'Sticker 02',                  category: 'illustrations&digitalart', featured: false },
  { id: 71, src: sticker3,   title: 'Sticker 03',                  category: 'illustrations&digitalart', featured: false },
  { id: 72, src: cards1,     title: 'Card Set 01',                 category: 'illustrations&digitalart', featured: true  },
  { id: 73, src: cards2,     title: 'Card Set 02',                 category: 'illustrations&digitalart', featured: false },
  { id: 74, src: cards3,     title: 'Card Set 03',                 category: 'illustrations&digitalart', featured: false },
  { id: 75, src: cards4,     title: 'Card Set 04',                 category: 'illustrations&digitalart', featured: false },
  { id: 76, src: cards5,     title: 'Card Set 05',                 category: 'illustrations&digitalart', featured: false },
  { id: 77, src: illust1,    title: 'Illustration 01',             category: 'illustrations&digitalart', featured: true  },
  { id: 78, src: illust2,    title: 'Illustration 02',             category: 'illustrations&digitalart', featured: false },
  { id: 79, src: illust3,    title: 'Illustration 03',             category: 'illustrations&digitalart', featured: false },

  // ── Paintings & Sculptures ───────────────────────────────────────────────
  { id: 80, src: painting1,  title: 'Painting 01',                 category: 'paintings&sculptures',     featured: true  },
  { id: 81, src: painting2,  title: 'Painting 02',                 category: 'paintings&sculptures',     featured: false },
  { id: 82, src: painting3,  title: 'Painting 03',                 category: 'paintings&sculptures',     featured: false },
  { id: 83, src: painting4,  title: 'Painting 04',                 category: 'paintings&sculptures',     featured: true  },
  { id: 84, src: painting5,  title: 'Painting 05',                 category: 'paintings&sculptures',     featured: false },
  { id: 85, src: painting6,  title: 'Painting 06',                 category: 'paintings&sculptures',     featured: false },
  { id: 86, src: painting7,  title: 'Painting 07',                 category: 'paintings&sculptures',     featured: false },
  { id: 87, src: painting8,  title: 'Painting 08',                 category: 'paintings&sculptures',     featured: true  },
  { id: 88, src: painting9,  title: 'Painting 09',                 category: 'paintings&sculptures',     featured: false },
  { id: 89, src: painting10, title: 'Painting 10',                 category: 'paintings&sculptures',     featured: false },
  { id: 90, src: painting11, title: 'Painting 11',                 category: 'paintings&sculptures',     featured: false },
  { id: 91, src: sculpt1,    title: 'Sculpture 01',                category: 'paintings&sculptures',     featured: true  },
  { id: 92, src: sculpt2,    title: 'Sculpture 02',                category: 'paintings&sculptures',     featured: false },
  { id: 93, src: sculpt3,    title: 'Sculpture 03',                category: 'paintings&sculptures',     featured: false },
  { id: 94, src: draw1,      title: 'Drawing 01',                  category: 'paintings&sculptures',     featured: false },
  { id: 95, src: draw2,      title: 'Drawing 02',                  category: 'paintings&sculptures',     featured: false },
];
 