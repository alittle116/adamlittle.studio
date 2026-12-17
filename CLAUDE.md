# Adam Little website: build brief

This file is the starting context for building Adam Little's personal website with Claude Code. Save it as `CLAUDE.md` in the root of the repository so it loads automatically in every session.

The design is finished in Figma. Your job is to turn it into a fast, accessible, easy-to-maintain static site. When this brief and the Figma file disagree, follow Figma for visual details and this brief for structure, behavior, and content rules. When something is unclear, ask Adam instead of guessing.

## Sources of truth

- **Figma file:** "Adam Little — Website" (file key `dST7SeFEIuAIr7KO9EdSDH`), https://www.figma.com/design/dST7SeFEIuAIr7KO9EdSDH
  - **Website** page: desktop frames for Home, About, Teaching and workshops, Design consulting, Case study template, and Case study / Generative Design, plus all desktop components.
  - **Mobile** page: 390px frames for Home, About, Teaching and workshops, Design consulting, Case study template, and Menu (open), plus mobile components (prefixed `M/`).
  - **Wordmark exploration** page: historical typeface studies. Ignore for the build.
- **Brand skill:** `adam-little-brand` (voice, values, visual rules). Load it before writing or editing any copy.
- **Figma variables and text styles** are the design tokens. Read them from the file rather than retyping values where possible.

## Stack

- **Framework:** Astro, static output only (no SSR).
- **Content:** Astro content collections (Markdown or YAML files with schemas). Adam should be able to update content by editing small text files or by asking Claude Code in plain language.
- **Styling:** plain CSS with custom properties generated from the tokens below. No CSS framework. Keep JavaScript to the minimum the interactions need.
- **Hosting:** GitHub Pages, published by the "Publish to GitHub Pages" workflow (`.github/workflows/deploy.yml`) on every push to `main`. Until the domain is connected, the site lives at https://alittle116.github.io/adamlittle.studio/ (the workflow sets `BASE_PATH`, every internal link goes through `url()` in `src/lib/url.ts`, and pages carry `noindex`). To launch: set the custom domain in Settings → Pages, then delete the `BASE_PATH` line from `deploy.yml`. There are no preview URLs: review changes with the screenshots the "Build check" workflow publishes to the `ci-screens` branch, then merge.
- **Fonts:** self-host Roboto Serif and Schibsted Grotesk (both open source). Load only the weights and styles in use. Use `font-display: swap`.
- **Domain:** www.adamlittle.studio (set the canonical URL and sitemap to this domain).
- **Contact email:** adam@adamlittle.studio (use wherever the designs show "[email]").
- **Cost:** no paid services. Do not add analytics, trackers, or third-party embeds without asking.

## Design tokens

### Color

| Token | Hex | Role |
|---|---|---|
| `--cobalt` | #0060FF | Links, figure and section numbers, rules on notes, buttons, current nav state |
| `--cobalt-deep` | #0047C2 | Text on cobalt tint (rare) |
| `--cobalt-tint` | #E0ECFF | Rare secondary surface |
| `--ink` | #141414 | Body text and headings |
| `--gray` | #5C5F66 | Labels, captions, credits |
| `--rule` | #DADDE3 | Hairlines, dividers, image placeholders |
| `--paper` | #FFFFFF | Page background (always pure white) |
| `--chartreuse` | #E1FF72 | Header band, page end bar, one module per page |

Rules: chartreuse is only a surface, never text on white. Text on chartreuse is ink or cobalt. Cobalt on chartreuse is close to the AA minimum (about 4.6:1), so use it there only for large text such as the current nav item, and check small cobalt links inside chartreuse modules; if they fall short in testing, set them in ink with an underline. Build a light theme only; dark mode is out of scope for now.

### Typography

Roboto Serif (serif) is the reading voice. Schibsted Grotesk (sans) is the functional voice and the wordmark. Titles and headings use Roboto Serif Medium, a slightly heavier weight, so they feel modern rather than literary.

Desktop (size / line height):

