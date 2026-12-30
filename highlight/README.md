# Syntax Highlight

Colour the code in your cards, so that it's easier to read. There is no tag to learn: turn the plugin on, and it works in every card.

![Highlighted code in light and dark mode](preview.png)

## Try it

Put your code between two lines of three backticks, and name the language on the first line:

````
```python
def greet(name):
    # Say hello
    return "Hello, " + name
```
````

If you leave out the language, the plugin guesses. It can guess wrong, especially with short pieces of code, so it's better to name it.

## Languages

| For | Write |
|---|---|
| Web | `html`, `css`, `scss`, `less`, `javascript`, `typescript`, `php`, `graphql`, `wasm` |
| Apple | `swift`, `objectivec` |
| Terminal | `bash` for scripts, `shell` for commands with a prompt |
| Settings and data | `json`, `yaml`, `toml`, `ini`, `xml`, `sql` |
| Other languages | `c`, `cpp`, `csharp`, `go`, `java`, `kotlin`, `lua`, `perl`, `python`, `r`, `ruby`, `rust`, `vbnet` |
| Everything else | `markdown`, `diff`, `makefile`, `plaintext` |

Common short names work too, such as `js`, `ts`, `py`, `rb`, `sh`, and `yml`.

To leave a block uncoloured, use `plaintext`.

## Good to know

- It only colours blocks of code, not code in the middle of a sentence.
- The colours change between light and dark mode, but they don't follow your theme.
- You don't need to list this plugin in your cards. They work without it, just with plain code.
- To stop it, turn it off in **Settings → Plugins**.
