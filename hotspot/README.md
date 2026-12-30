# Hotspot Diagram

Turn a drawing into one you can explore. Point at a part, and its name and description appear underneath. It's handy for things like the parts of a cell, a camera, or a keyboard.

![A hotspot diagram in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{hotspot}
<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="55" cy="50" r="35" fill="steelblue"
    class="refdeck-plugin-hotspot-region"
    data-label="Circle" data-desc="A round shape with no corners."/>
  <rect x="115" y="15" width="70" height="70" fill="seagreen"
    class="refdeck-plugin-hotspot-region"
    data-label="Square" data-desc="Four equal sides and four corners."/>
</svg>
{/hotspot}
```

You get a circle and a square. Point at one to see what it is. You can also click it, or press Tab to move from one to the next.

## Make your own

You need a drawing in SVG format, which most drawing apps can export. SVG files are text, so you can open one in a text editor and paste it into your card.

Then add three things to each part that you want to explain:

| Add | What it does |
|---|---|
| `class="refdeck-plugin-hotspot-region"` | Makes the part respond |
| `data-label="…"` | The name to show |
| `data-desc="…"` | The description to show under the name. You can leave it out |

To make several shapes act as one part, put them in a group and add the three things to the group:

```
{hotspot}
<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
  <g class="refdeck-plugin-hotspot-region"
    data-label="Traffic light" data-desc="Three lamps in one case.">
    <rect x="80" y="5" width="40" height="90" rx="6" fill="#444"/>
    <circle cx="100" cy="22" r="10" fill="crimson"/>
    <circle cx="100" cy="50" r="10" fill="orange"/>
    <circle cx="100" cy="78" r="10" fill="seagreen"/>
  </g>
</svg>
{/hotspot}
```

## Good to know

- Choose colours that show up in both light and dark mode, because the drawing keeps the colours you give it.
- Parts without a `class` are still drawn. They just don't respond.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.hotspot]
  ---
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-hotspot-info-background` | The background of the description |
| `--plugin-hotspot-info-border` | The border of the description |
| `--plugin-hotspot-hint-text` | The hint shown before you point at anything |
| `--plugin-hotspot-radius` | How rounded the corners are |