| Style | Font | Size |
|---|---|---|
| Display (home statement) | Roboto Serif Medium | 44 / 54 |
| H1 (page title) | Roboto Serif Medium | 36 / 44 |
| H2 | Roboto Serif Medium | 26 / 34 |
| H3 | Roboto Serif Medium | 20 / 28 |
| Lead (homepage intro paragraphs, case study page summary) | Roboto Serif Regular | 26 / 36 |
| Section number | Roboto Serif Medium, cobalt | 20 / 28 |
| Guiding question (case study list) | Roboto Serif Italic, ink | 20 / 28 |
| Question (case study page headline) | Roboto Serif Medium Italic, ink | 44 / 52 |
| Figure number | Roboto Serif Regular, cobalt | 15 / 20 |
| Margin note | Roboto Serif Italic, gray | 16 / 23 |
| Margin quote | Roboto Serif Regular, ink | 18 / 26 |
| Body | Schibsted Grotesk Regular | 17 / 28 |
| Label | Schibsted Grotesk Medium | 13 / 20 |
| Caption and credit | Schibsted Grotesk Regular, gray | 13 / 20 |
| Nav | Schibsted Grotesk Regular | 15 / 24 |
| Button and inline action links | Schibsted Grotesk Medium | 16 / 24 |
| Wordmark | Schibsted Grotesk Bold, ink, -2% tracking | 22 |

Mobile: Display 30/38, H1 30/36, H2 24/31, H3 20/27, Lead 20/29 (Regular), Body 17/27, Label 14/20, Margin note 17/25, Button 17/24, Question 28/36 (Medium Italic).

### Layout

- **Grid (desktop, 1440px):** 12 columns, 78px wide, 24px gutters, 120px side margins, so a 1200px container. Every element sits on this grid; the Figma frames have it as a layout grid (toggle with Ctrl+G). Build it as a CSS grid with `grid-template-columns: repeat(12, 1fr)` and a 24px gap inside a 1200px max-width container.
  - Full-width elements (slideshows, 2- and 3-photo plates, chartreuse modules, header and footer content): columns 1–12 (1200px).
  - Reading column: columns 1–7 (690px). Body text never runs wider.
  - Margin column: columns 9–12 (384px) for margin notes and margin quotes, aligned to the top of the paragraph or case study they belong to. Column 8 stays empty.
  - Homepage intro statement and paragraphs: columns 1–7, like all other text. About page figure strip: one row height with 24px gaps, starting at column 1 and running off the right edge. Homepage case study cards: 3 columns each. Homepage offering cards: 6 columns each.
  - Case studies: the number sits in column 1 and the text in columns 2–8.
  - Plates: a 1-photo plate spans columns 1–7 (690px); 2- and 3-photo plates span columns 1–12 (1200px). The border sits on the grid edge with 24px inner padding, so photos inside are slightly narrower than their column spans. Three-up lists (Working together, course categories, client groups): 3 columns each (282px), starting at column 2, inside chartreuse modules that pad their content by one column plus a gutter (102px) on each side.
- **Vertical rhythm:** 8px baseline. Spacing values are multiples of 8. Be generous; whitespace is part of the brand.
- **Grid (mobile, 390px):** 4 columns, 16px gutters, 20px side margins. Build fluid layouts between the two rather than designing a separate tablet layout; the margin column collapses into the flow below roughly 1000px.
- Square corners everywhere except circular arrow buttons and the 3px radius on primary buttons. No shadows.

## Global elements

