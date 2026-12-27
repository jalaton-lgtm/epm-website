---
name: Esa-Pekka Mattila
description: Design system for esapekkamattila.com
colors:
  night: "#0E0D0C"
  paper: "#F4F1EC"
  orange: "#E25E1F"
  quiet-on-night: "#8E8A85"
  quiet-on-paper: "#635F5A"
  competition: "#C8392E"
  raceday: "#E25E1F"
  training: "#3F5468"
  commercial: "#2E5D3A"
  personal: "#2A2A2A"
typography:
  name: {fontFamily: "Space Grotesk", fontSize: "clamp(5rem, 9.4vw, 8.75rem)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em"}
  title: {fontFamily: "Space Grotesk", fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.03em"}
  heading: {fontFamily: "Space Grotesk", fontSize: "clamp(1.5rem, 2.2vw, 2rem)", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.03em"}
  lead: {fontFamily: "Inter Tight", fontSize: "clamp(1.3125rem, 2vw, 1.75rem)", fontWeight: 600, lineHeight: 1.3}
  body: {fontFamily: "Inter Tight", fontSize: "1.125rem", fontWeight: 400, lineHeight: 1.5}
  label: {fontFamily: "JetBrains Mono", fontSize: "0.8125rem", fontWeight: 500, lineHeight: 1.5}
spacing: {s1: "8px", s2: "16px", s3: "24px", s4: "40px", s5: "64px", s6: "clamp(72px, 9vw, 128px)"}
components:
  button: {backgroundColor: "{colors.orange}", textColor: "{colors.night}", rounded: "0", height: "48px", padding: "0 24px"}
  button-on-orange: {backgroundColor: "{colors.night}", textColor: "{colors.paper}", rounded: "0", height: "48px", padding: "0 24px"}
---
# Design System: Esa-Pekka Mattila

In use since December 2026. `src/styles/system.css` is the implementation, and every page except the meal planner at `/kitchen` follows it. The planner is a tool with its own stylesheet, `src/styles/kitchen.css`.

## Overview
A racer first, with a record to show and one thing to ask for. The brand colours and typefaces are unchanged. What is new is that each has a fixed job.

**The System Rule.** Pages contain no sizes, colours or gaps of their own. If something does not fit, change the system or change the page's content.

**The Once Rule.** A fact appears once per page.

## Colors
**The Ground Rule.** A section picks a ground by its job, and the ground sets every colour inside it.
- **Night**: story and reading. The default.
- **Paper**: the record. Results, roles, fact sheets.
- **Orange**: the one request. At most once per page, last before the footer.

**The Orange Rule.** Elsewhere orange means act (button, link underline), here (current page) or best (top result), plus the full stop after a page title and the punctuation of the footer's closing line ("Partnership, speaking, press."). Never small orange text.

Category colours appear only on blog chips. Race Day chips use dark text.

## Typography
Six roles: name, title, heading, lead, body, label. 13px is the floor.
- **Space Grotesk** names things. Capitals only for name and title.
- **Inter Tight** speaks, and labels every control.
- **JetBrains Mono** is for data: times, dates, units, credits. Not for menus or buttons.

## Layout
One 1440px frame, eight columns, 24px gaps. Menu, photos and text share its edges. Usual split is 3 + 5, or 4 + 4 when a heading word is too long for three columns, which is common in Finnish. One breakpoint, 860px. Reading text stops at 36rem. Six spacing steps. Neighbouring sections on the same ground share one gap instead of doubling it.

## Elevation & Depth
Flat. No shadows or blur. Depth comes from photos and from the change of ground.

## Shapes
Square corners. Hairlines separate rows; boxes do not wrap content.

## Components
- **Button**: one per section at most. 48px high.
- **Link**: ink text with a 2px underline, 48px tap height, no arrows.
- **Menu**: transparent over a photo, solid after scrolling. On phones it fills the screen below the bar, and the close button stays in place.
- **Hero**: photo above, name at wheel level. Text stays off the face and body.
- **Full photo**: edge to edge between two sections, in full colour, with no text on it. At most one per page.
- **Lane lines**: a drawing traced from EP's photo of lane 1, for a page opening that has no photo. One quiet colour, beside or under the text, never behind it.
- **Stylised photo**: dark blue with the photo's own orange kept. The 404 page only, and never a photo with a person in it.
- **Facts**: up to eight figures with labels.
- **Ledger**: rows for results, roles and partners.
- **Post**: photo, category and date, heading, summary. Latest post 5 columns, next one 3.
- **Film**: title plate that loads the player only on click. It takes the opposite of its ground.

Motion: controls respond in 200ms, and the hero photo settles once on load. Content is never hidden waiting for a scroll. Reduced motion switches both off.

## Do's and Don'ts
- **Do** set `--focus` on a photo so faces stay in frame.
- **Do** write dates as "6 November 2026".
- **Don't** number sections or put a small label above a heading.
- **Don't** add a colour override for one page. Change its ground.
