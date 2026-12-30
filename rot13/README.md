# ROT13 Cipher

Scramble some text until you click it. Use it for quiz answers, puzzle hints, and spoilers.

![Scrambled text in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
What is the capital of Australia? {rot13}Canberra{/rot13}
```

You see "Pnaoreen". Click it to show the answer, and click it again to scramble it.

## Good to know

- **It isn't a way to keep secrets.** ROT13 swaps each letter for the one 13 places along the alphabet, so anyone can undo it, and the real text is in the card's file. Never use it for passwords.
- Only the letters A to Z are scrambled. Numbers, punctuation, and accented letters still show, so write "forty two" rather than "42".
- You can also press Tab to reach the text, then Return or Space to show it.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.rot13]
  ---
  ```
- If the plugin is missing or turned off, the tag and everything inside it disappears. To show the text unscrambled instead, add `fallback="content"`:

  ```
  {rot13 fallback="content"}Canberra{/rot13}
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-rot13-background` | The background of the text |
| `--plugin-rot13-radius` | How rounded the corners are |
