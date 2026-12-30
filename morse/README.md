# Morse Code

Turn text into Morse code. Click it to hear it as beeps and see a flashing lamp, which is a good way to learn it.

![Morse code in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{morse}SOS{/morse}
```

You get `... --- ...` with a small lamp beside it. Click it to play it.

You can write more than one word. A `/` shows the gap between them:

```
{morse}HELLO WORLD{/morse}
```

## Signals sent as one

Some signals, called prosigns, are sent as if their letters were a single one, without the usual gaps. For example, `AR` means "end of message". Add `prosign="true"` for these:

```
{morse prosign="true"}AR{/morse}
```

This gives `.-.-.` instead of `.- .-.`

## Good to know

- It works with the letters A to Z, the numbers 0 to 9, and common punctuation. Anything else, such as an accented letter, is left out.
- You can also press Tab to reach the code, then Return or Space to play it.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.morse]
  ---
  ```
- If the plugin is missing or turned off, the tag and everything inside it disappears. To show the original text instead, add `fallback="content"`:

  ```
  {morse fallback="content"}SOS{/morse}
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-morse-background` | The background |
| `--plugin-morse-background-active` | The background while it plays |
| `--plugin-morse-text` | The dots and dashes |
| `--plugin-morse-lamp-off` | The lamp when it is off |
| `--plugin-morse-lamp-on` | The lamp when it is lit |
| `--plugin-morse-lamp-glow` | The glow around the lit lamp |
| `--plugin-morse-radius` | How rounded the corners are |
