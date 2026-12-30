# Keyboard Shortcut

Show a keyboard shortcut as a row of keys, so that it's easy to spot and quick to read.

![Keyboard shortcuts in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{kbd}CMD+SHIFT+4{/kbd}
```

You get three keys, with the Mac symbols for Command and Shift. Put a `+` between the keys. Capitals and small letters both work.

It fits in the middle of a sentence too:

```
Press {kbd}CTRL+C{/kbd} to stop the command.
```

## Keys with a symbol

| Write | You get |
|---|---|
| `CMD` or `COMMAND` | ⌘ Cmd |
| `SHIFT` | ⇧ Shift |
| `ALT`, `OPT`, or `OPTION` | ⌥ Alt |
| `CTRL` or `CONTROL` | ⌃ Ctrl |
| `WIN` or `WINDOWS` | ⊞ Win |
| `ENTER` or `RETURN` | ⏎ Enter |
| `ESC` or `ESCAPE` | ⎋ Esc |
| `TAB` | ⇥ Tab |
| `SPACE` | ␣ Space |
| `BACKSPACE` | ⌫ Backspace |
| `DELETE` | ⌦ Delete |
| `CAPSLOCK` | ⇪ Caps Lock |
| `UP`, `DOWN`, `LEFT`, `RIGHT` | ↑ Up, ↓ Down, ← Left, → Right |

Anything else shows as you'd expect, with a capital letter first: `K`, `F5`, or `Home`.

## Good to know

- `+` always separates keys, so for the plus key itself, write `Plus`: `{kbd}CMD+Plus{/kbd}`.
- On a Mac keyboard, the key marked "delete" is `BACKSPACE`. `DELETE` is the key that deletes forwards.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.kbd]
  ---
  ```
- If the plugin is missing or turned off, the tag and everything inside it disappears. To show the plain text instead, add `fallback="content"`:

  ```
  {kbd fallback="content"}CMD+S{/kbd}
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-kbd-background` | The colour of the keys |
| `--plugin-kbd-text-color` | The text on the keys |
| `--plugin-kbd-border-color` | The border of the keys |
| `--plugin-kbd-shadow` | The shadow under the keys |
| `--plugin-kbd-sep-color` | The plus signs between keys |
| `--plugin-kbd-radius` | How rounded the corners are |