- **Header:** full-width chartreuse band. Left: "Adam Little" (ink wordmark, links home). No tagline. Right: nav links **Design consulting**, **Teaching & workshops**, **Lab**, **About**, then a thin divider (1px ink at 35%, 20px tall, 28px either side) and the contact links **adam@adamlittle.studio** (`mailto:`) and **LinkedIn ↗**, in the same style as the nav links (Figma: "Header and footer explorations" page, Header C). The email comes first so it reads as the main way to get in touch. Current page: cobalt text with a 2px cobalt underline, plus `aria-current="page"`. Hover (desktop): the label (nav or contact) turns cobalt with no underline, so it stays distinct from the current page (Nav item variant State=Hover). LinkedIn ↗ links to https://www.linkedin.com/in/adamlittle116/ and opens in a new tab.
- **Mobile header:** ink wordmark (no tagline) and a "Menu" button (text plus icon, at least 44 × 44px). The menu opens full screen (see Menu (open) frame): large serif nav rows in this order (Design consulting, Teaching & workshops, Lab, About), the current page in cobalt with a 2px underline and `aria-current` (the visible "Current page" label was removed), then, 32px below, contact rows in Schibsted 19/28 (adam@adamlittle.studio, LinkedIn ↗). No office hours button. Implement as an accessible dialog: focus moves into it, Escape and the Close button close it, focus returns to the Menu button.
- **Footer** (Figma: "Header and footer explorations", Footer A; office hours removed): a 1px `--rule` line on top, then the gray label "Get in touch" (13/20), the email as a large cobalt `mailto:` link (Roboto Serif Medium 36/44; 24/31 on mobile), "LinkedIn ↗" below it (Schibsted Medium 16/24, cobalt), and 40px below that a gray 13/20 colophon row: "© [year] Adam Little" on the left and "Designed in Figma and built with Astro and Claude Code. Set in Roboto Serif and Schibsted Grotesk." on the right (stacked on mobile). Text lives in `footer` in `src/content/pages/site.yaml`; the year comes from the build date.
- **Page end bar:** a 12px full-width chartreuse bar at the very bottom of every page.
- **Link markers:** internal links end with "→", external links end with "↗" (written with U+FE0E after it so iPhones show the text arrow, not an emoji) and open in a new tab with `rel="noopener"`, downloads end with "↓". Links are cobalt.
- **Hover states (desktop only, `@media (hover: hover)`):** text CTAs (cobalt links such as "See the work →") gain a 1px cobalt underline, offset about 3px (Figma: Text link, State=Hover). Buttons change from cobalt to ink (Figma: Button, State=Hover). Nav items: see Header. Transitions 150ms or less, none under `prefers-reduced-motion`.

## Pages

### URLs

Lowercase, hyphenated, no trailing file extensions. Case study pages sit under the practice they belong to, so the breadcrumb and back link match the address.

| Page | URL |
|---|---|
| Home | `/` |
| About | `/about` |
| Teaching and workshops | `/teaching` |
| Design consulting | `/design-consulting` |
| Case study: Generative Design | `/teaching/generative-design` |
| Case study: Video Prototyping | `/teaching/video-prototyping` |
| Case study: Mobile money and financial inclusion | `/design-consulting/mobile-money` |
| Case study: Civic design | `/design-consulting/civic-design` |
| Case study: Clean energy access | `/design-consulting/clean-energy-access` |
| Future consulting case studies | `/design-consulting/<project-slug>` |
| Lab | `/lab` |
| Lab project: Garden planner | `/lab/garden-planner` |
| Lab project: Cue My Picnic | `/lab/cue-my-picnic` |
| CV | `/adam-little-cv.pdf` |
| Not found | `/404` |

