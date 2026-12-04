# Damper Inspection: design guide

How the app at https://averypaiste.github.io/Damper-intake/beta/ should look and feel. Keep new screens and changes consistent with this. The code lives in `beta/index.html`; the CSS variables and rules named below are in its `<style>` block.

## Who it is for

- **Techs in the field**, on a phone, often with gloves, bad light and no signal. Big tap targets, few steps, nothing that needs typing if a tap will do.
- **Managers / office**, on a computer or tablet, who want to see a lot at once (Manager view table).
- On phones the look follows the **Airtable mobile app**. On computers (1000px and wider) it follows the **Airtable website** (Avery's choice, 2026-12-04). When in doubt, do what Airtable does.

## Colors

Since 2026-12-04 the look follows the rules of the [taste-skill](https://github.com/Leonxlnx/taste-skill) design guide, kept close to the Airtable mobile app. The screen is mostly neutral (white and warm grays) with **one accent, teal**, used only for things you can tap and for what is selected. The overrides are in the `Look 2026-12` block at the end of the `<style>`.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--brand` | `#0e7c74` (teal) | `#3fb8ad` | The one accent: main button, links, selected tab, back arrow, focus ring |
| `--brand-soft` | `#e3f2f0` | `#173634` | Pill behind the selected tab icon |
| `--bg` | `#f6f5f3` (warm off-white) | `#141312` | Page background |
| `--card` | `#fff` | `#1d1c1a` | Top bar, cards, lists, dialogs, bottom bar, fields |
| `--ink` | `#1c1917` (warm near-black, never pure black) | `#f2f0ed` | Main text; also the selected filter tab |
| `--muted` | `#6b6560` | `#a39e98` | Hints, secondary text |
| `--line` | `#e7e4e0` | `#2f2d2a` | 1px hairlines and borders |
| `--ok` / `--warn` / `--err` | `#1a7f4b` / `#b54708` / `#b42318` | | Synced / waiting / errors. The top bar turns red when offline |

- The top bar is white and plain (title in ink, a thin line under it). It is not a solid teal band anymore.
- Dark mode follows the phone's setting (`prefers-color-scheme`). Any new color needs a dark version too.
- Pass is green (`#e3f5e8` / `#11743a`) and Fail is red (`#fdebea` / `#b42318`), with darker versions in dark mode.
- No violet or lavender in the app's own design, no gradients, and no colored text highlights. (The colors of choice ovals come from Airtable and are the exception.)

## Type, spacing and shape

- System font. Body and fields are 16px. Labels and hints are 13–14px. Nothing smaller than 12px. Sentence case: no all-caps labels.
- Corners: 8px for fields and buttons, 12px for cards, lists and tap buttons, 20px for dialogs and sheets, and pills for chips and the + New damper button.
- No box inside a box. Lists sit straight on the page, as one bordered list with hairlines between rows.
- Tap targets are 44px or bigger. The Pass/Fail buttons are 48px.
- Motion stays small: a button shrinks a little (`scale(.97)`, 140ms) when pressed. Nothing fades in on scroll and nothing bounces. Phones set to reduce motion get none of it.

## Colored ovals (choices)

This is the most important rule: **a choice looks exactly like it does in Airtable**. Techs read the color, not the words.

- Every single or multiple choice value is a rounded oval (`.chip`) in **the color set for that choice in Airtable** (`AT_COLORS` maps Airtable color names to hex).
- If Airtable has no color, fall back to `CHIPCOL` (Pass, Fail, N/A, No Access…) and then to `PALETTE`.
- People get a gray oval with a colored initial circle. Each person has their own color (by their place in the list), so no two people look alike.
- **Inspection Note** and **Suggested Follow-up** always show their **full text**, never cut off. The oval wraps onto more lines (radius 14px) and table rows grow to fit.
- On the damper page each oval has a small **×** to remove it without opening the list.

## Pick lists

- Open as a **bottom sheet** (`#picker.sheet`) with the ovals side by side and wrapping. They are not a long dropdown.
- Choices already picked show a **✓** and move to the **top** when the list opens. They don't jump around while you are picking.
- Most lists open ready to tap. Only **Inspection Note** and **Suggested Follow-up** open with the search box focused (`TYPE_FIRST`).
- Date fields open only the calendar.

## Layout

- **Top bar**: white, sticky, with a teal ‹ back arrow on the top left. It turns red when there is no signal.
- **Bottom bar** (`#tabbar`): Tech view · Manager view · Map · Offline · Synced. The selected tab is teal with a light teal pill behind its icon. Badges are orange circles.
- **Cards**: white, 1px `--line` hairline, 12px corners, 16px padding, no shadows (only dialogs and the + New damper button have one).
- **Phone first**: the content is 640px wide max. On a computer or tablet (760px and wider) it uses the room: wide table, wider damper page (880–1000px), centered pick-list sheet. Never leave a big screen looking like a shrunken phone.
- **Manager view table**: Airtable grid style. Damper ID stays pinned on the left, and the column-name row stays pinned at the top while scrolling down. Grouped by Operational Test, with counts.
- **Jobs page**: one box per job, with a colored square for its type (D blue, Dr purple, AC teal, R orange). Tapping anywhere on the box opens the job right away. ☆ pins it and ⬇ saves it on the phone.

## Computer layout (1000px and wider)

Looks like the Airtable website. The code is the `Computer layout 2026-12` block at the end of the `<style>` plus `WIDE()` and `renderSide()`. Phones don't change.

- **Top bar:** ‹ back to jobs, a teal square with the job name, then the message, settings and help buttons.
- **Tabs across the top:** the bottom bar's buttons (Tech view · Manager view · Map · Saved · Synced) become a row of tabs on a light teal strip under the top bar. The selected tab is white.
- **Views sidebar on the left (260px):** + New damper, Find a view, every view from the view menu (green dot for 🟢 views), then Maps (Drawings, Markup).
- **Toolbar over the table:** the view name, the filter menus, search, and a "Grouped by Operational Test" (purple) or "Sorted by Inspection Date" (orange) pill.
- **Table:** extra-tall rows (132px) with big photo thumbnails (150px columns). Every result group starts open, with a small uppercase OPERATIONAL TEST label, the result oval and a count. The "All Dampers" group is left out. A 24px light gray band separates groups. A footer has + and the damper count.

## Buttons and taps

- Only one solid button per screen: solid teal with white bold text. Every other button is white with a hairline border and ink text (`.secondary`). No gradient, ghost or shadowed buttons.
- Tap targets are at least 44px (the Pass/Fail quick buttons are 44×44).
- Hold-to-copy and tap-to-paste in the table, and hold-and-drag photos between photo boxes. A black bar at the bottom explains what to do and has a Done/Cancel button.
- Saving happens by itself: there is **no Save button**. Changes save when you close the page or go to the next damper, and they sync when there is signal.

## Words

- Plain, short and friendly: "Saved on phone", "Waiting to sync", "Opening…".
- Messages say what to do next ("Connect to load it."), never error codes alone.
- The help screen (?) explains every button in one or two sentences.

## Things that must not change

- The link stays `/beta/`. Avery's boss uses it.
- The app only **reads** the work Airtable for setup; changes only reach Airtable from people using the app.
- HR, receipts and training bases never show in the jobs list.
