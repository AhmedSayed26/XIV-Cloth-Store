# Design System: Cloth Store | Fashion Store | E-commerce UI Kit

Extracted from the Figma Community file (fileKey `KHC1pTRzTqIxYMhumGAZwb`). Every value below was read from the file's layers. The file contains **no Figma variables, no published styles and no component sets**, so all tokens are derived from the values used on the screens and named here. Node IDs are given so each value can be traced back.

| File | Purpose |
|---|---|
| `design-tokens.json` | All tokens, DTCG format (`$value` / `$type`, `{references}`) |
| `tokens.css` | Same tokens as CSS custom properties, plus `.type-*` text styles and the grain surface |
| `components.css` | Component library (BEM naming), depends on `tokens.css` |

**Naming convention:** tokens are kebab-case `--{group}-{role}[-{variant}]`. Colors have two tiers: primitives (`--color-neutral-300`) and semantic (`--color-border-control`). Components only use semantic tokens. Spacing is named by its pixel value (`--space-40`), so nothing implies a scale the design does not have.

**Source pages:** `UI Design` (0:1, screens), `Assets` (2:2, photos, logo, grain), `Typograpy` (2:3, specimen), `Thumbnail` (2:1317).

---

## 1. Color

### Primitives

| Token | Value | Where it is used |
|---|---|---|
| `white` | `#ffffff` | Page fill of every frame |
| `black` | `#000000` | Text, cart pill |
| `neutral-50` | `#f5f5f5` | Footer background |
| `neutral-100` | `#d9d9d9` | Search and button fill, input and card borders |
| `neutral-150` | `#d7d7d7` | Image-card border on Home |
| `neutral-300` | `#a3a3a3` | Size chip, arrow button, filter chip, swatch-dot borders |
| `neutral-400` | `#8a8a8a` | Checkbox and quantity borders, inactive text |
| `neutral-600` | `#5e5e5e` | Form labels, inactive chips, See All / See More, active chip border |
| `neutral-900` | `#1e1e1e` | Footer text |
| `blue-900` | `#000e8a` | Counts and quantities: (50), (450), (18), (2), (1). The only accent. |
| `alpha-black-66` | `rgba(0,0,0,.66)` | Product category line, search placeholder |
| `alpha-black-55` | `rgba(0,0,0,.55)` | MRP note, "Calculated at next step", "(Tax incl.)" |
| `alpha-black-44` | `rgba(0,0,0,.44)` | Product category on mobile Home |
| `alpha-white-88` | `rgba(255,255,255,.88)` | Order-count and favourite tile background |

### Semantic

| Group | Tokens |
|---|---|
| Text | `text-primary` black, `text-secondary` black 66%, `text-tertiary` black 55%, `text-mobile-caption` black 44%, `text-muted` neutral-600, `text-inactive` neutral-400, `text-inverse` white, `text-accent` blue-900 |
| Surface | `surface-page` white, `surface-control` neutral-100, `surface-inverse` black, `surface-badge` white 88%, `surface-footer` neutral-50 |
| Border | `border-default` neutral-100, `border-media` neutral-150, `border-control` neutral-300, `border-strong` neutral-400, `border-active` neutral-600 |

### Product swatches (content data, not UI chrome)

Detail page (2:500-2:510): `#d9d9d9`, `#a9a9a9`, `#1e1e1e`, `#a6d6ca`, `#ffffff`, `#b9c1e8`. Product-card dots: `#ebe7db`, `#1d2122`, `#dbdcce`, `#eae8d9`. Selected swatch in the bag: `#1b1b1d`.

---

## 2. Typography

**Families** (all are *Trial* fonts, so check the license before shipping):
`Beatrice Deck Trial` (primary: headings, nav, product text, buttons), `Beatrice Trial` (chips, form labels, links, body text), `Beatrice Headline Trial` ("(All)" tab and the specimen page), and `Inter` (footer block only).
**Weights used:** Thin 100, Light 300, Regular 400, Medium 500, Bold 700, Extrabold 800 (Inter Black 900 in the footer).
The Typography page shows an "A" specimen labelled Light / Regular / Bold at 200px (Beatrice Headline Trial Light, `#a3a3a3` on black). No size scale is defined there.

