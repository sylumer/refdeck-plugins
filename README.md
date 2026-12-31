# refdeck-plugins

Plugins for [RefDeck](https://refdeck.thoughtasylum.com), the Mac app for Markdown reference cards.
Each picture shows light mode on the left and dark mode on the right.

## Installing a plugin

The easiest way is from the [Community Plugins](https://refdeck.thoughtasylum.com/community/plugins/) page:
choose a plugin, then click **Install in RefDeck**.

To do it by hand:

1. Choose **Code → Download ZIP** at the top of this page, and open the ZIP.
2. Control-click the folder of the plugin you want and choose **Compress**.
3. In RefDeck, go to **Settings → Plugins → Import** and choose the new ZIP file.

If a card needs a plugin, list the plugin's id in the card's front matter:

```yaml
plugins: [com.thoughtasylum.callout]
```

## Plugins

### Callout

A coloured box for a note, tip, warning, or danger.

```
{callout type="tip" title="Tip"}Press Space to preview a file in Finder.{/callout}
```

`type` is `note`, `tip`, `warning`, or `danger`.

Id: `com.thoughtasylum.callout`

![Callout in light and dark mode](callout/preview.png)

### Collapsible Section

A section that opens and closes when clicked. The content can use Markdown.

```
{collapse label="Full example"}Hidden until needed.{/collapse}
```

Add `open="open"` to start expanded. Other plugin tags, such as
`{kbd}`, work inside it.

Id: `com.thoughtasylum.collapse`

![Collapsible Section in light and dark mode](collapse/preview.png)

### Mermaid Diagram

Flowcharts, sequence diagrams, and more, drawn from [Mermaid](https://mermaid.js.org) text.

```
{diagram}flowchart LR
A[Write card] --> B{Useful?}
B -->|Yes| C[Keep]
B -->|No| D[Edit]
D --> B{/diagram}
```

Id: `com.thoughtasylum.diagram`

![Mermaid Diagram in light and dark mode](diagram/preview.png)

### Syntax Highlight

Colours the code in every fenced code block. There is no tag: it works in all your cards while it's on.

Id: `com.thoughtasylum.highlight`

![Syntax Highlight in light and dark mode](highlight/preview.png)

### Hotspot Diagram

Turns an SVG drawing into a diagram that shows a label and description for the part you point at.

```
{hotspot}
<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="30" r="25" fill="#a9c6e8" class="refdeck-plugin-hotspot-region"
    data-label="Nucleus" data-desc="Holds the cell's DNA"/>
</svg>
{/hotspot}
```

Give each part you want labelled the class, `data-label`, and `data-desc` shown.

Id: `com.thoughtasylum.hotspot`

![Hotspot Diagram in light and dark mode](hotspot/preview.png)

### Keyboard Shortcut

Shows a shortcut as keys.

```
{kbd}CMD+SHIFT+4{/kbd}
```

Id: `com.thoughtasylum.kbd`

![Keyboard Shortcut in light and dark mode](kbd/preview.png)

### MathJax Equation

Equations and chemical formulas written in LaTeX.

```
{math}x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}{/math}

{math}\ce{2H2 + O2 -> 2H2O}{/math}
```

Add `inline="true"` to put an equation in a line of text.

Id: `com.thoughtasylum.math`

![MathJax Equation in light and dark mode](math/preview.png)

### Morse Code

Shows text as Morse code. Click to play it as a flashing lamp and beeps.

```
{morse}SOS{/morse}
```

Add `prosign="true"` for signals such as `AR` that are sent as one letter.

Id: `com.thoughtasylum.morse`

![Morse Code in light and dark mode](morse/preview.png)

### Resistor Colour Bands

A resistor you can build from its colour bands or its value.

```
{resistor bands="4" value="4k7" tolerance="5"}{/resistor}
```

All three attributes are optional. `bands` is `4`, `5`, or `6`. Add `legacy="true"` for the
colour code used before 2016.

Id: `com.thoughtasylum.resistor`

![Resistor Colour Bands in light and dark mode](resistor/preview.png)

### ROT13 Cipher

Hides text until you click it, for quizzes and spoilers.

```
{rot13}forty two{/rot13}
```

Id: `com.thoughtasylum.rot13`

![ROT13 Cipher in light and dark mode](rot13/preview.png)

### Timestamp

Shows a date and time in your own time zone, with how long until or since then.

```
{timestamp}2027-01-15T14:30:00Z{/timestamp}
```

`format` is `both`, `relative`, or `absolute`. Add `tz="true"` to show the time zone.

Id: `com.thoughtasylum.timestamp`

![Timestamp in light and dark mode](timestamp/preview.png)

## License

[MIT](LICENSE), except for these libraries, which are included in the plugins and keep their own
licences. The full text is in each plugin's folder.

| Plugin | Library | Licence |
|---|---|---|
| MathJax Equation | [MathJax](https://www.mathjax.org) | [Apache 2.0](math/LICENSE-mathjax.txt) |
| Mermaid Diagram | [Mermaid](https://mermaid.js.org) and the packages it includes | [MIT and others](diagram/LICENSE-mermaid.txt) |
| Syntax Highlight | [highlight.js](https://highlightjs.org) | [BSD 3-Clause](highlight/LICENSE-highlightjs.txt) |
