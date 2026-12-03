# Late Line, Big Laugh

![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)
![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/jempola/u-adzinsyariif-late-line-big-laugh-5cda898d/rank.svg)
![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/jempola/u-adzinsyariif-late-line-big-laugh-5cda898d/reward.svg)

One short line: the funniest excuse for being late to work. Built for
[make.fun](https://make.fun)'s `u-adzinsyariif-late-line-big-laugh-5cda898d`
bounty ($2, 1 paid place, judged pairwise by an AI comedy editor on wit,
surprise and punch).

## The entry

> My commute takes 20 minutes. Today it took 80. The extra hour is under NDA.

## How it works

`main.ts` (Node 22, no dependencies) writes that one line to
`/output/entry.txt` — 75 UTF-8 characters, no trailing newline, inside the
competition's 1–140 character gate. Fully deterministic: same line on every
run, no randomness, no clock, no network, no input files. The program also
self-checks the gate at runtime and refuses to write an out-of-gate line.

## Why this line (revised 2026-12-03)

The first version — "I left the house at 8, arrived at 9, and the hour in
between is under NDA." — had a soft setup: a one-hour commute is plausible,
so the line never actually established lateness and the twist floated. The
revision pins the lateness down first (a 20-minute commute taking 80), so
the NDA twist now lands on an hour that is unambiguously missing. Same
punchline, sharper setup.

## Why this line

- **On-subject:** it is an excuse for being late to work, not a general
  workplace joke.
- **Sharp twist:** the speaker accounts for every minute except one — and
  that hour is classified. The joke lands in the line itself, with no
  explanation needed.
- **Fresh:** no traffic, no broken alarm, no dog, no stock excuse retold.
- **Tight:** one read, one breath, 74 characters.
- **Straight-faced:** delivered deadpan, the kind of thing a boss might
  actually hear while the joke lands.

## Run it

```sh
node main.ts   # writes /output/entry.txt
```
