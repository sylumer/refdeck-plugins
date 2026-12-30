# Collapsible Section

Hide part of a card until you click it. It keeps long examples and extra detail out of the way, but close to hand.

![A collapsible section in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{collapse label="Full list"}
- Apples
- Pears
- Plums
{/collapse}
```

You get a bar that says "Full list". Click it to open the section, and click it again to close it.

## Options

| Option | What it does | If you leave it out |
|---|---|---|
| `label` | The words on the bar | "Show more" |
| `open="open"` | Starts with the section open | It starts closed |

```
{collapse label="Read this first" open="open"}
This section is open when you open the card.
{/collapse}
```

## What you can put inside

Anything you'd put in a card: headings, lists, tables, links, and code. Tags from other plugins work too, such as `{kbd}`.

## Good to know

- Put `{collapse}` and `{/collapse}` on their own lines. It isn't required, but it makes the card easier to read and edit.
- You can't put one collapsible section inside another.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.collapse]
  ---
  ```
- If the plugin is missing or turned off, the tag and everything inside it disappears. To show the content instead, add `fallback="content"`:

  ```
  {collapse label="Full list" fallback="content"}
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-collapse-summary-background` | The background of the bar |
| `--plugin-collapse-summary-text` | The words on the bar |
| `--plugin-collapse-background` | The background of the open section |
| `--plugin-collapse-text` | The text in the open section |
| `--plugin-collapse-border-color` | The border |
| `--plugin-collapse-radius` | How rounded the corners are |
