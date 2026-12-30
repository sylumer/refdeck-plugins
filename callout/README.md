# Callout

Put something important in a coloured box, so that it stands out from the rest of the card. There are four kinds: note, tip, warning, and danger.

![Callouts in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{callout type="tip"}
Press **Space** to preview a file in Finder.
{/callout}
```

You get a green box with a light bulb and the title "Tip".

## Choose the kind of box

| Type | Colour | Good for |
|---|---|---|
| `note` | Your theme's accent colour | Extra information |
| `tip` | Green | Shortcuts and good ideas |
| `warning` | Amber | Things that are easy to get wrong |
| `danger` | Red | Things that can't be undone |

If you leave out `type`, or use one that isn't in the table, you get a note.

## Change the title

The box uses its type as the title. Add `title` to write your own:

```
{callout type="danger" title="This deletes your files"}
There is no undo, so check the folder name first.
{/callout}
```

To put double quotes in a title, write `&quot;` for each one:

```
{callout title="What does &quot;stale&quot; mean?"}
Nobody has changed it for a while.
{/callout}
```

## Put more in the box

The box can hold most things a card can, such as lists, links, and code:

```
{callout type="warning" title="Before you start"}
- Save your work
- Close other apps
- Run `git status` to check for changes
{/callout}
```

Tags from other plugins, such as `{kbd}`, work inside it too.

## Good to know

- Put `{callout}` and `{/callout}` on their own lines. It isn't required, but it makes the card easier to read and edit.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.callout]
  ---
  ```
- If the plugin is missing or turned off, the tag and everything inside it disappears. To show the content instead, add `fallback="content"`:

  ```
  {callout type="tip" fallback="content"}
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-callout-background` | The background of the box |
| `--plugin-callout-text` | The text in the box |
| `--plugin-callout-radius` | How rounded the corners are |
