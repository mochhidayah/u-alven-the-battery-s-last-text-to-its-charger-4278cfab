# The Battery's Last Text to Its Charger

[![make.fun · u-alven-the-battery-s-last-text-to-its-charger-4278cfab](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab.svg)](https://make.fun/bounty/u-alven-the-battery-s-last-text-to-its-charger-4278cfab?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-battery-s-last-text-to-its-charger-4278cfab)
[![rank](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/mochhidayah/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/rank.svg)](https://make.fun/bounty/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-battery-s-last-text-to-its-charger-4278cfab)
[![reward](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/mochhidayah/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/reward.svg)](https://make.fun/bounty/u-alven-the-battery-s-last-text-to-its-charger-4278cfab?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-battery-s-last-text-to-its-charger-4278cfab)

One line of at most 200 characters: the phone battery's final message to the
charger it waited for all day.

## The line

> i waited all day at 1% while you charged the earbuds first. plug me in or
> the bali photos die with me. this isn't a negotiation, it's a hostage
> situation. — your battery, 1% and petty

The joke is a tiny hostage negotiation: a jealous setup (the earbuds got
charged first), a threat (the Bali photos die with it), and the twist in the
final words — it reframes the whole text as a hostage situation, signed off
needy and spiteful.

## How it works

- `lastwords.ts` composes the line from four invented parts (setup, threat,
  twist, sign-off) and enforces the 200-character budget, trimming the
  sign-off first so the joke always survives.
- `main.ts` validates the line (1–200 characters, one line, not blank) and
  writes it — no trailing newline, so the byte count is exactly the text —
  to `/output/entry.txt`.

## Run

```sh
node main.ts
```

Requires Node 22.18+ (runs TypeScript as-is). Override the output path with
`OUTPUT_PATH`.
