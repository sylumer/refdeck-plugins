# Resistor Colour Bands

Work out a resistor's value from its coloured bands, or find the bands for a value. There's a quiz too, if you want to learn the colours.

![A resistor in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{resistor}{/resistor}
```

You get a resistor that you can change:

- **From bands to value:** click a colour for each band, and read the value above them.
- **From value to bands:** type a value, such as `4k7`, choose a tolerance, and click **Set bands**.
- **Quiz:** click **Randomise (quiz me)**, work out the value, then click **Reveal**.

Use the buttons at the top to switch between 4, 5, and 6 bands.

## Start with a particular resistor

```
{resistor bands="5" value="10k" tolerance="1"}A common 1% resistor.{/resistor}
```

The words between the tags appear as a caption. All of these are optional:

| Option | What it does | If you leave it out |
|---|---|---|
| `bands` | `4`, `5`, or `6` bands | `4` |
| `value` | The resistance, such as `270`, `4.7k`, `4k7`, or `2M2` | An example value |
| `tolerance` | The tolerance as a percentage: `20`, `10`, `5`, `2`, `1`, `0.5`, `0.25`, `0.1`, `0.05`, `0.02`, or `0.01` | `5` |
| `legacy="true"` | Uses the older colour code | It uses the current one |

## Older resistors

The colour code changed in 2016 (IEC 60062:2016). Orange, yellow, and grey tolerance bands got new meanings, and pink was added for very small values. For a resistor made before then, add `legacy="true"`:

```
{resistor bands="5" value="10k" tolerance="0.05" legacy="true"}An older 0.05% resistor, with a grey tolerance band.{/resistor}
```

Most resistors have a gold, silver, brown, or red tolerance band, and those mean the same in both.

## Good to know

- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.resistor]
  ---
  ```

## Match your theme

If you make your own theme, you can set these CSS variables in its stylesheet:

| Variable | Changes |
|---|---|
| `--plugin-resistor-panel-background` | The background of the panel |
| `--plugin-resistor-border` | The borders |
| `--plugin-resistor-accent` | Buttons and the chosen colours |
| `--plugin-resistor-stage-background` | The area behind the resistor |
| `--plugin-resistor-body` | The body of the resistor |
| `--plugin-resistor-input-background` | The box you type in |
| `--plugin-resistor-radius` | How rounded the corners are |