### Scale (as used on screens)

| Style | Size / line-height | Weight, family | Tracking | Case | Example |
|---|---|---|---|---|---|
| `display` | 48 / 40 | Extrabold, Deck | 2px | upper | New Collection, New This week |
| `display-regular` | 48 / 40 | Regular, Deck | 2px | upper | Our Approach to fashion design |
| `page-title` | 32 / 40 | Extrabold, Deck | 2px | upper | Checkout |
| `section-count` | 20 / 40 | Extrabold, Deck, accent | 2px | upper | (50) |
| `heading` | 20 / auto | Bold, Deck | 1px | upper | Products |
| `step-active` / `step-inactive` | 16 / 40 | Medium / Regular, Trial | 0 | upper | Information / Shipping |
| `nav-lg`, `nav-md` | 16, 13 | Medium, Deck | 2px | | Header links (Home page, other pages) |
| `body-lg` | 16 | Regular, Deck | 2px | | MEN / WOMEN / KIDS, Summer 2024 |
| `body-light` | 16 | Light, Trial | 2px | | Approach paragraph |
| `filter-title`, `filter-label` | 16, 14 | Bold, Deck | 2px | | Filters; Size, Category, Colors |
| `product-name`, `-sm` | 14, 13 | Medium, Deck | 0 | capitalize | Basic Slim Fit T-Shirt |
| `product-meta`, `-sm` | 12, 11 | Medium, Deck | 0 | | Cotton T Shirt (66% / 44% black) |
| `price`, `price-lg` | 14, 16 | Medium, Deck | 0 | | $ 199 |
| `text-sm` | 12 | Medium, Deck | 1px | | Description, order lines |
| `panel-title` | 14 | Medium, Deck | 1px | | YOUR ORDER, ORDER SUMMARY |
| `caption` | 10 | Regular, Trial | 0 | | MRP incl. of all taxes |
| `chip`, `chip-active` | 10 | Regular Trial / Medium Deck | 0 | upper | SHIRTS / NEW |
| `form-label`, `field-group` | 12 / 40, 14 / 40 | Regular / Medium, Trial | 0 | | Email; CONTACT INFO |
| `tab-active`, `tab-inactive` | 16 / 40 | Medium Headline / Regular Trial | 0 | upper / none | (All) / Men |
| `link`, `link-sm` | 14 / 40, 12 | Regular Trial / Medium Deck | 0 | underline | See More, Change |
| `button-sm`, `-md`, `-lg` | 12, 14, 16 | Medium, Deck | 0 | upper for sm | ADD, Shipping, Go To Shop |
| `pill-label` | 12 | Medium, Deck, white | 2px | | Cart |
| `legal`, `label-thin` | 11, 12 | Thin, Deck | 0, 2px | | Terms line; Color / Size labels |

Mobile uses the same sizes as desktop except product text (13 / 11) and the Go To Shop button label (14).

---

## 3. Spacing and sizing

**Spacing values found** (`--space-N`): 4 (between size chips), 6 (between half-width inputs), 8, 12 (between arrow buttons), 16, 18 (mobile margin), 26 (New This week gap), 32 (nav link gap, footer), 40 (sidebar and grid gap), 41 (Home 3-up gap), 50 (desktop margin, header top).

**Sizes**

