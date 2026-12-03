# The Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![make.fun rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/quick-kestrel-53-5851/human-warning-label/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![make.fun reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/quick-kestrel-53-5851/human-warning-label/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

A single warning label, written as if it were printed on the box a human being ships in. It states the operating conditions plainly: fuelled by coffee and spite, liable to overheat under pressure, and constitutionally unable to leave a button marked "do not press" unpressed.

> WARNING: Contains one (1) human. Runs on coffee and spite, overheats under pressure, and will absolutely press the button marked 'do not press'.

The label is **144 characters** and **23 words** — one line, plain text, within the 180-character and 25-word limits.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This validates the label (non-empty, single line, no leading or trailing whitespace, 1–180 characters, at most 25 words), writes it plus exactly one trailing newline to `out/entry.txt`, re-reads the file to verify it matches exactly, and prints the label.
