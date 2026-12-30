# Timestamp

Show a date and time in the reader's own time zone, with how long ago it was or how long there is to go. It's useful for deadlines, launches, and online meetings.

![Timestamps in light and dark mode](preview.png)

## Try it

Copy this into a card:

```
{timestamp}2027-01-15T14:30:00Z{/timestamp}
```

You get the date and time where you are, followed by something like "(in 16 days)". The second part stays up to date while the card is open.

## Writing the date

Write the date, a `T`, the time, and then the time zone: `2027-01-15T14:30:00Z`. The last part matters:

| Ending | Meaning |
|---|---|
| `Z` | The time is in UTC |
| `+01:00` | The time is one hour ahead of UTC |
| `-05:00` | The time is five hours behind UTC |
| Nothing | The time is in the time zone of whoever is reading |

## Options

| Option | What it does | If you leave it out |
|---|---|---|
| `format` | `absolute` shows only the date and time. `relative` shows only how long, and the date when you hover over it. `both` shows both | `both` |
| `tz="true"` | Adds the name of the time zone | No time zone |
| `refresh` | How often to update "how long", in seconds | `30` |

```
The sale ends {timestamp format="relative"}2027-01-15T14:30:00Z{/timestamp}.

Doors open at {timestamp format="absolute" tz="true"}2027-01-15T14:30:00Z{/timestamp}.
```

## Good to know

- The order of the day, month, and year follows the reader's own settings.
- If RefDeck can't understand the date, it shows what you typed.
- If you share the card, tell RefDeck that it needs this plugin. Anyone without it then sees a message saying what to install. Add this at the very top of the card:

  ```
  ---
  plugins: [com.thoughtasylum.timestamp]
  ---
  ```
- If the plugin is missing or turned off, the tag and everything inside it disappears. To show the date as you typed it instead, add `fallback="content"`:

  ```
  {timestamp fallback="content"}2027-01-15T14:30:00Z{/timestamp}
  ```