| Element | Desktop | Mobile |
|---|---|---|
| Icon button (round) | 50 x 50 | 41 x 41 |
| Search field | 367 x 50 | 357 x 41 |
| Cart pill | 76 x 50 | none (bag icon only) |
| Button | 40 high (widths 265 / 229); 44 high in checkout (231) | 40 high (169) |
| Input | 44 high; 468 full, 231 half | 355 full, 175 half |
| Arrow button | 40 x 40 | |
| Filter chip | 101 x 24 | |
| Size chip | 38 x 39 (detail page 35.2 x 36.2) | |
| Swatch / dot / bag swatch | 35.2 x 36.2 / 12 / 25 | |
| Favourite tile | 34 x 34 | |
| Product image | 265 x 314 (listing), 304 x 313 (New This week), 366 x 376 (collection) | 169 x 173 |
| Detail main image, thumbnails | 367 x 438, 62 x 75 | |
| Panels | checkout 406 x 538, bag 306 x 347, detail 306 x 498 | |

---

## 4. Radius, borders, shadows, effects

- **Radius:** `none` 0 (cards, buttons, inputs, chips, swatches, checkboxes, tiles), `xs` 2px (search, desktop), `sm` 4px (search, mobile), `pill` 22px (cart pill, 50px tall, so not fully round), `circle` (round icon buttons, which are SVG exports).
- **Borders:** 1px solid for inputs, cards, panels, size chips, arrow buttons, checkboxes. 0.5px for filter chips and swatch dots. Active filter chip is `#5e5e5e` instead of `#a3a3a3`.
- **Shadows:** none. No drop or inner shadows exist in the file.
- **Opacity:** 0.66 (previous-arrow button), 0.44 (non-selected thumbnails), 0.2 (grain).
- **Grain effect:** every page has a "noisy background": a PNG texture at 20% opacity, blend mode luminosity, stacked every 832px of page height. Export the `grain Texture` asset and set `--effect-grain-image` in `tokens.css`, then add `.surface-page` to the page wrapper.

---

## 5. Components and variants

| Component (class) | Anatomy | Variants found |
|---|---|---|
| **Header** `.header` | Menu icon, 3 text links, centered logo, wishlist circle, cart pill + bag circle, account circle | Desktop; mobile (no links, no pill, 41px icons). Third link reads "New" on Home, Products, Bag and "Deals" on Product detail. |
| **Icon button** `.icon-btn` | Round, icon inside | 50px, 41px (`--mobile`) |
| **Cart pill** `.cart-pill` | Black pill, white "Cart" label; the bag circle overlaps its right end by about 5px | one |
| **Button** `.btn` | Filled `neutral-100`, square, black label | Label 12 upper / 14 / 16; with trailing arrow (Go To Shop, Shipping) or centered (ADD, CONTINUE); height 40 / 44 |
| **Arrow button** `.arrow-btn` | 40px outlined square with chevron | normal; inactive at 66% (previous arrow) |
| **Search** `.search` | Fill `neutral-100`, search icon left, placeholder right | desktop (r2), mobile (r4) |
| **Filter chip** `.chip` | 101 x 24 outlined, uppercase label | default; active (`New`) |
| **Size chip** `.size-chip` | Square outline, size label | filter (14px label), detail (10px label) |
| **Swatch** `.swatch`, `.swatch-dot` | Square color tile; 12px dot with "+N" | detail, product card, bag |
| **Favourite tile** `.fav-tile` | 34px tile over image corner | one |
| **Product card** `.product-card` | Bordered image, category + color dots, name, price | listing, new-week, collection, mobile |
| **Filter accordion** `.accordion` | Bold label, chevron, divider, option rows with blue counts | collapsed; open (Availability) |
| **Checkbox** `.checkbox` | Square outline | 17 x 18 (terms), 22 x 23 (filter) |
| **Input / select** `.field` | 44px outlined box, label inside, chevron for Country | full, half |
| **Steps** `.steps` | INFORMATION, SHIPPING, PAYMENT | active; inactive |
| **Tabs** `.tabs` | (All), Men, Women, KID | active; inactive |
| **Order panel** `.panel` | Title, line items, rules, subtotal / shipping / total, count badge | checkout (406), bag (306) |
| **Order item** `.order-item` | 113 x 134 image, name, variant, "Change", quantity, price | one |
| **Quantity stepper** `.qty` | Stacked + / 1 / minus cells | one |
| **Bag item** `.bag-item` | Image, size label, swatch, stepper, swap and remove icons | one |
| **Gallery thumbnail** `.thumb` | 62 x 75 | active; inactive at 44% |
| **Detail info panel** `.detail-info` | Title, price, MRP note, description, colors, sizes, ADD | one |
| **Breadcrumb**, **Section heading**, **Links** | Home / Products; display title + See All; underlined See More / Change | |
| **Footer** `.footer` | Info, Languages, Technologies columns, To Top, legal | One. It uses Inter and placeholder copy (VR, XIV, QR, "Near-field communication"), so it looks like an unedited template block. |

