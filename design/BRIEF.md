# Brief for concept artboards

Four concepts for Keval Panwala's portfolio home page, each built as a FULL-LENGTH page. Keval rejected a
first, conventional dark design as poor, then saw four short sketches of these concepts and asked for all
four at the length and depth of the site he admires (about 18,500 px tall, 14 chapters, around 100 numbers).
He will pick one by eye. Each must look finished and confident, and clearly different from the others.

The page is about Keval the person and engineer, not only his employer. The exact chapters, facts and
numbers are in `CONTENT.md` (next to this brief). Show ALL of its chapters, in order. How the admired site
paces a long page is in `../docs/research/inspiration-visual.md`: read its "Pacing observations". Borrow the
pacing only, never its look.

The site's job: win interviews for software engineering roles (mobile, backend, full-stack, AI).
A hiring manager should get who he is within 20 seconds, smile, and then keep scrolling because every
chapter has something real in it.

## Hard rules

- Use the borrowed FORMAT only. Never another company's logo, name, colours, icons or exact layout.
  No Netflix red, no Apple store chrome, no real product names for the format. Invent the identity.
- Facts come only from `CONTENT.md`. Never invent a number, a quote, a rating for Keval, a client or a date.
  A missing fact is a visible placeholder such as `[QUOTE FROM A TEAMMATE]` or `[YOUR PHOTO]`.
- Jokes are welcome when they are obviously jokes and not factual claims.
- No emoji. Icons are inline stroke SVG. No gradient washes, no rounded cards with a coloured left border.
- Write plain, specific copy. No filler, no lorem ipsum.

## Facts

Use only `CONTENT.md`. It replaces every earlier fact list. Do not add a number, name, date, quote or claim
that is not in it. Keep its small "Note" caveats next to their numbers and keep every [PLACEHOLDER] visible.

## Length and pacing

- Target 12,000 to 17,000 px tall at 1440 wide. Length must come from real content, never from padding.
- Alternate dense chapters with quiet ones. Quiet chapters (numbers, statement, the two quotes, contact)
  hold one idea in very large type and nothing else.
- One number or one idea per tile. No tile is a paragraph: label, headline or number, at most 3 lines.
- Use a clear hierarchy of number sizes: one giant, a few large, many medium.
- Use at least 12 distinct visual devices across the page (for example: giant number, bar chart, process
  strip, timeline, pull quote, dark tile, table, device mockup, demo panel, word-mark strip, chips).
- Charts are drawn with CSS boxes from real data through `sc-for`.
- The two required demos (Sydney toggle and water widget queue) must really work through state.

## How to write a file this large

- Lists of 4 or more similar items (cards, timeline rows, bars, table rows) may be data in `renderVals()`
  rendered with `sc-for`. This keeps the file small. One-off headlines and paragraphs stay literal.
- Write in three parts so no single write is too large: `<Name>.part1.html` (head, helmet, opening root tag,
  chapters 1 to 5), `<Name>.part2.html` (chapters 6 to 10), `<Name>.part3.html` (chapters 11 to 16, footer,
  closing root tag, `</x-dc>`, the script, `</body></html>`). Then join them with
  `cat <Name>.part1.html <Name>.part2.html <Name>.part3.html > <Name>.dc.html` and delete the three parts.
- Check the result with `python3 -I tools/check_dc.py project/<Name>.dc.html` (run from the `design` folder).
  Fix anything it reports: unbalanced tags, holes that `renderVals()` does not return, expression holes,
  `vh` units, em dashes, emoji. Do not re-read the whole file to check it; trust the tool and targeted greps.

## File format (a Design Component page). Every rule here fails silently if broken.

The existing short version of your concept in `project/` is a working example of the syntax (loops, state,
buttons). `reference-syntax.html` is a second example; its look was rejected, so never reuse its design.

- Start from this skeleton and keep the `support.js` line exactly:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Short screen name</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=...&display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:#...}a:hover{color:#...}
</style>
</helmet>
<div style="...root...">...</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":3000}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
```

- All styling is inline `style="..."`. `<helmet><style>` holds only `body{margin:0}`, the page background,
  `a` / `a:hover` colours, and `@keyframes` if you animate. No classes for layout.
- Close every non-void element and quote every attribute.
- This is a PAGE: fluid root, no px width on the root, a `max-width` container with side padding, grids as
  `repeat(auto-fit, minmax(min(<min>px, 100%), 1fr))`, flex rows that wrap. It must still work at phone width.
  Heights in px or rem, never `%` or `vh`. A device mockup inside the page may have a fixed px size.
- Lay out siblings with flex or grid plus `gap`. Never overlap text.
- `{{hole}}` is a dotted lookup into what `renderVals()` returns. Never an expression.
- Copy stays as literal text in the markup. Use `renderVals()` only for real data (chart values) and state.
- Loops: `<sc-for list="{{items}}" as="it" hint-placeholder-count="3">...{{it.x}}...</sc-for>`.
  Branches: `<sc-if value="{{flag}}" hint-placeholder-val="{{true}}">...</sc-if>`.
- Events: `onClick="{{ handler }}"` where `handler` is a function returned by `renderVals()`.
  State: `this.state` may be null at first; read it as `(this.state && this.state.x)`; write with `this.setState`.
  Per-item handlers are attached to each item inside `renderVals()`.
- The script is classic JS: `class Component extends DCLogic`, `var` and `function`, no imports, no modules,
  no `innerHTML`, no DOM building. All UI is markup.
- Real elements: `<button type="button">` for buttons, `<a href>` for links, 44px minimum touch targets.
  Icon-only buttons get `aria-label`. Decorative SVG gets `aria-hidden="true"`.
- Text contrast at least 4.5:1 against its background, including small grey labels.
- Fonts: one Google Fonts `css2` link in `<helmet>`, 1 to 3 families, each with a system fallback.
- No `<iframe>`, no network calls, no external images. Draw with CSS and inline SVG.
- `$preview.height` must be at least the real height of the page at 1440px wide. Too tall is fine, clipped is not.
  Estimate the height chapter by chapter, then add 600px.
