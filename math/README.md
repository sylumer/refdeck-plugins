# MathJax Equation

Show equations and chemical formulas properly set out, with real fractions, roots, and symbols. You write them in LaTeX, the usual way to type maths, and [MathJax](https://www.mathjax.org) draws them.

![Equations in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{math}x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}{/math}
```

You get the quadratic formula, centred on its own line.

To put an equation in the middle of a sentence, add `inline="true"`:

```
Einstein's {math inline="true"}E = mc^2{/math} links mass and energy.
```

## Common things to write

| To get | Write |
|---|---|
| A power | `x^2`, or `x^{10}` for more than one character |
| A small number below | `x_1`, or `x_{10}` for more than one character |
| A fraction | `\frac{a}{b}` |
| A square root | `\sqrt{x}` |
| Multiply, divide, plus or minus | `\times`, `\div`, `\pm` |
| Not equal, less or equal, roughly equal | `\neq`, `\leq`, `\approx` |
| Greek letters | `\alpha`, `\pi`, `\Delta` |
| A sum | `\sum_{i=1}^{n} i` |
| An integral | `\int_0^1 x \, dx` |
| Ordinary words | `\text{speed}` |

For more, see [LaTeX/Mathematics on Wikibooks](https://en.wikibooks.org/wiki/LaTeX/Mathematics).

## Chemistry

Put a formula in `\ce{…}`, and the small numbers and charges go in the right places:

```
{math}\ce{2H2 + O2 -> 2H2O}{/math}

Table salt splits into {math inline="true"}\ce{Na+}{/math} and {math inline="true"}\ce{Cl-}{/math}.
```

| Arrow | Write |
|---|---|
| Reaction | `->` |
| Reversible reaction | `<=>` |
| Reaction with a note above | `->[heat]` |

## Several lines

Use `&` to line things up, and `\\` to start a new line:

```
{math}
\begin{aligned}
2x + 3 &= 11 \\
2x &= 8 \\
x &= 4
\end{aligned}
{/math}
```

## Good to know

- Equations use the same colour as the text around them, in light and dark mode.
- If there's a mistake, you see an error message in place of the equation. A missing `}` is a common cause.
- You don't need the internet to view an equation. MathJax is included in the plugin.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.math]
  ---
  ```