Icons present (SVG assets, not tokenised): menu, search, wishlist, bag, user, long arrow, chevrons, close, swap, plus, minus, favourite, logo mark.

---

## 6. Component states

**Drawn in the file**

| State | Component | Treatment |
|---|---|---|
| Active / inactive | Filter chip | Border `#5e5e5e` + Medium black label, vs `#a3a3a3` + Regular `#5e5e5e` label |
| Active / inactive | Checkout step | Black Medium vs `#8a8a8a` Regular |
| Active / inactive | Tabs | Black Medium Headline vs `#8a8a8a` Regular |
| Active / inactive | Gallery thumbnail | 100% vs 44% opacity |
| Inactive | Previous arrow | 66% opacity |
| Open / collapsed | Filter accordion | Availability open with options, others collapsed |

**Not defined in the file** (no hover, focus, pressed, disabled, error, loading, selected size chip, selected swatch): these have **no values here and none were invented**. `components.css` ends with a comment listing them. Before launch, design at least a focus-visible ring and a disabled treatment.

---

## 7. Layout, grid and responsive rules

| | Desktop | Mobile |
|---|---|---|
| Artboard | 1280 | 393 (iPhone 14 & 15 Pro) |
| Page margin | 50 | 18 |
| Content width | 1180 | 357 |
| Header | top offset 50, items 50 high | top offset 27, items 41 high |

- **Products listing:** 265px sidebar + 40px gap + 3 columns of 265px with 40px gaps (= 1180). Row pitch is 398px (314 image + 84 for text and spacing). Search and chip rows sit above the grid, aligned to the grid's left edge (x = 355).
- **Home:** 3-up cards of 366 x 376 with 41px gaps (= 1180). "New This week" is a horizontal carousel of 304px cards with 26px gaps, wider than the content width, with two arrow buttons beneath.
- **Checkout:** form column 468px wide (inputs 231 + 6 + 231) on the left, 406px order panel on the right.
- **Shopping bag:** item row on the left (712px wide, divider lines above and below), 306px summary on the right.
- **Mobile:** 2-up product cards of 169px with about 9px gap, the third card cropped by the screen edge (horizontal scroll); full-width search; no header links.
- **Breakpoints:** only two frame widths exist (1280 and 393). The file defines no breakpoint values, so `components.css` uses a single `max-width: 393px` query as a stand-in. Pick real breakpoints and tablet behavior when implementing.

---

## Inconsistencies in the source design (worth settling)

- Header link size is 16px on Home and Bag but 13px on Products and Detail; third link is "New" vs "Deals".
- Order total is $180.00 in Checkout, but $190 (subtotal $180 + shipping $10) in Bag.
- Product names use `Beatrice Deck Trial` in most places but `Beatrice Trial` in checkout steps, chips and labels.
- Product-name size differs in Checkout order lines (11px and 14px for the two items).
- Typos in copy: "quelity exqulsite finish", "Out Of Stack".
- The black 4px outline on the desktop Home frame (2:4) is an artboard border, not a design token, and is excluded.

## Not extracted

Icon and logo fill colors (SVG exports), divider-line colors (line assets), and the photographs on the Assets page.
