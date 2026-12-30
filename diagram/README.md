# Mermaid Diagram

Draw flowcharts, sequence diagrams, timelines, and more by describing them in words. The drawing is done by [Mermaid](https://mermaid.js.org), which many other Markdown apps use too.

![A flowchart in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{diagram}
flowchart LR
    A[Write card] --> B{Useful?}
    B -->|Yes| C[Keep it]
    B -->|No| D[Edit it]
    D --> B
{/diagram}
```

You get a flowchart that runs from left to right. Change `LR` to `TD` to run it from top to bottom.

## Reading the example

| You write | You get |
|---|---|
| `A[Write card]` | A box |
| `B{Useful?}` | A diamond, for a question |
| `A --> B` | An arrow from A to B |
| `B -->\|Yes\| C` | An arrow with a label |

`A`, `B`, and so on are just names for the boxes. They don't show in the diagram.

## Other kinds of diagram

The first word says what to draw. This one shows who says what to whom:

```
{diagram}
sequenceDiagram
    You->>Shop: Order a book
    Shop-->>You: Send a receipt
    Shop->>You: Deliver the book
{/diagram}
```

There are many more, including pie charts, Gantt charts, and mind maps. See the [Mermaid guide](https://mermaid.js.org/intro/) for all of them, and try your diagram in the [Mermaid live editor](https://mermaid.live) before you put it in a card.

## Good to know

- If there's a mistake in the diagram, you see an error message in its place.
- Diagrams have a light and a dark version, but they don't use your theme's colours.
- You don't need the internet to view a diagram. Mermaid is included in the plugin.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.diagram]
  ---
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-diagram-error-background` | The background of an error message |
| `--plugin-diagram-error-text` | The text of an error message |
| `--plugin-diagram-error-border` | The border of an error message |
