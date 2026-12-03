# Damper Inspection: design guide

How the app at https://averypaiste.github.io/Damper-intake/beta/ should look and feel. Keep new screens and changes consistent with this. The code lives in `beta/index.html`; the CSS variables and rules named below are in its `<style>` block.

## Who it is for

- **Techs in the field**, on a phone, often with gloves, bad light and no signal. Big tap targets, few steps, nothing that needs typing if a tap will do.
- **Managers / office**, on a computer or tablet, who want to see a lot at once (Manager view table).
- The look follows the **Airtable mobile app**, because that is what the techs already know. When in doubt, do what Airtable does.

## Colors

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--brand` | `#0e7c74` (teal) | `#3fb8ad` | Top bar, main buttons, links, selected tab |
| `--bg` | `#f5f6f8` | `#12151a` | Page background, input fields |
| `--card` | `#fff` | `#1b2028` | Cards, dialogs, bottom bar |
| `--ink` | `#1b1f24` | `#e8ecf1` | Main text |
| `--muted` | `#667085` | `#98a2b3` | Hints, labels, secondary text |
| `--line` | `#d9dde3` | `#2e3642` | Borders, dividers |
| `--ok` | `#1a7f4b` | | Synced, saved on phone |
| `--warn` | `#b54708` | | Waiting to sync, saving |
| `--err` | `#b42318` | | Errors; the top bar turns this red when offline |

- Dark mode follows the phone's setting (`prefers-color-scheme`). Any new color needs a dark version too.
- Pass is green (`#d9f5e1` / `#126b32`) and Fail is red (`#fde0de` / `#a3201a`) everywhere they show up.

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

- **Top bar**: teal, sticky, with a ‹ back arrow on the top left. It turns red when there is no signal.
- **Bottom bar** (`#tabbar`): Tech view · Manager view · Map · Offline · Synced. The selected tab is teal with a light teal pill behind its icon. Badges are orange circles.
- **Cards**: white, 1px `--line` border, 12px corners, 16px padding.
- **Phone first**: the content is 640px wide max. On a computer or tablet (760px and wider) it uses the room: wide table, wider damper page (880–1000px), centered pick-list sheet. Never leave a big screen looking like a shrunken phone.
- **Manager view table**: Airtable grid style. Damper ID stays pinned on the left, and the column-name row stays pinned at the top while scrolling down. Grouped by Operational Test, with counts.
- **Jobs page**: one box per job, with a colored square for its type (D blue, Dr purple, AC teal, R orange). Tapping anywhere on the box opens the job right away. ☆ pins it and ⬇ saves it on the phone.

## Buttons and taps

- Main button: solid teal, white bold text, 10px corners, 12px × 16px padding. Second choice: teal outline (`.secondary`).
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