- Each case study's `slug` in the content model is the last part of its URL (for example `generative-design`).
- A "See the work →" link on the Teaching or Design consulting page goes to that case study's URL.
- `/ux-consulting` forwards to `/design-consulting`, and `/design-consulting/renewable-energy` (the case study's old name) forwards to `/design-consulting/clean-energy-access`, as does `/design-consulting/grid-alternatives` (the removed One Stop Shop case study) (Astro `redirects` in `astro.config.mjs`; GitHub Pages can't send a true 301, so it's a forwarding page).
- The sitemap lists every page above except the 404.

### Home
1. Header.
2. **Intro:** the opening statement in Display and one paragraph in the Lead style, columns 1–7. Columns 9–12 hold the **slide projector** (Figma: "Home projector P2: stack of slides", without the caption row): a white plate-style mount (1px `--rule` border; padding 48px top, 24px sides and bottom; 32/16 on mobile) with a 3:2 window and, 16px below it, a caption row with only the cobalt figure number (1.1, 1.2… in the order shown; no counter or caption text; crossfades 160ms on change), and two hairline mounts behind it offset 6px and 12px down and right. Photos are listed under `slides` in `src/content/pages/slideshow.yaml`, shared with the About page strip (files in `public/images/slideshow/`, from Adam's "slideshow" folder, cropped to 3:2, 1008 × 672). They play in a random order on each visit, always starting with the first one listed (00.jpg). Every 5 seconds the "lamp" flashes white (60ms in, 140ms out), the next photo swaps in behind it and drops 6px into place (180ms). Click, Enter, Space, or the arrow keys change the photo by hand (announced politely) and restart the 5-second clock; they never pause it, and neither does hovering. Only keyboard focus (`:focus-visible`) pauses it; under `prefers-reduced-motion` it never advances on its own and changes without animation; without JavaScript it shows the first photo. No caption text, credit, or lightbox. Auto-advance has no pause button (by Adam's choice); keyboard focus and reduced motion stop it. On mobile it sits below the intro, up to 480px wide. Component: `src/components/Projector.astro`. Use the exact copy in Figma.
3. **Selected work:** a 1px gray rule (`--rule`, like the one above the footer) separates the intro from this section. Then the heading "Selected work" (an `<h2>` set in the H1 style, 36/44) and two groups, in this order: **Design consulting** (Civic design, Clean energy access, Mobile money and financial inclusion) and **Teaching and workshops** (Generative Design, Video Prototyping). The practice names are not numbered; each is an `<h3>` (H3 style), with no description (Adam removed them), and a cobalt "Browse design consulting →" / "Browse teaching and workshops →" link aligned right. Then the cards: three across (4 columns each) for consulting, two across (6 columns each) for teaching. Each card is one link: a 3:2 photo (the case study's first hero photo, cropped), a cobalt index number that restarts in each group (consulting 01–03, teaching 01–02) to the left of the guiding question (Roboto Serif Italic 20/28) and "See the work →", the same layout as the Lab cards. No project name (it's in the link's accessible name). On mobile, the link drops under the heading and the cards stack, 40px apart. Data: `groups` in `src/content/pages/home.yaml`. This replaces the earlier four-card row and the chartreuse Offerings cards.
4. (The Offerings section was folded into the group headings.)
5. Footer and end bar.
No Currently box; the homepage has no content that needs updating each term. The photo strip moved to the About page.

### About
1. **Figure strip:** directly under the header, a full-width row of the same photos as the homepage slide projector (`slides` in `src/content/pages/slideshow.yaml`), so the homepage shows them as a stack and the About page as a strip. Every photo is 3:2 at one height (288px desktop, 180px mobile; no size variation), each in its own plate (white, 1px `--rule` border, 16px padding, 12px under the photo to the caption; 12/8 on mobile), 24px apart. It starts at column 1 and runs off the right edge of the page (break it out of the content column). A new random order on each page load, always starting with the first photo (00.jpg). Each caption is only a cobalt figure number (1.1, 1.2, 1.3… in display order): no caption text or link. It moves on its own; see behaviors.
2. **Title** (H1, currently "Independent UX research, design and workshop facilitation.") and the bio paragraphs.
3. No margin notes (Adam removed them).
4. **"Download CV (PDF) ↓"** link after the bio, pointing to a PDF in the repo.
5. **Working together:** chartreuse module with heading, intro line, three kinds of work in columns (title plus description, no numbers), and a closing line with links to email and LinkedIn (office hours removed).
6. Footer and end bar.

### Teaching and workshops
1. Title and intro paragraph.
2. **Case studies** (five, in order): 01 Generative Design, 02 Video Prototyping, 03 Translational Research, 04 Equity-Centered Design, 05 Colorado Education Initiative. Simplified format (see components).
3. Every entry has one photo (Single media). Generative Design shows only its header's first photo (01A).
4. Generative Design and Video Prototyping show a "See the work →" link to their case study pages.
5. **Other courses and workshops:** chartreuse module with three category columns (Higher education, Professional development, Team workshops), each listing courses with title, institution, and location.
6. Footer and end bar.

### Design consulting
1. Title and intro paragraph.
2. **Case studies** (five, in order): 01 Civic design, 02 Clean energy access, 03 Mobile money and financial inclusion, 04 ClearSpend, 05 Open Supply Hub. The One Stop Shop (GRID Alternatives) case study was removed; that project now appears as a section in both Civic design and Clean energy access. Same simplified format. Entries with a page show "See the work →", since several are themes rather than single projects. The d.light entry is hidden in Figma and is not built (its story now lives in Clean energy access).
3. **Clients and collaborators:** chartreuse module of typeset client names in labeled groups (no logos).
4. Footer and end bar.

### Lab
A page for self-initiated projects, mostly small AI tools. Same top as other pages: H1 "Lab" and a Lead paragraph (use the copy in Figma). Then project cards in a two-column grid (6 columns each): a 3:2 photo, the project's guiding question in Roboto Serif Italic 20/28 with a cobalt index number to its left, and a link ("Read about the garden planner →"). Each card links to its project page. On mobile the cards stack in one column, 40px apart (see the Mobile page's Lab frame). Lab project pages use the case study template, with the back link "← Lab", the label "Lab · Personal project · Built with … · year", and a chartreuse "Built with" box in place of "Team and roles". Data: a `labProjects` collection with the same fields as case study pages.

### Case study pages (template)
Built from the Case study template frame; Generative Design is the first real example.
1. Back link (for example "← Teaching and workshops" or "← Design consulting").
2. Guiding question, summary, course label. The guiding question is the headline (Question style); the summary follows in Lead; the course or project name, code or year, and institution or client sit below the summary as a small gray label (Label style), separated by middle dots. Spacing 24px between the three. Markup: put the course label in the `<h1>` (styled small) and the question in a `<p>` styled large, so the page's main heading still names the course for search and screen readers. The page `<title>` uses the course name too.
3. Large slideshow.
4. Body sections with H2 and H3 headings, paragraphs, plates (1, 2, or 3 photos), and optional closing sections such as an Outcomes bullet list. Optional **Further reading** module at the very end: a full-width chartreuse module (padding 56px top and bottom, 102px sides) with an H2 heading and a two-column list of numbered citations. Each entry has a 1px ink rule above it, a small ink number (01, 02), the title and subtitle in Roboto Serif Italic 20/28, and the authors in Schibsted Regular 15/22. Ink only, no cobalt (small cobalt text on chartreuse fails contrast). Each entry links to the publisher's site: make the whole entry one link (a single `<a>` wrapping title, subtitle, and authors) so the click target is large, with `target="_blank"` and `rel="noopener"`. Visually only the title is underlined (ink, 1px, offset about 3px), followed by a non-underlined ↗ to signal an external site; include "(opens publisher site)" as visually hidden text. Hover: thicken the underline to 2px. Focus: a visible ink outline around the whole entry. Data: `furtherReading` list of title, subtitle, authors, URL.
5. Footer and end bar.

**Mobile (390px frames, 20px side margins):** 20px between blocks; 32px extra before each H2 after the first, 12px extra before an H3 that follows other content, 40px extra before the closing module. Margin notes and margin stats sit directly under the paragraph they belong to, indented 20px. Block quotes drop to 18/28. Team and roles and Built with stack their entries in one column. See the Mobile page's Case study template.

**Vertical rhythm in case study and Lab bodies:** 24px between all blocks (paragraphs, lists, plates, quotes, stats). On top of that: 40px extra before each H2 after the first (88px total), 16px extra before an H3 that follows other content (64px total; an H3 directly under an H2 gets only the 24px), and 48px extra before the closing module (Further reading, Team and roles, Built with). In code this is margin-top on the heading or module, not spacer elements.

Case study pages are generated from content files, so a new one is a new file, not new code.

## Components (Figma name → purpose)

- **Site header / M/Header, Nav item (Default, Current, Hover):** header and nav states.
- **Case study / M/Case study:** number, title, guiding question, description, and media. On mobile each entry starts with a 1px `--rule` hairline (32px above the photo, 48px between entries), the caption sits 16px above the title, and the index number sits to the left of the title with the text indented beside it. Toggles: "Show details" (adds Context, Role, Outcome labels and rows; currently off everywhere), "Show engagement" (off), "Show link" (the "See the work →" link). Images always come first, above the text.
- **Case study media / M/Case study media:** variants Single and Carousel. Caption row: figure number, caption, and an optional right-aligned credit ("Project by [Student name]"); on mobile the credit drops to its own line, left-aligned with the caption text.
- **Plate / M/Plate:** one figure in a white mount with a 1px rule border, 24px padding, and 24px gaps between photos. Variants: Photos (1, 2, 3) and Orientation (Landscape 3:2, Portrait 3:4). One caption row for the whole plate, even with several photos: figure number, caption, and an optional right-aligned credit (properties Figure number, Caption, Credit, Show credit). One photo: 690px wide (columns 1–7). Two or three photos: 1200px wide (columns 1–12). Replaces the old Inline image and Contact sheet components. M/Plate (350px wide) has the same variants and properties, with 12px padding and 12px gaps; photos stack vertically inside one mount, and the credit drops to its own right-aligned line under the caption.
- **Figure / M/Figure:** About page strip figures.
- **Margin note / M/Margin note:** short Roboto Serif italic aside in gray with a 24px cobalt rule above. On mobile, placed below its paragraph, indented.
- **Block quote:** for quoting a brief or source inside the reading column (columns 1–7). Roboto Serif Italic 20/30, ink, with a 2px cobalt rule on the left and 24px left padding. Use `<blockquote>`. An optional citation line (source and date) sits under the quote in the Label style, gray, inside a `<cite>` or `<figcaption>`. Different from margin notes (Adam's asides, in the margin) and margin quotes (other people's words, in the margin).
- **Margin stat:** a statistic set in the margin like a margin note: 24px cobalt rule, the number in Roboto Serif Regular 32/40 ink, a short description in the margin note style (Roboto Serif italic, gray), and a source line in Schibsted Regular 13/20 gray. Stack several with 32px between them. Not currently used (the Mobile money stats were replaced by margin quotes). On mobile, place them below that paragraph, indented like margin notes.
- **YouTube video:** content block `youtube` (id, title, caption, credit, optional `poster` image) in a one-photo plate (columns 1–7), 16:9, numbered like any figure. Until someone presses play it shows a gray poster (or the `poster` image) with a 64px cobalt circular play button and the video title in Roboto Serif Italic; pressing it swaps in a `youtube-nocookie.com` player, so the page sends nothing to YouTube or Google before then. Without JavaScript the button links to the video on YouTube. Used once, on Generative Design ("Making Material You: Personal", Google Design), with Adam's OK for a third-party embed.
- **Excerpt:** a quoted passage such as a project brief, set quieter than a block quote: Schibsted Regular 16/26, ink, indented 24px with a 1px rule on the left, optional gray citation. Use `<blockquote class="excerpt">` (content block type `excerpt`).
- **Confidential figure** (Figma board "Confidential figure: options", option B "Serif note"): for projects whose screens can't be shown. A plate the size of one landscape photo: white, 1px rule border, one centered line in Roboto Serif Italic 20/28 gray (17/25 on mobile), with the usual figure number and caption below. In content: a `plate` block with `confidential: <text>` and no images.
- **Margin quote / M/Quote:** someone else's words in quotation marks, ink, with name and role beneath. Must look clearly different from margin notes. In case study content: an `aside` item with `type: quote`, `text`, `name`, and `role` (used on Mobile money for the Gates Foundation and Science quotes).
- **Course item, Client group:** list entries inside the chartreuse modules.
- **Button / M/Button:** primary cobalt button. Variants State=Default (cobalt) and State=Hover (ink).
- **Text link:** cobalt text CTA. Variants State=Default and State=Hover (underlined).
- **Site footer / M/Footer, Page end bar:** global footer.

## The figure system (apply everywhere)

Every photo is a figure.
- Caption: cobalt figure number, then a short gray caption. Optional credit, right-aligned.
- Numbering (assigned automatically by the templates; don't put figure numbers in content files):
  - Case study and Lab pages: figures are numbered 1, 2, 3 in page order, starting with the header slideshow. A slideshow with several photos numbers each slide under its figure (1.1, 1.2, 1.3), and the number updates as you move through it.
  - Teaching and Design consulting pages: section.figure, so entry 2's photos are 2.1, 2.2.
  - Homepage projector and About strip: 1.1, 1.2, 1.3 in display order.
  - Index numbers on lists and cards (01 Generative Design, 02 Video Prototyping) are a separate system and keep two digits.
- Two presentations only: a **plate** (white mount, hairline border) for standalone images, and a **bare figure** (no border) for sequences (slideshows, the About page strip). A plate can hold 1 to 3 photos that share one figure number and one caption.
- Natural color, square corners, no filters or shadows.
- Every image needs real alt text in its content entry. Captions do not replace alt text.

## Behaviors

- **About page figure strip:** a slow, continuous marquee.
  - On load, shuffle the photos (random order every page load) and duplicate the set so the row loops seamlessly with no visible jump at the end.
  - It drifts slowly on its own, right to left (photo 1 starts at the left edge and moves off the left side), at roughly 20–30px per second. Use `requestAnimationFrame` and `transform: translateX()`, not scroll position.
  - Cursor control (pointer devices): divide the strip into thirds. Cursor in the middle third pauses it. Cursor in the left third moves the row toward the right, revealing photos to the left; cursor in the right third speeds it toward the left, revealing photos to the right. Speed scales with how close the cursor is to the edge, up to about 4× the base speed, and eases in and out (no sudden jumps). Moving the cursor off the strip returns it to the slow default.
  - Touch: no hover zones. Keep the slow drift, and let a swipe nudge the row in either direction.
  - Keyboard: the strip is focusable (`tabindex="0"`, accessible name "Selected photos"); keyboard focus (`:focus-visible`) pauses it, and left and right arrow keys move it. A mouse click on the strip does not pause it. There is no pause/play button (Adam removed it): focus, the middle third, and reduced motion are the ways to stop it.
  - `prefers-reduced-motion`: no automatic movement. Fall back to a static, horizontally scrollable row with CSS scroll snap.
  - Without JavaScript: the same static scrollable row, in source order.
- **Slideshows:** horizontal scroll with CSS scroll snap so touch swiping works natively; previous and next buttons (at least 44 × 44px on mobile) scroll one slide. The caption, figure number, and credit update for the current slide. Announce the change politely to screen readers. Keyboard: arrow buttons are focusable; the track can be scrolled with the keyboard.
- **Plate:** CSS grid of 1 to 3 equal columns inside the mount on desktop; photos stack on mobile.
- **Lightbox (Figma: "Lightbox (open): light"):** only for photos in plates on case study and Lab pages. Not for hero slideshows, other slideshows, the About strip, or the Home, Teaching, and Design consulting pages; not for confidential figures. Looping videos in plates open too: the lightbox plays the current one (muted, looping) and pauses the rest; under reduced motion it shows video controls instead of autoplaying. No visual affordance on the plate (a zoom-in cursor only); with JavaScript each plate photo or video becomes a button ("View larger: [alt]"). Opens a modal `<dialog>`: the page behind is blurred under a 90% white layer, the photo is shown whole (not cropped) as large as fits, the plate's caption row sits below it, and a "Close ×" button (44px tall) sits top right. Plates with several photos can be swiped (scroll snap), stepped with ← → buttons or arrow keys, and show "2 of 3"; changes are announced politely. Escape, the Close button, or a click on the background closes it and returns focus to the photo. Component: `src/components/Lightbox.astro`, included by `StudyPage.astro`.
- **Motion (usability only; all skipped under `prefers-reduced-motion`, 250ms or less):**
  - Cards and "See the work →" links: hovering anywhere on a card underlines the link and nudges the → 3px right (the arrow is a separate `.arr` span). Back links ("← Design consulting") nudge their ← 3px left and underline on hover.
  - Lightbox: the photo grows out of its spot in the plate (FLIP, 220ms) and shrinks back on close (180ms); the background fades in and out; if the plate spot is off screen it fades instead.
  - Slideshows: the figure number, caption, and credit crossfade (160ms) when the slide changes.
  - Photos (`img.fig-img`) that haven't loaded yet fade in from a gray placeholder (script in `Base.astro`).
  - Mobile menu: fades and slides down 12px on open (150ms) and reverses on close (120ms).
- **Mobile menu:** see header.
- **Links and buttons:** visible focus states (cobalt outline). Hover states are subtle.

## Content model (Astro content collections)

Propose exact schemas, but plan for roughly:
- `caseStudies`: practice (teaching or consulting), order, number, title, guidingQuestion, description, media (type, figures with src, alt, caption, credit), optional quote, optional caseStudyPage slug.
- `caseStudyPages`: slug, back link, title, guidingQuestion, summary, slideshow figures, body sections (Markdown with a Plate component taking 1 to 3 images, orientation, figure number, caption, and credit).
- `courses`: category (Higher education, Professional development, Team workshops), title, institution, location, order.
- `clients`: group, names.
- Homepage projector and About strip photos: `slides` in `src/content/pages/slideshow.yaml` (src, alt).
- `notes` and `quotes`: text, attribution, placement.
- `site` settings: email, scheduling URL, LinkedIn URL, CV file path.

Never invent content. Use bracketed placeholders like `[Caption]` where content is missing, and keep a list of them.

## Accessibility (target WCAG 2.2 AA)

- Semantic HTML: one H1 per page, headings in order, real lists (the Generative Design outcomes are a bulleted list), `nav`, `main`, and `footer` landmarks, a skip link, and `lang="en"`.
- All tap targets at least 44 × 44px on mobile.
- Color is never the only signal (the current page is also marked in text and with `aria-current`).
- Respect `prefers-reduced-motion` everywhere.
- The site must work fully without JavaScript, except that slideshows and the menu may degrade to simpler but usable versions.

## SEO and sharing

- Unique title and meta description per page.
- Open Graph and Twitter tags with a designed preview image: `public/share.jpg` (1200 × 630), Figma page "Share images", option E (Adam's photo between thin chartreuse bands). Same image on every page for now.
- `sitemap.xml`, `robots.txt`, a favicon (ask Adam), and canonical URLs on https://www.adamlittle.studio.
- A friendly 404 page.

## Editorial rules (from the brand skill)

- Plain language. No buzzwords (including "impactful" and "research-driven innovation"), no marketing tone.
- **Never use em dashes** in site copy.
- First person ("I") for Adam's work; "we" for beliefs about design in margin notes.
- Sentence case for headings and labels.
- Studio So That is not referenced on this site.
- Do not rewrite Adam's approved copy. Copy text exactly from Figma unless he asks for changes.

## Known open items

- Placeholder content still to write: covid19.ca.gov description, most image captions and credits, all real photos and alt text.
- CV PDF and favicon. (Domain, email, scheduling link, and LinkedIn URL are settled.)
- Parked ideas, not for the first build: working principles section, a "now" page, the generative pattern system, the 404 and footer wit ideas, and a print stylesheet.

## Suggested build order

1. Scaffold Astro, connect GitHub Pages, and confirm a deploy.
2. Tokens, fonts, and base styles.
3. Global elements: header, mobile menu, footer, end bar.
4. Components, checking each against Figma at desktop and mobile widths.
5. Content collections and schemas, then move the Figma copy into content files.
6. Pages: Home, About, Teaching, Design consulting, then the Generative Design case study page.
7. Behaviors: figure strip, slideshows, plates.
8. Accessibility pass, SEO and sharing, 404.
9. Review with Adam on desktop and phone using the preview URL, then connect the domain.
