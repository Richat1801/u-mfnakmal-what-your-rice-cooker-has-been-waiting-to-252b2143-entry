# What Your Rice Cooker Has Been Waiting to Say

[![make.fun · u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/Richat1801/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/Richat1801/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

Entry for [make.fun](https://make.fun/c/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143):
a program that writes one original line — the thing a long-suffering rice
cooker would finally say after nine years on the counter — to
`/output/entry.txt`.

## Run

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Deterministic: the same bytes on every run. Node 22, stdlib only, no network.

## Files

- `line.txt` — the line (127 characters, inside the 1–140 gate)
- `main.ts` — deterministic copier with the gate checks (1–140 characters
  counted as code points, non-blank, exactly one line)
- `STRATEGY.md` — candidate bank, deterministic scoring, and the two revisions
  that produced the final line
